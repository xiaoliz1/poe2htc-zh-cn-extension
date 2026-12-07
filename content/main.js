// Main entry point for POE2HTC Simplified Chinese Chrome Extension

(() => {
  'use strict';

  const NS = (globalThis.POE2HTC_ZH = globalThis.POE2HTC_ZH || {});

  const DEFAULT_SETTINGS = {
    mode: 'zh', // 'zh' | 'bilingual' | 'en'
    searchBridge: true,
    pasteBridge: true,
    floatingToggle: true,
  };

  let settings = { ...DEFAULT_SETTINGS };
  let pillEl = null;

  function loadSettings(cb) {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.get(DEFAULT_SETTINGS, (res) => {
        cb({ ...DEFAULT_SETTINGS, ...(res || {}) });
      });
    } else {
      cb({ ...DEFAULT_SETTINGS });
    }
  }

  function saveSettings(patch) {
    settings = { ...settings, ...patch };
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.set(patch);
    }
    applySettings();
  }

  function renderFloatingPill() {
    if (!settings.floatingToggle) {
      if (pillEl) pillEl.remove();
      pillEl = null;
      return;
    }

    if (!pillEl || !document.body.contains(pillEl)) {
      pillEl = document.createElement('div');
      pillEl.className = 'poe2htc-zh-floating-pill';
      pillEl.dataset.poe2htcZhUi = '1';
      pillEl.setAttribute('role', 'group');
      pillEl.setAttribute('aria-label', 'POE2HTC 语言切换');

      const modes = [
        { id: 'zh', label: '简中', title: '流放之路2 简体中文' },
        { id: 'bilingual', label: '双语', title: '中英对照（词缀与通货附带英文原名）' },
        { id: 'en', label: 'EN', title: '还原英文原版界面' },
      ];

      modes.forEach((m) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'poe2htc-zh-pill-btn';
        btn.dataset.mode = m.id;
        btn.textContent = m.label;
        btn.title = m.title;
        btn.addEventListener('click', () => {
          saveSettings({ mode: m.id });
        });
        pillEl.appendChild(btn);
      });

      document.body.appendChild(pillEl);
    }

    pillEl.querySelectorAll('.poe2htc-zh-pill-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.mode === settings.mode);
    });
  }

  function applySettings() {
    NS.TRANSLATOR.setMode(settings.mode);
    NS.SEARCH_BRIDGE.setEnabled(settings.searchBridge && settings.mode !== 'en');
    NS.PASTE_BRIDGE.setEnabled(settings.pasteBridge);
    renderFloatingPill();
  }

  function boot() {
    loadSettings((loaded) => {
      settings = loaded;
      NS.TRANSLATOR.init(settings.mode);
      NS.SEARCH_BRIDGE.init(settings.searchBridge && settings.mode !== 'en');
      NS.PASTE_BRIDGE.init(settings.pasteBridge);
      renderFloatingPill();
    });

    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'sync') return;
        let changed = false;
        for (const key of Object.keys(DEFAULT_SETTINGS)) {
          if (changes[key]) {
            settings[key] = changes[key].newValue;
            changed = true;
          }
        }
        if (changed) applySettings();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
