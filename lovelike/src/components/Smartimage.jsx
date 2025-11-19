import React, { useMemo } from 'react';
import { useTexture } from '@react-three/drei';
import { RigidBody } from '@react-three/rapier';

const SmartImage = ({
  imagePath = '/images/default.png',
  scale = [1, 1],
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  clone = false, // pas nécessaire ici, mais pour cohérence avec Staticmodels
  hasHitbox = false,
  fixed = true, // true = objet fixe, false = interactif (physique dynamique)
}) => {
  const texture = useTexture(imagePath);
  const geometryArgs = useMemo(() => scale, [scale]);

  const Plane = (
    <mesh
      position={position}
      rotation={rotation}
      scale={[1, 1, 1]}
      castShadow
      receiveShadow
    >
      <planeGeometry args={geometryArgs} />
      <meshBasicMaterial map={texture} transparent />
    </mesh>
  );

  if (hasHitbox) {
    return (
      <RigidBody
        colliders="cuboid"
        type={fixed ? 'fixed' : 'dynamic'}
      >
        {Plane}
      </RigidBody>
    );
  }

  return Plane;
};

export { SmartImage };
