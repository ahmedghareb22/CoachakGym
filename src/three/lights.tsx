'use client';

import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { attachStudioEnvironment } from './env';

interface StudioLightsProps {
  isDark: boolean;
}

export function StudioLights({ isDark }: StudioLightsProps) {
  const { gl, scene } = useThree();

  useEffect(() => {
    return attachStudioEnvironment(gl, scene, isDark);
  }, [gl, scene, isDark]);

  return (
    <>
      <hemisphereLight
        args={[isDark ? '#dbeafe' : '#ffffff', isDark ? '#18181b' : '#d6d3cd', isDark ? 0.55 : 0.8]}
      />
      <directionalLight
        position={[5, 6, 5]}
        intensity={isDark ? 1.8 : 2.1}
        color="#fff7ed"
      />
      <directionalLight
        position={[-5, -2, -4]}
        intensity={isDark ? 1.15 : 0.75}
        color={isDark ? '#c6ff3d' : '#a3e635'}
      />
      <pointLight
        position={[0, 3, -3]}
        intensity={isDark ? 1.2 : 0.6}
        distance={14}
        color="#e4e4e7"
      />
    </>
  );
}
