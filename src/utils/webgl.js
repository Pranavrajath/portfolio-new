export function hasWebGL() {
  if (new URLSearchParams(window.location.search).has('nowebgl')) return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function getQualityTier() {
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  if (coarse || window.innerWidth < 768 || (navigator.deviceMemory ?? 8) <= 4) return 'low';
  if ((navigator.hardwareConcurrency ?? 4) <= 8) return 'medium';
  return 'high';
}
