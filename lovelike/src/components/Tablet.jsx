import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useVideoTexture } from '@react-three/drei';
import { RigidBody } from '@react-three/rapier';

export function Tablet({
  position,
  rotation,
  videoUrl,
  size, // [width, height, depth]
  isStatic = true,
}) {
  const meshRef = useRef();
  const videoRef = useRef();
  const hasTriedToPlay = useRef(false);

  // Video texture setup
  const videoTexture = useVideoTexture(videoUrl, {
    unsuspend: 'canplay',
    muted: true,
    loop: true,
    crossOrigin: 'anonymous',
    start: false, // Manual playback control
  });

  // Get actual video element reference
  useEffect(() => {
    const videoEl = videoTexture?.source?.data;
    if (!videoEl) return;

    videoRef.current = videoEl;

    const onPause = () => {
      if (!videoEl.ended) {
        videoEl.play().catch((e) => console.warn('Resume playback failed:', e));
      }
    };

    const onError = (e) => {
      console.error('Video error:', videoEl.error || e);
    };

    videoEl.addEventListener('pause', onPause);
    videoEl.addEventListener('error', onError);

    return () => {
      videoEl.removeEventListener('pause', onPause);
      videoEl.removeEventListener('error', onError);
    };
  }, [videoTexture]);

  // Try to play once when ready
  useFrame(() => {
    const video = videoRef.current;
    if (!video || hasTriedToPlay.current) return;

    if (video.readyState >= 2 && video.paused && !video.ended) {
      video.play().catch((e) => console.warn('Initial play failed:', e));
      hasTriedToPlay.current = true;
    }
  });

  // Reload video after WebGL context restore
  useEffect(() => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;

    const onContextRestored = () => {
      const video = videoRef.current;
      if (video) {
        console.log('Context restored, reloading video');
        video.load();
        video.play().catch((e) =>
          console.warn('Play failed after context restore:', e)
        );
      }
    };

    canvas.addEventListener('webglcontextrestored', onContextRestored);
    return () => {
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
    };
  }, []);

  return (
    <RigidBody type={isStatic ? 'fixed' : 'dynamic'} colliders="cuboid">
      <mesh
        ref={meshRef}
        position={position}
        rotation={rotation}
        castShadow
        receiveShadow
      >
        <boxGeometry args={size} />
        <meshBasicMaterial map={videoTexture} toneMapped={false} />
      </mesh>
    </RigidBody>
  );
}
