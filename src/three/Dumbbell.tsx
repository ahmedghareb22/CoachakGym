'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { createDumbbellMaterials } from './materials';
import { resolveDumbbellDock, type DumbbellMotionTarget } from './useDumbbellTimeline';

interface DumbbellProps {
  isDark: boolean;
  isMobile: boolean;
  targetRef: React.MutableRefObject<DumbbellMotionTarget>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  onRepTrigger: () => void;
}

const _raycaster = new THREE.Raycaster();
const _ndc = new THREE.Vector2();

function createBeveledPlateGeometry(
  radius: number,
  thickness: number,
  segments: number
): THREE.LatheGeometry {
  const halfT = thickness / 2;
  const bevel = Math.min(0.04, thickness * 0.25);
  const innerR = 0.085;
  const points = [
    new THREE.Vector2(innerR, -halfT),
    new THREE.Vector2(radius - bevel, -halfT),
    new THREE.Vector2(radius, -halfT + bevel),
    new THREE.Vector2(radius, halfT - bevel),
    new THREE.Vector2(radius - bevel, halfT),
    new THREE.Vector2(innerR, halfT),
  ];
  const geo = new THREE.LatheGeometry(points, segments);
  geo.rotateZ(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

export function Dumbbell({ isDark, isMobile, targetRef, pointerRef, onRepTrigger }: DumbbellProps) {
  const rootRef = useRef<THREE.Group>(null);
  const leftInnerRef = useRef<THREE.Group>(null);
  const leftOuterRef = useRef<THREE.Group>(null);
  const rightInnerRef = useRef<THREE.Group>(null);
  const rightOuterRef = useRef<THREE.Group>(null);
  const accentMatsRef = useRef<Array<THREE.MeshStandardMaterial | null>>([]);
  const repImpulseRef = useRef(0);

  const { camera, size } = useThree();
  const segments = isMobile ? 24 : 44;

  const materials = useMemo(() => createDumbbellMaterials(isDark), [isDark]);

  const geometries = useMemo(() => {
    const bar = new THREE.CylinderGeometry(0.068, 0.068, 1.92, segments);
    bar.rotateZ(Math.PI / 2);

    const grip = new THREE.CylinderGeometry(0.082, 0.082, 0.86, segments);
    grip.rotateZ(Math.PI / 2);

    const collar = new THREE.CylinderGeometry(0.145, 0.145, 0.075, segments);
    collar.rotateZ(Math.PI / 2);

    const accentRing = new THREE.TorusGeometry(0.148, 0.016, 12, segments);
    accentRing.rotateY(Math.PI / 2);

    const innerPlate = createBeveledPlateGeometry(0.46, 0.18, segments);
    const outerPlate = createBeveledPlateGeometry(0.39, 0.14, segments);

    const rimBand = new THREE.TorusGeometry(0.415, 0.014, 12, segments);
    rimBand.rotateY(Math.PI / 2);

    const endBolt = new THREE.CylinderGeometry(0.085, 0.085, 0.055, 6);
    endBolt.rotateZ(Math.PI / 2);

    return { bar, grip, collar, accentRing, innerPlate, outerPlate, rimBand, endBolt };
  }, [segments]);

  const disposeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (disposeTimerRef.current !== null) {
      window.clearTimeout(disposeTimerRef.current);
      disposeTimerRef.current = null;
    }

    return () => {
      const mats = materials;
      const geos = geometries;
      disposeTimerRef.current = window.setTimeout(() => {
        mats.dispose();
        Object.values(geos).forEach((g) => g.dispose());
      }, 60);
    };
  }, [materials, geometries]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const targetEl = event.target as HTMLElement | null;
      if (targetEl?.closest('a, button, input, select, textarea, [role="button"]')) {
        return;
      }
      if (!rootRef.current) return;
      _ndc.set(
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1
      );
      _raycaster.setFromCamera(_ndc, camera);
      const hits = _raycaster.intersectObject(rootRef.current, true);
      if (hits.length > 0) {
        repImpulseRef.current = 1;
        onRepTrigger();
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, [camera, onRepTrigger]);

  const landedForRef = useRef(0);

  useEffect(
    () => () => {
      delete document.body.dataset.dumbbellActive;
      delete document.body.dataset.dumbbellLanded;
    },
    []
  );

  useFrame((state, delta) => {
    const root = rootRef.current;
    if (!root) return;

    const dt = Math.min(delta, 0.05);
    const target = targetRef.current;
    const elapsed = state.clock.getElapsedTime();

    if (repImpulseRef.current > 0.001) {
      repImpulseRef.current = THREE.MathUtils.damp(repImpulseRef.current, 0, 6.5, dt);
    } else {
      repImpulseRef.current = 0;
    }

    const repCurl = Math.sin(repImpulseRef.current * Math.PI) * 0.42;
    const repSpin = repImpulseRef.current * Math.PI * 1.4;

    const idleFloatY = Math.sin(elapsed * 1.35) * 0.045;
    const pointerTiltY = pointerRef.current.x * 0.24;
    const pointerTiltX = -pointerRef.current.y * 0.16;

    let tx = target.x;
    let ty = target.y;
    let dockScale = target.scale;
    let landed = false;
    let hidden = false;
    const compact = isMobile || window.innerWidth < 1024;
    {
      const cam = camera as THREE.PerspectiveCamera;
      const halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.position.z;
      const dock = resolveDumbbellDock(
        halfH * (size.width / size.height),
        halfH,
        document.documentElement.dir === 'rtl',
        compact
      );
      tx = dock.x;
      ty = dock.y;
      dockScale = dock.scale;
      landed = dock.landed && !compact;
      hidden = dock.hidden;
    }

    // Landing: hold the pose for a beat, then hand over to the static image in the CTA section.
    landedForRef.current = hidden ? 1 : landed ? landedForRef.current + dt : 0;
    document.body.dataset.dumbbellActive = compact ? 'false' : 'true';
    document.body.dataset.dumbbellLanded = landedForRef.current > 0.6 ? 'true' : 'false';
    const handedOver = hidden || landedForRef.current > 0.9;

    root.position.x = THREE.MathUtils.damp(root.position.x, tx, 4, dt);
    root.position.y = THREE.MathUtils.damp(root.position.y, ty + idleFloatY + repCurl, 4, dt);
    root.position.z = THREE.MathUtils.damp(root.position.z, target.z, 5.5, dt);

    root.rotation.x = THREE.MathUtils.damp(
      root.rotation.x,
      landed ? 0.06 : target.rx + pointerTiltX + Math.sin(elapsed * 0.7) * 0.05,
      5,
      dt
    );
    root.rotation.y = THREE.MathUtils.damp(
      root.rotation.y,
      landed ? 0 : target.ry + pointerTiltY + Math.sin(elapsed * 0.45) * 0.3 + repSpin,
      5,
      dt
    );
    root.rotation.z = THREE.MathUtils.damp(root.rotation.z, landed ? 0 : target.rz, 5, dt);

    const nextScale = THREE.MathUtils.damp(
      root.scale.x,
      handedOver ? 0.001 : dockScale,
      handedOver ? 9 : 4,
      dt
    );
    root.scale.setScalar(nextScale);

    const ex = target.explode;
    if (
      leftInnerRef.current &&
      leftOuterRef.current &&
      rightInnerRef.current &&
      rightOuterRef.current
    ) {
      leftInnerRef.current.position.x = THREE.MathUtils.damp(
        leftInnerRef.current.position.x,
        -0.56 - ex * 0.1,
        6,
        dt
      );
      leftOuterRef.current.position.x = THREE.MathUtils.damp(
        leftOuterRef.current.position.x,
        -0.75 - ex * 0.14,
        6,
        dt
      );
      rightInnerRef.current.position.x = THREE.MathUtils.damp(
        rightInnerRef.current.position.x,
        0.56 + ex * 0.1,
        6,
        dt
      );
      rightOuterRef.current.position.x = THREE.MathUtils.damp(
        rightOuterRef.current.position.x,
        0.75 + ex * 0.14,
        6,
        dt
      );
    }

    const glowTarget = target.dockedAtCta ? 1.1 : isDark ? 0.38 : 0.16;
    const nextGlow = glowTarget + repImpulseRef.current * 0.9;
    accentMatsRef.current.forEach((mat) => {
      if (mat) {
        mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity, nextGlow, 6, dt);
      }
    });
  });

  const accentColor = isDark ? '#c6ff3d' : '#84cc16';
  const accentEmissive = isDark ? '#4d7c0f' : '#3f6212';

  return (
    <group ref={rootRef}>
      <mesh geometry={geometries.bar} material={materials.chromeBar} />
      <mesh geometry={geometries.grip} material={materials.knurledGrip} />

      <mesh position={[-0.44, 0, 0]} geometry={geometries.collar} material={materials.chamferRim} />
      <mesh position={[0.44, 0, 0]} geometry={geometries.collar} material={materials.chamferRim} />

      <mesh position={[-0.44, 0, 0]} geometry={geometries.accentRing}>
        <meshStandardMaterial
          ref={(el) => {
            accentMatsRef.current[0] = el;
          }}
          color={accentColor}
          emissive={accentEmissive}
          emissiveIntensity={isDark ? 0.38 : 0.16}
          metalness={0.72}
          roughness={0.24}
        />
      </mesh>
      <mesh position={[0.44, 0, 0]} geometry={geometries.accentRing}>
        <meshStandardMaterial
          ref={(el) => {
            accentMatsRef.current[1] = el;
          }}
          color={accentColor}
          emissive={accentEmissive}
          emissiveIntensity={isDark ? 0.38 : 0.16}
          metalness={0.72}
          roughness={0.24}
        />
      </mesh>

      <group ref={leftInnerRef} position={[-0.56, 0, 0]}>
        <mesh geometry={geometries.innerPlate} material={materials.urethanePlate} />
        <mesh
          position={[-0.08, 0, 0]}
          geometry={geometries.rimBand}
          material={materials.chamferRim}
        />
      </group>

      <group ref={leftOuterRef} position={[-0.75, 0, 0]}>
        <mesh geometry={geometries.outerPlate} material={materials.urethanePlate} />
        <mesh position={[-0.072, 0, 0]} geometry={geometries.accentRing}>
          <meshStandardMaterial
            ref={(el) => {
              accentMatsRef.current[2] = el;
            }}
            color={accentColor}
            emissive={accentEmissive}
            emissiveIntensity={isDark ? 0.38 : 0.16}
            metalness={0.72}
            roughness={0.24}
          />
        </mesh>
        <mesh position={[-0.1, 0, 0]} geometry={geometries.endBolt} material={materials.endBolt} />
      </group>

      <group ref={rightInnerRef} position={[0.56, 0, 0]}>
        <mesh geometry={geometries.innerPlate} material={materials.urethanePlate} />
        <mesh
          position={[0.08, 0, 0]}
          geometry={geometries.rimBand}
          material={materials.chamferRim}
        />
      </group>

      <group ref={rightOuterRef} position={[0.75, 0, 0]}>
        <mesh geometry={geometries.outerPlate} material={materials.urethanePlate} />
        <mesh position={[0.072, 0, 0]} geometry={geometries.accentRing}>
          <meshStandardMaterial
            ref={(el) => {
              accentMatsRef.current[3] = el;
            }}
            color={accentColor}
            emissive={accentEmissive}
            emissiveIntensity={isDark ? 0.38 : 0.16}
            metalness={0.72}
            roughness={0.24}
          />
        </mesh>
        <mesh position={[0.1, 0, 0]} geometry={geometries.endBolt} material={materials.endBolt} />
      </group>
    </group>
  );
}
