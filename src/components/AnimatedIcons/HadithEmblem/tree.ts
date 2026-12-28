export type Point = { x: number; y: number };

export type Branch = {
  id: string;
  level: number;
  from: Point;
  control: Point;
  to: Point;
};

export type Leaf = Point & { angle: number; level: number };

const p = (x: number, y: number): Point => ({ x, y });

export const BRANCHES: Branch[] = [
  { id: "trunk", level: 0, from: p(47, 108), control: p(53, 90), to: p(49, 75) },
  { id: "a", level: 1, from: p(49, 75), control: p(36, 71), to: p(29, 61) },
  { id: "b", level: 1, from: p(49, 75), control: p(48, 60), to: p(56, 52) },
  { id: "c", level: 1, from: p(50, 82), control: p(65, 78), to: p(75, 66) },
  { id: "a1", level: 2, from: p(29, 61), control: p(18, 60), to: p(12, 51) },
  { id: "a2", level: 2, from: p(29, 61), control: p(32, 50), to: p(27, 41) },
  { id: "b1", level: 2, from: p(56, 52), control: p(47, 44), to: p(44, 33) },
  { id: "b2", level: 2, from: p(56, 52), control: p(66, 47), to: p(68, 37) },
  { id: "c1", level: 2, from: p(75, 66), control: p(87, 63), to: p(89, 53) },
  { id: "a1-tip", level: 3, from: p(12, 51), control: p(8, 44), to: p(10, 38) },
  { id: "a2-tip", level: 3, from: p(27, 41), control: p(27, 33), to: p(23, 26) },
  { id: "b1-tip", level: 3, from: p(44, 33), control: p(44, 25), to: p(39, 17) },
  { id: "b2-tip", level: 3, from: p(68, 37), control: p(60, 29), to: p(59, 20) },
  { id: "b3-tip", level: 3, from: p(68, 37), control: p(76, 34), to: p(77, 28) },
  { id: "c1-tip", level: 3, from: p(89, 53), control: p(94, 48), to: p(91, 42) },
];

export const LEAVES: Leaf[] = [
  { x: 40, y: 71, angle: -80, level: 1 },
  { x: 49, y: 62, angle: 190, level: 1 },
  { x: 64, y: 76, angle: -75, level: 1 },
  { x: 20, y: 59, angle: 130, level: 2 },
  { x: 30, y: 51, angle: 0, level: 2 },
  { x: 48, y: 43, angle: 200, level: 2 },
  { x: 65, y: 46, angle: 20, level: 2 },
  { x: 85, y: 62, angle: 50, level: 2 },
  { x: 9, y: 45, angle: 200, level: 3 },
  { x: 26, y: 33, angle: -10, level: 3 },
  { x: 43, y: 25, angle: -20, level: 3 },
  { x: 62, y: 29, angle: 190, level: 3 },
  { x: 92, y: 48, angle: 40, level: 3 },
];

export const PAGE_SPOTS: Point[] = [
  p(91, 36),
  p(77, 21),
  p(59, 13),
  p(38, 11),
  p(22, 20),
  p(10, 32),
];
