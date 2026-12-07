// Chinese Modifier Search Bridge for poe2htc.com
// Allows players to type Chinese keywords (e.g. "法术等级", "攻速", "火抗", "精魂", "仪式")
// into POE2HTC's modifier search boxes and instantly apply the matching English filter to React.

(() => {
  'use strict';

  const NS = (globalThis.POE2HTC_ZH = globalThis.POE2HTC_ZH || {});

  let enabled = true;
  let activeInput = null;
  let dropdownEl = null;
  let currentMatches = [];
  let selectedIdx = 0;

  const HAS_CJK = /[\u4e00-\u9fff]/;

  function setReactInputValue(input, value) {
    const proto = input.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const descriptor = Object.getOwnPropertyDescriptor(proto, 'value');
    if (descriptor && descriptor.set) {
      descriptor.set.call(input, value);
    } else {
      input.value = value;
    }
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function isModSearchInput(el) {
    if (!el || el.tagName !== 'INPUT') return false;
    if (el.type && el.type !== 'text' && el.type !== 'search' && el.type !== '') return false;
    if (el.id === 'lab-mod-search') return true;
    const origPlaceholder = NS.TRANSLATOR
      ? (NS.TRANSLATOR.getOriginalAttr(el, 'placeholder') || '')
      : (el.getAttribute('placeholder') || '');
    return /^Search (?:tablet )?modifiers/i.test(origPlaceholder);
  }

  function queryMatches(rawQuery) {
    const q = rawQuery.trim();
    if (!q || !HAS_CJK.test(q)) return [];

    const results = [];
    const seenEn = new Set();

    // 1. Check high-priority curated Chinese keyword shortcuts (rank exact/longer key matches first)
    const aliases = NS.TERMS.SEARCH_ALIASES || [];
    const scoredAliases = [];
    for (let i = 0; i < aliases.length; i++) {
      const a = aliases[i];
      let score = 0;
      for (const k of a.keys) {
        if (k === q) score = Math.max(score, 100 + k.length);
        else if (k.includes(q)) score = Math.max(score, 50 + q.length);
        else if (q.includes(k)) score = Math.max(score, 20 + k.length);
      }
      if (score === 0 && a.zh.includes(q)) score = 30 + q.length;
      if (score > 0) scoredAliases.push({ a, score });
    }
    scoredAliases.sort((x, y) => y.score - x.score);
    for (const { a } of scoredAliases) {
      if (!seenEn.has(a.en)) {
        seenEn.add(a.en);
        results.push({ zh: a.zh, en: a.en, badge: '常用词' });
      }
    }

    // 2. Search all 399 exact PoE2 mod templates
    const templates = NS.MODS.MOD_TEMPLATES || {};
    const terms = q.split(/\s+/).filter(Boolean);
    for (const [enTpl, zhTpl] of Object.entries(templates)) {
      if (terms.every((t) => zhTpl.includes(t))) {
        // Build a clean English filter fragment that matches the site's substring filter
        // Strip leading "#% ", "+# ", "+#% " so it matches both `#` templates and resolved values
        const cleanEn = enTpl
          .replace(/^[+]?#%?\s+/, '')
          .replace(/#\s+to\s+#\s+/, '')
          .replace(/\s+#%?\s+/g, ' ')
          .trim();
        const searchKey = cleanEn.includes('#') ? cleanEn.split('#')[0].trim() : cleanEn;
        if (searchKey && !seenEn.has(searchKey)) {
          seenEn.add(searchKey);
          results.push({ zh: zhTpl, en: searchKey, badge: '词缀' });
        }
      }
      if (results.length >= 12) break;
    }

    return results.slice(0, 12);
  }

  function ensureDropdown() {
    if (dropdownEl && document.body.contains(dropdownEl)) return dropdownEl;
    dropdownEl = document.createElement('div');
    dropdownEl.className = 'poe2htc-zh-search-dropdown';
    dropdownEl.dataset.poe2htcZhUi = '1';
    dropdownEl.style.display = 'none';
    document.body.appendChild(dropdownEl);
    return dropdownEl;
  }

  function hideDropdown() {
    if (dropdownEl) dropdownEl.style.display = 'none';
    currentMatches = [];
    selectedIdx = 0;
  }

  function positionDropdown(input) {
    const box = ensureDropdown();
    const rect = input.getBoundingClientRect();
    box.style.left = `${rect.left + window.scrollX}px`;
    box.style.top = `${rect.bottom + window.scrollY + 4}px`;
    box.style.width = `${Math.max(rect.width, 280)}px`;
  }

  function applyMatch(match) {
    if (!activeInput || !match) return;
    setReactInputValue(activeInput, match.en);
    hideDropdown();
    activeInput.focus();
  }

  function renderDropdown(input, matches) {
    const box = ensureDropdown();
    currentMatches = matches;
    selectedIdx = 0;

    if (matches.length === 0) {
      hideDropdown();
      return;
    }

    positionDropdown(input);
    box.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'poe2htc-zh-search-header';
    header.textContent = '中文词缀筛选（点击或按 Enter 填入英文关键词过滤）';
    box.appendChild(header);

    matches.forEach((m, idx) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = `poe2htc-zh-search-item${idx === selectedIdx ? ' is-active' : ''}`;

      const left = document.createElement('span');
      left.className = 'poe2htc-zh-search-zh';
      left.textContent = m.zh;

      const right = document.createElement('span');
      right.className = 'poe2htc-zh-search-en';
      right.textContent = m.en;

      row.appendChild(left);
      row.appendChild(right);

      row.addEventListener('mousedown', (e) => {
        e.preventDefault(); // Keep input focused cleanly
        applyMatch(m);
      });
      row.addEventListener('mouseenter', () => {
        selectedIdx = idx;
        updateActiveHighlight();
      });

      box.appendChild(row);
    });

    box.style.display = 'block';
  }

  function updateActiveHighlight() {
    if (!dropdownEl) return;
    const rows = dropdownEl.querySelectorAll('.poe2htc-zh-search-item');
    rows.forEach((r, idx) => {
      r.classList.toggle('is-active', idx === selectedIdx);
    });
  }

  function onInput(e) {
    if (!enabled) return;
    const el = e.target;
    if (!isModSearchInput(el)) return;
    activeInput = el;
    const matches = queryMatches(el.value);
    renderDropdown(el, matches);
  }

  function onKeyDown(e) {
    if (!enabled || !dropdownEl || dropdownEl.style.display === 'none' || currentMatches.length === 0) return;
    if (e.target !== activeInput) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIdx = (selectedIdx + 1) % currentMatches.length;
      updateActiveHighlight();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIdx = (selectedIdx - 1 + currentMatches.length) % currentMatches.length;
      updateActiveHighlight();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      applyMatch(currentMatches[selectedIdx]);
    } else if (e.key === 'Escape') {
      hideDropdown();
    }
  }

  function onFocusOut(e) {
    if (e.target === activeInput) {
      setTimeout(() => {
        if (document.activeElement !== activeInput) hideDropdown();
      }, 150);
    }
  }

  function init(isEnabled) {
    enabled = isEnabled !== false;
    document.addEventListener('input', onInput, true);
    document.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('focusout', onFocusOut, true);
    window.addEventListener('scroll', () => {
      if (activeInput && dropdownEl && dropdownEl.style.display !== 'none') {
        positionDropdown(activeInput);
      }
    }, { passive: true });
    window.addEventListener('resize', () => {
      if (activeInput && dropdownEl && dropdownEl.style.display !== 'none') {
        positionDropdown(activeInput);
      }
    }, { passive: true });
  }

  function setEnabled(flag) {
    enabled = Boolean(flag);
    if (!enabled) hideDropdown();
  }

  NS.SEARCH_BRIDGE = {
    init,
    setEnabled,
    queryMatches,
  };
})();
