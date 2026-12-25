// Coordinates are in the original camera plates, before responsive cropping.
// Depth is relative to the back wall (1). The furniture mattes and apertures
// are authored separately for the portrait and landscape cameras.
export type Rect = [x: number, y: number, width: number, height: number];
export type Prop = [bounds: Rect, depth: number];
export type Room = {
  name: string;
  width: number;
  height: number;
  opening: Rect;
  radius: number;
  floor: number;
  horizon: number;
  props: Prop[];
};

export const landscape: Room[] = [
  {
    name: "living", width: 1672, height: 941,
    opening: [646, 255, 455, 260], radius: 0, floor: 671, horizon: 424,
    props: [
      [[1140, 565, 280, 245], .73],
      [[0, 555, 630, 386], .65],
      [[568, 660, 550, 245], .56],
    ],
  },
  {
    name: "lounge", width: 1672, height: 941,
    opening: [562, 198, 567, 329], radius: 55, floor: 715, horizon: 455,
    props: [
      [[1098, 500, 574, 350], .76],
      [[165, 521, 399, 310], .77],
      [[598, 635, 474, 271], .60],
    ],
  },
  {
    name: "bed", width: 1672, height: 941,
    opening: [348, 8, 640, 360], radius: 0, floor: 559, horizon: 240, props: [],
  },
];

export const portrait: Room[] = [
  {
    name: "living", width: 941, height: 1672,
    opening: [346, 398, 259, 437], radius: 0, floor: 1082, horizon: 640,
    props: [
      [[629, 980, 254, 262], .78],
      [[0, 956, 523, 573], .65],
      [[245, 1146, 563, 320], .56],
    ],
  },
  {
    name: "lounge", width: 940, height: 1672,
    opening: [286, 228, 397, 699], radius: 62, floor: 1118, horizon: 650,
    props: [
      [[572, 883, 368, 369], .82],
      [[0, 919, 348, 356], .78],
      [[125, 1150, 630, 394], .55],
    ],
  },
  {
    name: "bed", width: 941, height: 1672,
    opening: [144, 53, 407, 723], radius: 0, floor: 999, horizon: 400, props: [],
  },
];
