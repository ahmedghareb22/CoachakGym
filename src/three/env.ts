import * as THREE from 'three';

export interface WebGLCapabilities {
  available: boolean;
  software: boolean;
}

let cachedCapabilities: WebGLCapabilities | null = null;

export function getWebGLCapabilities(): WebGLCapabilities {
  if (cachedCapabilities) {
    return cachedCapabilities;
  }
  if (typeof document === 'undefined') {
    return { available: false, software: false };
  }

  try {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;

    // Probe strict hardware-accelerated context first; returns null on software/virtual GPUs
    const hwGl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true });

    if (!hwGl) {
      cachedCapabilities = { available: false, software: true };
      return cachedCapabilities;
    }

    const ext = hwGl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : hwGl.RENDERER;
    const gpu = String(hwGl.getParameter(param) ?? '');
    const software = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);

    cachedCapabilities = { available: true, software };
    return cachedCapabilities;
  } catch {
    cachedCapabilities = { available: false, software: true };
    return cachedCapabilities;
  }
}

export function createKnurlTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    const step = 12;
    ctx.strokeStyle = '#d4d4d4';
    ctx.lineWidth = 2;
    for (let i = -size; i < size * 2; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + size, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(i + size, 0);
      ctx.lineTo(i, size);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 2);
  texture.colorSpace = THREE.NoColorSpace;
  texture.needsUpdate = true;
  return texture;
}
