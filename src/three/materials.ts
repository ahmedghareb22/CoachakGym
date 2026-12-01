import * as THREE from 'three';
import { createKnurlTexture } from './env';

export interface DumbbellMaterialSet {
  chromeBar: THREE.MeshStandardMaterial;
  knurledGrip: THREE.MeshStandardMaterial;
  urethanePlate: THREE.MeshStandardMaterial;
  chamferRim: THREE.MeshStandardMaterial;
  accentRing: THREE.MeshStandardMaterial;
  endBolt: THREE.MeshStandardMaterial;
  dispose: () => void;
}

export function createDumbbellMaterials(isDark: boolean): DumbbellMaterialSet {
  const knurlMap = createKnurlTexture();

  const chromeBar = new THREE.MeshStandardMaterial({
    color: isDark ? 0xe4e4e7 : 0xc4c4cc,
    metalness: 0.72,
    roughness: 0.22,
  });

  const knurledGrip = new THREE.MeshStandardMaterial({
    color: isDark ? 0xa1a1aa : 0x71717a,
    metalness: 0.65,
    roughness: 0.42,
    bumpMap: knurlMap,
    bumpScale: 0.035,
  });

  const urethanePlate = new THREE.MeshStandardMaterial({
    color: isDark ? 0x222227 : 0x27272a,
    metalness: 0.22,
    roughness: 0.68,
  });

  const chamferRim = new THREE.MeshStandardMaterial({
    color: isDark ? 0x3a3a42 : 0x3f3f46,
    metalness: 0.45,
    roughness: 0.44,
  });

  const accentRing = new THREE.MeshStandardMaterial({
    color: isDark ? 0xc6ff3d : 0x84cc16,
    emissive: isDark ? 0x4d7c0f : 0x3f6212,
    emissiveIntensity: isDark ? 0.38 : 0.16,
    metalness: 0.55,
    roughness: 0.26,
  });

  const endBolt = new THREE.MeshStandardMaterial({
    color: 0x71717a,
    metalness: 0.7,
    roughness: 0.3,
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
