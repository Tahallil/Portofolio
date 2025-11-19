import { useThree, useFrame } from "@react-three/fiber";
import { useRef, useEffect } from "react";
import { RigidBody } from "@react-three/rapier";

export function Player() {
  const { camera, gl } = useThree();

  const ref = useRef();
  const rotation = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleClick = () => {
      gl.domElement.requestPointerLock();
    };
    gl.domElement.addEventListener("click", handleClick);
    return () => gl.domElement.removeEventListener("click", handleClick);
  }, [gl]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (document.pointerLockElement === gl.domElement) {
        rotation.current.y -= e.movementX * 0.002;
        rotation.current.x -= e.movementY * 0.002;
        rotation.current.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, rotation.current.x));
       
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, [gl]);

  useFrame(() => {
    const body = ref.current;
    if (body) {
      const position = body.translation();
      const rot = rotation.current;

      // Position camera at player's head height
      const eyeHeight = 12; // Adjust this value to change the camera height
      const camX = position.x;
      const camY = position.y + eyeHeight;
      const camZ = position.z;

      camera.position.set(camX, camY, camZ);
      
      
      // Calculate look direction using rotation
      const lookX = camX - Math.sin(rot.y) * Math.cos(rot.x);
      const lookY = camY + Math.sin(rot.x);
      const lookZ = camZ - Math.cos(rot.y) * Math.cos(rot.x);
      
      camera.lookAt(lookX, lookY, lookZ);
    }
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      const body = ref.current;
      if (!body) return;

      const angle = rotation.current.y;
      const speed = 40;

      // Forward direction now matches camera direction
      const forward = { x: -Math.sin(angle), z: -Math.cos(angle) };
      const right = { x: Math.cos(angle), z: -Math.sin(angle) };

      let velocity = { x: 0, y: 0, z: 0 };

      switch (e.key) {
        case "z":
        case "w":
          velocity.x += forward.x * speed;
          velocity.z += forward.z * speed;
          break;
        case "s":
          velocity.x -= forward.x * speed;
          velocity.z -= forward.z * speed;
          break;
        case "q":
        case "a":
          velocity.x -= right.x * speed;
          velocity.z -= right.z * speed;
          break;
        case "d":
          velocity.x += right.x * speed;
          velocity.z += right.z * speed;
          break;
      }

      body.setLinvel(velocity, true);
    };

    const handleKeyUp = () => {
      const body = ref.current;
      if (!body) return;
      body.setLinvel({ x: 0, y: 0, z: 0 }, true);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  return (
    <RigidBody ref={ref} mass={1} colliders="trimesh" position={[0, 10, 0]}>
      <mesh castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="orange" />
      </mesh>
    </RigidBody>
  );
}