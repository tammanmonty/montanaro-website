import { BoxGeometry, type BufferGeometry, type Texture } from "three";

type Vector = [x: number, y: number, z: number];

/** One solid piece of a shape. Shapes make up multiple parts. */
export interface Part {
  geometry: BufferGeometry;
  highlight?: boolean;
  picture?: Texture;
}

const box = (
  [x, y, z]: Vector,
  [width, height, depth]: Vector,
): BoxGeometry => {
  return new BoxGeometry(width, height, depth).translate(x, y, z);
};

// const wrap = (points: Vector[]) => {
//     return new ConvexGeometry(points.map((point) => new Vector3(...point)));
// };

// const sheet = (corners: Vector[]) => {
//   return wrap(
//     corners.flatMap(([x, y, z]): Vector[] => [
//       [x - 0.015, y, z],
//       [x + 0.015, y, z],
//     ]),
//   );
// };

function blocks(): Part[] {
  const size = 1;

  const cube = ([x, y, z]: Vector) => {
    return box(
      [x * size, y * size, z * size],
      [size * 0.96, size * 0.96, size * 0.96],
    );
  };

  const boxVectors: Vector[] = [
    [-0.5, -1, -0.5],
    [0.5, -1, -0.5],
    [-0.5, -1, 0.5],
    [0.5, -1, 0.5], //bottom row
    [-0.5, 0, -0.5],
    [0.5, 0, -0.5],
    [-0.5, 0, 0.5], //top row, one missing
  ];

  return [
    ...boxVectors.map((spot) => ({ geometry: cube(spot) })),
    { geometry: cube([0.5, 0.95, 0.5]), highlight: true },
  ];
}

export const shapes = {
  home: blocks,
};

export type SectionId = keyof typeof shapes;
