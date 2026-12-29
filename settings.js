// Performance settings saved in localStorage
const KEY = 'low-sun-perf';

export const PRESETS = {
  ultra:    { scale: 1.0,  upscale: true,  fps: 0,  shadowRes: 2048, fineShadows: true,  ao: true,  haze: true,  glow: true,  cloth: true,  grass: true,  dust: true,  rivals: 3, drawDist: 1.0 },
  balanced: { scale: 0.85, upscale: false, fps: 0,  shadowRes: 1024, fineShadows: true,  ao: true,  haze: true,  glow: true,  cloth: true,  grass: true,  dust: true,  rivals: 3, drawDist: 0.85 },
  fast:     { scale: 0.7,  upscale: false, fps: 60, shadowRes: 1024, fineShadows: false, ao: false, haze: true,  glow: false, cloth: false, grass: true,  dust: true,  rivals: 1, drawDist: 0.65 },
  potato:   { scale: 0.5,  upscale: false, fps: 30, shadowRes: 512,  fineShadows: false, ao: false, haze: false, glow: false, cloth: false, grass: false, dust: false, rivals: 0, drawDist: 0.45 },
};

const saved = (() => {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
  catch (e) { return {}; }
})();

export const settings = { ...PRESETS.ultra, ...saved };

const listeners = new Set();
export const onSettings = fn => (listeners.add(fn), () => listeners.delete(fn));

export function updateSettings(patch) {
  Object.assign(settings, patch);
  try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch (e) {}
  for (const fn of listeners) fn(settings);
}

export function applyPreset(name) {
  if (PRESETS[name]) updateSettings(PRESETS[name]);
}
