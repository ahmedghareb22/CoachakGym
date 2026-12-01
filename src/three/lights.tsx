'use client';

interface StudioLightsProps {
  isDark: boolean;
}

export function StudioLights({ isDark }: StudioLightsProps) {
  return (
    <>
      <ambientLight intensity={isDark ? 0.55 : 0.75} />
      <hemisphereLight
        args={[isDark ? '#e4e4e7' : '#ffffff', isDark ? '#18181b' : '#d6d3cd', isDark ? 0.85 : 1.05]}
      />
      <directionalLight
        position={[5, 6, 5]}
        intensity={isDark ? 2.4 : 2.6}
        color="#fff7ed"
      />
      <directionalLight
        position={[-4, 3, 4]}
        intensity={isDark ? 1.1 : 1.2}
        color="#e4e4e7"
      />
      <directionalLight
        position={[-5, -2, -4]}
        intensity={isDark ? 1.35 : 0.85}
        color={isDark ? '#c6ff3d' : '#a3e635'}
      />
      <pointLight
        position={[0, 3, -3]}
        intensity={isDark ? 1.5 : 0.85}
        distance={14}
        color="#e4e4e7"
      />
    </>
  );
}
