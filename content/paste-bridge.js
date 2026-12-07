// Simplified Chinese Item Paste Bridge for poe2htc.com
// Converts PoE2 Simplified Chinese Ctrl+C / Ctrl+Alt+C item text into English format
// so POE2HTC's built-in parseItemText() and resolveMods() can read it directly.

(() => {
  'use strict';

  const NS = (globalThis.POE2HTC_ZH = globalThis.POE2HTC_ZH || {});

  let enabled = true;
  const lastOriginalByTextarea = new WeakMap();

  const ZH_RARITY = {
    '普通': 'Normal',
    '魔法': 'Magic',
    '稀有': 'Rare',
    '传奇': 'Unique',
    '暗金': 'Unique',
  };

  const ZH_ITEM_CLASSES = {
    '项链': 'Amulets',
    '护身符': 'Amulets',
    '腰带': 'Belts',
    '胸甲': 'Body Armours',
    '鞋子': 'Boots',
    '长靴': 'Boots',
    '弓': 'Bows',
    '轻盾': 'Bucklers',
    '战弩': 'Crossbows',
    '弩': 'Crossbows',
    '法器': 'Foci',
    '手套': 'Gloves',
    '头盔': 'Helmets',
    '单手锤': 'One Hand Maces',
    '细杖': 'Quarterstaves',
    '节杖': 'Quarterstaves',
    '箭袋': 'Quivers',
    '戒指': 'Rings',
    '权杖': 'Sceptres',
    '盾牌': 'Shields',
    '盾': 'Shields',
    '长矛': 'Spears',
    '长杖': 'Staves',
    '双手锤': 'Two Hand Maces',
    '法杖': 'Wands',
    '魔杖': 'Wands',
    '先驱碑牌': 'Tablet',
    '碑牌': 'Tablet',
  };

  const ZH_FLAGS = {
    '已腐化': 'Corrupted',
    '已污染': 'Corrupted',
    '分裂物品': 'Fractured Item',
    '锁词物品': 'Fractured Item',
    '已复制': 'Mirrored',
    '已镜像': 'Mirrored',
    '无法修改': 'Unmodifiable',
    '已分裂': 'Split',
    '已亵渎': 'Desecrated',
    '已渎灵': 'Desecrated',
    '未鉴定': 'Unidentified',
  };

  const ZH_ANNOTATIONS = {
    '基底': 'implicit',
    '固有': 'implicit',
    '符文': 'rune',
    '附魔': 'enchant',
    '分裂': 'fractured',
    '锁定': 'fractured',
    '亵渎': 'desecrated',
    '渎灵': 'desecrated',
    '工艺': 'crafted',
    '自制': 'crafted',
  };

  // Reverse lookup table for known Chinese base names (element wands/staves & tablets)
  function buildZhBaseMap() {
    const map = {};
    const terms = NS.TERMS;
    if (terms) {
      for (const [en, zh] of Object.entries(terms.ELEMENT_BASE_NAMES || {})) {
        map[zh] = en;
      }
      for (const [en, zh] of Object.entries(terms.TABLETS || {})) {
        if (en.endsWith('Tablet')) map[zh] = en;
      }
    }
    return map;
  }

  function looksLikeChineseItem(text) {
    if (!text) return false;
    return /(?:物品类别|稀\s*有\s*度|物品等级)\s*[:：]/.test(text);
  }

  function convertChineseItemToEnglish(text) {
    const zhBaseMap = buildZhBaseMap();
    const lines = text.replace(/\r\n?/g, '\n').split('\n');
    const out = [];
    let convertedMods = 0;
    let unresolvedMods = 0;
    let sectionIdx = 0;

    for (let i = 0; i < lines.length; i++) {
      const raw = lines[i];
      const trimmed = raw.trim();

      if (/^-{4,}$/.test(trimmed)) {
        sectionIdx++;
        out.push('--------');
        continue;
      }
      if (!trimmed) {
        out.push('');
        continue;
      }

      // Header lines
      let m;
      if ((m = /^物品类别\s*[:：]\s*(.+)$/.exec(trimmed))) {
        const cls = ZH_ITEM_CLASSES[m[1].trim()] || m[1].trim();
        out.push(`Item Class: ${cls}`);
        continue;
      }
      if ((m = /^稀\s*有\s*度\s*[:：]\s*(.+)$/.exec(trimmed))) {
        const rar = ZH_RARITY[m[1].trim()] || m[1].trim();
        out.push(`Rarity: ${rar}`);
        continue;
      }
      if ((m = /^物品等级\s*[:：]\s*(\d+)/.exec(trimmed))) {
        out.push(`Item Level: ${m[1]}`);
        continue;
      }
      if ((m = /^品质\s*[:：]\s*(\+?\d+%?)/.exec(trimmed))) {
        out.push(`Quality: ${m[1]}`);
        continue;
      }

      // Section 0 non-property lines = item name / base name
      if (sectionIdx === 0) {
        out.push(zhBaseMap[trimmed] || trimmed);
        continue;
      }

      // Single-line flags
      if (ZH_FLAGS[trimmed]) {
        out.push(ZH_FLAGS[trimmed]);
        continue;
      }

      // Advanced Ctrl+Alt+C group headers: "{ 前缀词缀 "..." (阶位: 2) ... }"
      if ((m = /^\{\s*(前缀|后缀|基底|固有)(?:词缀)?\s*(.*)$/.exec(trimmed))) {
        const kind = m[1] === '前缀' ? 'Prefix' : m[1] === '后缀' ? 'Suffix' : 'Implicit';
        const tierMatch = /(?:阶位|Tier)\s*[:：]\s*(\d+)/i.exec(m[2]);
        out.push(`{ ${kind} Modifier${tierMatch ? ` (Tier: ${tierMatch[1]})` : ''} }`);
        continue;
      }

      // Skip other Chinese property lines (e.g. "需求:", "护甲:", "插槽:") by converting `：` -> `: `
      if (/^[^:：]+[:：]\s*.+$/.test(trimmed) && !/^\+?\d/.test(trimmed)) {
        out.push(trimmed.replace(/[:：]\s*/, ': '));
        continue;
      }

      // Modifier lines: strip annotation suffix first, preserve `(min-max)` hints cleanly
      let modCore = trimmed;
      let suffixEn = '';
      const annMatch = /\s*[（(](基底|固有|符文|附魔|分裂|锁定|亵渎|渎灵|工艺|自制)[）)]\s*$/.exec(modCore);
      if (annMatch) {
        suffixEn = ` (${ZH_ANNOTATIONS[annMatch[1]]})`;
        modCore = modCore.slice(0, annMatch.index).trim();
      }

      // Strip Ctrl+Alt+C range hints like 109(100-119) before matching, keep rolled number
      const strippedCore = modCore.replace(/(\d+(?:\.\d+)?)[(（](?:\d+(?:\.\d+)?)(?:[-–](?:\d+(?:\.\d+)?))?[)）]/g, '$1');

      const enMod = NS.MODS.reverseTranslateModLine(strippedCore);
      if (enMod) {
        convertedMods++;
        out.push(enMod + suffixEn);
      } else {
        // Keep original line (might already be English or an unmapped line)
        if (/[\u4e00-\u9fff]/.test(strippedCore)) unresolvedMods++;
        out.push(strippedCore + suffixEn);
      }
    }

    return {
      englishText: out.join('\n'),
      convertedMods,
      unresolvedMods,
    };
  }

  function setReactTextareaValue(textarea, value) {
    const descriptor = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value');
    if (descriptor && descriptor.set) {
      descriptor.set.call(textarea, value);
    } else {
      textarea.value = value;
    }
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    textarea.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function isPasteItemTextarea(el) {
    if (!el || el.tagName !== 'TEXTAREA') return false;
    if (el.id && el.id.includes('paste')) return true;
    const origPlaceholder = NS.TRANSLATOR
      ? (NS.TRANSLATOR.getOriginalAttr(el, 'placeholder') || '')
      : (el.getAttribute('placeholder') || '');
    return origPlaceholder.includes('Item Class:');
  }

  function showStatusBanner(textarea, info) {
    const parent = textarea.parentElement;
    if (!parent) return;

    let banner = parent.querySelector('.poe2htc-zh-paste-banner');
    if (!banner) {
      banner = document.createElement('div');
      banner.className = 'poe2htc-zh-paste-banner';
      banner.dataset.poe2htcZhUi = '1';
      textarea.insertAdjacentElement('afterend', banner);
    }

    banner.innerHTML = '';
    const msg = document.createElement('span');
    msg.textContent = `已自动将简体装备文本转为英文（识别 ${info.convertedMods} 条词缀${info.unresolvedMods > 0 ? `，${info.unresolvedMods} 行未匹配` : ''}）。若底材名未识别，可在上方手动选底材。`;
    banner.appendChild(msg);

    const restoreBtn = document.createElement('button');
    restoreBtn.type = 'button';
    restoreBtn.className = 'poe2htc-zh-paste-btn';
    restoreBtn.textContent = '还原中文原文';
    restoreBtn.addEventListener('click', () => {
      const orig = lastOriginalByTextarea.get(textarea);
      if (orig !== undefined) {
        setReactTextareaValue(textarea, orig);
        banner.remove();
      }
    });
    banner.appendChild(restoreBtn);
  }

  function onPaste(e) {
    if (!enabled) return;
    const el = e.target;
    if (!isPasteItemTextarea(el)) return;
    const pasted = e.clipboardData ? e.clipboardData.getData('text/plain') : '';
    if (!looksLikeChineseItem(pasted)) return;

    e.preventDefault();
    lastOriginalByTextarea.set(el, pasted);
    const res = convertChineseItemToEnglish(pasted);
    setReactTextareaValue(el, res.englishText);
    showStatusBanner(el, res);
  }

  function init(isEnabled) {
    enabled = isEnabled !== false;
    document.addEventListener('paste', onPaste, true);
  }

  function setEnabled(flag) {
    enabled = Boolean(flag);
  }

  NS.PASTE_BRIDGE = {
    init,
    setEnabled,
    looksLikeChineseItem,
    convertChineseItemToEnglish,
  };
})();
