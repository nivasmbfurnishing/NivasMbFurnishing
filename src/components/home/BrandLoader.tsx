import type { CSSProperties } from "react";
import { Logo } from "@/components/ui/Brand";

// X coordinates of the recessed folds at 0, 25, 50, 75 and 100% height
// in merlot-drapes.webp. Both curtains follow the same curved centre crease.
const width = 1586;
const centre = [765, 780, 798, 815, 830];
const left = [
  [0, 0, 0, 0, 0], [140, 119, 86, 58, 29], [366, 361, 355, 346, 336],
  [510, 491, 476, 471, 466], [597, 577, 560, 545, 532],
  [679, 675, 683, 704, 720], centre,
];
const right = [
  [width, width, width, width, width], [1497, 1465, 1470, 1481, 1515],
  [1381, 1373, 1359, 1354, 1367], [1322, 1299, 1271, 1278, 1305],
  [1130, 1129, 1137, 1149, 1159], [1065, 1047, 1051, 1038, 1027],
  [897, 882, 875, 866, 851], centre,
];

function pleatStyle(outer: number[], inner: number[], lag: number): CSSProperties {
  const start = Math.min(...outer, ...inner);
  const end = Math.max(...outer, ...inner);
  const setback = Math.abs(inner[2] - centre[2]);
  const edge = (xs: number[]) => xs.map((x, i) =>
    ((x - start) / (end - start) * 100).toFixed(2) + "% " + i * 25 + "%"
  );
  // The inner folds travel further and collect in front of the outer ones.
  return {
    "--start": (100 * start / width).toFixed(3) + "cqw",
    "--span": (100 * (end - start) / width).toFixed(3) + "cqw",
    "--setback": (80 * setback / width).toFixed(2) + "cqw",
    "--lag": lag * 13 + "ms",
    clipPath: "polygon(" + [...edge(outer), ...edge(inner).reverse()].join(",") + ")",
  } as CSSProperties;
}

// CSS starts at first paint, independent of hydration.
export function BrandLoader() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="curtain-track">
        {[left, right].map((folds, side) => (
          <div className="intro-drape" key={side}>
            {folds.slice(1).map((inner, i) => (
              <span key={i} style={pleatStyle(folds[i], inner, folds.length - i - 2)} />
            ))}
          </div>
        ))}
      </div>
      <div className="intro-mark"><Logo /></div>
    </div>
  );
}
