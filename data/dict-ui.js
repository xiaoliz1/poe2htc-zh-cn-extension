// POE2HTC Simplified Chinese UI Strings & Dynamic Sentence Patterns (Full 59-Component Coverage)

(() => {
  'use strict';

  const NS = (globalThis.POE2HTC_ZH = globalThis.POE2HTC_ZH || {});

  // ── Exact UI String Translations (including split JSX text fragments) ─────
  const UI_EXACT = {
    // Header & Global
    'Path of Exile 2 How to Craft': '流放之路2 做装路线计算器',
    'Created by': '作者',
    'Rate the app': '评分反馈',
    'What next?': '功能许愿',
    'Report a problem': '反馈问题',
    'Support': '支持作者',
    'Support the project': '支持这个项目',
    'Join the Discord community': '加入 Discord 社区',
    '⭐ Star & Contribute': '⭐ 点星与贡献',
    'User guide': '使用指南',
    'Full guide': '完整指南',
    'Back to the app': '返回工具',
    '← Back to the app': '← 返回工具',
    'Loading patch data…': '正在加载补丁数据…',
    'Loading the guide…': '正在加载指南…',
    'Loading gear…': '正在加载装备数据…',
    'Failed to load engine data': '引擎数据加载失败',
    'poe2htc was updated since you opened this tab': 'POE2HTC 网站已发布新版本，请刷新页面',
    'The site is updated often — the prices every morning — and this tab is still running the version from before, so the files it needs to plan a craft have been replaced. Reload to get the new one. Your targets are saved in this browser and come back with it.': '网站更新很频繁（价格每天早上刷新），当前标签页仍停留在旧版本，所需的计算文件已被替换。请刷新页面加载最新版，你的目标配置已保存在浏览器中不会丢失。',
    'Something went wrong': '页面出现异常',
    'Keeps happening?': '如果反复出现？',
    'Tell us on Discord': '在 Discord 反馈给我们',
    'This can happen with a shared link that has been altered or truncated. Reloading would just try the same link again — start fresh instead.': '分享链接被修改或截断时可能会触发此问题。直接刷新会再次读取同一个错误链接，请点击“重新开始”。',
    'The app hit an error it could not recover from. Reloading usually clears it.': '应用遇到无法恢复的错误，刷新页面通常即可解决。',
    'Reload': '刷新页面',
    'Start fresh': '重新开始',
    'Undo': '撤销',
    'Cancel': '取消',
    'Hide': '收起',
    'Show': '展开',
    'Clear': '清除',
    'Close': '关闭',
    'Remove': '移除',
    'Reset': '重置',
    'Send': '发送',
    'Sending…': '发送中…',
    'Copy link': '复制分享链接',
    'Link copied!': '链接已复制！',
    'Copied!': '已复制！',
    'Copy report': '复制问题报告',
    'Report copied': '问题报告已复制',
    'Copy it from the box': '请从下方文本框手动复制',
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

    // User Guide Quick Box (all fragments)
    'New here? How to use this': '新手入门？查看使用说明',
    'Plan from scratch — start to finish': '从零做装 —— 完整流程',
    'I have an item — start to finish': '已有装备 —— 完整流程',
    'Tell it what item you want. It works out how to craft it and what that will cost — exact probability maths over the real 0.5.0 modifier pools, priced from a live poe.ninja sheet.': '告诉它你想做什么装备，它会自动算出最优做装路线与真实期望成本 —— 基于 0.5.0 真实词缀池精确概率计算，并接入 poe.ninja 实时市集物价。',
    'Starting from a white base instead? Switch to': '想从白板底材从零开始做？切换到',
    'Already holding a part-crafted item? Switch to': '手上已经有一件半成品装备？切换到',
    'and these steps change with it.': '，下方步骤说明会随之切换。',
    'Pick your': '选择你的',
    'Set the': '设置仓库中这件装备的',
    'and the': '以及',
    ', the': '、',
    'and': '和',
    'of the one you will buy — the level is a hard gate on which tiers can roll at all. If a': '（物品等级是硬门槛，决定能洗出哪些阶位）。如果出现了',
    'menu appears, it matters: a cold wand cannot roll fire mods.': '下拉菜单，请务必选对：例如寒冰法杖无法洗出火焰法术词缀。',
    'Click mods in the': '在下方',
    'lists to make them targets. Each gets a tier selector, and it means': '列表中点击词缀加入目标。每条词缀都可以选阶位，含义为',
    'that tier or better': '达到该阶位或更高阶',
    '. Three of each side is the most a Rare can hold.': '。稀有装备前后缀最多各 3 条。',
    'Say what is special about a row.': '标记词缀的特殊规则：',
    'marks a mod already': '标记底材上已经',
    'onto your base — it can never be removed or re-rolled, so the plan plays around it instead of starting from white.': '的词缀 —— 永远不会被移除或洗掉，路线会围绕它来规划。',
    '⊕ or…': '⊕ 或…',
    'lets any one of several mods fill the slot, which is usually the single biggest saving available.': '允许该槽位出多个备选词缀中的任意一条，通常是最省钱的优化手段。',
    'protects a mod from being traded away when you set a budget.': '在设置预算时锁定关键词缀，防止算法为了省钱把它替换或砍掉。',
    'Press': '点击',
    'and read what comes back.': '查看生成的最优方案。',
    'of the item in your stash.': '。',
    'Add the mods it already has — and give each one': '添加它当前已有的词缀，并为每条选好',
    'the tier it is actually rolled at': '它目前实际洗出的阶位',
    '. The selectors default to T1, so an item entered without checking them is described as better than it is, and the plan you get back will be too cheap.': '。下拉框默认 T1，如果不改回实际阶位，工具会误以为装备已经满阶，导致算出的成本偏低。',
    'Flag the mods that are not ordinary.': '标记非普通词缀：',
    'for a': '标记',
    'mod, which nothing can remove or re-roll.': '词缀（无法被任何通货移除或重洗）。',
    'for one a': '标记由',
    'placed — an item carries one such mod at a time, and while it does, another bone will not touch the item. Both change what your orbs can hit, so both change the route.': '生成的词缀 —— 装备同时只能带一条，且存在期间无法再次用骨头渎灵。这两种标记都会直接影响最优路线。',
    'Then': '然后选择',
    'for “what would one orb do?”, or': '查看“点一颗通货的概率”，或切换到',
    '— say what the item should end up as and press': '—— 选好最终想要的词缀后点击',
    'Reading what comes back': '如何看懂计算结果',
    'The plan cards are a': '下方固定路线卡片是一份',
    'script': '固定脚本',
    '— a fixed sequence you can follow without checking back. Each shows': '—— 按固定顺序一步步执行即可。每张卡片显示',
    'for one run of it.': '。',
    'answers a different question: what the craft costs when you re-decide after every orb instead of following a script. It is usually far lower, and both numbers are right.': '回答的是另一个问题：每次点完通货都根据实际结果动态选择最优下一步时的总期望成本。通常远低于固定脚本，两者都精确无误。',
    'If the answer looks unfinished': '如果计算结果未完全收敛',
    'Search effort': '搜索深度',
    'is how long the solver may look before it gives up —': '控制求解器最多计算多久 ——',
    'Quick': '快速',
    'Standard': '标准',
    'Exhaustive': '穷举',
    'is seconds,': '只需数秒，',
    'is the default,': '为默认档位，',
    'is minutes. It does': '耗时数分钟。它并',
    'not': '不会',
    'change the maths: every probability is exact at every setting. What it changes is whether the search': '改变数学模型：任意档位下的概率都是精确的，改变的只是搜索能否',
    'finishes': '完全收敛',
    '. So a cost that comes back marked': '。因此如果结果显示为',
    'or': '或',
    ', or a policy that says “No route to show yet”, is the solver telling you it ran out of time rather than telling you about your craft — raise the effort and run it again.': '，或提示“暂无可展示的完整路线”，只是因为计算时间到了上限 —— 调高搜索深度再算一次即可。',
    'Read the full guide →': '阅读完整详细指南 →',
    'Ask on Discord': '去 Discord 提问',
    '— something wrong? Use': '—— 遇到问题？请点',
    'Report a problem, up top.': '顶部的“反馈问题”。',
    'A couple of seconds. Likeliest to come back asking for longer instead of an answer.': '几秒内完成，复杂目标可能会提示需要更高深度。',
    'The default — around 25s on a big budgeted craft.': '默认档位 —— 复杂带预算的做装大约耗时 25 秒。',
    'Minutes. For the crafts nothing shorter can finish — every one measured settled inside five.': '耗时数分钟，用于处理前两档无法收敛的复杂目标（实测均在 5 分钟内完成）。',
    'This is the highest setting — a result that still stops early has nothing left to raise.': '这已是最高搜索深度 —— 若仍提前中止说明该方案超出计算上限。',
    'Raise it if a result says the search stopped early.': '如果结果提示搜索提前中止，请调高此项。',

    // Ready Crafts / Starter Recipes
    'New here? Start with a ready craft': '刚上手？点选一个现成配方试试',
    '▸ Crafts to try': '▸ 推荐配方示例',
    'Crafts to try': '推荐配方示例',
    'Hide crafts to try': '收起推荐配方',
    'a first weapon from what you find, or a ready craft in one click': '自用开荒武器配方，或一键载入热门毕业做装方案',
    'Load one in one click and see what the app answers — or hide this and pick your own modifiers below.': '一键加载示例配方看看计算结果 —— 或收起此栏，在下方自由挑选你的目标词缀。',
    'Starter': '开荒自用',
    'Caster': '法系',
    'Attack': '攻击',
    'Minion': '召唤',
    'Defence': '防御',
    'Easy': '简单',
    'Better': '进阶',
    'easy': '简单',
    'better': '进阶',
    'A first weapon you can make from currency you find — no trading. Find a white (Normal) base of the weapon, type its item level, pick your weapon and a recipe. The plan is worked out on what drops, not on trade prices.': '纯靠自刷掉落通货打造的开荒武器 —— 无需交易。捡一件普通白板底材，填好物品等级并选择武器和配方，方案按掉落稀缺度而非市集价格规划。',
    'Item level of your base': '你的底材物品等级',
    'Type the item level of your base, from 1 to 100.': '请输入底材的物品等级（1 到 100）。',
    'Type an item level first': '请先输入物品等级',
    'No starter recipe goes above item level': '开荒自用配方最高支持到物品等级',
    '. For a base this high, pick a build type above.': '。高等级底材请点击上方的法系/攻击/召唤/防御示例。',
    'Not offered at this item level': '该物品等级暂不适用此配方',
    'Your weapon': '选择武器类型',
    'one of:': '以下任意一条：',
    'cannot roll': '无法洗出',
    'yet, so it is left out.': '，已自动略过。',
    'Counted in what drops': '按自刷掉落权重计算',
    'Priced on the trade market': '按市集通货价格计算',
    'No plan from what drops for this craft': '按自刷通货模型暂无可行方案',
    'These are averages over many crafts: one weapon can take more, or fewer.': '以上为大量做装的统计平均值：实际做一把武器可能更欧也可能更非。',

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
    'Unique': '传奇',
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
    'Computing…': '计算中…',
    'Working…': '计算中…',
    'Copy a link that reproduces this workspace': '复制可完整还原当前配置的分享链接',
    'What you’re willing to spend, in Exalted-Orb equivalents. Adds a panel showing the closest items this much money can actually finish.': '你愿意投入的预算（以崇高石计价）。填写后会额外展示该预算内最接近目标的可行替代方案。',
    "What you're willing to spend, in Exalted-Orb equivalents. Adds a panel showing the closest items this much money can actually finish.": '你愿意投入的预算（以崇高石计价）。填写后会额外展示该预算内最接近目标的可行替代方案。',
    'What another white base costs you. At 0 the planner will bin a nearly-finished item rather than pay to fix it — right if bases are free, wrong if they aren’t.': '重新买一件白板底材的价格。填 0 时算法会认为底材免费而更倾向放弃重来；若底材昂贵请如实填写。',
    "What another white base costs you. At 0 the planner will bin a nearly-finished item rather than pay to fix it — right if bases are free, wrong if they aren't.": '重新买一件白板底材的价格。填 0 时算法会认为底材免费而更倾向放弃重来；若底材昂贵请如实填写。',

    // SolveProgress Phases
    'Mapping out every move…': '正在构建所有可能的状态与操作…',
    'Preparing the solver…': '正在初始化求解器…',
    'Finding the cheapest route…': '正在求解最低成本动态策略…',
    'Counting what else can land…': '正在统计途中可能出现的副产品…',
    'Playing the plan out…': '正在进行蒙特卡洛实战模拟…',
    'Solving smaller crafts first…': '正在预求解子目标状态…',
    'Solving it without Desecration first…': '正在先计算不含渎灵的基准路线…',
    'Weighing every crafting order…': '正在评估所有固定做装顺序…',
    'Checking what your budget buys…': '正在筛选预算内最接近的替代方案…',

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

    // Mod Picker & Free Slots
    'Search modifiers to add as targets': '搜索要设为目标的词缀',
    'Search modifiers to add as targets…': '搜索要设为目标的词缀（支持直接输入中文）…',
    'Search modifiers to add to your item': '搜索要添加到已有装备的词缀',
    'Search modifiers to add to your item…': '搜索要添加到已有装备的词缀（支持直接输入中文）…',
    'Search tablet modifiers': '搜索碑牌词缀',
    'Search modifiers…': '搜索词缀（支持直接输入中文）…',
    'Prefixes': '前缀',
    'Suffixes': '后缀',
    'No matches': '无匹配词缀',
    'Any prefix': '任意前缀',
    'Any suffix': '任意后缀',
    '— I don’t care what lands here': '—— 不在乎这个槽位出什么词缀',
    '— whatever lands here is fine, and so is leaving it empty': '—— 出什么都行，留空也可以',
    '✦ A': '✦ 一个',
    'free slot': '自由槽位',
    'is one the craft may finish with anything in — or with nothing: you can always': '表示完工时这个位置出什么词缀（甚至留空）都算达标：之后随时可以用',
    '(or': '（或',
    ') afterwards to fill it, and whatever lands counts.': '）补满它，出什么都行。',
    'The': '下方的',
    'step-by-step plans': '固定顺序路线',
    'below don’t use it — every step in a route has to name the mod it’s aiming at, so a route can’t decide after the fact which roll was the spare. The': '无法利用自由槽位（因为固定脚本每步都必须指定具体词缀），但上方的',
    'true expected cost': '真实期望成本',
    'can, and does.': '已完整纳入自由槽位计算。',
    'Remove this free slot': '移除此自由槽位',
    'Finish the craft whatever lands in one prefix, or leave it empty.': '该前缀位出任意词缀或留空均视为完成。',
    'Finish the craft whatever lands in one suffix, or leave it empty.': '该后缀位出任意词缀或留空均视为完成。',
    'Leave one prefix free — anything can land in it': '留出一个自由前缀位（出什么都行）',
    'Leave one suffix free — anything can land in it': '留出一个自由后缀位（出什么都行）',
    'Stop leaving a prefix free': '取消自由前缀位',
    'Stop leaving a suffix free': '取消自由后缀位',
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

    // Target Builder (LabTargets & ItemFullPlan) — including all split JSX fragments!
    'Any one of': '以下任意一条满足即可',
    'or…': '或…',
    'Pick a mod above to add as an': '在上方选择一条词缀添加为',
    'Choose a mod above to add as an': '在上方选择一条词缀添加为',
    'alternative': '备选词缀',
    '— the slot is filled by whichever one lands.': '—— 该槽位只要出其中任意一条即算完成。',
    'Add an alternative: this slot is filled by whichever of its mods lands, so you don’t have to pick one': '添加备选词缀：该槽位出其中任意一条即可，大幅降低做装成本',
    '⊕ An alternative slot is filled by whichever of its mods lands, so it never costs you a choice. It eases': '⊕ 备选槽位只要洗出其中任意一条就算完成，不会增加额外负担。不过它只放宽了',
    'one': '一个',
    'slot, though — expect a bigger saving on a short target than on a full six-mod one.': '槽位 —— 词缀越少省钱越明显，六词全满目标的降幅会相对温和。',
    '📌 Pins a mod as': '📌 将词缀固定为',
    'non-negotiable': '不可妥协',
    '. Given a budget, the search relaxes, swaps or drops': '。填写预算后，算法会自动放宽、替换或放弃',
    'unpinned': '未固定的',
    'mods to find something you can actually afford — so pin only what you’d never trade away. Pin everything and there’s nothing left for it to search.': '词缀来寻找买得起的替代品 —— 只固定你绝对不能妥协的核心词缀即可；全部固定则无法搜索替代方案。',
    'A fractured mod is already locked, so it’s never relaxed': '分裂词缀已被锁定在底材上，永远不会被放宽或移除',
    'Can’t fracture with an essence in the craft — an essence needs a Magic start, a fracture forces a Rare': '无法同时使用普通精华与分裂锁定 —— 普通精华需要魔法底材起手，而分裂锁定强制稀有起手',
    'Fractured (carved on the base) — click to unlock': '已分裂锁定（刻在底材上）—— 点击解锁',
    'Mark as already fractured on the base (locked; the craft starts from a Rare holding it)': '标记为底材自带分裂锁定（不可洗掉，从携带此词的稀有底材起手）',
    '🔒 Fractured mods are treated as already carved on the base — the plan starts from a Rare holding them and rolls the rest around them (using the keep-your-item cost model). They’re never rerolled and are excluded from what an Annulment / Chaos can hit.': '🔒 分裂词缀视作底材天生锁定 —— 路线会直接从带有该词缀的稀有底材起步并围绕它打造（按保留底材模型计价），绝不会被重洗、剥离或混沌石命中。',
    '⚠ This craft can’t be planned: a regular': '⚠ 无法规划此目标：普通',
    'essence': '精华',
    'needs a': '需要作用于',
    'item, but a': '物品，但',
    'mod makes the craft start from a': '词缀会强制装备以',
    '. Unlock the fractured mod (🔒→🔓) or remove the essence-only mod. To end up with a fractured mod, craft the item from white first, then fracture it — that last step doesn’t change this plan’s odds.': '品质起手。请先解锁分裂词缀（🔒→🔓）或移除精华专属词缀。若想要最终带锁词，可先从白板做好再去锁词。',
    'Essence-only mods can only be applied by an essence (on a Magic item, turning it Rare). The level you pick fixes the value, its item-level gate, and the essence’s price — so the target must also include at least one rollable mod for the essence to land on.': '精华专属词缀只能通过精华点在魔法装备上升级为稀有获得。你选择的精华档位决定了数值、物等门槛与成本 —— 因此目标中必须至少包含 1 条普通可洗词缀作为魔法底子。',
    'mods are added by a Desecration. A bone offers': '词缀通过骨头渎灵获得。每次渎灵给出',
    'three': '三选一',
    'modifiers and you keep one — you can’t decline, so if all three are bad you still take one.': '词缀且必须保留其一（无法取消，三条都不好也必须选一条）。',
    'The boss omen that targets this mod narrows each of the three to a count-uniform 1-in-N over that boss’s pool (weights are unknown, so this is an approximation).': '使用对应的首领预兆可将三选一范围收窄至该首领专属词池（由于官方未公布权重，此处按等概率 1/N 近似）。',
    'The boss omens are': '首领预兆',
    'Weapon or Jewellery only': '仅限武器或饰品',
    ', so on this base the draw can’t be narrowed — and it isn’t over desecrated mods alone, since': '，因此该底材无法用首领预兆收窄范围 —— 而且也不是只在渎灵池中抽取，因为',
    'ordinary mods sit in the same pool': '普通词缀也在同一个词池中',
    '. On a Body Armour the desecrated mod you asked for turns up in the offer about': '。以胸甲为例，目标渎灵词缀在三选一中出现的概率约为',
    '1 time in 45': '每 45 次出 1 次',
    '; you are only stuck with a desecrated mod you didn’t want when all three are, about 1 in 3,300.': '；只有三条全歪才会被迫选废渎灵词（约 1/3,300）。',
    'From scratch, a Desecration needs a Rare first, so include': '从零做装时，渎灵必须先变成稀有装备，请至少包含',
    '3 rollable mods': '3 条可洗出的普通词缀',
    '(or start from an item) — otherwise this search comes back empty. (In game you could instead roll three throwaway mods and annul them off; the planner doesn’t look for that.)': '（或切换到“已有装备”起手），否则搜索将为空。（游戏内虽可先点三条废词再剥离，但当前规划器暂不自动枚举此类垫词路径。）',
    'Target tier (or better)': '目标阶位（或更高阶）',
    'Essence level (fixes value, ilvl gate, and price)': '精华等级（决定数值、物等门槛与价格）',
    'The tier this mod is actually rolled at': '该词缀在装备上的实际阶位',
    'Remove from target': '从目标移除',
    'Remove from item': '从装备移除',
    'Search on trade': '去市集搜索',
    'the target item': '目标装备',
    'the finished item': '成品装备',
    'Opens the trade site: this class of item, every modifier at the tier asked of it or better, instant buyout, cheapest first': '打开官方市集：同类别装备、全部词缀达到或高于目标阶位、一口价按价格从低到高排序',
    'Opens the trade site. One of these modifiers has no trade stat, or shares its search with a similar one, so the listings may be looser than this item — check them.': '打开官方市集。其中有词缀无独立市集 ID 或与相近词缀共用搜索项，结果可能略宽，请自行核对。',

    // Paste Item
    '📋 Paste your item': '📋 粘贴游戏内装备',
    'copy it in game': '游戏内 Ctrl+C 复制',
    'Hover the item in game and press': '在游戏内将鼠标悬停在装备上按',
    ', then paste it below.': '，然后粘贴到下方输入框（支持简体中文客户端直接粘贴）。',
    'Paste your item’s text from the game': '在此粘贴从游戏内复制的装备文本',
    'Item Class: Helmets\nRarity: Rare\n…': '物品类别: 头盔\n稀有度: 稀有\n（直接粘贴中文或英文 Ctrl+C 文本即可）…',
    '(no name)': '（无名称）',
    'Use this item': '载入此装备',
    'This is my item now': '同步为当前装备状态',
    '🔒 fractured': '🔒 分裂锁定',
    '💀 desecrated': '💀 渎灵词缀',
    '✨ sanctified · reads as best tier': '✨ 圣化超上限 · 按最高阶位计',
    '✨ sanctified': '✨ 圣化',
    'Sanctified — this rolled higher than the modifier can normally reach, so it is read as the best tier.': '圣化数值 —— 超过该词缀正常上限，工具将其按 T1 最高阶处理。',
    'Which mod?': '属于哪条词缀？',
    'Which tier?': '属于哪个阶位？',
    '— pick one —': '— 请选择 —',
    '— none —': '— 无 —',
    '— choose —': '— 请选择 —',
    'these are two separate mods': '拆分为两条独立词缀',
    '· tiers included': '· 已包含阶位信息',
    'is better if you can: it includes each modifier’s tier and whether it’s a prefix or a suffix, which saves you answering that here.': '更好用：它会附带每条词缀的阶位与前后缀标记，省去手动确认。',
    'Not a craftable modifier on this base, so left off:': '非此底材可打造词缀，已自动忽略：',
    'Ignored, because no currency can produce them:': '以下非通货可洗词缀已自动忽略：',
    'That doesn’t look like an item. Copy it from the game with Ctrl+C — the block starts with “Item Class:”.': '这段文本看起来不像装备数据。请在游戏内悬停装备按 Ctrl+C 复制（支持英文与简体中文客户端粘贴）。',
    'Unique items cannot be crafted — no currency this app models can change a unique’s modifiers.': '传奇装备无法常规做装 —— 本工具模拟的通货无法更改传奇词缀。',
    'This is a white item with no modifiers. Use “Plan from scratch” instead.': '这是一件没有词缀的白板装备，请改用“从零做装”标签页。',
    'This item is Corrupted, so no currency can modify it further.': '该装备已腐化，无法再使用通货修改。',
    'Can’t use this one — see above.': '无法使用此装备 —— 请先处理上方提示。',
    'Answer the questions above first — a line left off would put the item in the wrong place.': '请先确认上方的词缀/阶位选项 —— 漏掉词缀会导致计算出的当前状态出错。',

    // I Have an Item Tab
    'Mods already on your item': '装备当前已有的词缀',
    'Clear the modifiers on your item, the target and any result — keeps the base and item level': '清空装备词缀、目标和计算结果（保留底材与物等）',
    '💀 A Desecration flags the mod it placed, whether that mod came from the desecrated pool or is an ordinary one. While the flag is on the item the Well of Souls won’t touch it again — so removing that mod is what lets you desecrate a second time.': '💀 无论渎灵出的是专属词缀还是普通词缀，装备上都会带有渎灵标记。标记存在期间灵魂之井无法再次作用于该装备，只有先移除它才能再次渎灵。',
    '🔒 Fractured mods are locked — the planner keeps them, never removes them, and they’re excluded from what an Annulment / Chaos / Essence can randomly remove (so those odds go up). An item holds': '🔒 分裂词缀已永久锁定 —— 路线会始终保留它，剥离石/混沌石/完美精华也绝不会选中它（从而提高命中其他词缀的概率）。每件装备最多有',
    ': a Fracturing Orb locks a random modifier and can’t be used on an item that already has one, so marking a second here clears the first.': '条分裂词：分裂石无法对已有分裂词的装备使用，因此这里勾选第二条会自动取消第一条。',
    'mods occupy a slot and a family like any other mod — that alone shifts your other currency odds. Pick one as the mod to sacrifice below and you’ll get an': '词缀会像普通词缀一样占据槽位和词池组，影响其他通货概率。在下方将其选为“要洗掉/剥离的词缀”时，会出现',
    'option that removes it for certain (a plain Annulment only hits it 1-in-N at random).': '选项，可以 100% 必定定向移除它（普通剥离石只能随机 1/N 命中）。',
    'Fractured (locked) — click to unlock': '已分裂锁定 —— 点击解锁',
    'Mark fractured: locked on the item, can’t be removed': '标记为分裂锁定（不可被移除或重洗）',
    'Placed by a Desecration — click to unmark': '已标记为渎灵生成 —— 点击取消',
    'Mark as placed by a Desecration: blocks desecrating this item again until it’s removed': '标记为渎灵词缀：在移除它之前无法再次对该装备渎灵',
    'Quick currency check': '单次通货概率速查',
    'Full plan to a target': '完整目标路线规划',
    'What do you want to do?': '你想对这件装备做什么？',
    'Mod to add': '想要新增的词缀',
    'Mod to sacrifice (Chaos / Annul)': '想要洗掉/剥离的词缀（混沌/剥离）',
    'Currency options': '可选通货方案',
    'These odds are the chance of a': '这里的概率指的是点',
    'single orb': '单颗通货',
    'doing exactly what you asked. How many orbs it takes in total depends on your retry strategy — that’s the “Full plan” tab.': '精确达成目标的概率。总体期望消耗取决于重试策略，请切换到“完整目标路线规划”查看。',
    'can’t apply —': '无法使用 ——',
    'Pick a': '请在上方选择一个',
    'mod to add': '想要新增的词缀',
    'and/or a': '和/或',
    'mod to sacrifice': '想要洗掉/剥离的词缀',
    'above to see what each currency can do.': '以查看各类通货的概率对比。',
    'What should the item end up as?': '目标成品需要哪些词缀？',
    'Pick the': '选择你想要的',
    'final': '最终',
    'mods you want. Any mod on your item that isn’t in this list is treated as junk and removed': '词缀组合。你装备上不在此列表中的现有词缀将被视为废词并被清除',
    '— except for the free slots below, which may keep one': '（下方的自由槽位除外，可保留任意词缀）',
    '. The plan below keeps everything you already have that’s in the target.': '。下方路线会尽量保留你装备上已经达标的目标词缀。',
    'The target item, already made:': '直接去市集搜成品：',
    'Copy my current mods': '复制当前装备词缀',
    'Add a target mod': '添加目标词缀',
    'already on your item': '装备上已有',
    'to re-roll': '需重洗提阶',
    'to add': '需新增',
    '+ to add': '+ 需新增',
    '— must re-roll': '—— 阶位不足，需重洗',
    'free': '自由位',
    'Not on your item — the plan has to land this one': '装备上尚无此词缀 —— 路线需要洗出它',
    'guaranteed': '100% 必定成功',
    'almost every orb': '几乎必出',
    'Annulment + Omen of Light': '剥离石 + 光明预兆',
    'Your item': '你的当前装备',
    'A white base': '一件白板底材',
    'A fresh white base': '一件全新白板底材',
    'Target reached': '目标达成',

    // TrueCostCard, LabResults, ItemResults, CostSpread, CraftToSell, Profit*
    'True expected cost': '真实期望成本（最优动态策略）',
    'What you’ll use': '预计消耗清单',
    'Bases, counting the one you start with': '底材数量（含起始那件）',
    'The app could not count what this plan uses.': '无法统计该方案的通货用量。',
    'The average spend to reach this target playing the optimal policy — it weighs orb strengths and side omens, recovers in place after a bad roll, and, when another base costs less than the repair, may also decide the cheapest move is to': '按最优动态策略做出目标装备的平均总花费 —— 算法会综合权衡不同档位通货与前后缀预兆，歪了就地补救；当买新白板比重修更便宜时，也会果断选择',
    'bin what you have and start again': '放弃当前胚子换新底材重来',
    '. The step routes below are the simpler per-plan view: one fixed sequence, every slam hitting a named mod.': '。下方的固定路线是更简化的单路径视图：假设按固定顺序每一步都精准命中指定词缀。',
    'The honest average spend to reach this target, playing the optimal policy — it weighs Greater/Perfect Exalts and side omens, and': '按最优动态策略从你当前装备做到成品的真实平均花费 —— 综合权衡高阶/完美崇高与左右旋预兆，并在歪词时',
    'recovers in place': '原地补救修复',
    'after a bad roll rather than restarting. The step routes below are the simpler per-plan view: one fixed sequence, priced as though a miss handed you a free replacement item. That makes their cost neither an upper nor a lower bound on this one.': '而非放弃整件装备。下方固定路线仅作单路径参考（假设歪了免费重来），因此不能直接作为该成本的上下限。',
    'The average hides how far one craft can run past it. Play this plan out on real items — a few seconds more — and see the spread.': '平均值看不出实际欧非波动有多大。多花几秒在真实样本上跑一遍蒙特卡洛模拟，即可看到成本分布区间。',
    'What a craft can cost': '实际做装成本分布（运气区间）',
    'Play it out': '蒙特卡洛模拟实测',
    'Half the crafts cost less than': '一半（50%）的做装成本低于',
    '. The luckiest 1 in 10 costs under': '。最欧前 10% 成本低于',
    '; the unluckiest 1 in 10 more than': '；最非后 10% 成本高于',
    'Your budget of': '你的预算',
    'covers': '可覆盖约',
    'of crafts.': '的做装情况。',
    'Not played out:': '未运行模拟：',
    '. The average above stands on its own.': '。以上方的理论期望成本为准。',
    'Or buy it already made — every modifier at the tier you asked or better:': '或者直接买成品 —— 全部词缀达到或高于你要求的阶位：',
    'Or buy one already made — every modifier at the tier you asked or better:': '或者直接买成品 —— 全部词缀达到或高于你要求的阶位：',
    'Crafting it to sell? It sells for': '打算做来卖？成品市集售价',
    'What the finished item sells for': '成品市集售价',
    'The item you asked for': '你的目标成品',
    'The cost above is only a bound, so this cannot say yet whether crafting it pays — raise Search effort to settle it.': '上方成本尚未完全收敛（仅为界限值），暂无法判断做来卖是否盈利 —— 请调高搜索深度重新计算。',
    'One craft pays for itself': '单次做装回本概率',
    'of the time — how often a craft costs less than the': '—— 即成本低于成品售价',
    'it sells for.': '的频率。',
    'Play it out, above, to see how often one craft pays for itself and how many to craft.': '点击上方“蒙特卡洛模拟实测”，即可查看单次盈利概率和批量做装资金规划。',
    'The carved base you start from is not counted: add what it cost you.': '注意：不含锁词底材本身的价格，请自行加上底材成本。',
    'The white base you start from': '起始白板底材',
    'You spend': '预计总投入',
    'You get': '预计总收入',
    'What you sell on the way': '途中副产品变现',
    'what you sell on the way': '途中顺手卖掉的副产品',
    '— counting what you sell on the way': '—— 已计入途中顺手卖掉的半成品',
    'Type what it sells for below to see if it pays': '在下方填写成品售价，查看是否盈利',
    'How is this worked out?': '这笔账是怎么算的？',
    'One craft, on average —': '单件做装平均收支 ——',
    'The crafts played out spent': '模拟样本平均花费',
    'How sure:': '置信区间：',
    'The profit is inside that — it could as well be a small loss. Check the prices before counting on it.': '净利润落在误差范围内，实际也可能小幅亏损。动工前请核对实时市集物价。',
    'How often a craft finishes within a budget': '不同预算内的完工概率分布曲线',
    'average': '平均值',
    'Plan a run': '批量做装资金规划',
    'Craft': '连续做',
    'and you come out ahead': '件，最终盈利概率可达',
    'of the time — about': '—— 整批平均净赚约',
    'over the run. Have about': '。建议至少准备约',
    'on hand: the deepest a run that long goes before its sales pay you back, 9 times in 10.': '周转资金（90% 的情况下足以撑到成品卖出回款而不断链）。',
    'It pays on average, but no run up to 500': '虽然长期期望为正，但即便连做 500',
    'comes out ahead 9 times in 10 — at any size you would craft, it stays a gamble.': '件也达不到 90% 稳赚 —— 任何规模下波动都较大。',
    'No number of crafts turns this into a profit: each loses about': '无论做多少件都会亏本：平均每件亏损约',
    'on average, and more crafts only add the losses up.': '，做得越多亏得越多。',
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

    // Bounds, Warnings, PriceBasisNote
    '⚠ Even starting from the best plan': '⚠ 即使从最优的',
    ', the solver ran out of time before this craft settled with it. This is that plan’s exact cost, and a': '出发，求解器在带渎灵收敛前已达到时限。此处显示的是不含渎灵方案的精确成本，也是整体成本的',
    ': bones can only make the craft cheaper. The route below uses none —': '（加入骨头只会更省钱）。下方路线暂未使用骨头 ——',
    '⚠ The solver stopped before this number settled, so it is a': '⚠ 求解器在完全收敛前已达时限，因此该数值是一个',
    '— the real cost is at most this, and usually well under it. The route below is already the right shape —': '—— 实际最优成本不会高于此值（通常还会更低）。下方路线大方向已正确 ——',
    '— the real cost is at least this and may be higher.': '—— 实际成本至少为此值，且可能更高。',
    '— the real cost is at least this and can be several times it, so don’t read it as an estimate.': '—— 实际成本至少为此值甚至高出数倍，请勿直接当作最终预算。',
    'at': '在',
    'this is as tight as the solver gets': '档位下已达到求解器极限',
    'raise': '请调高',
    'Raise': '请调高',
    'to tighten the price': '以进一步收敛成本',
    'the solver cannot say how much cheaper': '求解器无法算出具体能省多少',
    'to find out how much cheaper': '以计算使用骨头能省多少',
    'This is': '当前已是',
    'already — the craft is beyond what the solver can settle.': '最高档位 —— 该目标复杂度超出了求解器可收敛范围。',
    'to let it finish.': '以让求解器计算完成。',
    'and compute again to let it finish.': '后重新计算以等待收敛。',
    'and run it again.': '后重新运行。',
    'A Desecration needs a': '渎灵需要装备先达到',
    'item, and from scratch the item only becomes Rare after three mods (Transmutation → Augmentation → Regal). This target has': '品质，而从白板起步需要 3 条词缀才会变稀有（蜕变→增幅→富豪）。当前目标仅有',
    'In game you can still do this': '游戏内依然可以实现',
    ': roll three throwaway mods, annul them off (the item stays Rare), then Desecrate. The planner doesn’t search that yet — every step it builds adds a mod you asked for, so it can’t propose filler. Until it does, add rollable mods until there are three, or start from a Rare item you already hold.': '：先随便点出 3 条垫词变成稀有，再剥离掉（保持稀有底子）然后渎灵。规划器暂不自动搜索这类垫词路径，请先凑够 3 条普通词缀，或切换到“已有装备”从稀有底材开始。',
    'These routes can’t use the slot you left free — every step in a route names the mod it adds, so none of them can be spent on “anything”. The': '固定路线无法利用你留出的自由槽位（每一步都必须指定具体词缀）。但上方的',
    'above is not restricted that way: if it came back with a number, the craft is reachable even though no route here is.': '不受此限制：只要上方算出了成本，说明该目标完全可行。',
    'This plan is picked by how often a new player finds each orb and Essence — the app’s own estimate, not trade prices. It shows how many you use, not what they are worth.': '此方案按新手自刷各种通货与精华的掉落频率估算（非市集价），展示的是预期消耗个数而非通货价值。',
    'The crafting odds are exact.': '所有做装概率均精确计算。',
    'These prices are hand-authored estimates, not live market data.': '当前价格为预设估算值，非实时市集数据。',
    '— use costs to compare plans, not to budget precisely.': '—— 建议用成本比较方案优劣，而非当作绝对预算。',
    'Costs in': '计价基准：',
    'A': '当前镶嵌了',
    "rune's own modifier pool": '自带专属词缀池的符文',
    'is socketed here, and the data source publishes no spawn weight for those modifiers, so the app assumes one. That changes the odds of': '，因数据源未公开其权重，本工具采用了估算权重。这会影响做装中',
    'every': '每一个',
    'random step in this craft, not just the ones that land a rune modifier — treat the probabilities as ballpark.': '随机步骤的概率，结果仅供参考。',
    'Two numbers here are': '这里有两项权重为',
    'rather than published: the spawn weight for desecrated modifiers, and the one for the socketed rune\'s pool. The rune\'s affects': '（非官方公布）：渎灵词缀权重与镶嵌符文词池权重。后者会影响',
    'random step in this craft — treat the probabilities as ballpark.': '随机步骤的概率，结果请作参考。',
    'This plan uses a': '本方案包含',
    ', whose odds rest on an': '，其概率基于',
    'spawn weight for desecrated mods — the data source publishes none. Treat those steps as an estimate; every other probability here is exact.': '的渎灵词缀权重（数据源未公布）。涉及渎灵的步骤请视为估算，其余步骤概率均完全精确。',
    'Your item is behind a clean start': '你当前装备的进度还不如干净底材',
    '— finishing it costs': '—— 继续做完它要比干净白板多花',
    'more than the same base carrying none of these mods, because what you do not want has to come off first, and an Annulment takes a mod at random rather than the one you picked.': '，因为多余的废词必须先清理掉，而剥离石只能随机移除词缀。',
    'against the same base carrying none of these mods. The rest is in what you still need: cost is back-loaded, because every mod already on the item leaves fewer open slots for the next one to land in.': '（相比无词缀干净底材）。剩余成本集中在后面几条词缀：已有词缀越多，空位越少，最后几条越贵。',
    'Counting mods overstates how far along you are.': '单纯数词缀条数会高估你的实际做装进度。',
    'One total, and a set of routes.': '一个总期望成本，加一组固定路线参考。',
    'is the whole answer: a miss leaves you in a worse state and the policy digs out of it in place, taking whatever lands. The step routes below are the simpler view — each is one': '才是完整答案：点歪后策略会就地补救并利用随机出的有用词缀。下方固定路线是简化视角 —— 每条路线都是',
    'fixed': '固定不变的',
    'sequence where every slam must hit a named mod, so they tell you the odds of a clean run and what that run costs, and on a long-shot target they will look far harder than the true cost, because the policy is allowed to adapt and they are not.': '固定顺序，每步都必须精准出指定词缀，因此高难度目标下它们看起来会比真实期望成本难得多。',
    '“True” describes the model, not the money': '“真实”指的是动态策略数学模型，而非保底花销',
    '— it is honest about how crafting actually behaves; the price sheet it is multiplied by is still an estimate.': '—— 概率模型严格还原游戏机制，而乘算的通货价格表仍会随市集波动。',

    // Craft Along
    'Craft along': '跟着做（交互式步骤追踪）',
    'Follow this plan move by move with the game open: it shows the next orb, you pick what happened, and it keeps count of what you have spent.': '开着游戏跟着一步步点：它会告诉你下一颗点什么通货、让你点选实际结果，并自动累计花费。',
    'Follow this plan move by move with the game open: it shows what to use next, and you pick what happened.': '开着游戏跟着一步步点：它会告诉你下一步用什么，你只需点选实际结果即可。',
    'Your weapon is done.': '你的武器已经做好了！',
    'It has the modifiers you asked for; the others can be anything.': '它已经拥有你需要的核心词缀，其余词缀随意即可。',
    'Finished.': '成品完成！',
    'Next:': '下一步操作：',
    'You spent about': '本次累计花费约',
    'Spent so far': '目前累计花费',
    '— each move counted at the plan’s average price for it.': '—— 每步按方案的平均通货价格累计。',
    'bin this item and start again on a new base': '放弃这件胚子，换一件新底材重新开始',
    '— with what drops, that is a better bet than finishing this one.': '—— 按掉落权重算，换新底材比硬修这件更划算。',
    '— finishing this one would cost more than starting over.': '—— 硬修这件的成本比换新底材重来更高。',
    'Done — I have a new base': '好了 —— 我已换上新底材',
    'It offers three modifiers and you keep one. Keep the': '渎灵会给出 3 条词缀供选择，请优先选',
    'first of these that is on offer': '下方列表中排最靠前的那一条',
    ', then pick it here:': '，然后在下方点选你实际拿到的结果：',
    '↻ All three below this line? Throw them back with the': '↻ 如果三条全在这条线以下？请用',
    ', then keep the best of the new three.': '重掷一次，然后从新出的三条里选最好的。',
    'Use it in game, then pick what happened:': '在游戏里点完这一步后，点选实际发生了什么：',
    'The app stopped before it was sure this is the best plan. It is a plan that finishes.': '求解器在确认全局最优前到达时限，但这仍是一条能保证完工的有效路线。',
    'This is the plan': '当前展示的是',
    ': the solver ran out of time before the craft settled with bones, which could only make it cheaper. Every cost to finish here is a ceiling.': '：求解器在带骨头收敛前达到时限（带骨头只会更便宜），这里的剩余成本均为上限值。',
    'The solver stopped before proving this plan the cheapest. It is a plan that finishes, and every cost to finish here is a ceiling.': '求解器在证明最低价前达到时限，但该路线可保证完工，所有剩余成本均为上限值。',
    'Picked up where you left off.': '已恢复你上次做到一半的进度。',
    '· still to spend': '· 预计还需花费',
    'on average': '平均',
    'on average.': '（平均）。',
    'Your item:': '当前装备状态：',
    'Start again': '重新开始',
    'Lost your place? Paste the item from the game and Craft along picks up from it. To go back to where the plan began, use': '点乱了找不到进度？直接从游戏内粘贴当前装备，跟着做会自动定位进度。要重头开始请点',
    'Moved to the item you pasted.': '已定位到你粘贴的装备状态。',
    'Craft along picks up from this item.': '跟着做将从这件装备的当前状态接续。',
    'Nothing that helps — the item counts the same as before': '没出有用词缀 —— 对路线而言状态无变化',
    'Finished': '成品完成',

    // Policy Graph & Main Route
    'The route': '核心路线',
    'Full graph': '完整状态图',
    'The way most crafts that finish go. Switch to the graph to see what happens when a roll misses.': '这是绝大多数成功做装会走的主路线。切换到“完整状态图”可查看点歪后的补救分支。',
    'Every state the policy can reach, and how it moves between them. Click a box for its detail.': '策略可能到达的每一个装备状态及转移方式。点击任意状态方块可查看详情。',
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
    'another roll holds its family — the mod below this tier, or another mod of the family — annul before re-adding': '同词池已被占用（低于目标阶位或同组其他词缀）—— 需先剥离再重新添加',
    'Junk to clear': '需清理的废词',
    'none': '无',
    '· one of them was placed by a Desecration, which blocks desecrating again until it goes': '· 其中一条来自渎灵，在清除它之前无法再次渎灵',
    'Placed by a Desecration': '由渎灵词池生成',
    '· a mod you wanted, but while it is here the item can’t be desecrated again': '· 是你需要的词缀，但它存在期间无法再次渎灵',
    'Cost to finish': '距离成品期望成本',
    'Best move': '当前最优操作',
    '— a step backwards': '—— 回退一步',
    'back to the base you started from, nothing on it': '回到初始白板底材（无任何词缀）',
    'Start over with a new base': '放弃当前胚子，换新底材重来',
    'No route to show yet.': '暂无可展示的完整路线。',
    'No route to show: the solver stopped before its policy settled, and none of the states it explored reaches the target. Raise the search effort and run it again.': '暂无完整路线：求解器在策略收敛前到达时限，当前探索的状态尚未连通至目标。请调高搜索深度重新计算。',
    'The solver stopped before its policy settled, and what it had worked out does not reach your target — every state it explored still needs more mods than it found a way to add. The states below are real, but they are a dead end, not a plan. Raise': '求解器在策略收敛前到达时限，目前探索到的状态尚未连通至目标。下方状态都是真实存在的，但还不是完整方案，请调高',
    'Each square is an item state, from': '每个方块代表一个装备状态，从左边的',
    '(left) to the target (right). Solid arrows are progress; dashed amber arrows are': '流向右侧的成品目标。实线箭头表示推进；琥珀色虚线箭头表示',
    'bricks': '翻车/回退',
    '— a bad roll (a miss, or a target rolled': '—— 点歪了（出废词，或目标词缀出在',
    'below its tier': '低于目标阶位',
    'so its family is blocked) that sends you back a step, which the policy then digs out of.': '导致词池被占）使进度倒退一步，随后由策略自动补救。',
    'one of': '其一：',

    // Start From Item / What To Buy / Frontier / Alternatives / RoutesToggle
    'Start from an item you buy instead': '直接买半成品继续做对比表',
    'Buy an item that already has some of the target modifiers, then finish the craft from it. Type what the item costs on trade to see whether that beats crafting from scratch.': '买一件已自带部分目标词缀的半成品再接着做。在下方填入市集实价，即可对比是否比从白板从零开始更省钱。',
    'Not available for a craft that starts from fractured modifiers: that item is already the start, so there is no white base for a bought one to replace.': '带分裂锁定起手的方案不适用此对比：该锁词底材本身已是起点，无需对比买半成品。',
    'Every row here is a cost from the solve above, and that solve stopped before its costs settled — so there is no list to trust yet.': '此表依赖上方完全收敛的成本数据，由于上方求解提前中止，暂不展示对比表。',
    'With a single target there is nothing to start from: an item already holding it is the finished item.': '只有 1 条目标词缀时，买来就等于成品，无需半成品对比。',
    'What to look for when you buy one': '买半成品底材该挑什么词缀',
    'The best modifiers to already have, and what finishing costs from there — measured against': '最值得优先自带的词缀组合，以及从该半成品完工还需花费 —— 对比基准为',
    'for the same base carrying none of them.': '（同底材白板从零开始）。',
    'Cost is back-loaded': '成本呈后置递增',
    ', so read the percentages rather than counting modifiers: the last one is usually worth more than the first few together.': '，请看省钱百分比而不是数词缀条数：最后 1 条往往比前面几条加起来还贵。',
    'Each row assumes the': '每一行均假设',
    'Crafting from scratch costs': '从白板从零开始做需要',
    '— the white base counted as free; set': '—— 当前白板底材按 0 计价；如有底材费请设置',
    'if it is not': '以获得准确对比',
    'Modifiers already on the item': '半成品已自带词缀数',
    'Trade prices in': '市集价格单位',
    'Item to buy': '选购半成品词缀',
    'The item you buy': '购买的半成品',
    'Pay at most': '最高值得出价',
    'Trade price': '市集实价',
    'Route': '路线',
    'Route ▸': '查看路线 ▸',
    'Hide route': '收起路线',
    'Hide this route': '收起此路线',
    'best buy': '最划算',
    'Best of the items you priced:': '你填价的半成品中最划算的是：',
    'None of the items you priced beats crafting from scratch: the cheapest,': '你填价的半成品均不如从零自做划算：最便宜的',
    ', comes to': '总计需要',
    'than crafting from scratch.': '（对比从零开始）。',
    'The price sheet has no prices for items with specific modifiers, so type what you find on trade — a dot or a comma both work (0.5 or 0,5). Each row assumes the': '价格表不含具体半成品市价，请自行查阅市集后填入（支持小数点或逗号如 0.5）。每行均假设',
    ': a listing that also carries modifiers you do not want costs more to finish, because they have to come off first. If a bought item goes badly, the plan may drop it and start over from a white base when that is cheaper than fixing it — what you paid is spent either way.': '：如果半成品还带多余废词，完工成本会更高（需先清理）。若中途点歪，当换白板重来比硬修更省时，路线也会建议止损重来。',
    'From this item the cheapest move is to start over from a white base — it saves nothing over crafting from scratch.': '从这件半成品出发的最省做法就是换白板重来 —— 相比从零做装省不了任何钱。',
    'Route from': '起步路线：',
    '— finishing costs': '—— 完工还需',
    'Target modifiers already on the item': '半成品上已有的目标词缀',
    'The true expected cost of finishing the craft from this item': '从该半成品做到成品的真实期望剩余成本',
    'Crafting from scratch minus the cost to finish: pay less than this and you come out ahead': '从零做装总成本减去剩余完工成本：市集价低于此数即为赚到',
    'Trade price plus the cost to finish': '市集买入价 + 剩余完工期望成本',
    'Not a price — type a number, like 12 or 0.5': '请输入有效价格数字，例如 12 或 0.5',
    'Already on it': '已带词缀',
    'Finishing costs': '完工还需',
    'vs bare': '相比白板省',
    'Trade search': '市集搜索',
    'Worth nothing on its own:': '单独存在几乎无省钱价值：',
    'rest of the item is empty': '其余词缀槽位均为空',
    '. A listing that also carries modifiers you do not want costs more than this to finish, because they have to come off first.': '。带有多余废词的市集半成品完工成本会更高，因为必须先把废词洗掉。',
    'Drawing the route…': '正在生成路线图…',

    // Step-by-step routes & Alternatives
    'Step-by-step routes': '固定顺序逐步路线',
    'Hide step-by-step routes': '收起固定顺序路线',
    'Step-by-step routes (per-plan view)': '固定顺序逐步路线（单路径视图）',
    'Every slam here must hit one': '这里的每一步都要求精准命中某一条',
    'named': '指定的',
    'mod, where the policy above takes whatever lands — which is why this figure is so much larger. Kept for completeness.': '词缀，而上方的最优动态策略会灵活利用各种出词结果，所以这里数字会大很多，仅作参考。',
    'Your options — likeliest first': '可选固定路线 —— 按成功率从高到低',
    'stopped early — raise Search effort for more': '搜索提前中止 —— 调高搜索深度可查看更多方案',
    'No step-by-step route for this craft.': '该目标没有纯固定顺序的路线。',
    'No achievable plan — every path scored 0%.': '未找到可行方案 —— 所有路径成功率均为 0%。',
    'Nothing this search tried worked. The usual cause is a target tier gated above the item level, or a mod that can’t roll on this base — try a lower target tier or a higher item level. If neither applies, the craft may still be possible by a route the planner doesn’t explore.': '本次搜索未找到可行方案。常见原因是目标阶位高于底材物等限制，或该底材无法洗出此词缀 —— 请尝试降低阶位或提高物品等级。',
    'Your item already matches the target — no currency needed.': '你的装备已经满足所有目标要求 —— 无需再消耗通货！',
    'chance per attempt': '单次尝试成功率',
    'what one run costs': '单轮尝试成本',
    'likeliest': '最高成功率',
    'Closest crafts for': '该预算内最接近的替代方案：',
    'stopped early': '提前中止',
    'Each row is a real item and your chance of': '每一行都是一件可实际做出的替代装备，以及你在预算内',
    'finishing it': '成功做出它',
    'for ≤': '（花费 ≤',
    '— not an average cost, which busts about half the time. Ranked closest to what you asked for first, so the odds rise as you read down.': '）的概率 —— 而非有一半几率超支的平均值。列表按与原目标接近程度排序，越往下成功率越高。',
    'in budget': '预算内',
    'your target': '原目标',
    'best fit': '最佳折中',
    'lower tiers': '降阶替代',
    'No craftable alternative found.': '预算内未找到可行的替代方案。',
    'Show the cheapest way to reach this item': '查看打造此替代品的最低成本路线',
    'The node cap stopped the search early — farther alternatives may exist. The ends of this list are solid; the middle is sampled.': '节点数达到上限提前结束了搜索 —— 列表头尾可靠，中间为采样结果。',
    'The planner can’t build this target': '规划器无法构建该目标',
    'The planner can’t plan this craft': '规划器无法规划该做装方案',
    'No true expected cost for this craft': '该做装方案暂无真实期望成本',
    'No route reaches this target from your item — usually the target needs more mods than fit, or a tier gated above the item level.': '无法从当前装备到达该目标 —— 通常是因为目标词缀数量超限，或某条阶位超过了底材物等。',
    'No route reaches this tablet.': '无法洗出该碑牌词缀组合。',
    'How this craft is planned': '做装规划方式',
    'without Desecration': '不含渎灵方案',
    'ceiling': '成本上限',
    'floor': '成本下限',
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
    'Click to add': '点击添加',
    'Click to remove': '点击移除',
    '— full': '—— 已满',
    'this side is full — click a picked one to remove it first': '该侧词缀已满 —— 请先点击已选词缀移除一条',
    'Read from few sightings, so the odds are rough': '样本数较少，出现概率为粗略估算',
    'Crafting it costs': '洗出成品平均成本',
    'Why this plan': '方案说明',
    'An average craft uses': '平均每做一块成品消耗',
    'Selling what lands on the way': '途中洗出高价值词缀直接卖掉',
    'Your prices are counted: the plan fills a tablet holding one of these to four modifiers and sells it, whenever that beats carrying on.': '已按你的填价计算：当洗出下列高价值组合且直接卖掉比继续洗更划算时，补满 4 词缀直接出售。',
    'Type what one of these sells for, and the craft is recounted with you selling it whenever that pays.': '填入下列热门词缀组合的市集售价，工具会重新计算途中顺手出货后的净成本。',
    'Recounting with your prices…': '正在按你填的价格重新计算…',
    'What it sells for:': '成品售价：',
    'Show prices in': '价格显示单位',
    'What to do with each tablet': '每种半成品碑牌的下一步操作表',
    'Whatever a roll leaves you holding, the plan’s next move for it.': '无论当前洗出了什么词缀状态，对照下表执行最优下一步。',
    'You hold': '当前手上的碑牌',
    'Next': '下一步操作',
    'Still to spend': '预计还需花费',
    'Stop': '停手重开',
    'means the plan starts a fresh tablet instead — this one can still be run or sold; the plan simply counts it at nothing.': '代表最优策略选择换一块新碑牌重洗 —— 原碑牌仍可自刷或卖掉，只是模型暂按 0 价值计。',
    'What finishing from here still costs, on average': '从当前状态洗到目标的平均剩余成本',
    'Tip · buy a Magic one instead': '省钱提示 · 直接买魔法底子更划算',
    'A Magic tablet with one modifier you do not want can stand in for a plain one — worth more when the modifier sits on the side the craft does not need. Pay no more than this for one; a plain tablet is': '带一条无关词缀的魔法碑牌可以替代白板起手（当那条废词占在你不需要的那一侧时甚至更值钱）。买入价不要高于下方上限；白板当前价为',
    'worth up to': '最高值',
    '— more than a plain one': '—— 比白板更值钱',
    '— less than a plain one: only under this price': '—— 低于白板：仅在低于此价时值得买',
    '— about a plain one': '—— 与白板价值相近',
    'Add your own:': '自定义监控词缀组合：',
    'Add to the list': '添加到监控列表',
    '— a modifier —': '— 选择第一条词缀 —',
    '— and, with it (optional) —': '— 搭配第二条词缀（选填）—',
    'Super jackpot': '超级大奖',
    'Jackpot': '大奖',
    'Very good': '极佳',
    'Good': '不错',
    'Yours': '自定义',
    'Fresh tablets': '纯换新碑牌洗',
    'Chaos rerolls': '纯混沌石洗',
    'Fresh tablets + Chaos': '换新碑牌 + 混沌石混合洗',
    'Straight up': '直接点',
    'The tablet you asked for': '你的目标碑牌',
    'worth more than the tablet you asked for': '比你原本要做的碑牌更值钱',
    'No plain-tablet price makes it pay: the orbs alone cost more than it brings back.': '无论白板多便宜都亏本：光是通货消耗就超过了成品售价。',
    'At a dearer or cheaper tablet the plan adapts, so the real line may sit a little higher.': '随着白板价格变动策略会自动调整，实际盈亏平衡点可能略高。',
    'Opens the trade site: Magic, 10 uses, holding only this side': '打开市集：魔法品质、满 10 次使用、仅带该侧词缀',
    "Opens the trade site: Magic, 10 uses, holding only this side's modifier, instant buyout, cheapest first": '打开市集：魔法品质、满 10 次使用、仅带该侧词缀、一口价从低到高',
    'Opens the trade site with this search filled in': '打开官方市集并自动填好此搜索条件',
    'Opens the trade site. This modifier shares its wording with a similar one, so the search may list both.': '打开官方市集。该词缀与相近词缀文案重合，结果可能包含两者。',
    'Modifier odds:': '词缀权重数据来源：',
    'The tablet data could not be loaded:': '碑牌数据加载失败：',
    'No modifier on that side can sit beside the ones you picked.': '该侧已没有可以与你所选词缀共存的词缀。',
    'The site was updated while this ran — reload the page and try again.': '计算期间网站已更新 —— 请刷新页面后重试。',

    // Streamer Gear Tab
    'Gear other people are wearing': '热门主播实战装备参考',
    'Pick an item to see how it was built, then load it into': '挑选一件装备查看词缀构成，然后一键导入到',
    'Beta — still being finished.': '测试版 —— 仍在持续完善中。',
    'A handful of streamers for now, and their gear is a snapshot refreshed every week rather than live. A few item bases aren’t in this app’s data yet, so those items can’t be read, and a Sanctified roll counts as the best normal tier, so that item really cost more. The tab always says what it left out.': '目前收录了部分热门主播的每周装备快照（非实时）。少数新底材尚未收录所以无法解析，圣化词缀按最高普通阶位估算（实际造价更高）。',
    'Couldn’t load the gear file. Everything else in the app still works.': '主播装备快照加载失败，网站其他功能不受影响。',
    'Read from public': '数据读取自公开',
    'Character': '选择主播角色',
    '— a snapshot, not live.': '—— 每周快照，非实时数据。',
    'Not shown:': '未显示部位：',
    '— a Unique can’t be crafted.': '—— 传奇装备无法常规做装。',
    'This one was made with a rune.': '这件装备使用了特殊做装符文。',
    'Craft this from scratch': '从零复刻这件装备',
    'Craft this from scratch →': '从零复刻这件装备 →',
    'I have some of these': '我已有其中几条词缀',
    'I have some of these →': '我已有其中几条词缀 →',
    'I own this one': '载入为我拥有的装备',
    'I own this one →': '载入为我拥有的装备 →',
    '— makes it the target on': '—— 将其设为目标并跳转到',
    '— puts it on': '—— 将其载入到',
    'as the item you hold, replacing what is there.': '作为你当前持有的装备（会覆盖原配置）。',
    'Nothing to take from this one — it is finished.': '此装备已无可继续打造的条目。',

    // Modals (Rate / What Next / Report)
    'Rate POE2HTC': '为 POE2HTC 评分',
    'Thank you!': '感谢你的反馈！',
    'It really helps.': '这对我帮助很大。',
    'It helps decide what comes next.': '这会帮助决定接下来优先开发什么功能。',
    'Your rating helps me a lot': '你的评分对我非常有帮助',
    '— even just the stars. It tells me what works and what to fix next.': '—— 哪怕只点个星级，也能让我知道哪里好用、哪里需要改进。',
    'How do you like the app?': '你觉得这个工具怎么样？',
    'What’s good, and what isn’t?': '哪些地方好用，哪些地方不好用？',
    'No email, no name, no account — only the stars, your words and the app version are sent.': '无需邮箱、姓名或账号 —— 仅发送星级、留言与应用版本号。',
    'No email, no name, no account — only your words and the app version are sent.': '无需邮箱、姓名或账号 —— 仅发送留言与应用版本号。',
    'What you liked, what confused you, what’s missing…': '喜欢哪里、哪里看不懂、或者希望加什么功能…',
    'What do you want next?': '你希望下一个版本加入什么功能？',
    'A feature, a tab, an item class it should plan, something that would save you time — in your own words.': '想要的新功能、装备类型或任何省时改进 —— 畅所欲言即可。',
    'I’d like the app to…': '我希望这个工具能够…',
    'Fill in the two lines, copy, and paste it wherever suits you. The': '填好上方两行后复制粘贴即可。附带的',
    'Workspace': '工作区链接',
    'link reproduces the exact base, mods and tiers you are looking at, which is usually the whole difference between a bug that gets fixed and one that doesn’t. Nothing is sent from here.': '能精确还原你当前的底材、词缀和阶位，方便作者复现修复。本页面不会自动发送任何数据。',
    'Paste in Discord': '去 Discord 粘贴反馈',
    'Open a GitHub issue': '提交 GitHub Issue',
    'Open Discord': '打开 Discord',
    '— Discord needs no account.': '—— Discord 可直接查看。',
    'Paste it into Discord or a GitHub issue.': '粘贴到 Discord 或 GitHub Issue 即可。',
    'Your browser blocked clipboard access.': '浏览器拦截了剪贴板访问权限。',
    'Bad': '很差',
    'Not great': '一般',
    'OK': '还行',
    'Good': '好用',
    'Great': '超赞',
  };

  // ── Dynamic Regex Translators ─────────────────────────────────────────────
  function translateActionPhrase(str, terms) {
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

  /** Translate one PolicyGraph route step clause like "aims for ...", "adds a junk suffix", "clears 2 junk prefixes" */
  function translateRouteClause(clause, mods) {
    let m;
    if ((m = /^aims for (.+)$/.exec(clause))) {
      const inner = m[1].split(' + ').map((p) => mods.translateModText(p) || p).join(' + ');
      return `目标出「${inner}」`;
    }
    if ((m = /^loses (.+)$/.exec(clause))) {
      const inner = m[1].split(' + ').map((p) => mods.translateModText(p) || p).join(' + ');
      return `会失去「${inner}」`;
    }
    if ((m = /^blocks (.+)$/.exec(clause))) {
      const inner = m[1].split(' + ').map((p) => mods.translateModText(p) || p).join(' + ');
      return `会卡住「${inner}」`;
    }
    if ((m = /^adds a junk (prefix|suffix)$/.exec(clause))) {
      return `补 1 条废${m[1] === 'prefix' ? '前缀' : '后缀'}（垫词）`;
    }
    if ((m = /^adds (\d+) junk (prefix|suffix)es$/.exec(clause))) {
      return `补 ${m[1]} 条废${m[2] === 'prefix' ? '前缀' : '后缀'}（垫词）`;
    }
    if ((m = /^clears a junk (prefix|suffix)$/.exec(clause))) {
      return `清掉 1 条废${m[1] === 'prefix' ? '前缀' : '后缀'}`;
    }
    if ((m = /^clears (\d+) junk (prefix|suffix)es$/.exec(clause))) {
      return `清掉 ${m[1]} 条废${m[2] === 'prefix' ? '前缀' : '后缀'}`;
    }
    return null;
  }

  function translateDynamic(str, helpers) {
    const { terms, mods } = helpers;

    // 1. Essence names ("Greater Essence of Alacrity", "Lesser Essence of Abrasion", "Adaptive Alloy")
    const ess = terms.translateEssenceName(str);
    if (ess) return ess;

    // 2. Action labels ("Exalt (Sinistral, Greater)", "Chaos + Omen of Whittling")
    const act = translateActionPhrase(str, terms);
    if (act) return act;

    // 3. PolicyGraph main route step descriptions:
    //    "aims for +# to Level of all Minion Skills"
    //    "adds a junk suffix"
    //    "clears a junk suffix · aims for ..."
    if (/^(?:aims for|loses|blocks|adds |clears )/.test(str)) {
      const parts = str.split(' · ');
      const mapped = parts.map((p) => translateRouteClause(p, mods));
      if (mapped.some((x) => x !== null)) {
        return parts.map((p, i) => mapped[i] ?? p).join(' · ');
      }
    }

    // 4. PolicyGraph probability badges on route rows:
    //    "0.66% onward · 99% back", "33% onward", "<0.1% onward · 99% back", "5% finishes it", "12% no change, again"
    if (/(?:onward|finishes it|no change, again|back)$/.test(str) && /%/.test(str)) {
      const translated = str
        .replace(/([<>]?\d+(?:\.\d+)?%)\s+onward/g, '$1 推进')
        .replace(/([<>]?\d+(?:\.\d+)?%)\s+finishes it/g, '$1 完工')
        .replace(/([<>]?\d+(?:\.\d+)?%)\s+no change, again/g, '$1 不变重来')
        .replace(/([<>]?\d+(?:\.\d+)?%)\s+back/g, '$1 回退');
      if (translated !== str) return translated;
    }

    // 5. PolicyGraph header / controls / state chips:
    //    "Full graph · 24 states", "Showing 12 of 24 states", "Every state (24)", "90% of outcomes", "↺ start over · 12 ex"
    let m;
    if ((m = /^Full graph · (\d+) states?$/.exec(str))) {
      return `完整状态图 · ${m[1]} 个状态`;
    }
    if ((m = /^Every state \((\d+)\)$/.exec(str))) {
      return `全部状态 (${m[1]})`;
    }
    if ((m = /^(\d+)% of outcomes$/.exec(str))) {
      return `覆盖 ${m[1]}% 常见结果`;
    }
    if ((m = /^Showing (\d+) of (\d+) states?$/.exec(str))) {
      return `当前显示 ${m[1]} / ${m[2]} 个状态`;
    }
    if ((m = /^of (\d+) states? — ([\d.]+)% of what a craft actually runs into\.$/.exec(str))) {
      return `/ ${m[1]} 个状态 —— 覆盖实际做装中 ${m[2]}% 的常见情况。`;
    }
    if ((m = /^Each square is an item state, from (.+?) \(left\) to the target \(right\)\. Solid arrows are progress; dashed amber arrows are$/.exec(str))) {
      const startMap = { 'a white base': '白板底材', 'your item': '你的当前装备', 'the item you buy': '买入的半成品', 'a plain tablet': '普通白板碑牌' };
      const st = startMap[m[1].toLowerCase()] || m[1];
      return `每个方块代表一个装备状态，从左侧的${st}流向右侧成品目标。实线箭头表示推进；琥珀色虚线箭头表示`;
    }
    if ((m = /^(\d+) states? that look (?:alike|identical) here$/.exec(str))) {
      return `${m[1]} 个等价状态`;
    }
    if ((m = /^Highlighting (\d+) of (\d+) states — everything that reaches this one and everything it reaches\.$/.exec(str))) {
      return `已高亮 ${m[1]} / ${m[2]} 个相关状态（所有上游来源与下游去向）。`;
    }
    if ((m = /^↺ start over · (.+)$/.exec(str))) {
      return `↺ 换新底材重来 · ${m[1]}`;
    }
    if ((m = /^What (.+) does from here$/.exec(str))) {
      const inner = translateActionPhrase(m[1], terms) || terms.CURRENCIES[m[1]] || m[1];
      return `在此状态使用「${inner}」的结果概率`;
    }
    if ((m = /^(\d+) mods?( · \d+ blocked)?( · \+\d+ junk)?( · desecrated)?$/.exec(str))) {
      let out = `${m[1]} 条目标词`;
      if (m[2]) out += m[2].replace('blocked', '卡阶位');
      if (m[3]) out += m[3].replace('junk', '废词');
      if (m[4]) out += ' · 含渎灵';
      return out;
    }
    if ((m = /^(\d+) \((\d+) prefix, (\d+) suffix\)$/.exec(str))) {
      return `${m[1]} 条（${m[2]} 前缀，${m[3]} 后缀）`;
    }
    if ((m = /^asked at tier (\d+) or better$/.exec(str))) {
      return `要求 T${m[1]} 或更高阶`;
    }

    // 6. BaseSelect Element Variants: "Any element · Acrid Wand, Attuned Wand +7" or "Fire only · Volatile Wand"
    if ((m = /^(Any element|Fire only|Cold only|Lightning only|Physical only|Chaos only)\s*·\s*(.+)$/.exec(str))) {
      const head = terms.BASE_VARIANTS[m[1]] || m[1];
      const names = m[2].replace(/\s*\+(\d+)$/, ' 等共+$1种').split(', ').map((n) => {
        const sub = /^(.+?)( 等共\+\d+种)$/.exec(n);
        if (sub) return (terms.ELEMENT_BASE_NAMES[sub[1]] || sub[1]) + sub[2];
        return terms.ELEMENT_BASE_NAMES[n] || n;
      }).join('、');
      return `${head} · ${names}`;
    }

    // 7. Tier option labels: "T1 · any · 165–179", "T2 · of the Sky · ilvl 11 · 5–7", "desecrated · ilvl 75 · 10–15"
    if ((m = /^(T\d+)( · any)?( · [^·]+)?( · ilvl \d+)?( · .+)?$/.exec(str))) {
      if (m[2] || m[4]) {
        let out = m[1];
        if (m[2]) out += ' · 任意阶';
        if (m[3]) out += m[3];
        if (m[4]) out += m[4].replace('ilvl', '物等');
        if (m[5]) out += m[5];
        return out;
      }
    }
    if ((m = /^(desecrated|Lesser|Normal|Greater|Perfect)( · ilvl \d+)?( · .+)?$/.exec(str))) {
      if (m[2] || m[3]) {
        const headMap = { desecrated: '渎灵', Lesser: '低阶', Normal: '普通', Greater: '高阶', Perfect: '完美' };
        let out = headMap[m[1]] || m[1];
        if (m[2]) out += m[2].replace('ilvl', '物等');
        if (m[3]) out += m[3];
        return out;
      }
    }
    if ((m = /^((?:Lesser |Normal |Greater |Perfect )?Essence of [^·]+)( · ilvl \d+)( · .+)?$/.exec(str))) {
      const eName = terms.translateEssenceName(m[1]) || m[1];
      return `${eName}${m[2].replace('ilvl', '物等')}${m[3] || ''}`;
    }

    // 8. Target item heading & item status badges
    if ((m = /^Target item \((\d+) mods?\)$/.exec(str))) return `目标装备（${m[1]} 条词缀）`;
    if ((m = /^Target item \((\d+) slots?, (\d+) mods?( named)?\)$/.exec(str))) {
      return `目标装备（${m[1]} 个槽位，已指定 ${m[2]} 条词缀）`;
    }
    if ((m = /^✓ on your item \((.+)\)$/.exec(str))) return `✓ 装备已有（${m[1].replace('ilvl', '物等')}）`;
    if ((m = /^↻ yours is (.+) — must re-roll$/.exec(str))) return `↻ 当前为 ${m[1].replace('ilvl', '物等')} —— 需重洗提阶`;
    if ((m = /^Last solve took ([\d.]+)s$/.exec(str))) return `上次计算耗时 ${m[1]} 秒`;
    if ((m = /^Your item has done ([\d.]+)% of this craft$/.exec(str))) return `你当前装备已完成整体造价的 ${m[1]}%`;
    if ((m = /^— it saves (.+)$/.exec(str))) return `—— 已省下 ${m[1]}`;

    // 9. Currency exclusions summary
    if ((m = /^(\d+) excluded$/.exec(str))) return `已排除 ${m[1]} 项`;
    if ((m = /^— excluding all (.+)$/.exec(str))) {
      const raw = m[1];
      const key = Object.keys(terms.CURRENCIES).find((k) => k.toLowerCase() === raw.toLowerCase());
      const mapped = key ? terms.CURRENCIES[key] : (raw === 'omens' ? '预兆' : raw === 'greater and perfect orbs and essences' ? '高阶与完美通货及精华' : raw);
      return `—— 已排除全部${mapped}`;
    }
    if ((m = /^— excluding only (.+)$/.exec(str))) {
      const parts = m[1].split(', ').map((p) => terms.OMENS[p] || terms.CURRENCIES[p] || UI_EXACT[p] || p);
      return `—— 仅排除：${parts.join('、')}`;
    }

    // 10. ExampleCrafts / StarterRecipes / StreamerGear
    if ((m = /^From (.+) build$/.exec(str))) return `来自 ${terms.CLASSES[m[1]] || m[1]} 流派`;
    if ((m = /^A hard-hitting (.+)$/.exec(str))) return `高伤害${terms.ITEM_CATEGORIES[m[1]] || m[1]}`;
    if ((m = /^A fast-attacking (.+)$/.exec(str))) return `高攻速${terms.ITEM_CATEGORIES[m[1]] || m[1]}`;
    if ((m = /^A fast-casting (.+)$/.exec(str))) return `高施速${terms.ITEM_CATEGORIES[m[1]] || m[1]}`;
    if ((m = /^Uses ([\d–-]+) bases?$/.exec(str))) return `平均消耗 ${m[1]} 件底材`;
    if ((m = /^usually (\d+)[–-](\d+) bases$/.exec(str))) return `通常消耗 ${m[1]}–${m[2]} 件底材`;
    if ((m = /^From item level (\d+)$/.exec(str))) return `从物品等级 ${m[1]} 起可用`;
    if ((m = /^Up to item level (\d+)$/.exec(str))) return `最高支持到物品等级 ${m[1]}`;
    if ((m = /^ilvl (\d+)[–-](\d+)$/.exec(str))) return `物等 ${m[1]}–${m[2]}`;
    if ((m = /^ilvl (\d+)$/.exec(str))) return `物等 ${m[1]}`;
    if ((m = /^· ilvl (\d+)$/.exec(str))) return `· 物等 ${m[1]}`;
    if ((m = /^· level (\d+)$/.exec(str))) return `· 等级 ${m[1]}`;
    if ((m = /^All (\d+) modifiers come across\.$/.exec(str))) return `全部 ${m[1]} 条词缀均可完整导入。`;
    if ((m = /^(\d+) of (\d+) modifiers come across as the item you hold, for the reasons above\.$/.exec(str))) {
      return `可导入 ${m[1]} / ${m[2]} 条词缀作为当前持有装备（原因见上）。`;
    }

    // 11. RunePicker effect descriptions
    if (str === '— a second crafted modifier — Essence, Perfect Essence or Alloy') {
      return '—— 允许拥有第 2 条自制词缀（精华、完美精华或合金）';
    }
    if (str === '— a fourth suffix') return '—— 允许拥有第 4 条后缀';
    if ((m = /^— ([A-Z][a-z]+) modifiers to be rolled on it$/.exec(str))) {
      return `—— 允许洗出「${terms.RUNE_POOL_TAGS[m[1]] || m[1]}」符文专属词缀`;
    }
    if ((m = /^Allows ([A-Z][a-z]+) modifiers to be rolled on it\.$/.exec(str))) {
      return `允许该装备洗出「${terms.RUNE_POOL_TAGS[m[1]] || m[1]}」词缀。`;
    }

    // 12. StartFromItem / Profit / CostSpread / Alternatives dynamic strings
    if ((m = /^Compute again at (.+)$/.exec(str))) return `切换为「${UI_EXACT[m[1]] || m[1]}」深度重新计算`;
    if ((m = /^saves (.+)$/.exec(str))) return `省 ${m[1]}`;
    if ((m = /^(.+) more$/.exec(str)) && /\b(ex|chaos|div)\b/.test(m[1])) return `多花 ${m[1]}`;
    if ((m = /^([\d,]+) plans? checked$/.exec(str))) return `已评估 ${m[1]} 条固定路线`;
    if ((m = /^([\d,]+) items? checked$/.exec(str))) return `已评估 ${m[1]} 件替代方案`;
    if ((m = /^([\d,]+) crafts? played out, following the plan below(.*)$/.exec(str))) {
      return `已按下方策略模拟 ${m[1]} 次实战做装${m[2].includes('rough') ? '（长周期做装，结果供参考）' : ''}`;
    }
    if ((m = /^([\d,]+) crafts? played out$/.exec(str))) return `已模拟 ${m[1]} 次实战`;
    if ((m = /^kept (.+)$/.exec(str))) return `保留概率 ${m[1]}`;
    if ((m = /^≈ 1 in (.+) each orb$/.exec(str))) return `每颗约 ${m[1]} 分之 1`;
    if ((m = /^▲ Profit per (.+): about (.+) on average$/.exec(str))) {
      const noun = m[1] === 'tablet' ? '块碑牌' : '件装备';
      return `▲ 每${noun}平均净赚：约 ${m[2]}`;
    }
    if ((m = /^▼ Loss per (.+): about (.+) on average — buying one is cheaper$/.exec(str))) {
      const noun = m[1] === 'tablet' ? '块碑牌' : '件装备';
      return `▼ 每${noun}平均亏损：约 ${m[2]} —— 直接买成品更便宜`;
    }
    if ((m = /^You spend about (.+) a craft\. Type what it sells for to see if it pays\.$/.exec(str))) {
      return `单件做装平均投入约 ${m[1]}。填入成品售价即可查看是否盈利。`;
    }
    if ((m = /^turns up in (\d+)% of crafts$/.exec(str))) return `约 ${m[1]}% 的做装过程会顺带洗出`;
    if ((m = /^Stop — run or sell it, start a new (.+)$/.exec(str))) {
      return `停手 —— 自刷或卖掉，换新底子重洗`;
    }
    if ((m = /^· seen ([\d,]+) times?$/.exec(str))) return `· 样本出现 ${m[1]} 次`;
    if ((m = /^(\d+) of (\d+) picked$/.exec(str))) return `已选 ${m[1]} / ${m[2]}`;
    if ((m = /^Version ([\d.]+) — open the project on GitHub$/.exec(str))) return `版本 v${m[1]} —— 在 GitHub 查看源码`;

    // 13. Tablet empirical roll odds
    if ((m = /^1 in ([\d,.]+(?: (?:thousand|million|billion))?) rolls on this side$/.exec(str))) {
      return `该侧平均每 ${m[1]} 次出 1 次`;
    }
    if ((m = /^1 in ([\d,.]+(?: (?:thousand|million|billion))?)$/.exec(str))) {
      return `约 ${m[1]} 分之 1`;
    }

    // 14. Step targets in FrontierView / CraftAlong / PolicyGraph
    if ((m = /^any (prefix|suffix) — a throwaway for the next step to remove$/.exec(str))) {
      return `任意${m[1] === 'prefix' ? '前缀' : '后缀'} —— 垫词，供下一步移除`;
    }
    if ((m = /^removes (.+)$/.exec(str))) {
      const inner = m[1] === 'the throwaway prefix' ? '垫词前缀'
        : m[1] === 'the throwaway suffix' ? '垫词后缀'
        : (mods.translateModText(m[1]) || m[1]);
      return `移除 ${inner}`;
    }
    if ((m = /^−(.+?)\s{2}\+(.+)$/.exec(str))) {
      const rem = mods.translateModText(m[1]) || m[1];
      const add = mods.translateModText(m[2]) || m[2];
      return `−${rem}  +${add}`;
    }
    if ((m = /^\+(.+?)\s{2}−(.+?) \(random\)$/.exec(str))) {
      const add = mods.translateModText(m[1]) || m[1];
      const rem = m[2] === 'the throwaway prefix' ? '垫词前缀'
        : m[2] === 'the throwaway suffix' ? '垫词后缀'
        : (mods.translateModText(m[2]) || m[2]);
      return `+${add}  −${rem}（随机移除）`;
    }

    // 15. State description & CraftAlong outcomes (stateWords.ts)
    if ((m = /^(Magic|Rare|Normal) · (.+)$/.exec(str))) {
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
      rest = rest.split('; ').map((seg) =>
        seg.split(', and ').map((sub) =>
          sub.split(' + ').map((p) => mods.translateModText(p) || p).join(' + ')
        ).join('，且含')
      ).join('；');
      return `${rar} · ${rest}`;
    }

    if (/ (lands?|is removed|are removed)( — finished)?$/.test(str) || (str.includes(' · ') && /(lands?|removed)/.test(str))) {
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

    // 16. PasteItem summary lines
    if ((m = /^(\d+) prefixes?, (\d+) suffixes? — this replaces what’s on the tab\.$/.exec(str))) {
      return `已识别 ${m[1]} 条前缀、${m[2]} 条后缀 —— 点击将替换当前标签页配置。`;
    }
    if ((m = /^(\d+) mods? ready · (\d+) still need an answer and will be left off$/.exec(str))) {
      return `${m[1]} 条词缀已就绪 · 另有 ${m[2]} 条待确认（未确认将被忽略）`;
    }

    // 17. ExampleCrafts mod list comma-separated
    if (str.includes(', ') && !str.includes('.')) {
      const items = str.split(', ');
      if (items.length >= 2 && items.length <= 6) {
        const translated = items.map((x) => mods.translateModText(x) || terms.ITEM_CATEGORIES[x] || null);
        if (translated.every((t) => t !== null)) {
          return translated.join('、');
        }
      }
    }

    // 18. Aria-labels / Tooltips / Costs
    if ((m = /^Search on trade for (.+)$/.exec(str))) {
      return `在市集搜索：${UI_EXACT[m[1]] || m[1]}`;
    }
    if ((m = /^Add (.+) to your item$/.exec(str))) {
      const inner = mods.translateModText(m[1]);
      if (inner) return `将「${inner}」添加到装备`;
    }
    if ((m = /^Remove (.+) from the target$/.exec(str))) {
      const inner = mods.translateModText(m[1]);
      if (inner) return `从目标移除「${inner}」`;
    }
    if ((m = /^Remove (.+) from your item$/.exec(str))) {
      const inner = mods.translateModText(m[1]);
      if (inner) return `从装备移除「${inner}」`;
    }
    if ((m = /^Remove (.+) from the tablet$/.exec(str))) {
      const inner = mods.translateModText(m[1]);
      if (inner) return `从碑牌移除「${inner}」`;
    }
    if ((m = /^Fractured on the base: (.+)$/.exec(str))) {
      const inner = mods.translateModText(m[1]);
      if (inner) return `底材已分裂锁定：${inner}`;
    }
    if ((m = /^Pin as non-negotiable: (.+)$/.exec(str))) {
      const inner = mods.translateModText(m[1]);
      return `固定为不可妥协词缀：${inner || m[1]}`;
    }
    if ((m = /^Pinned — (.+)\. Click to unpin\.$/.exec(str))) {
      return `已固定 —— 预算搜索时保留此词。点击取消固定。`;
    }
    if ((m = /^([\d,]+(?:\.\d+)?) exalt-equivalents$/.exec(str))) {
      return `约合 ${m[1]} 崇高石`;
    }
    if ((m = /^Costs in (.+), patch ([\d.]+)(?:, prices as of (.+))?$/.exec(str))) {
      return `计价基准：${m[1]}，补丁 ${m[2]}${m[3] ? `，物价更新于 ${m[3]}` : ''}`;
    }
    if ((m = /^(.+) · patch ([\d.]+)(?: · prices as of (.+))?$/.exec(str))) {
      return `${m[1]} · 补丁 ${m[2]}${m[3] ? ` · 物价更新于 ${m[3]}` : ''}`;
    }

    return null;
  }

  NS.UI = {
    UI_EXACT,
    translateDynamic,
  };
})();
