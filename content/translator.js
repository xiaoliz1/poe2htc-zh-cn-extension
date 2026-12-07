// React-safe in-place DOM translator for poe2htc.com
// Key invariant: NEVER removes, replaces, or wraps Text nodes — only mutates node.nodeValue in place.
// This guarantees 100% compatibility with React reconciliation (no removeChild NotFoundError).

(() => {
  'use strict';

  const NS = (globalThis.POE2HTC_ZH = globalThis.POE2HTC_ZH || {});

  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT', 'CODE', 'PRE']);
  const ATTR_LIST = ['placeholder', 'title', 'aria-label'];

  // Track original English values per Text node & Element attribute
  const textStore = new WeakMap(); // Text -> { orig: string, rendered: string }
  const attrStore = new WeakMap(); // Element -> Map<attrName, { orig: string, rendered: string }>

  // Cache translation lookups for speed across frequent React updates
  const cacheZh = new Map();
  const cacheBi = new Map();

  let currentMode = 'zh'; // 'zh' | 'bilingual' | 'en'
  let observer = null;
  let scheduled = false;
  const pendingRoots = new Set();

  function isOwnUiNode(node) {
    let el = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
    while (el) {
      if (el.dataset && el.dataset.poe2htcZhUi === '1') return true;
      el = el.parentElement;
    }
    return false;
  }

  function lookupTranslation(raw, mode) {
    if (mode === 'en') return null;
    if (!raw || !/[A-Za-z]/.test(raw)) return null;

    const leading = raw.match(/^\s*/)[0];
    const trailing = raw.match(/\s*$/)[0];
    const core = raw.trim();
    if (!core) return null;

    const cache = mode === 'bilingual' ? cacheBi : cacheZh;
    if (cache.has(core)) {
      const hit = cache.get(core);
      return hit === null ? null : leading + hit + trailing;
    }

    const terms = NS.TERMS;
    const mods = NS.MODS;
    const ui = NS.UI;

    let zh = null;
    let isShortDomainTerm = false;

    // Priority 1: Exact UI strings
    if (Object.prototype.hasOwnProperty.call(ui.UI_EXACT, core)) {
      zh = ui.UI_EXACT[core];
    }
    // Priority 2: Exact PoE2 domain terms (categories, variants, tablets, currencies, omens, runes, alloys, classes)
    else if (Object.prototype.hasOwnProperty.call(terms.ITEM_CATEGORIES, core)) {
      zh = terms.ITEM_CATEGORIES[core];
      isShortDomainTerm = true;
    } else if (Object.prototype.hasOwnProperty.call(terms.BASE_VARIANTS, core)) {
      zh = terms.BASE_VARIANTS[core];
      isShortDomainTerm = true;
    } else if (Object.prototype.hasOwnProperty.call(terms.TABLETS, core)) {
      zh = terms.TABLETS[core];
      isShortDomainTerm = true;
    } else if (Object.prototype.hasOwnProperty.call(terms.CURRENCIES, core)) {
      zh = terms.CURRENCIES[core];
      isShortDomainTerm = true;
    } else if (Object.prototype.hasOwnProperty.call(terms.OMENS, core)) {
      zh = terms.OMENS[core];
      isShortDomainTerm = true;
    } else if (Object.prototype.hasOwnProperty.call(terms.RUNES, core)) {
      zh = terms.RUNES[core];
      isShortDomainTerm = true;
    } else if (Object.prototype.hasOwnProperty.call(terms.ALLOYS, core)) {
      zh = terms.ALLOYS[core];
      isShortDomainTerm = true;
    } else if (Object.prototype.hasOwnProperty.call(terms.ELEMENT_BASE_NAMES, core)) {
      zh = terms.ELEMENT_BASE_NAMES[core];
      isShortDomainTerm = true;
    } else if (Object.prototype.hasOwnProperty.call(terms.CLASSES, core)) {
      zh = terms.CLASSES[core];
      isShortDomainTerm = true;
    }
    // Priority 3: PoE2 modifier templates (exact or concrete rolled values or multi-line/compound)
    else {
      const modZh = mods.translateModText(core);
      if (modZh !== null) {
        zh = modZh;
        isShortDomainTerm = true;
      } else {
        // Priority 4: Dynamic sentences, action labels, tier labels, state words
        const dyn = ui.translateDynamic(core, { terms, mods });
        if (dyn !== null) {
          zh = dyn;
          // Show bilingual for short action/essence names, keep long sentences concise
          isShortDomainTerm = core.length <= 42 && !core.includes(' — ') && !core.endsWith('.');
        }
      }
    }

    let result = null;
    if (zh !== null && zh !== core) {
      if (mode === 'bilingual' && isShortDomainTerm) {
        result = `${zh} (${core})`;
      } else {
        result = zh;
      }
    }

    cache.set(core, result);
    return result === null ? null : leading + result + trailing;
  }

  function processTextNode(node) {
    const parent = node.parentElement;
    if (!parent || SKIP_TAGS.has(parent.tagName) || isOwnUiNode(parent)) return;

    const current = node.nodeValue;
    if (current === null) return;

    let rec = textStore.get(node);
    if (!rec) {
      rec = { orig: current, rendered: current };
      textStore.set(node, rec);
    } else if (current !== rec.rendered) {
      // React updated the text node to a new English string — capture the new original!
      rec.orig = current;
      rec.rendered = current;
    }

    const target = currentMode === 'en' ? rec.orig : (lookupTranslation(rec.orig, currentMode) ?? rec.orig);
    if (node.nodeValue !== target) {
      rec.rendered = target;
      node.nodeValue = target;
    }
  }

  function processAttributes(el) {
    if (isOwnUiNode(el)) return;
    let map = attrStore.get(el);
    for (let i = 0; i < ATTR_LIST.length; i++) {
      const attr = ATTR_LIST[i];
      if (!el.hasAttribute(attr)) continue;
      const current = el.getAttribute(attr);
      if (current === null) continue;

      if (!map) {
        map = new Map();
        attrStore.set(el, map);
      }
      let rec = map.get(attr);
      if (!rec) {
        rec = { orig: current, rendered: current };
        map.set(attr, rec);
      } else if (current !== rec.rendered) {
        rec.orig = current;
        rec.rendered = current;
      }

      const target = currentMode === 'en' ? rec.orig : (lookupTranslation(rec.orig, currentMode) ?? rec.orig);
      if (current !== target) {
        rec.rendered = target;
        el.setAttribute(attr, target);
      }
    }
  }

  function walkAndTranslate(root) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) {
      processTextNode(root);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;

    const startEl = root.nodeType === Node.DOCUMENT_NODE ? root.body : root;
    if (!startEl || isOwnUiNode(startEl)) return;

    if (startEl.nodeType === Node.ELEMENT_NODE) {
      processAttributes(startEl);
    }

    const walker = document.createTreeWalker(
      startEl,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
      {
        acceptNode(n) {
          if (n.nodeType === Node.ELEMENT_NODE) {
            if (SKIP_TAGS.has(n.tagName)) return NodeFilter.FILTER_REJECT;
            if (n.dataset && n.dataset.poe2htcZhUi === '1') return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
          }
          return NodeFilter.FILTER_ACCEPT;
        },
      }
    );

    let curr;
    while ((curr = walker.nextNode())) {
      if (curr.nodeType === Node.TEXT_NODE) {
        processTextNode(curr);
      } else if (curr.nodeType === Node.ELEMENT_NODE) {
        processAttributes(curr);
      }
    }
  }

  function flushPending() {
    scheduled = false;
    if (pendingRoots.size === 0) return;
    const roots = Array.from(pendingRoots);
    pendingRoots.clear();

    // Pause observer briefly while mutating DOM to avoid self-trigger loops
    if (observer) observer.disconnect();
    try {
      for (let i = 0; i < roots.length; i++) {
        if (document.contains(roots[i])) {
          walkAndTranslate(roots[i]);
        }
      }
    } finally {
      startObserver();
    }
  }

  function enqueue(node) {
    pendingRoots.add(node);
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(flushPending);
    }
  }

  function startObserver() {
    if (!document.body) return;
    if (!observer) {
      observer = new MutationObserver((mutations) => {
        for (let i = 0; i < mutations.length; i++) {
          const m = mutations[i];
          if (m.type === 'characterData') {
            if (!isOwnUiNode(m.target)) enqueue(m.target);
          } else if (m.type === 'attributes') {
            if (ATTR_LIST.includes(m.attributeName) && !isOwnUiNode(m.target)) {
              enqueue(m.target);
            }
          } else if (m.type === 'childList') {
            for (let j = 0; j < m.addedNodes.length; j++) {
              const added = m.addedNodes[j];
              if (!isOwnUiNode(added)) enqueue(added);
            }
          }
        }
      });
    }
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTR_LIST,
    });
  }

  function syncHtmlTranslateAttr() {
    if (currentMode === 'en') {
      document.documentElement.removeAttribute('translate');
    } else {
      // Prevent Chrome/Edge built-in translator from replacing text nodes with <font> tags
      document.documentElement.setAttribute('translate', 'no');
    }
  }

  function setMode(mode) {
    if (mode !== 'zh' && mode !== 'bilingual' && mode !== 'en') return;
    currentMode = mode;
    syncHtmlTranslateAttr();
    if (observer) observer.disconnect();
    try {
      walkAndTranslate(document.body);
      // Translate document title too
      if (mode === 'en') {
        if (document.title.includes('流放之路2')) document.title = 'POE2HTC — Path of Exile 2 How to Craft';
      } else {
        document.title = 'POE2HTC — 流放之路2 做装路线计算器';
      }
    } finally {
      startObserver();
    }
  }

  function init(initialMode) {
    currentMode = initialMode || 'zh';
    syncHtmlTranslateAttr();
    walkAndTranslate(document.body);
    if (currentMode !== 'en') {
      document.title = 'POE2HTC — 流放之路2 做装路线计算器';
    }
    startObserver();
  }

  function getOriginalAttr(el, attr) {
    const map = attrStore.get(el);
    return map && map.has(attr) ? map.get(attr).orig : el.getAttribute(attr);
  }

  NS.TRANSLATOR = {
    init,
    setMode,
    getMode: () => currentMode,
    lookupTranslation,
    getOriginalAttr,
    rescan: () => walkAndTranslate(document.body),
  };
})();
