// Empty rates request a visitor's quote. Only populate with approved retail rates.
export const rates = { curtains: "", blinds: "", wallpapers: "", upholstery: "" };
export type Tool = keyof typeof rates | "tableware";
const cash = (n: number) =>
  n.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 });
const ceil = (n: number) => Math.ceil(n - 1e-9);

export function estimate(id: Tool, data: FormData) {
  const num = (key: string) => Number(data.get(key));
  const w = num("width"),
    h = num("height"),
    count = num("count"),
    cloth = num("cloth"),
    repeat = num("repeat");
  const match = (length: number) => (repeat ? ceil(length / repeat) * repeat : length);
  const cost = (units: number) => {
    if (!num("rate")) return "Add a positive rate to see costs.";
    const material = units * num("rate");
    const total = material + num("installation") + num("stitching");
    return (
      "Material " +
      cash(material) +
      (id === "curtains" || id === "blinds" ? " · Estimated total " + cash(total) : "")
    );
  };
  switch (id) {
    case "wallpapers": {
      const drop = match(h + 10);
      const strips = ceil(ceil(w / cloth) * count * (1 + num("reserve") / 100));
      const yieldPerRoll = Math.floor(num("roll") / drop + 1e-9);
      if (!yieldPerRoll) return null;
      const rolls = ceil(strips / yieldPerRoll);
      return `${strips} strips of ${+drop.toFixed(2)} cm · ${yieldPerRoll} per roll · ${rolls} rolls. ${cost(rolls)}`;
    }
    case "curtains": {
      const widths = count * ceil((w * num("fullness")) / cloth);
      const length = (widths * (h + num("allowance"))) / 100;
      return `${widths} full widths · ${length.toFixed(2)} m. ${cost(length)}`;
    }
    case "blinds": {
      const unit = String(data.get("unit"));
      const area = (w * h) / (unit === "cm" ? 30.48 : unit === "in" ? 12 : 1) ** 2;
      const billed = count * Math.max(area, num("minimum"));
      return `${data.get("style")} · ${(count * area).toFixed(2)} sq ft · ${billed.toFixed(2)} sq ft billable. ${cost(billed)}`;
    }
    case "upholstery": {
      const d = num("depth"),
        a = w / num("seats"),
        b = num("pad");
      const frame =
        ceil(w / cloth) * (2 * match(h) + match(d)) + 2 * num("arms") * ceil(d / cloth) * match(h);
      const pads = (num("cushions") * (2 * a * match(b) + 2 * (a + b) * num("thickness"))) / cloth;
      const length = ceil(((frame + pads) * 1.25) / 10) / 10;
      return `${data.get("style")} · about ${length} m for this frame only. ${cost(length)} Confirm the layout before cutting.`;
    }
    case "tableware": {
      const formal = data.get("use") === "Occasional";
      const finish = data.get("style") === "Patterned" ? "a patterned side plate" : "a plain rim";
      const material = data.get("material");
      const occasionTips: Record<string, string> = {
        Wedding: "Keep the pattern number with the gift for future additions.",
        Anniversary: "Check the backstamp on an existing plate before matching.",
        Housewarming: "Measure the cupboard before choosing serving pieces.",
        "Corporate gift": "Confirm identical pack contents for each recipient.",
        "Family meals": "Try the bowls on a plate before deciding.",
      };
      const suggestion =
        formal && material === "Porcelain" && count === 6
          ? "Compare Eternal Palace Platinum for six and check the bowl count. Hand wash the metallic rim."
          : formal
            ? "Add a serving platter and check stacking space."
            : "Check the specific microwave and dishwasher markings.";
      return `${data.get("occasion")} · Try ${material} with ${finish}. Plan ${count} plates, ${count} sides and ${2 * count} bowls. ${suggestion} ${occasionTips[String(data.get("occasion"))]} Allow up to ${cash(num("budget") / count)} per setting before shared pieces. Confirm the pack and current price.`;
    }
  }
}
