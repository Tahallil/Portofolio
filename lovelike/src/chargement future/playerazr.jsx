import React, { useRef, useEffect, useMemo } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import { RigidBody } from '@react-three/rapier'; 

const Staticmodels = ({
  modelPath,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  clone = false, // Par défaut, pas de clone
  hasHitbox = false, // Ajout de la propriété pour activer ou non la hitbox
}) => {
  const { scene, animations } = useGLTF(modelPath);
  const clonedScene = useMemo(() => (clone ? scene.clone(true) : scene), [scene, clone]);
  const modelRef = useRef();
  const { actions } = useAnimations(animations, modelRef);

  useEffect(() => {
    if (modelPath) {
      useGLTF.preload(modelPath);
    }
  }, [modelPath]);

  useEffect(() => {
    if (actions) {
      actions[Object.keys(actions)[0]]?.play();
    }
  }, [actions]);
  

  return (
    <>
      {hasHitbox ? (
        <RigidBody colliders="trimesh" type="fixed">
          <primitive
            ref={modelRef}
            object={clonedScene}
            scale={scale}
            position={position}
            rotation={rotation}
            castShadow
            receiveShadow
          />
        </RigidBody>
      ) : (
        <primitive
          ref={modelRef}
          object={clonedScene}
          scale={scale}
          position={position}
          rotation={rotation}
          castShadow
          receiveShadow
        />
      )}
    </>
  );
};

export { Staticmodels };
