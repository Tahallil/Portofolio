import React, { useRef, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useGLTF, useAnimations } from '@react-three/drei';
import { RigidBody } from '@react-three/rapier';
import { useGraph, useThree } from '@react-three/fiber';

const Staticmodels = ({
  modelPath,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  clone = false,
  hasHitbox = false,
}) => {
  const group = useRef();
  const { gl } = useThree();

  const { scene, animations } = useGLTF(modelPath);
  const { nodes, materials } = useGraph(scene);
  const materialStates = useRef(new Map());

  // Clone & optimize scene
  const clonedScene = useMemo(() => {
    const target = clone ? scene.clone(true) : scene;

    if (clone) {
      target.traverse((node) => {
        if (node.isMesh) {
          const material = node.material.clone();

          materialStates.current.set(material.uuid, {
            color: material.color?.getHex() ?? null,
            map: material.map,
            normalMap: material.normalMap,
            roughnessMap: material.roughnessMap,
            metalnessMap: material.metalnessMap,
            emissiveMap: material.emissiveMap,
            aoMap: material.aoMap,
          });

          material.needsUpdate = true;
          material.fog = false;
          material.toneMapped = false;

          node.castShadow = true;
          node.receiveShadow = true;
          node.material = material;
        }
      });
    }

    return target;
  }, [scene, clone]);

  const { actions } = useAnimations(animations, group);

  // Play animation infinitely
  useEffect(() => {
    useGLTF.preload(modelPath);

    if (actions && Object.keys(actions).length > 0) {
      Object.values(actions).forEach((action) => {
        action.setLoop(THREE.LoopRepeat, Infinity); // boucle infinie
        action.play(); // joue l'animation
      });
    }

    return () => {
      materialStates.current.clear();
      group.current = null;
      // NOTE : pas de stop() ici, sinon ça stoppe les anims
    };
  }, [modelPath, actions]);

  // Matrix optimization for static meshes (if no hitbox)
  useEffect(() => {
    if (!hasHitbox) {
      clonedScene.traverse((node) => {
        if (node.isMesh) {
          node.matrixAutoUpdate = false;
          node.updateMatrix();
        }
      });
    }
  }, [clonedScene, hasHitbox]);

  // WebGL context loss/resume
  useEffect(() => {
    const canvas = gl.domElement;

    const handleContextLoss = (event) => {
      event.preventDefault();
      clonedScene.traverse((node) => {
        if (node.isMesh && node.material) {
          const material = node.material;
          materialStates.current.set(material.uuid, {
            color: material.color?.getHex() ?? null,
            map: material.map,
            normalMap: material.normalMap,
            roughnessMap: material.roughnessMap,
            metalnessMap: material.metalnessMap,
            emissiveMap: material.emissiveMap,
            aoMap: material.aoMap,
          });
        }
      });
    };

    const handleContextRestored = () => {
      clonedScene.traverse((node) => {
        if (node.isMesh && node.material) {
          const material = node.material;
          const saved = materialStates.current.get(material.uuid);
          if (saved) {
            if (saved.color !== null) material.color.setHex(saved.color);
            material.map = saved.map;
            material.normalMap = saved.normalMap;
            material.roughnessMap = saved.roughnessMap;
            material.metalnessMap = saved.metalnessMap;
            material.emissiveMap = saved.emissiveMap;
            material.aoMap = saved.aoMap;
            material.needsUpdate = true;
          }
        }
      });
    };

    canvas.addEventListener('webglcontextlost', handleContextLoss);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    return () => {
      canvas.removeEventListener('webglcontextlost', handleContextLoss);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
    };
  }, [gl, clonedScene]);

  const ModelContent = useMemo(() => (
    <primitive
      ref={group}
      object={clonedScene}
      scale={scale}
      position={position}
      rotation={rotation}
      dispose={null}
    />
  ), [clonedScene, scale, position, rotation]);

  return hasHitbox ? (
    <RigidBody colliders="trimesh" type="fixed">
      {ModelContent}
    </RigidBody>
  ) : ModelContent;
};

export { Staticmodels };
