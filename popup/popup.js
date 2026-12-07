// Popup script for POE2HTC Simplified Chinese Extension

(() => {
  'use strict';

  const DEFAULT_SETTINGS = {
    mode: 'zh',
    searchBridge: true,
    pasteBridge: true,
    floatingToggle: true,
  };

  const modeBtns = Array.from(document.querySelectorAll('.mode-btn'));
  const optSearch = document.getElementById('opt-search');
  const optPaste = document.getElementById('opt-paste');
  const optPill = document.getElementById('opt-pill');

  function render(state) {
    modeBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.mode === state.mode);
    });
    optSearch.checked = Boolean(state.searchBridge);
    optPaste.checked = Boolean(state.pasteBridge);
    optPill.checked = Boolean(state.floatingToggle);
  }

  function update(patch) {
    chrome.storage.sync.set(patch);
  }

  chrome.storage.sync.get(DEFAULT_SETTINGS, (res) => {
    render({ ...DEFAULT_SETTINGS, ...(res || {}) });
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      modeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      update({ mode });
    });
  });

  optSearch.addEventListener('change', () => update({ searchBridge: optSearch.checked }));
  optPaste.addEventListener('change', () => update({ pasteBridge: optPaste.checked }));
  optPill.addEventListener('change', () => update({ floatingToggle: optPill.checked }));
})();
