// Performance settings saved in localStorage
const KEY = 'low-sun-perf';

export const PRESETS = {
  ultra:    { scale: 1.0,  upscale: true,  fps: 0,  shadowRes: 2048, fineShadows: true,  ao: true,  haze: true,  glow: true,  cloth: true,  grass: true,  dust: true,  rivals: 3, renderDist: 430 },
  balanced: { scale: 0.85, upscale: false, fps: 0,  shadowRes: 1024, fineShadows: true,  ao: true,  haze: true,  glow: true,  cloth: true,  grass: true,  dust: true,  rivals: 3, renderDist: 320 },
  fast:     { scale: 0.7,  upscale: false, fps: 60, shadowRes: 1024, fineShadows: false, ao: false, haze: true,  glow: false, cloth: false, grass: true,  dust: true,  rivals: 1, renderDist: 210 },
  potato:   { scale: 0.5,  upscale: false, fps: 30, shadowRes: 512,  fineShadows: false, ao: false, haze: false, glow: false, cloth: false, grass: false, dust: false, rivals: 0, renderDist: 110 },
};

const saved = (() => {
  try {
    const s = JSON.parse(localStorage.getItem(KEY)) || {};
    if (s.renderDist === undefined && typeof s.drawDist === 'number') {
      s.renderDist = Math.max(80, Math.min(430, Math.round(s.drawDist * 430)));
    }
    delete s.drawDist;
    return s;
  } catch (e) { return {}; }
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