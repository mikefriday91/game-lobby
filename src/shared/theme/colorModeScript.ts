export const COLOR_MODE_STORAGE_KEY = 'game-lobby:color-mode';

/**
 * Runs before first paint (inlined into <head>) so the correct palette is
 * applied before React hydrates. Kept dependency-free and tiny on purpose.
 */
export const colorModeScript = `(function () {
  var root = document.documentElement;
  try {
    var stored = JSON.parse(localStorage.getItem('${COLOR_MODE_STORAGE_KEY}'));
    var mode = stored === 'light' || stored === 'dark'
      ? stored
      : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    root.dataset.theme = mode;
  } catch (error) {
    root.dataset.theme = 'light';
  }
})();`;
