import React, { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useShapeGame } from '../../lib/stores/useShapeGame';
import { useAudio } from '../../lib/stores/useAudio';

// German shape names for educational purposes
const GERMAN_SHAPES: Record<string, string> = {
  circle: 'Kreis',
  square: 'Quadrat',
  triangle: 'Dreieck',
  star: 'Stern'
};

interface ShapeProps {
  shape: {
    id: string;
    type: 'circle' | 'square' | 'triangle' | 'star';
    position: [number, number, number];
    color: string;
    matched: boolean;
    dragging: boolean;
  };
}

const Shape: React.FC<ShapeProps> = ({ shape }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const { camera, raycaster, gl } = useThree();
  const { dragShape, dropShape, checkMatch } = useShapeGame();
  const { playHit, speakGerman } = useAudio();

  // Animate the shape
  useFrame((state) => {
    if (meshRef.current && !shape.dragging) {
      // Gentle floating animation
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime + shape.id.length) * 0.1;
      meshRef.current.position.y = shape.position[1] + Math.sin(state.clock.elapsedTime * 2 + shape.id.length) * 0.05;
    }
  });

  const handlePointerDown = (event: any) => {
    event.stopPropagation();
    if (!shape.matched) {
      dragShape(shape.id);
      playHit();
      gl.domElement.style.cursor = 'grabbing';
    }
  };

  const handlePointerMove = (event: any) => {
    if (shape.dragging) {
      event.stopPropagation();
      
      // Convert mouse position to world coordinates
      const rect = gl.domElement.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      
      const vector = new THREE.Vector3(x, y, 0.5);
      vector.unproject(camera);
      
      const dir = vector.sub(camera.position).normalize();
      const distance = -camera.position.z / dir.z;
      const pos = camera.position.clone().add(dir.multiplyScalar(distance));
      
      if (meshRef.current) {
        meshRef.current.position.x = pos.x;
        meshRef.current.position.y = pos.y;
      }
    }
  };

  const handlePointerUp = (event: any) => {
    if (shape.dragging) {
      event.stopPropagation();
      const finalPosition = meshRef.current?.position;
      if (finalPosition) {
        const matched = checkMatch(shape.id, [finalPosition.x, finalPosition.y, finalPosition.z]);
        dropShape(shape.id, [finalPosition.x, finalPosition.y, finalPosition.z], matched);
        
        // Speak German shape name when matched
        if (matched) {
          const germanName = GERMAN_SHAPES[shape.type];
          speakGerman(`Super! ${germanName}!`);
        }
      }
      gl.domElement.style.cursor = 'auto';
    }
  };

  // Create geometry based on shape type
  const renderGeometry = () => {
    switch (shape.type) {
      case 'circle':
        return <circleGeometry args={[0.5, 32]} />;
      case 'square':
        return <planeGeometry args={[1.0, 1.0]} />;
      case 'triangle':
        return <coneGeometry args={[0.5, 1.0, 3]} />;
      case 'star':
        return <cylinderGeometry args={[0.2, 0.5, 0.2, 5]} />;
      default:
        return <boxGeometry args={[0.8, 0.8, 0.2]} />;
    }
  };

  return (
    <mesh
      ref={meshRef}
      position={shape.position}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      scale={hovered ? 1.1 : 1}
      visible={!shape.matched}
    >
      {renderGeometry()}
      <meshStandardMaterial 
        color={shape.color}
        transparent
        opacity={shape.dragging ? 0.8 : 1}
        emissive={hovered ? shape.color : '#000000'}
        emissiveIntensity={hovered ? 0.2 : 0}
      />
    </mesh>
  );
};

export default Shape;
