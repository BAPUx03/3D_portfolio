import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface GyroscopeCameraProps {
  normalizedX: number;
  normalizedY: number;
  enabled: boolean;
  intensity?: number;
}

const GyroscopeCamera = ({
  normalizedX,
  normalizedY,
  enabled,
  intensity = 0.5,
}: GyroscopeCameraProps) => {
  const { camera } = useThree();
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame(() => {
    if (!enabled) return;

    // Update target rotation based on gyroscope input
    targetRotation.current.x = normalizedY * intensity * 0.5;
    targetRotation.current.y = normalizedX * intensity * 0.8;

    // Smoothly interpolate camera rotation
    camera.rotation.x = THREE.MathUtils.lerp(
      camera.rotation.x,
      targetRotation.current.x,
      0.05
    );
    camera.rotation.y = THREE.MathUtils.lerp(
      camera.rotation.y,
      targetRotation.current.y,
      0.05
    );
  });

  return null;
};

export default GyroscopeCamera;
