// POE2HTC Simplified Chinese Modifier Dictionary (PoE2 0.5.0)
// 100% coverage of all 399 unique modifier lines in data/patches/0.5.0/mods.json (including all 48 Tablet mods).

(() => {
  'use strict';

  const NS = (globalThis.POE2HTC_ZH = globalThis.POE2HTC_ZH || {});

  // Exact mapping from English mod line template -> Simplified Chinese template.
  // Placeholders `#` correspond in order to captured values (or `#` when unresolved).
  const MOD_TEMPLATES = {
    '# Life Regeneration per second': '每秒回复 # 生命',
    '# Mana gained when you Block': '格挡时获得 # 魔力',
    '# to # Physical Thorns damage': '# 至 # 物理荆棘伤害',
    '#% Surpassing Chance to gain a Puppet Master stack whenever you use a Command Skill': '每当你使用指挥技能时，有 #% 超越几率获得 1 层傀儡大师',
    '#% additional Physical Damage Reduction': '额外获得 #% 物理伤害减免',
    '#% chance for Charms you use to not consume Charges': '你使用的护符有 #% 几率不消耗充能',
    '#% chance for Flasks you use to not consume Charges': '你使用的药剂有 #% 几率不消耗充能',
    '#% chance for Mace Slam Skills you use yourself to cause an additional Aftershock': '你亲自使用的锤类猛击技能有 #% 几率引发额外一次余震',
    '#% chance for Skills to retain 40% of Glory on use': '技能使用时有 #% 几率保留 40% 荣耀',
    '#% chance for Spell Skills to fire 2 additional Projectiles': '法术技能有 #% 几率额外发射 2 个投射物',
    '#% chance for an extra packs of Monsters around Vaal Beacons in Map': '地图中瓦尔信标周围有 #% 几率额外出现一群怪物',
    '#% chance to Chain an additional time': '有 #% 几率额外连锁 1 次',
    '#% chance to Daze on Hit': '击中时有 #% 几率造成眩晕',
    '#% chance to Pierce an Enemy': '有 #% 几率穿透 1 名敌人',
    '#% chance to add a Vaal Beacon Unique Monster to the Map': '有 #% 几率在地图中添加一名瓦尔信标传奇怪物',
    '#% chance to build an additional Combo on Hit': '击中时有 #% 几率额外获得 1 层连击',
    "#% chance to gain Nature's Archon when your Plants Overgrow": '你的植物过度生长时，有 #% 几率获得自然执政官',
    '#% chance to gain Onslaught on Killing Hits with this Weapon': '使用此武器击杀敌人时，有 #% 几率获得猛攻',
    '#% chance to gain an additional Crystal from Vaal Beacons in Map': '从地图中的瓦尔信标处有 #% 几率额外获得 1 枚水晶',
    '#% chance when collecting an Elemental Infusion to gain an': '拾取元素灌注时，有 #% 几率额外获得 1 个',
    'additional Elemental Infusion of the same type': '同类型的元素灌注',
    '#% chance when you Reload a Crossbow to be immediate': '装填战弩时有 #% 几率立即完成',
    '#% faster Curse Activation': '诅咒激活速度加快 #%',
    '#% increased Archon Buff duration': '执政官增益持续时间提高 #%',
    '#% increased Area of Effect for Attacks': '攻击技能范围提高 #%',
    '#% increased Armour': '护甲提高 #%',
    '#% increased Armour Break Duration': '破甲持续时间提高 #%',
    '#% increased Armour and Energy Shield': '护甲与能量护盾提高 #%',
    '#% increased Armour and Evasion': '护甲与闪避提高 #%',
    '#% increased Armour from Equipped Body Armour': '装备的胸甲提供的护甲提高 #%',
    '#% increased Armour, Evasion and Energy Shield': '护甲、闪避与能量护盾提高 #%',
    '#% increased Attack Damage while on Low Life': '低血时攻击伤害提高 #%',
    '#% increased Attack Speed': '攻击速度提高 #%',
    '#% increased Attack Speed while missing Runic Ward': '缺少符能障壁时攻击速度提高 #%',
    '#% increased Attack Speed while your Companion is in your Presence': '同伴在你存在范围内时，攻击速度提高 #%',
    '#% increased Block chance': '格挡几率提高 #%',
    '#% increased Cast Speed': '施法速度提高 #%',
    "#% increased Cast Speed for each different Non-Instant Spell you've Cast Recently": '近期每施放过一个不同的非瞬发法术，施法速度提高 #%',
    '#% increased Cast Speed when on Low Life': '低血时施法速度提高 #%',
    '#% increased Cast Speed while on Full Mana': '满魔时施法速度提高 #%',
    '#% increased Chaos Damage': '混沌伤害提高 #%',
    '#% increased Charm Charges gained': '护符充能获取提高 #%',
    '#% increased Charm Effect Duration': '护符效果持续时间提高 #%',
    '#% increased Cold Damage': '冰霜伤害提高 #%',
    '#% increased Cooldown Recovery Rate': '冷却回复速率提高 #%',
    '#% increased Cost Efficiency': '消耗效率提高 #%',
    '#% increased Cost Efficiency of Attacks': '攻击消耗效率提高 #%',
    '#% increased Critical Damage Bonus': '暴击伤害加成提高 #%',
    '#% increased Critical Damage Bonus for Attack Damage': '攻击伤害的暴击伤害加成提高 #%',
    '#% increased Critical Hit Chance': '暴击率提高 #%',
    '#% increased Critical Hit Chance for Attacks': '攻击暴击率提高 #%',
    '#% increased Critical Hit Chance for Spells': '法术暴击率提高 #%',
    '#% increased Critical Spell Damage Bonus': '法术暴击伤害加成提高 #%',
    '#% increased Curse Duration': '诅咒持续时间提高 #%',
    '#% increased Curse Magnitudes': '诅咒幅度提高 #%',
    '#% increased Damage against Enemies with Fully Broken Armour': '对完全破甲敌人造成的伤害提高 #%',
    '#% increased Damage while you have a Totem': '拥有图腾时伤害提高 #%',
    '#% increased Damage while your Companion is in your Presence': '同伴在你存在范围内时，伤害提高 #%',
    '#% increased Damage with Bow Skills': '弓类技能伤害提高 #%',
    '#% increased Damage with Warcries': '战吼伤害提高 #%',
    '#% increased Deflection Rating': '偏转值提高 #%',
    '#% increased Duration of Damaging Ailments on Enemies': '敌人身上伤害性异常状态的持续时间提高 #%',
    '#% increased Effect of your Mark Skills': '你的印记技能效果提高 #%',
    '#% increased Elemental Damage': '元素伤害提高 #%',
    '#% increased Elemental Damage with Attacks': '攻击元素伤害提高 #%',
    '#% increased Energy Shield': '能量护盾提高 #%',
    '#% increased Energy Shield Recharge Rate': '能量护盾充能速率提高 #%',
    '#% increased Energy Shield from Equipped Body Armour': '装备的胸甲提供的能量护盾提高 #%',
    '#% increased Evasion Rating': '闪避值提高 #%',
    '#% increased Evasion Rating from Equipped Body Armour': '装备的胸甲提供的闪避值提高 #%',
    '#% increased Evasion and Energy Shield': '闪避与能量护盾提高 #%',
    '#% increased Experience gain in Map': '地图中获得的经验提高 #%',
    '#% increased Explicit Chaos Modifier magnitudes': '外延混沌词缀幅度提高 #%',
    '#% increased Explicit Critical Modifier magnitudes': '外延暴击词缀幅度提高 #%',
    '#% increased Explicit Fire Modifier magnitudes': '外延火焰词缀幅度提高 #%',
    '#% increased Explicit Mana Modifier magnitudes': '外延魔力词缀幅度提高 #%',
    '#% increased Explicit Physical Modifier magnitudes': '外延物理词缀幅度提高 #%',
    '#% increased Explicit Resistance Modifier magnitudes': '外延抗性词缀幅度提高 #%',
    '#% increased Explicit Speed Modifier magnitudes': '外延速度词缀幅度提高 #%',
    '#% increased Exposure Effect': '曝露效果提高 #%',
    '#% increased Fire Damage': '火焰伤害提高 #%',
    '#% increased Flammability Magnitude': '易燃幅度提高 #%',
    '#% increased Flask Charges gained': '药剂充能获取提高 #%',
    '#% increased Flask Life Recovery rate': '药剂生命回复速率提高 #%',
    '#% increased Flask Mana Recovery rate': '药剂魔力回复速率提高 #%',
    '#% increased Freeze Buildup': '冰冻累积提高 #%',
    "#% increased Freeze Buildup if you've consumed an Power Charge Recently": '近期消耗过暴击球时，冰冻累积提高 #%',
    '#% increased Global Armour, Evasion and Energy Shield': '全局护甲、闪避与能量护盾提高 #%',
    '#% increased Glory generation': '荣耀生成提高 #%',
    '#% increased Gold found in Map': '地图中掉落的金币提高 #%',
    '#% increased Grenade Damage': '手雷伤害提高 #%',
    '#% increased Grenade Duration': '手雷持续时间提高 #%',
    '#% increased Ignite Magnitude': '点燃幅度提高 #%',
    '#% increased Immobilisation buildup': '定身累积提高 #%',
    '#% increased Life Cost Efficiency': '生命消耗效率提高 #%',
    '#% increased Life Regeneration Rate while moving': '移动时生命回复率提高 #%',
    '#% increased Life Regeneration rate during Effect of any Life Flask': '任意生命药剂生效期间，生命回复率提高 #%',
    '#% increased Lightning Damage': '闪电伤害提高 #%',
    '#% increased Magnitude of Ailments you inflict': '你施加的异常状态幅度提高 #%',
    '#% increased Magnitude of Bleeding you inflict': '你施加的流血幅度提高 #%',
    '#% increased Magnitude of Damaging Ailments you inflict': '你施加的伤害性异常状态幅度提高 #%',
    "#% increased Magnitude of Ignite if you've consumed an Endurance Charge Recently": '近期消耗过耐力球时，点燃幅度提高 #%',
    '#% increased Magnitude of Poison you inflict': '你施加的中毒幅度提高 #%',
    "#% increased Magnitude of Shock if you've consumed a Frenzy Charge Recently": '近期消耗过狂怒球时，感电幅度提高 #%',
    '#% increased Magnitude of Shock you inflict': '你施加的感电幅度提高 #%',
    '#% increased Mana Cost Efficiency': '魔力消耗效率提高 #%',
    '#% increased Mana Cost Efficiency if you have Dodge Rolled Recently': '近期闪避翻滚过时，魔力消耗效率提高 #%',
    '#% increased Mana Regeneration Rate': '魔力回复率提高 #%',
    '#% increased Mana Regeneration Rate while stationary': '静止时魔力回复率提高 #%',
    "#% increased Melee Damage if you've dealt a Projectile Attack Hit in the past eight seconds": '过去 8 秒内造成过投射物攻击击中时，近战伤害提高 #%',
    '#% increased Movement Speed': '移动速度提高 #%',
    '#% increased Movement Speed while Sprinting': '冲刺时移动速度提高 #%',
    '#% increased Pack Size for Monsters around Vaal Beacons in Map': '地图中瓦尔信标周围的怪物群规模提高 #%',
    '#% increased Pack Size in Map': '地图中怪物群规模提高 #%',
    '#% increased Physical Damage': '物理伤害提高 #%',
    '#% increased Presence Area of Effect': '存在范围提高 #%',
    '#% increased Projectile Damage': '投射物伤害提高 #%',
    '#% increased Projectile Speed': '投射物速度提高 #%',
    '#% increased Quantity of Gold Dropped by Slain Enemies': '被击败敌人掉落的金币数量提高 #%',
    '#% increased Quantity of Items dropped by Map Bosses': '地图首领掉落的物品数量提高 #%',
    '#% increased Quantity of Waystones dropped by Map Bosses': '地图首领掉落的引路石数量提高 #%',
    '#% increased Quantity of Waystones found in Map': '地图中发现的引路石数量提高 #%',
    '#% increased Rage Cost Efficiency': '盛怒消耗效率提高 #%',
    '#% increased Rarity of Items dropped by Map Bosses': '地图首领掉落的物品稀有度提高 #%',
    '#% increased Rarity of Items found': '物品稀有度提高 #%',
    '#% increased Rarity of Items found in Map': '地图中物品稀有度提高 #%',
    '#% increased Reload Speed': '装填速度提高 #%',
    '#% increased Reservation Efficiency of Herald Skills': '捷光环技能保留效率提高 #%',
    '#% increased Runic Ward': '符能障壁提高 #%',
    '#% increased Runic Ward Regeneration Rate': '符能障壁回复率提高 #%',
    '#% increased Skill Effect Duration': '技能效果持续时间提高 #%',
    '#% increased Skill Speed': '技能速度提高 #%',
    '#% increased Spell Damage': '法术伤害提高 #%',
    '#% increased Spell Damage per 100 Maximum Life': '每 100 点最大生命使法术伤害提高 #%',
    '#% increased Spell Damage per 100 maximum Mana': '每 100 点最大魔力使法术伤害提高 #%',
    '#% increased Spell Damage while on Full Energy Shield': '满能量护盾时法术伤害提高 #%',
    '#% increased Spell Damage while wielding a Melee Weapon': '装备近战武器时法术伤害提高 #%',
    '#% increased Spell Damage with Spells that cost Life': '消耗生命的法术伤害提高 #%',
    '#% increased Spell Physical Damage': '法术物理伤害提高 #%',
    '#% increased Spirit': '精魂提高 #%',
    '#% increased Spirit Reservation Efficiency of Skills': '技能精魂保留效率提高 #%',
    '#% increased Strength, Dexterity or Intelligence': '力量、敏捷或智慧提高 #%',
    '#% increased Stun Duration': '晕眩持续时间提高 #%',
    '#% increased Totem Placement speed': '图腾放置速度提高 #%',
    '#% increased Warcry Cooldown Recovery Rate': '战吼冷却回复速率提高 #%',
    '#% increased Warcry Speed': '战吼速度提高 #%',
    '#% increased Withered Magnitude': '凋零幅度提高 #%',
    '#% increased amount of Life Leeched': '生命偷取量提高 #%',
    '#% increased amount of Mana Leeched': '魔力偷取量提高 #%',
    '#% increased bonuses gained from Equipped Quiver': '装备的箭袋提供的加成提高 #%',
    '#% increased chance Vaal Beacon Chests are Rare in Map': '地图中瓦尔信标宝箱为稀有的几率提高 #%',
    '#% increased chance Vaal Beacons summon additional Monsters in Map': '地图中瓦尔信标召唤额外怪物的几率提高 #%',
    '#% increased chance to Poison': '中毒几率提高 #%',
    '#% increased chance to Shock': '感电几率提高 #%',
    '#% increased chance to inflict Bleeding': '施加流血几率提高 #%',
    '#% increased effect of Fully Broken Armour': '完全破甲效果提高 #%',
    '#% increased effect of Socketed Augment Items': '已镶嵌增幅物品的效果提高 #%',
    '#% increased maximum Energy Shield': '最大能量护盾提高 #%',
    '#% increased maximum Life': '最大生命提高 #%',
    '#% increased maximum Mana': '最大魔力提高 #%',
    '#% increased maximum Runic Ward': '最大符能障壁提高 #%',
    '#% increased total Power counted by Warcries': '战吼计算的总威力提高 #%',
    '#% of Cold Damage taken Recouped as Life': '承受的冰霜伤害中有 #% 补偿为生命',
    '#% of Damage is taken from Mana before Life': '承受的伤害中有 #% 优先从魔力扣除',
    '#% of Damage taken Recouped as Life': '承受的伤害中有 #% 补偿为生命',
    '#% of Damage taken Recouped as Mana': '承受的伤害中有 #% 补偿为魔力',
    '#% of Fire Damage taken Recouped as Life': '承受的火焰伤害中有 #% 补偿为生命',
    '#% of Lightning Damage taken Recouped as Life': '承受的闪电伤害中有 #% 补偿为生命',
    '#% of Physical Damage from Hits taken as Chaos Damage': '承受击中物理伤害的 #% 转为混沌伤害',
    '#% of Skill Mana Costs Converted to Life Costs': '技能魔力消耗的 #% 转为生命消耗',
    '#% of Spell Mana Cost Converted to Life Cost': '法术魔力消耗的 #% 转为生命消耗',
    '#% reduced Attribute Requirements': '属性需求降低 #%',
    '#% reduced Charm Charges used': '护符充能消耗降低 #%',
    '#% reduced Chill Duration on you': '你身上的冰缓持续时间缩短 #%',
    '#% reduced Duration of Ailments on You': '你身上的异常状态持续时间缩短 #%',
    '#% reduced Duration of Bleeding on You': '你身上的流血持续时间缩短 #%',
    '#% reduced Flask Charges used': '药剂充能消耗降低 #%',
    '#% reduced Freeze Duration on you': '你身上的冰冻持续时间缩短 #%',
    '#% reduced Ignite Duration on you': '你身上的点燃持续时间缩短 #%',
    '#% reduced Poison Duration on you': '你身上的中毒持续时间缩短 #%',
    '#% reduced Shock duration on you': '你身上的感电持续时间缩短 #%',
    '#% reduced Slowing Potency of Debuffs on You': '你身上减益的减速效力降低 #%',
    "#% reduced Slowing Potency of Debuffs on You if you've used a Charm Recently": '近期使用过护符时，你身上减益的减速效力降低 #%',
    '#% reduced effect of Curses on you': '你身上的诅咒效果降低 #%',
    '+# maximum stacks of Puppet Master': '傀儡大师最大层数 +#',
    '+# metres to Dodge Roll distance': '闪避翻滚距离 +# 米',
    '+# to Accuracy Rating': '命中值 +#',
    '+# to Armour': '护甲 +#',
    '+# to Dexterity': '敏捷 +#',
    '+# to Dexterity and Intelligence': '敏捷与智慧 +#',
    '+# to Evasion Rating': '闪避值 +#',
    '+# to Intelligence': '智慧 +#',
    '+# to Level of all Chaos Spell Skills': '所有混沌法术技能等级 +#',
    '+# to Level of all Cold Spell Skills': '所有冰霜法术技能等级 +#',
    '+# to Level of all Fire Spell Skills': '所有火焰法术技能等级 +#',
    '+# to Level of all Lightning Spell Skills': '所有闪电法术技能等级 +#',
    '+# to Level of all Mark Skills': '所有印记技能等级 +#',
    '+# to Level of all Melee Skills': '所有近战技能等级 +#',
    '+# to Level of all Minion Skills': '所有召唤技能等级 +#',
    '+# to Level of all Physical Spell Skills': '所有物理法术技能等级 +#',
    '+# to Level of all Projectile Skills': '所有投射物技能等级 +#',
    '+# to Level of all Spell Skills': '所有法术技能等级 +#',
    '+# to Maximum Rage': '最大盛怒 +#',
    '+# to Spirit': '精魂 +#',
    '+# to Strength': '力量 +#',
    '+# to Strength and Dexterity': '力量与敏捷 +#',
    '+# to Strength and Intelligence': '力量与智慧 +#',
    '+# to Strength, Dexterity or Intelligence': '力量、敏捷或智慧 +#',
    '+# to Stun Threshold': '晕眩门槛 +#',
    '+# to Weapon Range': '武器范围 +#',
    '+# to all Attributes': '所有属性 +#',
    '+# to maximum Energy Shield': '最大能量护盾 +#',
    '+# to maximum Life': '最大生命 +#',
    '+# to maximum Mana': '最大魔力 +#',
    '+# to maximum Runic Ward': '最大符能障壁 +#',
    '+# to maximum number of Elemental Infusions': '元素灌注上限 +#',
    '+#% Surpassing chance to fire an additional Arrow': '额外发射 1 支箭矢的超越几率 +#%',
    '+#% Surpassing chance to fire an additional Projectile': '额外发射 1 个投射物的超越几率 +#%',
    '+#% of Armour also applies to Elemental Damage': '护甲值的 +#% 同样作用于元素伤害',
    '+#% to Block chance': '格挡几率 +#%',
    '+#% to Chaos Resistance': '混沌抗性 +#%',
    '+#% to Cold Resistance': '冰霜抗性 +#%',
    '+#% to Cold and Chaos Resistances': '冰霜与混沌抗性 +#%',
    '+#% to Critical Damage Bonus': '暴击伤害加成 +#%',
    '+#% to Critical Hit Chance': '暴击率 +#%',
    '+#% to Fire Resistance': '火焰抗性 +#%',
    '+#% to Fire and Chaos Resistances': '火焰与混沌抗性 +#%',
    '+#% to Lightning Resistance': '闪电抗性 +#%',
    '+#% to Lightning and Chaos Resistances': '闪电与混沌抗性 +#%',
    '+#% to Maximum Chaos Resistance': '混沌抗性上限 +#%',
    '+#% to Maximum Cold Resistance': '冰霜抗性上限 +#%',
    '+#% to Maximum Fire Resistance': '火焰抗性上限 +#%',
    '+#% to Maximum Lightning Resistance': '闪电抗性上限 +#%',
    '+#% to Quality of all Skills': '所有技能品质 +#%',
    '+#% to Thorns Critical Hit Chance': '荆棘暴击率 +#%',
    '+#% to all Elemental Resistances': '所有元素抗性 +#%',
    '+#% to all Maximum Elemental Resistances': '所有元素抗性上限 +#%',
    '+#% to maximum Block chance': '最大格挡几率 +#%',
    '+1 to Level of all Minion Skills': '所有召唤技能等级 +1',
    '+1 to Level of all Projectile Skills': '所有投射物技能等级 +1',
    '+1 to Level of all Skills': '所有技能等级 +1',
    '+1 to Level of all Spell Skills': '所有法术技能等级 +1',
    '+1 to Limit for Elemental Skills': '元素技能上限 +1',
    '+1 to maximum number of Elemental Infusions': '元素灌注上限 +1',
    '+1 to maximum number of Summoned Ballista Totems': '可召唤弩炮图腾上限 +1',
    '+1% to all maximum Resistances': '所有抗性上限 +1%',
    '+2 to Level of all Attack Skills': '所有攻击技能等级 +2',
    '+2 to maximum number of Summoned Ballista Totems': '可召唤弩炮图腾上限 +2',
    '+20% to Maximum Quality': '最大品质 +20%',
    '+3 to Level of all Attack Skills': '所有攻击技能等级 +3',
    '+3 to Level of all Spell Skills': '所有法术技能等级 +3',
    '+5 to Level of all Spell Skills': '所有法术技能等级 +5',
    '1 extra pack of Monsters around Vaal Beacons in Map': '地图中瓦尔信标周围额外出现 1 群怪物',
    '15% reduced Attack Speed': '攻击速度降低 15%',
    '2 to 4 Fire Thorns damage per 100 maximum Life': '每 100 点最大生命附加 2 至 4 火焰荆棘伤害',
    '30% increased Movement Speed': '移动速度提高 30%',
    '5% increased Light Radius': '照亮范围扩大 5%',
    '60% increased effect of Socketed Augment Items': '已镶嵌增幅物品的效果提高 60%',
    'Adds # to # Cold Damage': '附加 # 至 # 冰霜伤害',
    'Adds # to # Fire Damage': '附加 # 至 # 火焰伤害',
    'Adds # to # Lightning Damage': '附加 # 至 # 闪电伤害',
    'Adds # to # Physical Damage': '附加 # 至 # 物理伤害',
    'Adds # to 3 Fire damage to Attacks': '攻击附加 # 至 3 火焰伤害',
    'Adds # to 3 Physical Damage to Attacks': '攻击附加 # 至 3 物理伤害',
    'Adds 1 to # Cold damage to Attacks': '攻击附加 1 至 # 冰霜伤害',
    'Adds 1 to # Lightning Damage': '附加 1 至 # 闪电伤害',
    'Adds 1 to # Lightning damage to Attacks': '攻击附加 1 至 # 闪电伤害',
    'Adds # to # Cold damage to Attacks': '攻击附加 # 至 # 冰霜伤害',
    'Adds # to # Fire damage to Attacks': '攻击附加 # 至 # 火焰伤害',
    'Adds # to # Lightning damage to Attacks': '攻击附加 # 至 # 闪电伤害',
    'Adds # to # Physical Damage to Attacks': '攻击附加 # 至 # 物理伤害',
    'Allies in your Presence Regenerate # Life per second': '你存在范围内的友军每秒回复 # 生命',
    'Allies in your Presence deal # to # added Attack Cold Damage': '你存在范围内的友军攻击附加 # 至 # 冰霜伤害',
    'Allies in your Presence deal # to # added Attack Fire Damage': '你存在范围内的友军攻击附加 # 至 # 火焰伤害',
    'Allies in your Presence deal # to # added Attack Physical Damage': '你存在范围内的友军攻击附加 # 至 # 物理伤害',
    'Allies in your Presence deal #% increased Damage': '你存在范围内的友军伤害提高 #%',
    'Allies in your Presence deal 1 to # added Attack Lightning Damage': '你存在范围内的友军攻击附加 1 至 # 闪电伤害',
    'Allies in your Presence deal # to # added Attack Lightning Damage': '你存在范围内的友军攻击附加 # 至 # 闪电伤害',
    'Allies in your Presence have #% increased Attack Speed': '你存在范围内的友军攻击速度提高 #%',
    'Allies in your Presence have #% increased Cast Speed': '你存在范围内的友军施法速度提高 #%',
    'Allies in your Presence have #% increased Critical Damage Bonus': '你存在范围内的友军暴击伤害加成提高 #%',
    'Allies in your Presence have #% increased Critical Hit Chance': '你存在范围内的友军暴击率提高 #%',
    'Allies in your Presence have +#% to all Elemental Resistances': '你存在范围内的友军所有元素抗性 +#%',
    'Allocates a random Notable Passive Skill': '随机配置一个核心天赋技能',
    'Archon recovery period expires #% faster': '执政官恢复期缩短 #%',
    'Attacks Chain 1 additional times': '攻击额外连锁 1 次',
    'Attacks with this Weapon Penetrate #% Cold Resistance': '此武器攻击穿透 #% 冰霜抗性',
    'Attacks with this Weapon Penetrate #% Fire Resistance': '此武器攻击穿透 #% 火焰抗性',
    'Attacks with this Weapon Penetrate #% Lightning Resistance': '此武器攻击穿透 #% 闪电抗性',
    'Aura Skills have #% increased Magnitudes': '光环技能幅度提高 #%',
    'Break #% increased Armour': '破甲效果提高 #%',
    'Break Armour equal to #% of Physical Damage dealt': '造成等同于物理伤害 #% 的破甲',
    'Break Armour on Critical Hit with Spells equal to #% of Physical Damage dealt': '法术暴击时造成等同于物理伤害 #% 的破甲',
    'Causes #% increased Stun Buildup': '晕眩累积提高 #%',
    'Charms gain # charges per Second': '护符每秒获得 # 充能',
    'Companions deal #% increased Damage': '同伴造成的伤害提高 #%',
    'Companions have #% increased Attack Speed': '同伴攻击速度提高 #%',
    'Corrupted Blood cannot be inflicted on you': '你免疫腐化之血',
    'Damage Penetrates #% Elemental Resistances': '伤害穿透 #% 元素抗性',
    'Damaging Ailments deal damage #% faster': '伤害性异常状态生效速度加快 #%',
    'Debuffs on you expire #% faster': '你身上的减益效果消退加快 #%',
    'Deferring Favours at Ritual Altars in Map costs #% reduced Tribute': '地图中仪式祭坛延后恩惠的贡品消耗降低 #%',
    'Empowered Attacks deal #% increased Damage': '强化攻击造成的伤害提高 #%',
    'Enemies Hindered by you take #% increased Chaos Damage': '被你阻滞的敌人承受的混沌伤害提高 #%',
    'Enemies Hindered by you take #% increased Elemental Damage': '被你阻滞的敌人承受的元素伤害提高 #%',
    'Enemies Hindered by you take #% increased Physical Damage': '被你阻滞的敌人承受的物理伤害提高 #%',
    'Equipment and Skill Gems have #% reduced Attribute Requirements': '装备与技能宝石的属性需求降低 #%',
    'Favours Deferred at Ritual Altars in Map reappear #% sooner': '地图中仪式祭坛延后的恩惠提前 #% 重新出现',
    'Favours Rerolled at Ritual Altars in Map have #% chance to cost no Tribute': '地图中仪式祭坛重掷恩惠时有 #% 几率不消耗贡品',
    'Flasks gain # charges per Second': '药剂每秒获得 # 充能',
    'Gain # Life per Enemy Hit with Attacks': '攻击每次击中敌人获得 # 生命',
    'Gain # Life per enemy killed': '每击败一名敌人获得 # 生命',
    'Gain # Mana per enemy killed': '每击败一名敌人获得 # 魔力',
    'Gain # Rage when Hit by an Enemy': '被敌人击中时获得 # 盛怒',
    'Gain #% of Damage as Extra Chaos Damage': '获得等同于伤害 #% 的额外混沌伤害',
    'Gain #% of Damage as Extra Cold Damage': '获得等同于伤害 #% 的额外冰霜伤害',
    'Gain #% of Damage as Extra Fire Damage': '获得等同于伤害 #% 的额外火焰伤害',
    'Gain #% of Damage as Extra Fire Damage while you are missing Runic Ward': '缺少符能障壁时，获得等同于伤害 #% 的额外火焰伤害',
    'Gain #% of Damage as Extra Lightning Damage': '获得等同于伤害 #% 的额外闪电伤害',
    'Gain #% of Damage as Extra Physical Damage': '获得等同于伤害 #% 的额外物理伤害',
    'Gain #% of Elemental Damage as Extra Cold Damage': '获得等同于元素伤害 #% 的额外冰霜伤害',
    'Gain #% of Maximum Mana as Armour': '获得等同于最大魔力 #% 的护甲',
    'Gain Deflection Rating equal to #% of Evasion Rating': '获得等同于闪避值 #% 的偏转值',
    'Grants # Life per Enemy Hit': '每次击中敌人获得 # 生命',
    'Grenade Skills have +1 Cooldown Uses': '手雷技能冷却使用次数 +1',
    'Grenades have #% chance to activate a second time': '手雷有 #% 几率再次触发',
    'Hits against you have #% reduced Critical Damage Bonus': '对你击中的暴击伤害加成降低 #%',
    'Hits have #% reduced Critical Hit Chance against you': '对你击中的暴击率降低 #%',
    'Increases and Reductions to Projectile Speed also apply to Damage with Bows': '投射物速度的提高与降低同样作用于弓类伤害',
    'Inherent Rage loss starts # seconds later': '固有盛怒衰减延后 # 秒开始',
    'Invocated Spells deal #% increased Damage': '祈唤法术造成的伤害提高 #%',
    'Invocated Spells have #% chance to consume half as much Energy': '祈唤法术有 #% 几率仅消耗一半能量',
    'Leech #% of Physical Attack Damage as Life': '将物理攻击伤害的 #% 偷取为生命',
    'Leech #% of Physical Attack Damage as Mana': '将物理攻击伤害的 #% 偷取为魔力',
    'Leech Life #% faster': '生命偷取速度加快 #%',
    'Leeches #% of Physical Damage as Life': '将物理伤害的 #% 偷取为生命',
    'Leeches #% of Physical Damage as Mana': '将物理伤害的 #% 偷取为魔力',
    'Life Flasks gain # charges per Second': '生命药剂每秒获得 # 充能',
    'Loads an additional bolt': '额外装填 1 发弩箭',
    'Mana Flasks gain # charges per Second': '魔力药剂每秒获得 # 充能',
    'Map Bosses grant #% increased Experience': '地图首领提供的经验提高 #%',
    'Map contains # additional Azmeri Spirits': '地图额外包含 # 个阿兹莫里之灵',
    'Map contains # additional Essences': '地图额外包含 # 个精华',
    'Map contains # additional Rare Chests': '地图额外包含 # 个稀有宝箱',
    'Map contains # additional Shrines': '地图额外包含 # 座神殿',
    'Map contains # additional Strongboxes': '地图额外包含 # 个保险箱',
    'Map contains 1 additional Azmeri Spirit': '地图额外包含 1 个阿兹莫里之灵',
    'Map contains an additional Essence': '地图额外包含 1 个精华',
    'Map contains an additional Shrine': '地图额外包含 1 座神殿',
    'Map contains an additional Strongbox': '地图额外包含 1 个保险箱',
    'Map contains an additional Summoning Circle': '地图额外包含 1 座召唤法阵',
    'Map has # additional random Modifiers': '地图额外拥有 # 条随机词缀',
    'Map has #% increased Magic Monsters': '地图中魔法怪物数量提高 #%',
    'Map has #% increased Monster Rarity': '地图中怪物稀有度提高 #%',
    'Map has #% increased chance to contain Azmeri Spirits': '地图包含阿兹莫里之灵的几率提高 #%',
    'Map has #% increased chance to contain Essences': '地图包含精华的几率提高 #%',
    'Map has #% increased chance to contain Rogue Exiles': '地图包含盗贼流亡者的几率提高 #%',
    'Map has #% increased chance to contain Shrines': '地图包含神殿的几率提高 #%',
    'Map has #% increased chance to contain Strongboxes': '地图包含保险箱的几率提高 #%',
    'Map has #% increased chance to contain a Summoning Circle': '地图包含召唤法阵的几率提高 #%',
    'Map has #% increased number of Rare Monsters': '地图中稀有怪物数量提高 #%',
    'Map is inhabited by 1 additional Rogue Exile': '地图额外出现 1 名盗贼流亡者',
    'Mark Skills have #% increased Skill Effect Duration': '印记技能效果持续时间提高 #%',
    'Mark Skills have #% increased Use Speed': '印记技能使用速度提高 #%',
    'Mark of the Abyssal Lord': '深渊领主印记',
    'Melee Attack Skills have +1 to maximum number of Summoned Totems': '近战攻击技能可召唤图腾上限 +1',
    'Minions deal #% increased Damage': '召唤物造成的伤害提高 #%',
    "Minions deal #% increased Damage if you've Hit Recently": '近期你击中过敌人时，召唤物造成的伤害提高 #%',
    'Minions have #% increased Cooldown Recovery Rate': '召唤物冷却回复速率提高 #%',
    'Minions have #% increased Magnitude of Damaging Ailments': '召唤物伤害性异常状态幅度提高 #%',
    'Minions have #% increased maximum Life': '召唤物最大生命提高 #%',
    'Monsters Sacrificed at Ritual Altars in Map grant #% increased Tribute': '地图中在仪式祭坛献祭怪物获得的贡品提高 #%',
    'Monsters have #% increased Effectiveness': '怪物效能提高 #%',
    'Offering Skills have #% increased Buff effect': '奉献技能增益效果提高 #%',
    'On Corruption, Item gains two Enchantments': '腐化时物品获得两条附魔',
    'Projectile Attacks have a #% chance to fire two additional Projectiles while moving': '移动时投射物攻击有 #% 几率额外发射 2 个投射物',
    'Projectiles deal #% increased Damage with Hits against Enemies further than 6m': '投射物对距离超过 6 米的敌人击中伤害提高 #%',
    'Projectiles deal #% increased Damage with Hits against Enemies within 2m': '投射物对距离 2 米内的敌人击中伤害提高 #%',
    'Projectiles have #% chance for an additional Projectile when Forking': '投射物分裂时有 #% 几率额外产生 1 个投射物',
    'Projectiles have #% chance to Chain an additional time from terrain': '投射物从地形弹射时有 #% 几率额外连锁 1 次',
    'Projectiles have #% increased Critical Damage Bonus against Enemies within 2m': '投射物对距离 2 米内的敌人暴击伤害加成提高 #%',
    'Projectiles have #% increased Critical Hit Chance against Enemies further than 6m': '投射物对距离超过 6 米的敌人暴击率提高 #%',
    'Recover # Runic Ward when a Charm is used': '使用护符时恢复 # 符能障壁',
    'Recover # Runic Ward when you Block': '格挡时恢复 # 符能障壁',
    'Recover #% of Maximum Life when you expend at least 10 Combo': '消耗至少 10 层连击时恢复 #% 最大生命',
    'Recover #% of Maximum Mana when you expend at least 10 Combo': '消耗至少 10 层连击时恢复 #% 最大魔力',
    'Recover #% of maximum Life on Kill': '击杀时恢复 #% 最大生命',
    'Recover #% of maximum Life when you use a Warcry': '使用战吼时恢复 #% 最大生命',
    'Recover #% of maximum Mana on Kill': '击杀时恢复 #% 最大魔力',
    'Remnants can be collected from #% further away': '残片拾取距离延长 #%',
    'Remnants you create have #% increased effect': '你制造的残片效果提高 #%',
    'Rerolling Favours at Ritual Altars in Map costs #% reduced Tribute': '地图中仪式祭坛重掷恩惠的贡品消耗降低 #%',
    'Revived Monsters from Ritual Altars in Map have #% increased chance to be Magic': '地图中仪式祭坛复活的怪物为魔法怪物的几率提高 #%',
    'Revived Monsters from Ritual Altars in Map have #% increased chance to be Rare': '地图中仪式祭坛复活的怪物为稀有怪物的几率提高 #%',
    'Ritual Altars in Map allow rerolling Favours # additional times': '地图中仪式祭坛允许额外重掷恩惠 # 次',
    'Ritual Favours in Map have #% increased chance to be Omens': '地图中仪式恩惠出现预兆的几率提高 #%',
    'Skills have #% chance to not remove Charges but still count as consuming them': '技能有 #% 几率不移除充能球但仍视作消耗',
    'Skills which create Fissures have a #% chance to create an additional Fissure': '制造裂隙的技能有 #% 几率额外制造 1 条裂隙',
    'Spell Skills have #% increased Area of Effect': '法术技能范围提高 #%',
    'Spell Skills have +1 to maximum number of Summoned Totems': '法术技能可召唤图腾上限 +1',
    'Tempest Bells are destroyed after an additional # Hits': '风暴之钟可额外承受 # 次击中才被摧毁',
    'Temporary Minion Skills have +# to Limit of Minions summoned': '临时召唤技能可召唤数量上限 +#',
    'Unique Monsters have 1 additional Rare Modifier': '传奇怪物额外拥有 1 条稀有词缀',
    'Warcry Skills have #% increased Area of Effect': '战吼技能范围提高 #%',
  };

  // Number-stripped starter-recipe / short mod names
  const SHORT_MOD_WORDS = {
    'Adds Physical Damage': '附加物理伤害',
    'Adds Fire Damage': '附加火焰伤害',
    'Adds Cold Damage': '附加冰霜伤害',
    'Adds Lightning Damage': '附加闪电伤害',
    'increased Attack Speed': '攻击速度提高',
    'increased Spell Damage': '法术伤害提高',
    'increased Spell Damage and +maximum Mana': '法术伤害提高与最大魔力',
    'increased Cast Speed': '施法速度提高',
    'increased Physical Damage': '物理伤害提高',
    'increased Physical Damage and +Accuracy Rating': '物理伤害提高与命中值',
    'increased Spirit': '精魂提高',
    'increased Spirit and +maximum Mana': '精魂提高与最大魔力',
    'Allies in your Presence deal increased Damage': '存在范围内友军伤害提高',
    'Spell Damage and Mana': '法术伤害与魔力',
    '+Level of all Cold Spell Skills': '所有冰霜法术技能等级',
    '+Level of all Spell Skills': '所有法术技能等级',
    '+Level of all Projectile Skills': '所有投射物技能等级',
    '+Level of all Minion Skills': '所有召唤技能等级',
    'Energy Shield': '能量护盾',
    'maximum Energy Shield': '最大能量护盾',
    'Critical Hit Chance': '暴击率',
    'Lightning Resistance': '闪电抗性',
    'Cold Resistance': '冰霜抗性',
    'Fire Resistance': '火焰抗性',
    'Chaos Resistance': '混沌抗性',
    'Cold and Lightning Resistance': '冰霜与闪电抗性',
    'all Elemental Resistances': '所有元素抗性',
    'Mana Regeneration Rate': '魔力回复率',
    'Attack Speed': '攻击速度',
    'Mana Leech': '魔力偷取',
    'Lightning Damage': '闪电伤害',
    'Physical Damage': '物理伤害',
    'Cold Damage': '冰霜伤害',
    'Physical Damage and Accuracy': '物理伤害与命中',
    'Fire and Lightning damage to Attacks': '攻击附加火焰与闪电伤害',
    'Cold and Physical damage to Attacks': '攻击附加冰霜与物理伤害',
    'Dexterity': '敏捷',
    'Intelligence': '智慧',
    'Strength': '力量',
    'Life': '生命',
    'Mana': '魔力',
    'Spirit': '精魂',
    'Spirit and Mana': '精魂与魔力',
    'Attack Speed for Allies in your Presence': '存在范围内友军攻速',
    'Armour': '护甲',
    'increased Armour': '护甲提高',
    '+Armour': '+护甲',
    'Armour also applies to Elemental Damage': '护甲作用于元素伤害',
    'Movement Speed': '移动速度',
  };

  // Value token regex: matches `#`, single numbers (`5`, `12.5`), or rolled ranges (`24–35`, `24-35`, `165–179`)
  const VAL_RE_STR = '(#|\\d+(?:\\.\\d+)?(?:[–-]\\d+(?:\\.\\d+)?)?)';

  function escapeRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // Compile template matchers (only for templates containing `#` or digit values that can vary,
  // e.g., `Adds # to 3 Fire damage` becomes `Adds 1 to 5 Fire damage` when tier-resolved).
  const COMPILED_EN_TO_ZH = [];
  const COMPILED_ZH_TO_EN = [];

  for (const [enTpl, zhTpl] of Object.entries(MOD_TEMPLATES)) {
    if (enTpl.includes('#')) {
      // Allow both `#` and actual numbers/ranges in the English text
      // Also handle minor singular/plural differences like "1 additional times" / "1 additional time"
      const parts = enTpl.split('#').map(escapeRegex);
      const pattern = '^' + parts.join(VAL_RE_STR) + '$';
      COMPILED_EN_TO_ZH.push({
        re: new RegExp(pattern, 'i'),
        enTpl,
        zhTpl,
        slots: parts.length - 1,
      });
    } else if (/\d/.test(enTpl)) {
      // Fixed-number templates like "Adds 1 to # ..." are already handled above,
      // while "+1 to Level of all Spell Skills" might also match exact lookup directly.
      // For PasteItem reverse lookup, also add fixed templates.
      COMPILED_ZH_TO_EN.push({
        re: new RegExp('^' + escapeRegex(zhTpl) + '$'),
        enTpl,
        zhTpl,
        slots: 0,
      });
    } else {
      COMPILED_ZH_TO_EN.push({
        re: new RegExp('^' + escapeRegex(zhTpl) + '$'),
        enTpl,
        zhTpl,
        slots: 0,
      });
    }

    // Reverse matcher (Chinese -> English) for Paste Item bridge
    if (zhTpl.includes('#')) {
      const zhParts = zhTpl.split('#').map(escapeRegex);
      // Allow optional whitespace around numbers in Chinese game client text (e.g. "生命 +50" or "生命+50" or "提高 20%")
      const zhPattern = '^' + zhParts.join('\\s*' + VAL_RE_STR + '\\s*') + '$';
      COMPILED_ZH_TO_EN.push({
        re: new RegExp(zhPattern),
        enTpl,
        zhTpl,
        slots: zhParts.length - 1,
      });
    }
  }

  // Sort compiled matchers: longer/more specific templates first to avoid greedy collisions
  COMPILED_EN_TO_ZH.sort((a, b) => b.enTpl.length - a.enTpl.length);
  COMPILED_ZH_TO_EN.sort((a, b) => b.zhTpl.length - a.zhTpl.length);

  // Additional regexes for tier-resolved variants where a template had a hardcoded `1` or `3` in raw mods.json
  // e.g. "Adds # to 3 Fire damage to Attacks" -> at T1 becomes "Adds 18 to 35 Fire damage to Attacks"
  // Those are already covered because we added generic `Adds # to # Fire damage to Attacks` etc. above!

  function fillTemplate(tpl, values) {
    let i = 0;
    return tpl.replace(/#/g, () => (i < values.length ? values[i++] : '#'));
  }

  /** Translate a single English modifier line (either `#` template or concrete rolled values). */
  function translateModLine(line) {
    const trimmed = line.trim();
    if (!trimmed) return null;

    // 1. Exact hit (O(1))
    if (Object.prototype.hasOwnProperty.call(MOD_TEMPLATES, trimmed)) {
      return MOD_TEMPLATES[trimmed];
    }
    if (Object.prototype.hasOwnProperty.call(SHORT_MOD_WORDS, trimmed)) {
      return SHORT_MOD_WORDS[trimmed];
    }

    // 2. Compiled regex match (for resolved numbers like "+5 to Level of all Spell Skills")
    for (let i = 0; i < COMPILED_EN_TO_ZH.length; i++) {
      const entry = COMPILED_EN_TO_ZH[i];
      const m = entry.re.exec(trimmed);
      if (m) {
        return fillTemplate(entry.zhTpl, m.slice(1));
      }
    }

    // 3. Handle minor singular/plural variants produced by modTextAtTier
    // e.g., "Ritual Altars in Map allow rerolling Favours 1 additional time"
    if (trimmed.endsWith(' time')) {
      const pluralTry = translateModLine(trimmed + 's');
      if (pluralTry) return pluralTry;
    }

    return null;
  }

  /**
   * Translate a potentially multi-line or compound modifier string:
   * - multi-line hybrid mod (`line1\nline2`)
   * - slash-joined paste lines (`line1 / line2`)
   * - ` + ` joined target mods (`mod1 + mod2`)
   * - ` or ` joined alternative mods (`mod1 or mod2`)
   */
  function translateModText(text) {
    const trimmed = text.trim();
    if (!trimmed) return null;

    // Direct single-line attempt
    const direct = translateModLine(trimmed);
    if (direct !== null) return direct;

    // Side suffix like "Item Rarity (prefix)" or "(suffix)"
    const sideSuffix = /^(.+?)\s+\((prefix|suffix)\)$/.exec(trimmed);
    if (sideSuffix) {
      const inner = translateModText(sideSuffix[1]);
      if (inner !== null) {
        return `${inner}（${sideSuffix[2] === 'prefix' ? '前缀' : '后缀'}）`;
      }
    }

    // Multi-line hybrid mod
    if (trimmed.includes('\n')) {
      const lines = trimmed.split('\n');
      const translated = lines.map((l) => translateModLine(l));
      if (translated.some((t) => t !== null)) {
        return lines.map((l, idx) => translated[idx] ?? l).join('\n');
      }
    }

    // PasteItem joined lines: "line1 / line2"
    if (trimmed.includes(' / ')) {
      const parts = trimmed.split(' / ');
      const translated = parts.map((p) => translateModLine(p));
      if (translated.some((t) => t !== null)) {
        return parts.map((p, idx) => translated[idx] ?? p).join(' / ');
      }
    }

    // Policy / Starter alternatives: "A or B"
    if (trimmed.includes(' or ')) {
      const parts = trimmed.split(' or ');
      const translated = parts.map((p) => translateModText(p));
      if (translated.every((t) => t !== null)) {
        return translated.join(' 或 ');
      }
    }

    // Policy / Alchemy combined mods: "A + B"
    if (trimmed.includes(' + ')) {
      const parts = trimmed.split(' + ');
      const translated = parts.map((p) => translateModText(p));
      if (translated.every((t) => t !== null)) {
        return translated.join(' + ');
      }
    }

    return null;
  }

  /** Reverse-translate a Simplified Chinese modifier line back to English (for PasteItem). */
  function reverseTranslateModLine(zhLine) {
    const cleaned = zhLine.trim().replace(/\s+/g, ' ');
    if (!cleaned) return null;

    // Common PoE2 Simplified Chinese client phrasing normalizations
    const normalized = cleaned
      .replace(/提高\s*(\d+(?:\.\d+)?)%/g, '提高 $1%')
      .replace(/降低\s*(\d+(?:\.\d+)?)%/g, '降低 $1%')
      .replace(/缩短\s*(\d+(?:\.\d+)?)%/g, '缩短 $1%')
      .replace(/加快\s*(\d+(?:\.\d+)?)%/g, '加快 $1%')
      .replace(/附加\s*(\d+)\s*[至到~-]\s*(\d+)/g, '附加 $1 至 $2')
      .replace(/增加/g, '提高')
      .replace(/减少/g, '降低')
      .replace(/抗性\s*\+(\d+)%/g, '抗性 +$1%')
      .replace(/等级\s*\+(\d+)/g, '等级 +$1')
      .replace(/符文结界/g, '符能障壁');

    const candidates = normalized === cleaned ? [cleaned] : [cleaned, normalized];
    for (const cand of candidates) {
      for (let i = 0; i < COMPILED_ZH_TO_EN.length; i++) {
        const entry = COMPILED_ZH_TO_EN[i];
        const m = entry.re.exec(cand);
        if (m) {
          return fillTemplate(entry.enTpl, m.slice(1));
        }
      }
    }
    return null;
  }

  NS.MODS = {
    MOD_TEMPLATES,
    SHORT_MOD_WORDS,
    translateModLine,
    translateModText,
    reverseTranslateModLine,
  };
})();
