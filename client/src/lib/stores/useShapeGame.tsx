import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { generateShapes, generateDropZones, checkShapeMatch } from "../gameHelpers";

export type GamePhase = "start" | "playing" | "success" | "levelComplete";

export interface Shape {
  id: string;
  type: 'circle' | 'square' | 'triangle' | 'star';
  position: [number, number, number];
  color: string;
  matched: boolean;
  dragging: boolean;
}

export interface DropZone {
  id: string;
  shapeType: 'circle' | 'square' | 'triangle' | 'star';
  position: [number, number, number];
  color: string;
  filled: boolean;
}

interface ShapeGameState {
  gamePhase: GamePhase;
  shapes: Shape[];
  dropZones: DropZone[];
  score: number;
  totalShapes: number;
  currentLevel: number;
  maxLevel: number;
  
  // Actions
  startGame: () => void;
  resetGame: () => void;
  nextLevel: () => void;
  dragShape: (shapeId: string) => void;
  dropShape: (shapeId: string, position: [number, number, number], matched: boolean) => void;
  checkMatch: (shapeId: string, position: [number, number, number]) => boolean;
}

export const useShapeGame = create<ShapeGameState>()(
  subscribeWithSelector((set, get) => ({
    gamePhase: "start",
    shapes: [],
    dropZones: [],
    score: 0,
    totalShapes: 4,
    currentLevel: 1,
    maxLevel: 10,
    
    startGame: () => {
      const newShapes = generateShapes(1);
      const newDropZones = generateDropZones(1);
      
      set({
        gamePhase: "playing",
        shapes: newShapes,
        dropZones: newDropZones,
        score: 0,
        currentLevel: 1,
        totalShapes: newShapes.length
      });
    },
    
    resetGame: () => {
      set({
        gamePhase: "start",
        shapes: [],
        dropZones: [],
        score: 0,
        currentLevel: 1
      });
    },
    
    nextLevel: () => {
      const state = get();
      const nextLevel = state.currentLevel + 1;
      
      if (nextLevel > state.maxLevel) {
        set({ gamePhase: "success" });
        return;
      }
      
      const newShapes = generateShapes(nextLevel);
      const newDropZones = generateDropZones(nextLevel);
      
      set({
        gamePhase: "playing",
        shapes: newShapes,
        dropZones: newDropZones,
        score: 0,
        currentLevel: nextLevel,
        totalShapes: newShapes.length
      });
    },
    
    dragShape: (shapeId: string) => {
      set((state) => ({
        shapes: state.shapes.map(shape =>
          shape.id === shapeId
            ? { ...shape, dragging: true }
            : shape
        )
      }));
    },
    
    dropShape: (shapeId: string, position: [number, number, number], matched: boolean) => {
      const state = get();
      let newScore = state.score;
      
      if (matched) {
        newScore += 1;
      }
      
      const newShapes = state.shapes.map(shape =>
        shape.id === shapeId
          ? { 
              ...shape, 
              dragging: false, 
              matched,
              position: matched ? position : shape.position
            }
          : shape
      );
      
      const newDropZones = state.dropZones.map(zone => {
        if (matched && checkShapeMatch(shapeId, zone, state.shapes)) {
          return { ...zone, filled: true };
        }
        return zone;
      });
      
      // Check if level is complete
      const isLevelComplete = newScore === state.totalShapes;
      const isGameComplete = isLevelComplete && state.currentLevel === state.maxLevel;
      
      set({
        shapes: newShapes,
        dropZones: newDropZones,
        score: newScore,
        gamePhase: isGameComplete ? "success" : (isLevelComplete ? "levelComplete" : "playing")
      });
    },
    
    checkMatch: (shapeId: string, position: [number, number, number]) => {
      const state = get();
      const shape = state.shapes.find(s => s.id === shapeId);
      if (!shape) return false;
      
      // Check if position is near any matching drop zone
      for (const zone of state.dropZones) {
        if (zone.shapeType === shape.type && !zone.filled) {
          const distance = Math.sqrt(
            Math.pow(position[0] - zone.position[0], 2) + 
            Math.pow(position[1] - zone.position[1], 2)
          );
          
          if (distance < 1.5) {
            return true;
          }
        }
      }
      
      return false;
    }
  }))
);

// Subscribe to game phase changes to handle audio
useShapeGame.subscribe(
  (state) => state.gamePhase,
  (gamePhase) => {
    if (gamePhase === "playing") {
      // Start background music when game starts
      const audio = useShapeGame.getState();
      // Could add background music logic here
    }
  }
);
