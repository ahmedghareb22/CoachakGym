import * as THREE from 'three';
import { createKnurlTexture } from './env';

export interface DumbbellMaterialSet {
  chromeBar: THREE.MeshPhysicalMaterial;
  knurledGrip: THREE.MeshStandardMaterial;
  urethanePlate: THREE.MeshStandardMaterial;
  chamferRim: THREE.MeshStandardMaterial;
  accentRing: THREE.MeshStandardMaterial;
  endBolt: THREE.MeshStandardMaterial;
  dispose: () => void;
}

export function createDumbbellMaterials(isDark: boolean): DumbbellMaterialSet {
  const knurlMap = createKnurlTexture();

  const chromeBar = new THREE.MeshPhysicalMaterial({
    color: isDark ? 0xd4d4d8 : 0xb4b4bc,
    metalness: 0.94,
    roughness: 0.16,
    clearcoat: 0.4,
    clearcoatRoughness: 0.15,
  });

  const knurledGrip = new THREE.MeshStandardMaterial({
    color: isDark ? 0x9ca3af : 0x71717a,
    metalness: 0.88,
    roughness: 0.42,
    bumpMap: knurlMap,
    bumpScale: 0.035,
  });

  const urethanePlate = new THREE.MeshStandardMaterial({
    color: isDark ? 0x18181b : 0x27272a,
    metalness: 0.18,
    roughness: 0.78,
  });

  const chamferRim = new THREE.MeshStandardMaterial({
    color: isDark ? 0x2e2e34 : 0x3f3f46,
    metalness: 0.42,
    roughness: 0.48,
  });

  const accentRing = new THREE.MeshStandardMaterial({
    color: isDark ? 0xc6ff3d : 0x84cc16,
    emissive: isDark ? 0x4d7c0f : 0x3f6212,
    emissiveIntensity: isDark ? 0.38 : 0.16,
    metalness: 0.72,
    roughness: 0.24,
  });

  const endBolt = new THREE.MeshStandardMaterial({
    color: 0x52525b,
    metalness: 0.9,
    roughness: 0.28,
  });

  return {
    chromeBar,
    knurledGrip,
    urethanePlate,
    chamferRim,
    accentRing,
    endBolt,
    dispose: () => {
      knurlMap.dispose();
      chromeBar.dispose();
      knurledGrip.dispose();
      urethanePlate.dispose();
      chamferRim.dispose();
      accentRing.dispose();
      endBolt.dispose();
    },
  };
}
