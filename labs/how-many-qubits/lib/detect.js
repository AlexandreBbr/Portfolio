function readWebglRenderer() {
  try {
    const gl = document.createElement("canvas").getContext("webgl");
    if (!gl) return null;
    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = gl.getParameter(debugInfo ? debugInfo.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return renderer || null;
  } catch {
    return null;
  }
}

// Chromium wraps the GPU name: "ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 (0x2504) Direct3D11 ...)".
function cleanGpuName(renderer) {
  if (!renderer) return null;
  const angle = renderer.match(/ANGLE \([^,]+,\s*([^,]+?)(?:\s*\(0x[0-9a-f]+\))?(?:\s+Direct3D|\s+OpenGL|\s+Metal|,|\))/i);
  return (angle ? angle[1] : renderer).trim();
}

async function readWebgpu() {
  if (!navigator.gpu) return { supported: false };
  try {
    const adapter = await navigator.gpu.requestAdapter();
    if (!adapter) return { supported: false };
    const info = adapter.info ?? (await adapter.requestAdapterInfo?.());
    return {
      supported: true,
      vendor: info?.vendor || null,
      architecture: info?.architecture || null,
      maxBufferBytes: adapter.limits.maxBufferSize,
    };
  } catch {
    return { supported: false };
  }
}

export async function detectHardware() {
  const isMobile = navigator.userAgentData?.mobile ?? /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
  return {
    threads: navigator.hardwareConcurrency || null,
    deviceMemoryGb: navigator.deviceMemory || null,
    heapLimitBytes: performance.memory?.jsHeapSizeLimit || null,
    gpuName: cleanGpuName(readWebglRenderer()),
    webgpu: await readWebgpu(),
    isMobile,
  };
}

// navigator.deviceMemory is rounded and capped: 8 GB in older browsers, 32 GB in recent Chromium.
const DEVICE_MEMORY_CAPS_GB = [8, 32];

export const isDeviceMemoryCapped = (hardware) => DEVICE_MEMORY_CAPS_GB.includes(hardware.deviceMemoryGb);

export function guessRamGb(hardware) {
  const reported = hardware.deviceMemoryGb;
  if (!reported) return hardware.isMobile ? 6 : 16;
  if (reported === 8 && !hardware.isMobile) return 16;
  return reported;
}
