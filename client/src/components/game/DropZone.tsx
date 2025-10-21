import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useShapeGame } from '../../lib/stores/useShapeGame';

interface DropZoneProps {
  zone: {
    id: string;
    shapeType: 'circle' | 'square' | 'triangle' | 'star';
    position: [number, number, number];
    color: string;
    filled: boolean;
  };
}

const DropZone: React.FC<DropZoneProps> = ({ zone }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const outlineRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  // Gentle pulsing animation for empty zones
  useFrame((state) => {
    if (meshRef.current && !zone.filled) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.05;
      meshRef.current.scale.set(scale, scale, 1);
    }
    
    if (outlineRef.current) {
      outlineRef.current.rotation.z = state.clock.elapsedTime * 0.5;
    }
  });

  // Create geometry based on shape type
  const renderGeometry = () => {
    switch (zone.shapeType) {
      case 'circle':
        return <circleGeometry args={[0.6, 32]} />;
      case 'square':
        return <planeGeometry args={[1.1, 1.1]} />;
      case 'triangle':
        return <coneGeometry args={[0.6, 1.1, 3]} />;
      case 'star':
        return <cylinderGeometry args={[0.25, 0.6, 0.2, 5]} />;
      default:
        return <boxGeometry args={[1.0, 1.0, 0.1]} />;
    }
  };

  return (
    <group position={zone.position}>
      {/* Drop zone outline */}
      <mesh
        ref={meshRef}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        {renderGeometry()}
        <meshBasicMaterial 
          color={zone.filled ? zone.color : '#ffffff'}
          transparent
          opacity={zone.filled ? 0.3 : 0.1}
        />
      </mesh>
      
      {/* Animated outline for empty zones */}
      {!zone.filled && (
        <mesh ref={outlineRef}>
          {renderGeometry()}
          <meshBasicMaterial 
            color={zone.color}
            transparent
            opacity={0.6}
            side={THREE.DoubleSide}
            wireframe
          />
        </mesh>
      )}
      
      {/* Success indicator when filled */}
      {zone.filled && (
        <mesh position={[0, 0, 0.1]}>
          <circleGeometry args={[1.2, 32]} />
          <meshBasicMaterial 
            color="#95E1D3"
            transparent
            opacity={0.4}
          />
        </mesh>
      )}
    </group>
  );
};

export default DropZone;
