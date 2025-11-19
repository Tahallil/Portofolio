import { useFrame } from "@react-three/fiber";
import { useProgress, Html } from "@react-three/drei";
import React, { useRef } from "react";

const LoadingScreen = () => {
  const { progress, active } = useProgress();
  const cubeRef = useRef();

  useFrame((state) => {
    if (cubeRef.current) {
      cubeRef.current.rotation.y += 0.01;
      cubeRef.current.rotation.x += 0.01;
      cubeRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2;
    }
  });

  if (!active) return null;
  
  return (
    <>
      <color attach="background" args={['#000']} />
      <ambientLight intensity={1} />
      <pointLight position={[10, 10, 10]} intensity={2} />
      <spotLight position={[0, 10, 0]} intensity={2} />
      
      <group position={[0, 0, 0]}>
        <mesh ref={cubeRef} scale={0.5}>
          <boxGeometry />
          <meshStandardMaterial 
            color="hotpink" 
            metalness={0.8} 
            roughness={0.2}
            emissive="hotpink"
            emissiveIntensity={0.2}
          />
        </mesh>
        
        <Html center position={[0, -1, 0]}>
          <div style={{ 
            color: 'white', 
            fontSize: '24px',
            fontWeight: 'bold',
            fontFamily: 'monospace',
            textShadow: '0 0 10px rgba(255,255,255,0.5)'
          }}>
            Loading {Math.floor(progress)}%
          </div>
        </Html>
      </group>
    </>
  );
};

export default LoadingScreen;