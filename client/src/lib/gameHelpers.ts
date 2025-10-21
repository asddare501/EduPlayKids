import { Shape, DropZone } from './stores/useShapeGame';

// Color palette for the game
const COLORS = {
  primary: '#FF6B6B',   // warm coral
  secondary: '#4ECDC4', // turquoise
  accent: '#FFE66D',    // sunny yellow
  success: '#95E1D3',   // mint green
  fun: '#FFA8E2',       // pink
};

// Shape types and their colors
const SHAPE_CONFIGS = [
  { type: 'circle' as const, color: COLORS.primary },
  { type: 'square' as const, color: COLORS.secondary },
  { type: 'triangle' as const, color: COLORS.accent },
  { type: 'star' as const, color: COLORS.fun },
];

// Get shapes for each level
function getShapesForLevel(level: number) {
  if (level <= 2) {
    return SHAPE_CONFIGS.slice(0, 2); // Levels 1-2: circle, square
  } else if (level <= 4) {
    return SHAPE_CONFIGS.slice(0, 3); // Levels 3-4: circle, square, triangle
  } else {
    return SHAPE_CONFIGS; // Levels 5+: all shapes
  }
}

export function generateShapes(level: number = 1): Shape[] {
  const shapesForLevel = getShapesForLevel(level);
  
  return shapesForLevel.map((config, index) => ({
    id: `shape-${config.type}-${index}-${level}`,
    type: config.type,
    position: [
      -2.2 + (index % 2) * 1.3, // Place in 2x2 grid on the left
      0.6 - Math.floor(index / 2) * 1.5, // Two rows
      0
    ] as [number, number, number],
    color: config.color,
    matched: false,
    dragging: false,
  }));
}

export function generateDropZones(level: number = 1): DropZone[] {
  const shapesForLevel = getShapesForLevel(level);
  
  return shapesForLevel.map((config, index) => ({
    id: `zone-${config.type}-${index}-${level}`,
    shapeType: config.type,
    position: [
      1.0 + (index % 2) * 1.3, // Place zones on the right in a 2x2 grid
      0.6 - Math.floor(index / 2) * 1.5, // Match the shape rows
      0
    ] as [number, number, number],
    color: config.color,
    filled: false,
  }));
}

export function checkShapeMatch(shapeId: string, zone: DropZone, shapes: Shape[]): boolean {
  const shape = shapes.find(s => s.id === shapeId);
  return shape ? shape.type === zone.shapeType : false;
}

export function calculateDistance(pos1: [number, number, number], pos2: [number, number, number]): number {
  return Math.sqrt(
    Math.pow(pos1[0] - pos2[0], 2) + 
    Math.pow(pos1[1] - pos2[1], 2) + 
    Math.pow(pos1[2] - pos2[2], 2)
  );
}

// Helper function to get random position with bounds
export function getRandomPosition(minX: number, maxX: number, minY: number, maxY: number): [number, number, number] {
  return [
    minX + Math.random() * (maxX - minX),
    minY + Math.random() * (maxY - minY),
    0
  ];
}

// Animation easing functions
export function easeOutBounce(t: number): number {
  if (t < 1 / 2.75) {
    return 7.5625 * t * t;
  } else if (t < 2 / 2.75) {
    return 7.5625 * (t -= 1.5 / 2.75) * t + 0.75;
  } else if (t < 2.5 / 2.75) {
    return 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375;
  } else {
    return 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
  }
}

export function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}
