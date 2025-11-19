import { RigidBody } from "@react-three/rapier";
import { useRef } from 'react';

export function MagicWall({ position, size, color = "green", disableWrite = false }) {
  const materialRef = useRef();

  return (
    <RigidBody type="fixed" position={position} colliders="cuboid">
      <mesh>
        <boxGeometry args={size} />
        <meshBasicMaterial 
          ref={materialRef}
          color={color}
          transparent={true}
          opacity={disableWrite ? 0.3 : 0.7}
          depthWrite={!disableWrite}
        />
      </mesh>
    </RigidBody>
  );
}