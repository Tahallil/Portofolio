import React, { useRef, useEffect } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';

const Tube = ({ modelPath, scale = 1, position = [0, 0, 0], rotation = [0, 0, 0] }) => {
  const { scene, animations } = useGLTF(modelPath);  // Charge le modèle
  const { actions } = useAnimations(animations, scene);  // Accède aux animations
  const modelRef = useRef();

  useEffect(() => {
    if (modelPath) {
      useGLTF.preload(modelPath);
    }
  }, [modelPath]);
  
  useEffect(() => {
    // Si des animations existent, joue la première animation
    if (actions) {
      actions[Object.keys(actions)[0]]?.play();  // Joue la première animation
    }
  }, [actions]);


  return (
    <primitive
      ref={modelRef}
      object={scene}
      scale={scale}
      position={position}
      rotation={rotation}
      castShadow
      receiveShadow
    />
  );
};

export { Tube };
