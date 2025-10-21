import { useRef } from 'react';
import * as THREE from 'three';
import { extend } from '@react-three/fiber';
import Shape from './Shape';
import DropZone from './DropZone';
import { useShapeGame } from '../../lib/stores/useShapeGame';

// Extend Three.js with custom materials if needed
extend({ 
  AmbientLight: THREE.AmbientLight,
  DirectionalLight: THREE.DirectionalLight 
});

const GameCanvas: React.FC = () => {
  const { shapes, dropZones } = useShapeGame();

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={0.8} 
        castShadow={false}
      />
      
      {/* Background color */}
      <color attach="background" args={["transparent"]} />

      {/* Render shapes */}
      {shapes.map((shape) => (
        <Shape 
          key={shape.id} 
          shape={shape}
        />
      ))}

      {/* Render drop zones */}
      {dropZones.map((zone) => (
        <DropZone 
          key={zone.id} 
          zone={zone}
        />
      ))}
    </>
  );
};

export default GameCanvas;
