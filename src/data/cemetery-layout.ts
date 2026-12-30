export type CemeteryBlock = {
  code: string;
  count: number;
  x: number;
  y: number;
  width: number;
  height: number;
  vertical?: boolean;
};

// Approximate redraw of the user's San Martin cemetery sketch. Coordinates
// follow the photographed layout; verify labels and counts on site before use.
export const SAN_MARTIN_LAYOUT: CemeteryBlock[] = [
  // Long west side and upper middle
  { code: 'B-A', count: 275, x: 16, y: 218, width: 46, height: 410, vertical: true },
  { code: 'B-D', count: 72, x: 12, y: 178, width: 296, height: 36 },
  { code: 'B-E', count: 76, x: 308, y: 54, width: 32, height: 158, vertical: true },
  { code: 'B-I', count: 248, x: 307, y: 12, width: 235, height: 36 },
  { code: 'B-J', count: 45, x: 584, y: 0, width: 32, height: 142, vertical: true },
  { code: 'B-K', count: 48, x: 620, y: 128, width: 28, height: 72, vertical: true },
  { code: 'B-L', count: 84, x: 642, y: 205, width: 25, height: 176, vertical: true },
  { code: 'B-M', count: 204, x: 660, y: 390, width: 20, height: 258, vertical: true },

  // West interior paired rows
  { code: 'B-C1', count: 68, x: 94, y: 252, width: 218, height: 20 },
  { code: 'B-C', count: 68, x: 94, y: 272, width: 218, height: 20 },
  { code: 'B-B1', count: 68, x: 96, y: 315, width: 222, height: 21 },
  { code: 'B-B', count: 68, x: 96, y: 336, width: 222, height: 21 },

  // Three double-row blocks in the upper centre
  { code: 'B-H1', count: 245, x: 357, y: 91, width: 188, height: 20 },
  { code: 'B-H', count: 248, x: 357, y: 111, width: 188, height: 20 },
  { code: 'B-G1', count: 260, x: 359, y: 162, width: 186, height: 20 },
  { code: 'B-G', count: 260, x: 359, y: 182, width: 186, height: 20 },
  { code: 'B-F1', count: 264, x: 360, y: 244, width: 184, height: 20 },
  { code: 'B-F', count: 264, x: 360, y: 264, width: 184, height: 20 },

  // Small paired plots on the east side
  { code: 'B-Q1', count: 60, x: 510, y: 390, width: 22, height: 66, vertical: true },
  { code: 'B-Q', count: 60, x: 532, y: 390, width: 22, height: 66, vertical: true },
  { code: 'B-N1', count: 60, x: 576, y: 390, width: 24, height: 66, vertical: true },
  { code: 'B-N', count: 60, x: 600, y: 390, width: 24, height: 66, vertical: true },
  { code: 'B-O1', count: 60, x: 578, y: 468, width: 23, height: 58, vertical: true },
  { code: 'B-O', count: 60, x: 601, y: 468, width: 23, height: 58, vertical: true },
  { code: 'B-P1', count: 60, x: 582, y: 535, width: 23, height: 58, vertical: true },
  { code: 'B-P', count: 60, x: 605, y: 535, width: 23, height: 58, vertical: true },

  // Lower east double row and south boundary
  { code: 'B-R1', count: 83, x: 434, y: 604, width: 207, height: 17 },
  { code: 'B-R', count: 157, x: 434, y: 621, width: 207, height: 18 },
  { code: 'B-S', count: 336, x: 150, y: 646, width: 494, height: 19 },
];
