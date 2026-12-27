"use client";

import { useState } from "react";
import { estimate, rates, type Tool } from "@/data/estimates";

function field(
  key: string,
  label: string,
  value: number | string | undefined,
  min = 0.01,
  step: number | "any" = "any",
  max = 1000000,
) {
  return (
    <label>
      {label}
      {value === "" && " (optional)"}
      <input
        type="number"
        name={key}
        defaultValue={value}
        min={min}
        max={max}
        step={step}
        required={value !== ""}
      />
    </label>
  );
}
function choice(name: string, label: string, options: string[]) {
  return (
    <label>
      {label}
      <select name={name}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

const notes = {
  wallpapers:
    "Identical walls in cm. Includes 10 cm trim per strip. Straight match only. Reserve adds whole strips. Excludes fitting and adhesive.",
  curtains:
    "Identical rails in cm. Plain vertical cuts only. Add total making and fitting charges. Excludes lining, hardware and repeats.",
  blinds:
    "Equal units. Use the selected style’s rate. Minimum applies per blind. Include all quoted extras in installation.",
  upholstery:
    "One frame in cm. Run each module separately. Cushion width equals length divided by seats. Includes 25% cutting reserve. Excludes mechanisms, labour and horizontal matching.",
  tableware: "Plan for two small bowls per person. Budget is a spending limit, not a product price.",
};

export function Planner({ id }: { id: Tool }) {
  const [result, setResult] = useState<string | null>();
  const [configuration, setConfiguration] = useState("Straight");
  const blind = id === "blinds",
    sofa = id === "upholstery",
    paper = id === "wallpapers";
  return (
    <form
      id="planner"
      className="planner"
      method="dialog"
      onInput={() => setResult(undefined)}
      onSubmit={(event) => {
        event.preventDefault();
        const next = estimate(id, new FormData(event.currentTarget));
        setResult(next);
        if (next) event.currentTarget.dispatchEvent(new Event("estimate-ready"));
      }}
    >
      <h3>{id === "tableware" ? "Plan your dinner set" : "Estimate your requirements"}</h3>
      <p>
        {notes[id]}
        {id !== "tableware" && " Leave optional charges blank to exclude them."}
      </p>
      <div>
        {id === "tableware" ? (
          <>
            {field("count", "Family size", 6, 1, 1, 100)}
            {choice("occasion", "Occasion", [
              "Family meals",
              "Wedding",
              "Anniversary",
              "Housewarming",
              "Corporate gift",
            ])}
            {choice("material", "Material", ["Porcelain", "Bone china"])}
            {field("budget", "Total budget (₹)", undefined, 1)}
            {choice("use", "Use", ["Everyday", "Occasional"])}
            {choice("style", "Aesthetic", ["Minimal", "Patterned"])}
          </>
        ) : (
          <>
            {blind && choice("unit", "Unit", ["ft", "in", "cm"])}
            {field(
              "width",
              sofa ? "Overall length" : paper ? "Wall width" : blind ? "Window width" : "Track width",
              sofa ? 210 : paper ? 360 : blind ? 4 : 183,
            )}
            {field(
              "height",
              sofa ? "Upholstered height" : paper ? "Wall height" : blind ? "Window height" : "Finished drop",
              sofa ? 80 : paper ? 260 : blind ? 5 : 240,
            )}
            {!sofa && field("count", paper ? "Walls" : "Windows", 1, 1, 1, 1000)}
            {!blind && field("cloth", paper ? "Roll width" : "Fabric width", paper ? 53 : 140, 1)}
            {paper && field("roll", "Roll length (cm)", 1000)}
            {(paper || sofa) && field("repeat", "Vertical repeat", 0, 0)}
            {paper && field("reserve", "Extra waste (%)", "", 0, "any", 100)}
            {id === "curtains" && (
              <>
                {field("fullness", "Fullness ratio", 2, 1, "any", 5)}
                {field("allowance", "Stitching allowance per cut", 30, 0)}
                {field("stitching", "Total stitching (₹)", "", 0)}
              </>
            )}
            {blind && (
              <>
                {choice("style", "Blind type", [
                  "Roller",
                  "Zebra",
                  "Roman",
                  "Venetian",
                  "Motorised",
                  "Blackout",
                ])}
                {field("minimum", "Minimum sq ft per unit", "", 0)}
              </>
            )}
            {sofa && (
              <>
                <label>
                  Configuration
                  <select
                    name="style"
                    value={configuration}
                    onChange={(e) => setConfiguration(e.target.value)}
                  >
                    {["Straight", "L-shaped module", "Chair", "Recliner"].map((label) => (
                      <option key={label}>{label}</option>
                    ))}
                  </select>
                </label>

                {configuration !== "Straight" && (
                  <p className="frame-help">
                    {configuration === "L-shaped module"
                      ? "Measure one module at a time. Exclude the shared corner on the return and count only its finished arms."
                      : configuration === "Chair"
                        ? "Measure the chair separately. Enter one seat and count only removable pads."
                        : "Add a separate cutting allowance for the footrest and moving sections."}
                  </p>
                )}
                {field("seats", "Seats on this frame", 3, 1, 1, 30)}
                {field("depth", "Overall depth", 90)}
                {field("arms", "Upholstered arms", 2, 0, 1, 2)}
                {field("cushions", "Loose cushions", 3, 0, 1, 100)}
                {field("pad", "Cushion depth", 60)}
                {field("thickness", "Cushion thickness", 12)}
              </>
            )}
            {field("rate", "₹ per " + (paper ? "roll" : blind ? "sq ft" : "metre"), rates[id])}
            {(blind || id === "curtains") && field("installation", "Total installation (₹)", "", 0)}
          </>
        )}
      </div>
      <button className="button wine">{id === "tableware" ? "See suggestion" : "Calculate"}</button>
      <output aria-live="polite">
        {result === null ? "Roll too short for one strip. Check the size and repeat." : result}
      </output>
    </form>
  );
}
