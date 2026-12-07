// POE2HTC Simplified Chinese UI Strings & Dynamic Sentence Patterns

(() => {
  'use strict';

  const NS = (globalThis.POE2HTC_ZH = globalThis.POE2HTC_ZH || {});

  // ── Exact UI String Translations ──────────────────────────────────────────
  const UI_EXACT = {
    // Header & Global
    'Path of Exile 2 How to Craft': '流放之路2 做装路线计算器',
    'Created by': '作者',
    'Rate the app': '评分反馈',
    'What next?': '功能许愿',
    'Report a problem': '反馈问题',
    'Support': '支持作者',
    '⭐ Star & Contribute': '⭐ 点星与贡献',
    'User guide': '使用指南',
    'Full guide': '完整指南',
    'Back to the app': '返回工具',
    'Loading patch data…': '正在加载补丁数据…',
    'Loading the guide…': '正在加载指南…',
    'Loading gear…': '正在加载装备数据…',
    'Failed to load engine data': '引擎数据加载失败',
    'poe2htc was updated since you opened this tab': 'POE2HTC 网站已发布新版本，请刷新页面',
    'Reload': '刷新页面',
    'Start fresh': '重新开始',
    'Undo': '撤销',
    'Cancel': '取消',
    'Hide': '收起',
    'Close': '关闭',
    'Remove': '移除',
    'Reset': '重置',
    'Copy link': '复制分享链接',
    'Link copied!': '链接已复制！',
    'Copied!': '已复制！',
    'Copy report': '复制问题报告',
    'Loaded from link': '已从分享链接加载配置',
    'That link could not be read': '无法解析该分享链接',
    'It looks truncated or is from a newer version.': '链接可能被截断，或来自更新的版本。',

    // Main Navigation Tabs
    'Plan from scratch': '从零做装',
    'I have an item': '已有装备',
    'Tablets': '先驱碑牌',
    'Streamer gear': '主播配装',
    'New': '新功能',
    'Beta': '测试版',

    // User Guide Quick Box
    'New here? How to use this': '新手入门？查看使用说明',
    'Starting from a white base instead? Switch to': '想从白板底材从零开始做？切换到',
    'Already holding a part-crafted item? Switch to': '手上已经有一件半成品装备？切换到',
    'and these steps change with it.': '，下方说明会随之切换。',
    'Reading what comes back': '如何看懂计算结果',
    'If the answer looks unfinished': '如果计算结果未完全收敛',
    'Search effort': '搜索深度',
    'Quick': '快速',
    'Standard': '标准',
    'Exhaustive': '穷举',
    'is seconds,': '只需数秒，',
    'is the default,': '为默认档位，',
    'is minutes. It does': '耗时数分钟。它并',
    'not': '不会',
    'change the maths: every probability is exact at every setting. What it changes is whether the search': '改变数学模型：任意档位下的概率都是精确的，改变的只是搜索能否',
    'finishes': '完全收敛',
    'Report a problem, up top.': '点击顶部的“反馈问题”。',
    'A couple of seconds. Likeliest to come back asking for longer instead of an answer.': '几秒内完成，复杂目标可能会提示需要更高深度。',
    'The default — around 25s on a big budgeted craft.': '默认档位 —— 复杂带预算的做装大约耗时 25 秒。',
    'Minutes. For the crafts nothing shorter can finish — every one measured settled inside five.': '耗时数分钟，用于处理前两档无法收敛的复杂目标（实测均在 5 分钟内完成）。',

    // Ready Crafts / Starter Recipes
    'New here? Start with a ready craft': '刚上手？点选一个现成配方试试',
    '▸ Crafts to try': '▸ 推荐配方示例',
    'Crafts to try': '推荐配方示例',
    'Hide crafts to try': '收起推荐配方',
    'a first weapon from what you find, or a ready craft in one click': '自用开荒武器配方，或一键载入热门毕业做装方案',
    'Starter': '开荒自用',
    'Caster': '法系',
    'Attack': '攻击',
    'Minion': '召唤',
    'Defence': '防御',
    'Item level of your base': '你的底材物品等级',
    'Type the item level of your base, from 1 to 100.': '请输入底材的物品等级（1 到 100）。',
    'Your weapon': '选择武器类型',
    'easy': '简单',
    'better': '进阶',
    'Counted in what drops': '按自刷掉落权重计算',
    'Priced on the trade market': '按市集通货价格计算',
    // Example Craft Titles
    'A caster Wand': '法系法杖',
    'A caster Amulet': '法系项链',
    'An Energy Shield caster Helmet': '能量护盾法系头盔',
    'A mana regeneration Ring': '回蓝双抗戒指',
    'A Quarterstaff': '攻速物理闪电细杖',
    'A projectile Crossbow': '投射物等级战弩',
    'Elemental attack Gloves': '元素点伤攻击手套',
    'An attack Ring': '物理冰霜点伤攻击戒指',
    'A minion Amulet': '召唤技能等级项链',
    'A minion Helmet': '召唤技能等级头盔',
    'A Spirit Sceptre': '精魂召唤权杖',
    'A life and resistances Ring': '生命抗性戒指',
    'An armour Body Armour': '纯护甲胸甲',
    'Armour Boots': '移速护甲鞋',
    'A life and mana Belt': '血蓝抗性腰带',
    'An ally-boosting Sceptre': '友军增伤精魂权杖',

    // Lab Setup & Item Setup
    'Base': '装备底材',
    'Variant': '底材分支',
    'Item level': '物品等级',
    'Rarity': '稀有度',
    'Rare (3 + 3)': '稀有（3前 + 3后）',
    'Magic (1 + 1)': '魔法（1前 + 1后）',
    'Rare': '稀有',
    'Magic': '魔法',
    'Normal': '普通',
    'Budget': '预算',
    'Base cost': '底材成本',
    '(exalts, optional)': '（崇高石，选填）',
    '(optional)': '（选填）',
    'Runes socketed': '已镶嵌符文',
    'Search effort:': '搜索深度：',
    'Search effort — how hard the solver should look before giving up': '搜索深度 —— 决定求解器在停止前愿意投入多少计算时间',
    'Find plans': '计算做装方案',
    'Compute plan': '计算做装方案',
    'Computing plan': '正在计算方案',
    'Working…': '计算中…',
    'Copy a link that reproduces this workspace': '复制可完整还原当前配置的分享链接',
    'What you’re willing to spend, in Exalted-Orb equivalents. Adds a panel showing the closest items this much money can actually finish.': '你愿意投入的预算（以崇高石计价）。填写后会额外展示该预算内最接近目标的可行替代方案。',
    "What you're willing to spend, in Exalted-Orb equivalents. Adds a panel showing the closest items this much money can actually finish.": '你愿意投入的预算（以崇高石计价）。填写后会额外展示该预算内最接近目标的可行替代方案。',
    'What another white base costs you. At 0 the planner will bin a nearly-finished item rather than pay to fix it — right if bases are free, wrong if they aren’t.': '重新买一件白板底材的价格。填 0 时算法会认为底材免费而更倾向放弃重来；若底材昂贵请如实填写。',
    "What another white base costs you. At 0 the planner will bin a nearly-finished item rather than pay to fix it — right if bases are free, wrong if they aren't.": '重新买一件白板底材的价格。填 0 时算法会认为底材免费而更倾向放弃重来；若底材昂贵请如实填写。',

    // Currency Exclusions
    'Currency I don’t have': '排除我没有的通货',
    "Currency I don't have": '排除我没有的通货',
    'nothing excluded': '未排除任何通货',
    'Plans will never use anything you tick here. If that makes a craft impossible, you’ll be told rather than shown a plan you can’t run.': '勾选的通货不会出现在推荐方案中。若因此导致无法做出目标装备，工具会明确提示而非给出无法执行的路线。',
    'Greater and Perfect orbs and essences': '高阶与完美通货及精华（快捷勾选）',
    'Shortcut: ticking Greater here is the same as ticking Greater under every orb and essence below. Omens are separate.': '快捷开关：勾选“高阶”等价于勾选下方所有通货与精华的高阶档位。预兆需单独勾选。',
    'Basic': '基础',
    'Lesser': '低阶',
    'Greater': '高阶',
    'Perfect': '完美',
    'Omens': '预兆',
    'Clear all — I have everything': '清除全部排除 —— 我所有通货都有',

    // Mod Picker & Columns
    'Search modifiers to add as targets': '搜索要设为目标的词缀',
    'Search modifiers to add as targets…': '搜索要设为目标的词缀（支持直接输入中文）…',
    'Search modifiers to add to your item': '搜索要添加到已有装备的词缀',
    'Search modifiers to add to your item…': '搜索要添加到已有装备的词缀（支持直接输入中文）…',
    'Search tablet modifiers': '搜索碑牌词缀',
    'Search modifiers…': '搜索词缀（支持直接输入中文）…',
    'Prefixes': '前缀',
    'Suffixes': '后缀',
    'No matches': '无匹配词缀',
    'Any prefix': '任意前缀（自由槽位）',
    'Any suffix': '任意后缀（自由槽位）',
    '— I don’t care what lands here': '—— 不在乎这个槽位出什么词缀',
    '— whatever lands here is fine, and so is leaving it empty': '—— 出什么都行，留空也可以',
    'free slot': '自由槽位',
    'Remove this free slot': '移除此自由槽位',
    'ess': '精华',
    'perf': '完美',
    'alloy': '合金',
    'desec': '渎灵',
    'essence-only': '仅精华',
    'perfect essence': '完美精华',
    'desecrated': '渎灵',
    'fractured': '分裂锁定',
    'family in use': '同类词缀已占用',
    'This side is full': '该侧词缀已满',
    'Add to your item': '添加到你的装备',
    'Add this desecrated mod to your item (occupies a slot; Omen of Light can target it)': '将此渎灵词缀添加到装备（占一个词缀位，可用光明预兆定向剥离）',

    // Target Builder (LabTargets & ItemFullPlan)
    'Any one of': '以下任意一条满足即可',
    'or…': '或…',
    'Pick a mod above to add as an': '在上方选择一条词缀添加为',
    'Choose a mod above to add as an': '在上方选择一条词缀添加为',
    'alternative': '备选词缀',
    '— the slot is filled by whichever one lands.': '—— 该槽位只要出其中任意一条即算完成。',
    'Add an alternative: this slot is filled by whichever of its mods lands, so you don’t have to pick one': '添加备选词缀：该槽位出其中任意一条即可，大幅降低做装成本',
    'Target tier (or better)': '目标阶位（或更高阶）',
    'Essence level (fixes value, ilvl gate, and price)': '精华等级（决定数值、物等门槛与价格）',
    'The tier this mod is actually rolled at': '该词缀在装备上的实际阶位',
    'Remove from target': '从目标移除',
    'Remove from item': '从装备移除',
    'Search on trade': '去市集搜索',
    'the target item': '目标装备',
    'the finished item': '成品装备',
    'non-negotiable': '不可妥协',
    'unpinned': '未固定的',
    'Weapon or Jewellery only': '仅限武器或饰品',
    'ordinary mods sit in the same pool': '普通词缀也在同一个词池中',
    '3 rollable mods': '3 条可洗出的普通词缀',

    // Paste Item
    '📋 Paste your item': '📋 粘贴游戏内装备',
    'copy it in game': '游戏内 Ctrl+C 复制',
    'Paste your item’s text from the game': '在此粘贴从游戏内复制的装备文本',
    'Use this item': '载入此装备',
    'This is my item now': '同步为当前装备状态',
    '🔒 fractured': '🔒 分裂锁定',
    '💀 desecrated': '💀 渎灵词缀',
    '✨ sanctified · reads as best tier': '✨ 圣化超上限 · 按最高阶位计',
    'Sanctified — this rolled higher than the modifier can normally reach, so it is read as the best tier.': '圣化数值 —— 超过该词缀正常上限，工具将其按 T1 最高阶处理。',
    'Which mod?': '属于哪条词缀？',
    'Which tier?': '属于哪个阶位？',
    '— pick one —': '— 请选择 —',
    '— none —': '— 无 —',
    '— choose —': '— 请选择 —',
    'these are two separate mods': '拆分为两条独立词缀',
    '· tiers included': '· 已包含阶位信息',
    'is better if you can: it includes each modifier’s tier and whether it’s a prefix or a suffix, which saves you answering that here.': '更好用：它会附带每条词缀的阶位与前后缀标记，省去手动确认。',
    'That doesn’t look like an item. Copy it from the game with Ctrl+C — the block starts with “Item Class:”.': '这段文本看起来不像装备数据。请在游戏内悬停装备按 Ctrl+C 复制（支持英文与简体中文客户端粘贴）。',
    'Unique items cannot be crafted — no currency this app models can change a unique’s modifiers.': '传奇装备无法常规做装 —— 本工具模拟的通货无法更改传奇词缀。',
    'This is a white item with no modifiers. Use “Plan from scratch” instead.': '这是一件没有词缀的白板装备，请改用“从零做装”标签页。',
    'This item is Corrupted, so no currency can modify it further.': '该装备已腐化，无法再使用通货修改。',
    'Can’t use this one — see above.': '无法使用此装备 —— 请先处理上方提示。',
    'Answer the questions above first — a line left off would put the item in the wrong place.': '请先确认上方的词缀/阶位选项 —— 漏掉词缀会导致计算出的当前状态出错。',

    // I Have an Item Tab
    'Mods already on your item': '装备当前已有的词缀',
    'Clear the modifiers on your item, the target and any result — keeps the base and item level': '清空装备词缀、目标和计算结果（保留底材与物等）',
    'Quick currency check': '单次通货概率速查',
    'Full plan to a target': '完整目标路线规划',
    'What do you want to do?': '你想对这件装备做什么？',
    'Mod to add': '想要新增的词缀',
    'Mod to sacrifice (Chaos / Annul)': '想要洗掉/剥离的词缀（混沌/剥离）',
    'Currency options': '可选通货方案',
    'single orb': '单颗通货',
    'doing exactly what you asked. How many orbs it takes in total depends on your retry strategy — that’s the “Full plan” tab.': '精确达成目标的概率。总体期望消耗取决于重试策略，请切换到“完整目标路线规划”查看。',
    'What should the item end up as?': '目标成品需要哪些词缀？',
    'Copy my current mods': '复制当前装备词缀',
    'Add a target mod': '添加目标词缀',
    'already on your item': '装备上已有',
    'to re-roll': '需重洗提阶',
    'to add': '需新增',
    'free': '自由位',
    'Not on your item — the plan has to land this one': '装备上尚无此词缀 —— 路线需要洗出它',
    'guaranteed': '100% 必定成功',
    'almost every orb': '几乎必出',
    'Annulment + Omen of Light': '剥离石 + 光明预兆',

    // Results, True Cost, Spread, Profit, Craft Along, Policy Graph
    'True expected cost': '真实期望成本（最优动态策略）',
    'What you’ll use': '预计消耗清单',
    'Bases, counting the one you start with': '底材数量（含起始那件）',
    'The app could not count what this plan uses.': '无法统计该方案的通货用量。',
    'What a craft can cost': '实际做装成本分布（运气区间）',
    'Play it out': '蒙特卡洛模拟实测',
    '. The luckiest 1 in 10 costs under': '。欧皇前 10% 成本低于',
    '; the unluckiest 1 in 10 more than': '；非酋后 10% 成本高于',
    'of crafts.': '的做装样本。',
    'Crafting it to sell? It sells for': '打算做来卖？成品市集售价',
    'What the finished item sells for': '成品市集售价',
    'The item you asked for': '你的目标成品',
    'The carved base you start from is not counted: add what it cost you.': '注意：不含锁词底材本身的价格，请自行加上底材成本。',
    'The white base you start from': '起始白板底材',
    'You spend': '预计总投入',
    'You get': '预计总收入',
    'What you sell on the way': '途中副产品变现',
    '— counting what you sell on the way': '—— 已计入途中顺手卖掉的半成品',
    'Plan a run': '批量做装资金规划',
    'Ahead at the end': '最终盈利概率',
    'Profit on average': '平均净利润',
    'Have on hand': '建议准备周转资金',
    'best': '推荐',
    'What to have on hand so 9 runs in 10 never run dry before a sale pays back': '确保 90% 的连续做装批次在回款前不会断资金流所需的启动资金',
    'How many': '数量',
    'Each': '单价',
    'Total': '小计',
    'not a number': '请输入有效数字',
    'price': '价格',

    // Craft Along
    'Craft along': '跟着做（交互式步骤追踪）',
    'Your weapon is done.': '你的武器已经做好了！',
    'It has the modifiers you asked for; the others can be anything.': '它已经拥有你需要的核心词缀，其余词缀随意即可。',
    'Finished.': '成品完成！',
    'bin this item and start again on a new base': '放弃这件胚子，换一件新底材重新开始',
    '— with what drops, that is a better bet than finishing this one.': '—— 按掉落权重算，换新底材比硬修这件更划算。',
    'Done — I have a new base': '好了 —— 我已换上新底材',
    'first of these that is on offer': '三个选项里排最前面的那条',
    ', then pick it here:': '，然后在下方点选实际结果：',
    ', then keep the best of the new three.': '，然后从新出的三条里选最好的。',
    'Use it in game, then pick what happened:': '在游戏里点完这一步后，点选实际发生了什么：',
    'Picked up where you left off.': '已恢复你上次做到一半的进度。',
    '· still to spend': '· 预计还需花费',
    'on average': '平均',
    'Your item:': '当前装备状态：',
    'Start again': '重新开始',
    'Moved to the item you pasted.': '已定位到你粘贴的装备状态。',
    'Nothing that helps — the item counts the same as before': '没出有用词缀 —— 对路线而言状态无变化',
    'Finished': '成品完成',

    // Policy Graph
    'The route': '核心路线',
    'Full graph': '完整状态图',
    'Optimal crafting policy graph': '最优做装策略状态图',
    'Optimal policy, as text': '最优策略（文本视图）',
    'Click any state to highlight the route through it and dim the rest.': '点击任意状态节点可高亮经过它的路线。',
    'Detail': '状态详情',
    '✓ target': '✓ 目标达成',
    'start': '起点',
    'Target mods held': '已持有目标词缀',
    'none yet': '暂无',
    'Blocked': '阶位不足（卡池）',
    'In the way': '同类词缀阻挡',
    'not a target, and it holds a target’s family — annul it': '非目标词缀且占用了目标词缀同组词池 —— 需要剥离',
    'Junk to clear': '需清理的废词',
    'none': '无',
    '· one of them was placed by a Desecration, which blocks desecrating again until it goes': '· 其中一条来自渎灵，在清除它之前无法再次渎灵',
    'Placed by a Desecration': '由渎灵词池生成',
    '· a mod you wanted, but while it is here the item can’t be desecrated again': '· 是你需要的词缀，但它存在期间无法再次渎灵',
    'Cost to finish': '距离成品期望成本',
    'Best move': '当前最优操作',
    '— a step backwards': '—— 回退一步',
    'Start over with a new base': '放弃当前胚子，换新底材重来',
    'No route to show yet.': '暂无可展示的完整路线。',
    'bricks': '翻车/回退',
    'below its tier': '低于目标阶位',

    // Start From Item / What To Buy / Frontier / Alternatives
    'Start from an item you buy instead': '直接买半成品继续做对比表',
    'What to look for when you buy one': '买半成品底材该挑什么词缀',
    'Crafting from scratch costs': '从白板从零开始做需要',
    '— the white base counted as free; set': '—— 当前白板底材按 0 计价；如有底材费请设置',
    'if it is not': '以获得准确对比',
    'Modifiers already on the item': '半成品已自带词缀数',
    'Trade prices in': '市集价格单位',
    'Item to buy': '选购半成品词缀',
    'Pay at most': '最高值得出价',
    'Trade price': '市集实价',
    'Route': '路线',
    'Already on it': '已带词缀',
    'Finishing costs': '完工还需',
    'vs bare': '相比白板省',
    'Trade search': '市集搜索',
    'Worth nothing on its own:': '单独存在几乎无省钱价值：',
    'rest of the item is empty': '其余词缀槽位均为空',
    'Drawing the route…': '正在生成路线图…',
    'Step-by-step routes': '固定顺序逐步路线',
    'Step-by-step routes (per-plan view)': '固定顺序逐步路线（单路径视图）',
    'Your options — likeliest first': '可选固定路线 —— 按成功率从高到低',
    'No step-by-step route for this craft.': '该目标没有纯固定顺序的路线。',
    'No achievable plan — every path scored 0%.': '未找到可行方案 —— 所有路径成功率均为 0%。',
    'chance per attempt': '单次尝试成功率',
    'what one run costs': '单轮尝试成本',
    'likeliest': '最高成功率',
    'in budget': '预算内',
    'your target': '原目标',
    'best fit': '最佳折中',
    'lower tiers': '降阶替代',
    'No craftable alternative found.': '预算内未找到可行的替代方案。',
    'Show the cheapest way to reach this item': '查看打造此替代品的最低成本路线',
    'The planner can’t build this target': '规划器无法构建该目标',
    'The planner can’t plan this craft': '规划器无法规划该做装方案',
    'No true expected cost for this craft': '该做装方案暂无真实期望成本',
    'How this craft is planned': '做装规划方式',
    'Your item is behind a clean start': '你当前装备的进度还不如干净底材',
    'Counting mods overstates how far along you are.': '单纯数词缀条数会高估你的实际做装进度。',
    'One total, and a set of routes.': '一个总期望成本，加一组固定路线参考。',
    '“True” describes the model, not the money': '“真实”指的是动态策略数学模型，而非保底花销',
    'without Desecration': '不含渎灵方案',
    'ceiling': '成本上限',
    'floor': '成本下限',
    'bin what you have and start again': '果断放弃当前胚子重来',
    'recovers in place': '原地补救修复',
    'odds are exact': '概率完全精确',
    'assumed': '估算假设值',
    'Desecration without a boss omen': '未使用首领预兆的渎灵',

    // Tablets Tab
    'Start from': '起始碑牌状态',
    'A plain tablet costs': '一块白板碑牌价格',
    'A Magic · one prefix costs': '单前缀魔法碑牌价格',
    'A Magic · one suffix costs': '单后缀魔法碑牌价格',
    'Find a plain one on trade': '去市集找白板碑牌',
    'Find one on trade': '去市集找此类碑牌',
    'What does it cost?': '计算洗碑牌成本',
    'Pick at least one modifier.': '请至少选择 1 条目标词缀。',
    'Your tablet': '目标碑牌词缀',
    'Click a modifier below to add it — click it again to remove it.': '点击下方词缀添加为目标，再次点击移除。',
    'Read from few sightings, so the odds are rough': '样本数较少，出现概率为粗略估算',
    'Why this plan': '方案说明',
    'An average craft uses': '平均每做一块成品消耗',
    'Selling what lands on the way': '途中洗出高价值词缀直接卖掉',
    'What it sells for:': '成品售价：',
    'Show prices in': '价格显示单位',
    'You hold': '当前手上的碑牌',
    'Next': '下一步操作',
    'Still to spend': '预计还需花费',
    'Stop': '停手重开',
    'means the plan starts a fresh tablet instead — this one can still be run or sold; the plan simply counts it at nothing.': '代表最优策略选择换一块新碑牌重洗 —— 原碑牌仍可自刷或卖掉，只是模型暂按 0 价值计。',
    'What finishing from here still costs, on average': '从当前状态洗到目标的平均剩余成本',
    'Tip · buy a Magic one instead': '省钱提示 · 直接买魔法底子更划算',
    'Add your own:': '自定义监控词缀组合：',
    'Fresh tablets': '纯换新碑牌洗',
    'Chaos rerolls': '纯混沌石洗',
    'Fresh tablets + Chaos': '换新碑牌 + 混沌石混合洗',
    'Straight up': '直接点',
    'The tablet you asked for': '你的目标碑牌',
    'worth more than the tablet you asked for': '比你原本要做的碑牌更值钱',
    'No plain-tablet price makes it pay: the orbs alone cost more than it brings back.': '无论白板多便宜都亏本：光是通货消耗就超过了成品售价。',
    'At a dearer or cheaper tablet the plan adapts, so the real line may sit a little higher.': '随着白板价格变动策略会自动调整，实际盈亏平衡点可能略高。',
    'Opens the trade site: Magic, 10 uses, holding only this side': '打开市集：魔法品质、满 10 次使用、仅带该侧词缀',

    // Streamer Gear Tab
    'Gear other people are wearing': '热门主播实战装备参考',
    'Beta — still being finished.': '测试版 —— 仍在持续完善中。',
    'A handful of streamers for now, and their gear is a snapshot refreshed every week rather than live. A few item bases aren’t in this app’s data yet, so those items can’t be read, and a Sanctified roll counts as the best normal tier, so that item really cost more. The tab always says what it left out.': '目前收录了部分热门主播的每周装备快照（非实时）。少数新底材尚未收录所以无法解析，圣化词缀按最高普通阶位估算（实际造价更高）。',
    '— a snapshot, not live.': '—— 每周快照，非实时数据。',
    'Not shown:': '未显示部位：',
    'This one was made with a rune.': '这件装备使用了特殊做装符文。',
    'Craft this from scratch': '从零复刻这件装备',
    'I have some of these': '我已有其中几条词缀',
    'I own this one': '载入为我拥有的装备',
    '— makes it the target on': '—— 将其设为目标并跳转到',
    '— puts it on': '—— 将其载入到',
    'as the item you hold, replacing what is there.': '作为你当前持有的装备（会覆盖原配置）。',

    // Modals (Rate / What Next / Report)
    'Rate POE2HTC': '为 POE2HTC 评分',
    'Thank you!': '感谢你的反馈！',
    'It really helps.': '这对我帮助很大。',
    'It helps decide what comes next.': '这会帮助决定接下来优先开发什么功能。',
    'Your rating helps me a lot': '你的评分对我非常有帮助',
    '— even just the stars. It tells me what works and what to fix next.': '—— 哪怕只点个星级，也能让我知道哪里好用、哪里需要改进。',
    'How do you like the app?': '你觉得这个工具怎么样？',
    'What you liked, what confused you, what’s missing…': '喜欢哪里、哪里看不懂、或者希望加什么功能…',
    'What do you want next?': '你希望下一个版本加入什么功能？',
    'I’d like the app to…': '我希望这个工具能够…',
    '— Discord needs no account.': '—— Discord 可直接查看。',
    'Paste it into Discord or a GitHub issue.': '粘贴到 Discord 或 GitHub Issue 即可。',
    'Your browser blocked clipboard access.': '浏览器拦截了剪贴板访问权限。',
  };

  // ── Dynamic Regex Translators ─────────────────────────────────────────────
  // Runs after exact UI match & exact mod match; handles interpolated sentences & labels.
  function translateActionPhrase(str, terms) {
    // e.g. "Exalt (Sinistral, Greater)", "Desecrate (Ancient, Omen of the Sovereign, Dextral, Omen of Abyssal Echoes)"
    // e.g. "Annul (Omen of Light)", "Chaos + Omen of Whittling", "Transmutation (Greater) + Sinistral"
    const mParens = /^(Exalt|Exalted|Annul|Annulment|Desecrate|Desecration|Transmute|Transmutation|Augment|Augmentation|Regal|Chaos|Alchemy|Perfect Essence|Essence)\s*\(([^)]+)\)(.*)$/.exec(str);
    if (mParens) {
      const base = terms.CURRENCIES[mParens[1]] || mParens[1];
      const innerParts = mParens[2].split(/,\s*/).map((p) => {
        if (p === 'Sinistral') return '左旋·前缀';
        if (p === 'Dextral') return '右旋·后缀';
        if (p === 'Ancient') return '远古骨';
        if (p === 'Preserved') return '普通骨';
        if (terms.OMENS[p]) return terms.OMENS[p];
        if (terms.CURRENCIES[p]) return terms.CURRENCIES[p];
        if (p === 'Greater' || p === 'greater') return '高阶';
        if (p === 'Perfect' || p === 'perfect') return '完美';
        if (p === 'Lesser' || p === 'lesser') return '低阶';
        return p;
      });
      let tail = mParens[3] || '';
      if (tail) tail = translateOmenTail(tail, terms);
      return `${base}（${innerParts.join('，')}）${tail}`;
    }

    const mPlus = /^(Exalt|Exalted|Annul|Annulment|Desecrate|Desecration|Transmute|Transmutation|Augment|Augmentation|Regal|Chaos|Alchemy|Perfect Essence|Essence)(\s*\+\s*.+)$/.exec(str);
    if (mPlus) {
      const base = terms.CURRENCIES[mPlus[1]] || mPlus[1];
      return `${base}${translateOmenTail(mPlus[2], terms)}`;
    }
    return null;
  }

  function translateOmenTail(tail, terms) {
    return tail.replace(/\s*\+\s*([^+]+)/g, (_, part) => {
      const p = part.trim();
      if (p === 'Sinistral') return ' + 左旋（前缀）';
      if (p === 'Dextral') return ' + 右旋（后缀）';
      if (terms.OMENS[p]) return ` + ${terms.OMENS[p]}`;
      if (terms.CURRENCIES[p]) return ` + ${terms.CURRENCIES[p]}`;
      return ` + ${p}`;
    });
  }

  function translateDynamic(str, helpers) {
    const { terms, mods } = helpers;

    // 1. Essence names ("Greater Essence of Alacrity", "Lesser Essence of Abrasion", "Adaptive Alloy")
    const ess = terms.translateEssenceName(str);
    if (ess) return ess;

    // 2. Action labels ("Exalt (Sinistral, Greater)", "Chaos + Omen of Whittling")
    const act = translateActionPhrase(str, terms);
    if (act) return act;

    // 3. BaseSelect Element Variants: "Any element · Acrid Wand, Attuned Wand +7" or "Fire only · Volatile Wand"
    let m = /^(Any element|Fire only|Cold only|Lightning only|Physical only|Chaos only)\s*·\s*(.+)$/.exec(str);
    if (m) {
      const head = terms.BASE_VARIANTS[m[1]] || m[1];
      const names = m[2].replace(/\s*\+(\d+)$/, ' 等共+$1种').split(', ').map((n) => {
        const sub = /^(.+?)( 等共\+\d+种)$/.exec(n);
        if (sub) return (terms.ELEMENT_BASE_NAMES[sub[1]] || sub[1]) + sub[2];
        return terms.ELEMENT_BASE_NAMES[n] || n;
      }).join('、');
      return `${head} · ${names}`;
    }

    // 4. Tier option labels: "T1 · any · 165–179", "T2 · of the Sky · ilvl 11 · 5–7", "desecrated · ilvl 75 · 10–15", "Greater Essence of Haste · ilvl 55 · 20"
    m = /^(T\d+)( · any)?( · [^·]+)?( · ilvl \d+)?( · .+)?$/.exec(str);
    if (m && (m[2] || m[4])) {
      let out = m[1];
      if (m[2]) out += ' · 任意阶';
      if (m[3]) out += m[3]; // Keep affix tier flavor name or compact
      if (m[4]) out += m[4].replace('ilvl', '物等');
      if (m[5]) out += m[5];
      return out;
    }
    m = /^(desecrated|Lesser|Normal|Greater|Perfect)( · ilvl \d+)?( · .+)?$/.exec(str);
    if (m && (m[2] || m[3])) {
      const headMap = { desecrated: '渎灵', Lesser: '低阶', Normal: '普通', Greater: '高阶', Perfect: '完美' };
      let out = headMap[m[1]] || m[1];
      if (m[2]) out += m[2].replace('ilvl', '物等');
      if (m[3]) out += m[3];
      return out;
    }
    m = /^((?:Lesser |Normal |Greater |Perfect )?Essence of [^·]+)( · ilvl \d+)( · .+)?$/.exec(str);
    if (m) {
      const eName = terms.translateEssenceName(m[1]) || m[1];
      return `${eName}${m[2].replace('ilvl', '物等')}${m[3] || ''}`;
    }

    // 5. Target item heading: "Target item (3 mods)" / "Target item (4 slots, 3 mods named)"
    m = /^Target item \((\d+) mods?\)$/.exec(str);
    if (m) return `目标装备（${m[1]} 条词缀）`;
    m = /^Target item \((\d+) slots?, (\d+) mods?( named)?\)$/.exec(str);
    if (m) return `目标装备（${m[1]} 个槽位，已指定 ${m[2]} 条词缀）`;

    // 6. Currency exclusions summary: "3 excluded" / "— excluding all chaos orbs" / "— excluding only Greater, Perfect"
    m = /^(\d+) excluded$/.exec(str);
    if (m) return `已排除 ${m[1]} 项`;
    m = /^— excluding all (.+)$/.exec(str);
    if (m) {
      const raw = m[1];
      const key = Object.keys(terms.CURRENCIES).find((k) => k.toLowerCase() === raw.toLowerCase());
      const mapped = key ? terms.CURRENCIES[key] : (raw === 'omens' ? '预兆' : raw === 'greater and perfect orbs and essences' ? '高阶与完美通货及精华' : raw);
      return `—— 已排除全部${mapped}`;
    }
    m = /^— excluding only (.+)$/.exec(str);
    if (m) {
      const parts = m[1].split(', ').map((p) => terms.OMENS[p] || terms.CURRENCIES[p] || UI_EXACT[p] || p);
      return `—— 仅排除：${parts.join('、')}`;
    }

    // 7. Starter recipe titles & base count hints
    m = /^A hard-hitting (.+)$/.exec(str);
    if (m) return `高伤害${terms.ITEM_CATEGORIES[m[1]] || m[1]}`;
    m = /^A fast-attacking (.+)$/.exec(str);
    if (m) return `高攻速${terms.ITEM_CATEGORIES[m[1]] || m[1]}`;
    m = /^A fast-casting (.+)$/.exec(str);
    if (m) return `高施速${terms.ITEM_CATEGORIES[m[1]] || m[1]}`;
    m = /^usually (\d+)[–-](\d+) bases$/.exec(str);
    if (m) return `通常消耗 ${m[1]}–${m[2]} 件底材`;
    m = /^ilvl (\d+)[–-](\d+)$/.exec(str);
    if (m) return `物等 ${m[1]}–${m[2]}`;
    m = /^ilvl (\d+)$/.exec(str);
    if (m) return `物等 ${m[1]}`;

    // 8. RunePicker effect descriptions
    if (str === '— a second crafted modifier — Essence, Perfect Essence or Alloy') {
      return '—— 允许拥有第 2 条自制词缀（精华、完美精华或合金）';
    }
    if (str === '— a fourth suffix') return '—— 允许拥有第 4 条后缀';
    m = /^— ([A-Z][a-z]+) modifiers to be rolled on it$/.exec(str);
    if (m) return `—— 允许洗出「${terms.RUNE_POOL_TAGS[m[1]] || m[1]}」符文专属词缀`;
    m = /^Allows ([A-Z][a-z]+) modifiers to be rolled on it\.$/.exec(str);
    if (m) return `允许该装备洗出「${terms.RUNE_POOL_TAGS[m[1]] || m[1]}」词缀。`;

    // 9. Tablet empirical roll odds: "1 in 12 rolls on this side"
    m = /^1 in ([\d,.]+(?: (?:thousand|million|billion))?) rolls on this side$/.exec(str);
    if (m) return `该侧平均每 ${m[1]} 次出 1 次`;
    m = /^1 in ([\d,.]+(?: (?:thousand|million|billion))?)$/.exec(str);
    if (m) return `约 ${m[1]} 分之 1`;

    // 10. Step targets in FrontierView / CraftAlong / PolicyGraph
    m = /^any (prefix|suffix) — a throwaway for the next step to remove$/.exec(str);
    if (m) return `任意${m[1] === 'prefix' ? '前缀' : '后缀'} —— 垫词，供下一步移除`;
    m = /^removes (.+)$/.exec(str);
    if (m) {
      const inner = m[1] === 'the throwaway prefix' ? '垫词前缀'
        : m[1] === 'the throwaway suffix' ? '垫词后缀'
        : (mods.translateModText(m[1]) || m[1]);
      return `移除 ${inner}`;
    }
    m = /^−(.+?)\s{2}\+(.+)$/.exec(str);
    if (m) {
      const rem = mods.translateModText(m[1]) || m[1];
      const add = mods.translateModText(m[2]) || m[2];
      return `−${rem}  +${add}`;
    }
    m = /^\+(.+?)\s{2}−(.+?) \(random\)$/.exec(str);
    if (m) {
      const add = mods.translateModText(m[1]) || m[1];
      const rem = m[2] === 'the throwaway prefix' ? '垫词前缀'
        : m[2] === 'the throwaway suffix' ? '垫词后缀'
        : (mods.translateModText(m[2]) || m[2]);
      return `+${add}  −${rem}（随机移除）`;
    }

    // 11. State description & CraftAlong outcomes (stateWords.ts)
    m = /^(Magic|Rare|Normal) · (.+)$/.exec(str);
    if (m) {
      const rar = m[1] === 'Magic' ? '魔法' : m[1] === 'Rare' ? '稀有' : '普通';
      let rest = m[2];
      rest = rest
        .replace(/nothing on it/g, '无词缀')
        .replace(/, none of them wanted/g, '（均非目标）')
        .replace(/ you did not ask for/g, '废词')
        .replace(/ is below the tier you asked/g, ' 阶位低于要求')
        .replace(/ blocks a mod you want/g, ' 阻挡了目标词池')
        .replace(/ came from a Desecration/g, ' 来自渎灵')
        .replace(/the unwanted (prefix|suffix)/g, (_, s) => `废${s === 'prefix' ? '前缀' : '后缀'}`)
        .replace(/\b(one|two|three) (prefix(?:es)?|suffix(?:es)?)/g, (_, w, s) => {
          const n = { one: '1条', two: '2条', three: '3条' }[w] || w;
          return `${n}${s.startsWith('prefix') ? '前缀' : '后缀'}`;
        });
      // Translate mod names inside segments separated by '; ', ', and ', ' + '
      rest = rest.split('; ').map((seg) =>
        seg.split(', and ').map((sub) =>
          sub.split(' + ').map((p) => mods.translateModText(p) || p).join(' + ')
        ).join('，且含')
      ).join('；');
      return `${rar} · ${rest}`;
    }

    // CraftAlong outcome buttons ("Spell Damage lands", "A prefix you did not ask for lands", "Cast Speed is removed")
    if (/ (lands?|is removed|are removed)( — finished)?$/.test(str) || str.includes(' · ') && /(lands?|removed)/.test(str)) {
      const finished = str.endsWith(' — finished');
      const core = finished ? str.slice(0, -' — finished'.length) : str;
      const parts = core.split(' · ').map((part) => {
        let pm;
        if ((pm = /^(?:[Aa]|One|Two|Three) (prefix(?:es)?|suffix(?:es)?) you did not ask for lands?$/i.exec(part))) {
          const cnt = /^two/i.test(part) ? '2 条' : /^three/i.test(part) ? '3 条' : '1 条';
          return `出了 ${cnt}不需要的${pm[1].startsWith('prefix') ? '前缀' : '后缀'}`;
        }
        if ((pm = /^(?:[Aa]|One|Two|Three) (prefix(?:es)?|suffix(?:es)?) you did not want (?:is|are) removed$/i.exec(part))) {
          const cnt = /^two/i.test(part) ? '2 条' : /^three/i.test(part) ? '3 条' : '1 条';
          return `移除了 ${cnt}废${pm[1].startsWith('prefix') ? '前缀' : '后缀'}`;
        }
        if ((pm = /^(.+?) lands? below the tier you asked$/.exec(part))) {
          const inner = pm[1].split(' and ').map((x) => mods.translateModText(x) || x).join(' 与 ');
          return `出了「${inner}」但阶位低于要求`;
        }
        if ((pm = /^(.+?) lands?$/.exec(part))) {
          const inner = pm[1].split(' and ').map((x) => mods.translateModText(x) || x).join(' 与 ');
          return `命中「${inner}」`;
        }
        if ((pm = /^(.+?) (?:is|are) removed$/.exec(part))) {
          const inner = pm[1].split(' and ').map((x) => mods.translateModText(x) || x).join(' 与 ');
          return `移除了「${inner}」`;
        }
        return part;
      });
      return parts.join(' · ') + (finished ? ' —— 成品完成！' : '');
    }

    // 12. PasteItem summary lines
    m = /^(\d+) prefixes?, (\d+) suffixes? — this replaces what’s on the tab\.$/.exec(str);
    if (m) return `已识别 ${m[1]} 条前缀、${m[2]} 条后缀 —— 点击将替换当前标签页配置。`;
    m = /^(\d+) mods? ready · (\d+) still need an answer and will be left off$/.exec(str);
    if (m) return `${m[1]} 条词缀已就绪 · 另有 ${m[2]} 条待确认（未确认将被忽略）`;

    // 13. ExampleCrafts mod list comma-separated ("Spell Damage and Mana, +Level of all Cold Spell Skills, Intelligence")
    if (str.includes(', ') && !str.includes('.')) {
      const items = str.split(', ');
      if (items.length >= 2 && items.length <= 6) {
        const translated = items.map((x) => mods.translateModText(x) || terms.ITEM_CATEGORIES[x] || null);
        if (translated.every((t) => t !== null)) {
          return translated.join('、');
        }
      }
    }

    // 14. Tooltips like "Add +# to maximum Life at T1 · 100–115"
    m = /^Add (.+) to your item$/.exec(str);
    if (m) {
      const inner = mods.translateModText(m[1]);
      if (inner) return `将「${inner}」添加到装备`;
    }
    m = /^Remove (.+) from the target$/.exec(str);
    if (m) {
      const inner = mods.translateModText(m[1]);
      if (inner) return `从目标移除「${inner}」`;
    }
    m = /^Fractured on the base: (.+)$/.exec(str);
    if (m) {
      const inner = mods.translateModText(m[1]);
      if (inner) return `底材已分裂锁定：${inner}`;
    }
    m = /^Pin as non-negotiable: (.+)$/.exec(str);
    if (m) {
      const inner = mods.translateModText(m[1]);
      if (inner) return `固定为不可妥协词缀：${inner}`;
    }

    // 15. Cost unit suffix in titles: "1,234.5 exalt-equivalents"
    m = /^([\d,]+(?:\.\d+)?) exalt-equivalents$/.exec(str);
    if (m) return `约合 ${m[1]} 崇高石`;

    return null;
  }

  NS.UI = {
    UI_EXACT,
    translateDynamic,
  };
})();
