// Run with Node 24 using node --test tests/journal-estimates.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { estimate } from "../src/data/estimates.ts";

function run(id, values) {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return estimate(id, data);
}

test("wallpaper accounts for unusable remnants, repeat and reserve", () => {
  const wall = { width: 360, height: 260, cloth: 53, roll: 1000, count: 1 };
  assert.match(run("wallpapers", wall), /3 rolls/);
  assert.match(run("wallpapers", { ...wall, repeat: 85, rate: 100 }), /4 rolls.*₹400/);
  assert.match(run("wallpapers", { ...wall, reserve: 30 }), /10 strips/);
  assert.equal(run("wallpapers", { ...wall, roll: 269 }), null);
});

test("curtains round per opening and apply making and installation only once", () => {
  const quote = {
    width: 183,
    height: 240,
    cloth: 140,
    fullness: 2,
    allowance: 30,
    count: 2,
    rate: 250,
    stitching: 600,
    installation: 200,
  };
  assert.match(run("curtains", quote), /6 full widths.*16.20 m.*₹4,050.*₹4,850/);
});

test("blinds apply a per-blind minimum after unit conversion", () => {
  for (const [unit, width, height] of [
    ["in", 24, 60],
    ["ft", 2, 5],
    ["cm", 60.96, 152.4],
  ]) {
    assert.match(
      run("blinds", { unit, width, height, count: 2, minimum: 15, rate: 120, installation: 100 }),
      /20.00 sq ft.*30.00 sq ft.*₹3,700/,
    );
  }
});

test("each sofa module matches the worked example", () => {
  const sofa = {
    width: 210,
    height: 80,
    depth: 90,
    arms: 2,
    seats: 3,
    cloth: 140,
    pad: 60,
    thickness: 12,
    cushions: 3,
  };
  assert.match(run("upholstery", sofa), /13.4 m/);
  assert.match(run("upholstery", { ...sofa, width: 150, seats: 2, cushions: 2 }), /12.5 m/);
});

test("dinner set splits budget and checks the six-person porcelain pattern", () => {
  assert.match(
    run("tableware", {
      occasion: "Wedding",
      count: 6,
      budget: 6000,
      use: "Occasional",
      material: "Porcelain",
    }),
    /12 bowls.*Eternal Palace.*₹1,000/,
  );
});
