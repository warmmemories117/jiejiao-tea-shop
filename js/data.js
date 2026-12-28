/* 《街角茶饮铺》数据层 —— 茶底 / 配料 / 糖度 / 配方 / 客群 / 地段 / 天气节日 */
window.D = {};

/* ---------------- 配方分层溢价（推荐价在 成本×3.2 基础上再加的「招牌溢价」） ---------------- */
D.TIER_PREMIUM = { 0: 0, 1: 2.5, 2: 7.5, 3: 11, s: 7, l: 6, c: 5 };

/* ---------------- 糖度 ---------------- */
D.SUGARS = [
  { id: 's0',   name: '无糖',   v: 0 },
  { id: 's30',  name: '三分糖', v: 30 },
  { id: 's50',  name: '五分糖', v: 50 },
  { id: 's70',  name: '七分糖', v: 70 },
  { id: 's100', name: '全糖',   v: 100 }
];

/* ---------------- 茶底 ---------------- */
D.BASES = [
  { id: 'b_green',     name: '绿茶',     short: '绿', cost: 1.2, color: '#B7CE8F', ink: '#6E8B4A' },
  { id: 'b_black',     name: '红茶',     short: '红', cost: 1.3, color: '#A9612F', ink: '#6E3A1A' },
  { id: 'b_oolong',    name: '乌龙',     short: '乌', cost: 1.5, color: '#C99A3C', ink: '#7E5A1C' },
  { id: 'b_jasmine',   name: '茉莉花茶', short: '茉', cost: 1.6, color: '#D6DFA6', ink: '#8A9550' },
  { id: 'b_puer',      name: '普洱',     short: '普', cost: 2.0, color: '#7A4A2A', ink: '#4C2C16' },
  { id: 'b_white',     name: '白茶',     short: '白', cost: 2.2, color: '#E3D9B8', ink: '#9C8F62' },
  { id: 'b_osmanthus', name: '桂花乌龙', short: '桂', cost: 2.4, color: '#D9A94E', ink: '#8F6A22' },
  { id: 'b_peach',     name: '蜜桃乌龙', short: '桃', cost: 2.6, color: '#F0A58F', ink: '#A65B48' },
  { id: 'b_coldbrew',  name: '冷萃茶',   short: '萃', cost: 2.8, color: '#B9773F', ink: '#77461E' },
  { id: 'b_matcha',    name: '抹茶',     short: '抹', cost: 3.0, color: '#8FAE62', ink: '#546E36' },
  { id: 'b_roast',     name: '炭焙茶',   short: '焙', cost: 2.3, color: '#8A5A32', ink: '#56351A' },
  { id: 'b_green',     name: '绿茶',     short: '绿', cost: 1.2, color: '#B7CE8F', ink: '#6E8B4A' }
];
D.BASES = D.BASES.filter(function (b, i, arr) { return arr.findIndex(function (x) { return x.id === b.id; }) === i; });

/* ---------------- 配料（含季节限定） ---------------- */
D.TOPS = [
  { id: 't_pearl',    name: '珍珠',     short: '珠', cost: 0.8, color: '#3A2A20', ink: '#F1E3D3', kind: 'dot' },
  { id: 't_coconut',  name: '椰果',     short: '椰', cost: 0.8, color: '#F5EDD8', ink: '#8A7A5C', kind: 'cube' },
  { id: 't_sago',     name: '西米',     short: '西', cost: 0.8, color: '#EDE3D0', ink: '#9A8A70', kind: 'dot' },
  { id: 't_grass',    name: '仙草',     short: '仙', cost: 1.0, color: '#33302F', ink: '#D9D2C8', kind: 'cube', perish: true },
  { id: 't_redbean',  name: '红豆',     short: '豆', cost: 1.0, color: '#8E3B33', ink: '#F3D9C8', kind: 'dot' },
  { id: 't_oat',      name: '燕麦',     short: '燕', cost: 1.1, color: '#E0CBA2', ink: '#8A6E42', kind: 'dot' },
  { id: 't_konjac',   name: '寒天晶球', short: '晶', cost: 1.2, color: '#F7F3E8', ink: '#B8AE94', kind: 'dot' },
  { id: 't_aloe',     name: '芦荟',     short: '芦', cost: 1.3, color: '#BFE0B8', ink: '#6C9463', kind: 'cube', perish: true },
  { id: 't_taro',     name: '芋圆',     short: '芋', cost: 1.4, color: '#C9A3D9', ink: '#7C5B8A', kind: 'dot', perish: true },
  { id: 't_pudding',  name: '布丁',     short: '布', cost: 1.4, color: '#F6CF6A', ink: '#9A7A20', kind: 'cube', perish: true },
  { id: 't_jelly',    name: '桂花冻',   short: '冻', cost: 1.4, color: '#E9BE56', ink: '#94711F', kind: 'cube', perish: true },
  { id: 't_mochi',    name: '米麻薯',   short: '薯', cost: 1.6, color: '#F6EFE4', ink: '#B3A188', kind: 'cube', perish: true },
  { id: 't_milkfoam', name: '奶盖',     short: '盖', cost: 1.8, color: '#FFF4DE', ink: '#C2B08A', kind: 'foam', perish: true },
  { id: 't_freshmilk',name: '鲜奶',     short: '奶', cost: 2.0, color: '#FCF7EC', ink: '#BFB197', kind: 'foam', perish: true },
  { id: 't_cheese',   name: '芝士奶盖', short: '芝', cost: 2.5, color: '#F5DD93', ink: '#A8852B', kind: 'foam', perish: true },
  { id: 't_sakura',   name: '樱花冻',   short: '樱', cost: 1.9, color: '#F5C6D0', ink: '#B0707E', kind: 'cube', season: 'spring', perish: true },
  { id: 't_berry',    name: '杨梅',     short: '梅', cost: 1.9, color: '#B5304A', ink: '#F5D3D9', kind: 'dot', season: 'summer', perish: true },
  { id: 't_chestnut', name: '栗子泥',   short: '栗', cost: 1.9, color: '#A9743F', ink: '#F1DFC4', kind: 'foam', season: 'autumn', perish: true },
  { id: 't_pear',     name: '烤梨',     short: '梨', cost: 1.9, color: '#EBD9A8', ink: '#9C8348', kind: 'cube', season: 'winter', perish: true }
];

/* ---------------- 配方 ----------------
   tier: 0 开局 / 1,2,3 研发阶梯 / 's' 季节限定 / 'l' 地段自带
   unlock: { cost, rep }   seasonal 的另带 season；loc 的另带 loc
------------------------------------------------ */
D.RECIPES = [
  // —— 开局 4 ——
  { id: 'r_jasmine_pearl',    name: '晨露茉莉',     base: 'b_jasmine',   top: 't_pearl',    sugar: 's50', tier: 0, feat: true },
  { id: 'r_black_coconut',    name: '古早红茶',     base: 'b_black',     top: 't_coconut',  sugar: 's70', tier: 0 },
  { id: 'r_oolong_grass',     name: '山野乌龙',     base: 'b_oolong',    top: 't_grass',    sugar: 's30', tier: 0 },
  { id: 'r_osmanthus_milkfoam', name: '桂香奶盖',   base: 'b_osmanthus', top: 't_milkfoam', sugar: 's50', tier: 0 },

  // —— T1 ——
  { id: 'r_jasmine_milk',     name: '茉香奶绿',     base: 'b_jasmine',   top: 't_freshmilk', sugar: 's50', tier: 1, unlock: { cost: 70,  rep: 1.2 } },
  { id: 'r_black_pearl',      name: '古法黑糖珍珠', base: 'b_black',     top: 't_pearl',     sugar: 's70', tier: 1, unlock: { cost: 80,  rep: 1.2 } },
  { id: 'r_oolong_oat',       name: '乌龙燕麦',     base: 'b_oolong',    top: 't_oat',       sugar: 's30', tier: 1, unlock: { cost: 80,  rep: 1.3 } },
  { id: 'r_peach_jelly',      name: '蜜桃乌龙冻',   base: 'b_peach',     top: 't_jelly',     sugar: 's50', tier: 1, unlock: { cost: 100, rep: 1.4 } },
  { id: 'r_matcha_milkfoam',  name: '抹茶奶盖',     base: 'b_matcha',    top: 't_milkfoam',  sugar: 's50', tier: 1, unlock: { cost: 120, rep: 1.5 } },
  { id: 'r_puer_grass',       name: '普洱仙草',     base: 'b_puer',      top: 't_grass',     sugar: 's0',  tier: 1, unlock: { cost: 100, rep: 1.3 } },
  { id: 'r_osmanthus_jelly',  name: '桂花冻乌龙',   base: 'b_osmanthus', top: 't_jelly',     sugar: 's30', tier: 1, unlock: { cost: 110, rep: 1.5 } },
  { id: 'r_jasmine_coconut',  name: '茉莉椰果',     base: 'b_jasmine',   top: 't_coconut',   sugar: 's30', tier: 1, unlock: { cost: 70,  rep: 1.2 } },
  { id: 'r_white_aloe',       name: '白茶芦荟',     base: 'b_white',     top: 't_aloe',      sugar: 's30', tier: 1, unlock: { cost: 110, rep: 1.6 } },
  { id: 'r_black_pudding',    name: '红茶布丁',     base: 'b_black',     top: 't_pudding',   sugar: 's70', tier: 1, unlock: { cost: 90,  rep: 1.3 } },
  { id: 'r_black_freshmilk',  name: '经典奶茶',     base: 'b_black',     top: 't_freshmilk', sugar: 's70', tier: 1, unlock: { cost: 90,  rep: 1.3 } },

  // —— T2 ——
  { id: 'r_coldbrew_sago',    name: '冷萃西米露',     base: 'b_coldbrew',  top: 't_sago',      sugar: 's50', tier: 2, unlock: { cost: 180, rep: 2.0 } },
  { id: 'r_peach_cheese',     name: '芝士桃桃',       base: 'b_peach',     top: 't_cheese',    sugar: 's50', tier: 2, unlock: { cost: 220, rep: 2.2 } },
  { id: 'r_matcha_redbean',   name: '抹茶红豆',       base: 'b_matcha',    top: 't_redbean',   sugar: 's30', tier: 2, unlock: { cost: 200, rep: 2.0 } },
  { id: 'r_osmanthus_cheese', name: '桂花芝士乌龙',   base: 'b_osmanthus', top: 't_cheese',    sugar: 's30', tier: 2, unlock: { cost: 240, rep: 2.4 } },
  { id: 'r_puer_oat',         name: '陈香普洱燕麦',   base: 'b_puer',      top: 't_oat',       sugar: 's0',  tier: 2, unlock: { cost: 160, rep: 2.0 } },
  { id: 'r_white_milkfoam',   name: '白茶奶盖',       base: 'b_white',     top: 't_milkfoam',  sugar: 's30', tier: 2, unlock: { cost: 200, rep: 2.1 } },
  { id: 'r_peach_mochi',      name: '蜜桃麻薯',       base: 'b_peach',     top: 't_mochi',     sugar: 's50', tier: 2, unlock: { cost: 220, rep: 2.3 } },
  { id: 'r_coldbrew_konjac',  name: '冷萃寒天',       base: 'b_coldbrew',  top: 't_konjac',    sugar: 's30', tier: 2, unlock: { cost: 190, rep: 2.1 } },
  { id: 'r_roast_taro',       name: '炭焙芋圆奶茶',   base: 'b_roast',     top: 't_taro',      sugar: 's50', tier: 2, unlock: { cost: 230, rep: 2.5 } },
  { id: 'r_jasmine_konjac',   name: '茉莉甘露',       base: 'b_jasmine',   top: 't_konjac',    sugar: 's70', tier: 2, unlock: { cost: 150, rep: 1.8 } },
  { id: 'r_black_cheese',     name: '红茶芝士奶盖',   base: 'b_black',     top: 't_cheese',    sugar: 's50', tier: 2, unlock: { cost: 210, rep: 2.2 } },
  { id: 'r_matcha_konjac',    name: '抹茶寒天',       base: 'b_matcha',    top: 't_konjac',    sugar: 's30', tier: 2, unlock: { cost: 230, rep: 2.4 } },

  // —— T3 ——
  { id: 'r_coldbrew_cheese',  name: '冷萃芝士奶盖',   base: 'b_coldbrew',  top: 't_cheese',    sugar: 's30', tier: 3, unlock: { cost: 360, rep: 3.0 } },
  { id: 'r_roast_grass',      name: '炭焙仙草奶茶',   base: 'b_roast',     top: 't_grass',     sugar: 's50', tier: 3, unlock: { cost: 300, rep: 2.8 } },
  { id: 'r_matcha_mochi',     name: '抹茶麻薯',       base: 'b_matcha',    top: 't_mochi',     sugar: 's30', tier: 3, unlock: { cost: 380, rep: 3.0 } },
  { id: 'r_peach_pudding',    name: '蜜桃布丁',       base: 'b_peach',     top: 't_pudding',   sugar: 's50', tier: 3, unlock: { cost: 300, rep: 2.7 } },
  { id: 'r_osmanthus_taro',   name: '桂花芋圆',       base: 'b_osmanthus', top: 't_taro',      sugar: 's50', tier: 3, unlock: { cost: 320, rep: 2.9 } },
  { id: 'r_white_grass',      name: '白茶仙草',       base: 'b_white',     top: 't_grass',     sugar: 's0',  tier: 3, unlock: { cost: 300, rep: 2.8 } },
  { id: 'r_puer_freshmilk',   name: '普洱鲜奶',       base: 'b_puer',      top: 't_freshmilk', sugar: 's30', tier: 3, unlock: { cost: 330, rep: 3.0 } },
  { id: 'r_coldbrew_redbean', name: '冷萃红豆',       base: 'b_coldbrew',  top: 't_redbean',   sugar: 's30', tier: 3, unlock: { cost: 340, rep: 3.1 } },
  { id: 'r_black_mochi',      name: '红茶米麻薯',     base: 'b_black',     top: 't_mochi',     sugar: 's70', tier: 3, unlock: { cost: 300, rep: 2.8 } },
  { id: 'r_oolong_cheese',    name: '乌龙芝士',       base: 'b_oolong',    top: 't_cheese',    sugar: 's30', tier: 3, unlock: { cost: 350, rep: 3.1 } },
  { id: 'r_jasmine_aloe',     name: '茉香芦荟',       base: 'b_jasmine',   top: 't_aloe',      sugar: 's30', tier: 3, unlock: { cost: 280, rep: 2.6 } },
  { id: 'r_matcha_cheese',    name: '抹茶芝士',       base: 'b_matcha',    top: 't_cheese',    sugar: 's50', tier: 3, unlock: { cost: 420, rep: 3.3 } },

  // —— 季节限定 ——
  { id: 'r_sakura_oolong',    name: '樱花乌龙冻',     base: 'b_oolong',    top: 't_sakura',    sugar: 's50', tier: 's', season: 'spring', unlock: { cost: 160, rep: 1.4 } },
  { id: 'r_sakura_jasmine',   name: '樱雪茉莉',       base: 'b_jasmine',   top: 't_sakura',    sugar: 's30', tier: 's', season: 'spring', unlock: { cost: 180, rep: 1.5 } },
  { id: 'r_berry_coldbrew',   name: '杨梅冰萃',       base: 'b_coldbrew',  top: 't_berry',     sugar: 's50', tier: 's', season: 'summer', unlock: { cost: 240, rep: 2.0 } },
  { id: 'r_berry_green',      name: '杨梅绿茶',       base: 'b_green',     top: 't_berry',     sugar: 's50', tier: 's', season: 'summer', unlock: { cost: 200, rep: 1.8 } },
  { id: 'r_chestnut_oolong',  name: '栗子乌龙',       base: 'b_oolong',    top: 't_chestnut',  sugar: 's50', tier: 's', season: 'autumn', unlock: { cost: 220, rep: 2.2 } },
  { id: 'r_chestnut_roast',   name: '栗子炭焙奶茶',   base: 'b_roast',     top: 't_chestnut',  sugar: 's50', tier: 's', season: 'autumn', unlock: { cost: 260, rep: 2.4 } },
  { id: 'r_pear_black',       name: '烤梨红茶',       base: 'b_black',     top: 't_pear',      sugar: 's70', tier: 's', season: 'winter', unlock: { cost: 220, rep: 2.2 } },
  { id: 'r_pear_puer',        name: '烤梨普洱',       base: 'b_puer',      top: 't_pear',      sugar: 's30', tier: 's', season: 'winter', unlock: { cost: 240, rep: 2.3 } },

  // —— 地段自带（开店即送） ——
  { id: 'r_school_peach_coconut', name: '校门口·蜜桃椰椰', base: 'b_peach',    top: 't_coconut',  sugar: 's70', tier: 'l', locId: 'loc_school' },
  { id: 'r_office_clear',         name: '写字楼·清醒冷萃', base: 'b_coldbrew', top: 't_konjac',   sugar: 's0',  tier: 'l', locId: 'loc_office' },
  { id: 'r_night_roast_cheese',   name: '夜市·炭焙厚芝士', base: 'b_roast',    top: 't_cheese',   sugar: 's50', tier: 'l', locId: 'loc_night' },
  { id: 'r_dock_osmanthus_milk',  name: '河畔·桂花鲜奶',   base: 'b_osmanthus',top: 't_freshmilk',sugar: 's30', tier: 'l', locId: 'loc_dock' },
  { id: 'r_station_coldbrew_oat', name: '候车·清醒燕麦',   base: 'b_coldbrew', top: 't_oat',      sugar: 's30', tier: 'l', locId: 'loc_station' }
];

/* ---------------- 客群 ---------------- */
D.ARCHS = {
  student:  { id: 'student',  name: '学生',     patience: 24, tip: 1.0,  desc: '爱甜爱珍珠，钱包不鼓' },
  office:   { id: 'office',   name: '上班族',   patience: 17, tip: 1.5,  desc: '赶时间，偏爱清爽提神' },
  elder:    { id: 'elder',    name: '街坊长辈', patience: 32, tip: 0.8,  desc: '认老味道，低糖最好' },
  kid:      { id: 'kid',      name: '小朋友',   patience: 20, tip: 0.6,  desc: '全糖！布丁！' },
  nightowl: { id: 'nightowl', name: '夜猫子',   patience: 22, tip: 1.2,  desc: '重口、芝士、熬夜续命' },
  visitor:  { id: 'visitor',  name: '游客',     patience: 28, tip: 1.4,  desc: '看颜值，爱限定与花香' }
};
D.ARCH_IDS = ['student', 'office', 'elder', 'kid', 'nightowl', 'visitor'];

/* ---------------- 地段（分店） ---------------- */
D.LOCS = [
  { id: 'loc_corner',  name: '巷口老槐树下',   short: '巷口',   cost: 0,     reqRep: 0,   rent: 20,  baseFlow: 12, patMod: 1.00, tipMod: 1.0,
    desc: '老槐树底下的第一间店，街坊、学生、放学的小孩都从门口过。',
    weights: { student: 0.28, office: 0.12, elder: 0.30, kid: 0.15, nightowl: 0.05, visitor: 0.10 } },
  { id: 'loc_school',  name: '一中校门口',     short: '校门口', cost: 1500,  reqRep: 1.6, rent: 35,  baseFlow: 20, patMod: 0.88, tipMod: 0.9,
    desc: '放学铃一响，人流像开闸。学生党多，但耐心短。',
    weights: { student: 0.58, office: 0.04, elder: 0.08, kid: 0.14, nightowl: 0.06, visitor: 0.10 } },
  { id: 'loc_office',  name: '云杉写字楼大堂', short: '写字楼', cost: 4200,  reqRep: 2.4, rent: 80,  baseFlow: 26, patMod: 0.66, tipMod: 1.35,
    desc: '早高峰的白领排队像打卡。客单价高，但没人愿意等。',
    weights: { student: 0.05, office: 0.60, elder: 0.05, kid: 0.00, nightowl: 0.15, visitor: 0.15 } },
  { id: 'loc_night',   name: '老城墙夜市',     short: '夜市',   cost: 8000,  reqRep: 3.0, rent: 120, baseFlow: 34, patMod: 1.00, tipMod: 1.15,
    desc: '灯笼一亮，城墙根下全是夜猫子。重口、芝士、越甜越好卖。',
    weights: { student: 0.20, office: 0.10, elder: 0.05, kid: 0.05, nightowl: 0.42, visitor: 0.18 } },
  { id: 'loc_dock',    name: '河畔游客码头',   short: '码头',   cost: 15000, reqRep: 3.5, rent: 200, baseFlow: 40, patMod: 1.05, tipMod: 1.30,
    desc: '游船靠岸，游客举着手机找「有味道的小店」。限定款最好卖。',
    weights: { student: 0.14, office: 0.05, elder: 0.10, kid: 0.10, nightowl: 0.11, visitor: 0.50 } },
  { id: 'loc_station', name: '高铁站候车厅',   short: '高铁站', cost: 26000, reqRep: 4.0, rent: 320, baseFlow: 52, patMod: 0.55, tipMod: 0.85,
    desc: '人山人海，脚步不停。量最大，但几乎没人肯等超过十秒。',
    weights: { student: 0.16, office: 0.25, elder: 0.10, kid: 0.06, nightowl: 0.15, visitor: 0.28 } }
];

/* ---------------- 天气 / 季节 / 节日 ---------------- */
D.WEATHERS = [
  { id: 'sunny',   name: '晴',   icon: '☀️', flow: 1.00 },
  { id: 'cloudy',  name: '多云', icon: '⛅', flow: 1.00 },
  { id: 'breeze',  name: '微风', icon: '🍃', flow: 1.06 },
  { id: 'rain',    name: '小雨', icon: '🌧️', flow: 0.86 },
  { id: 'hot',     name: '热浪', icon: '🔥', flow: 1.12 },
  { id: 'cold',    name: '降温', icon: '🧣', flow: 0.90 }
];
D.SEASONS = {
  spring: { id: 'spring', name: '春', icon: '🌸', flow: 1.00, months: [3, 4, 5] },
  summer: { id: 'summer', name: '夏', icon: '🌿', flow: 1.14, months: [6, 7, 8] },
  autumn: { id: 'autumn', name: '秋', icon: '🍂', flow: 1.04, months: [9, 10, 11] },
  winter: { id: 'winter', name: '冬', icon: '❄️', flow: 0.88, months: [12, 1, 2] }
};
D.SEASON_IDS = ['spring', 'summer', 'autumn', 'winter'];
D.FESTIVALS = [
  { month: 1,  day: 1,  name: '元旦',     icon: '🎊', flow: 1.40, desc: '新年第一天，街上全是出来逛的人。' },
  { month: 1,  day: 28, name: '春节',     icon: '🧧', flow: 1.55, desc: '走亲访友的日子，店门口都排起队。', mix: { elder: 1.5, kid: 2 } },
  { month: 2,  day: 5,  name: '元宵',     icon: '🏮', flow: 1.30, desc: '灯会散了，来一杯热的再回家。', mix: { visitor: 1.5 } },
  { month: 2,  day: 14, name: '情人节',   icon: '💝', flow: 1.40, desc: '小情侣成双成对，甜的要双份。', mix: { visitor: 1.6, student: 1.3 } },
  { month: 3,  day: 20, name: '春分茶会', icon: '🍵', flow: 1.30, desc: '新茶上市，街坊们来尝个鲜。', mix: { elder: 1.6 } },
  { month: 5,  day: 5,  name: '端午',     icon: '🌾', flow: 1.30, desc: '粽香满街，解腻的茶最好卖。', mix: { elder: 1.4, office: 1.2 } },
  { month: 6,  day: 1,  name: '儿童节',   icon: '🎈', flow: 1.30, desc: '小朋友的最大节日，甜的统统卖光。', mix: { kid: 6 } },
  { month: 7,  day: 7,  name: '七夕',     icon: '🌌', flow: 1.40, desc: '河堤上有灯，手牵手的人特别多。', mix: { visitor: 1.6, student: 1.2 } },
  { month: 8,  day: 15, name: '中秋',     icon: '🌕', flow: 1.50, desc: '月圆人圆，送杯茶也是心意。', mix: { visitor: 1.5, elder: 1.3 } },
  { month: 9,  day: 9,  name: '重阳',     icon: '🌼', flow: 1.25, desc: '登高敬老的节日，长辈们结伴而来。', mix: { elder: 2.2 } },
  { month: 10, day: 1,  name: '国庆',     icon: '🇨🇳', flow: 1.50, desc: '长假第一天，整条街挤得水泄不通。', mix: { visitor: 1.6 } },
  { month: 12, day: 22, name: '冬至',     icon: '🥟', flow: 1.30, desc: '天最短的一天，热茶最暖心。', mix: { elder: 1.4 } },
  { month: 12, day: 31, name: '跨年',     icon: '🎆', flow: 1.45, desc: '跨年夜，年轻人要熬到零点。', mix: { nightowl: 2.2, student: 1.2 } }
];
D.DAYS_PER_MONTH = 30;

/* ---------------- 小贴士 ---------------- */
D.TIPS = [
  '熟客的口味是固定的——记得把他们的「老样子」上架、备足料。',
  '售价高于推荐价 15% 以上，客人会变少、耐心也会变差。',
  '天气热客流涨，降温会掉；夏冬两季各有专属配料。',
  '学生在放学时段最集中，上班族最没耐心，长辈最愿意等。',
  '员工会自动从队尾接单，你专心招呼最前面那一位就好。',
  '分店要指派店长才能开张——店长等级越高，客流越旺。',
  '打烊后看一眼「熟客图鉴」，谁的故事还差几次就齐了？',
  '节日当天客流大涨，提前多备一点料总没错。',
  '连击越高小费越多，尽量别让杯子空着。',
  '隔夜的鲜奶、奶盖、芋圆会损耗，别一次囤太多。',
  '研发新配方会让菜单更「对味」，不同客群各有所爱。',
  '扩建一次店面，菜单槽位和员工槽位都会变多。',
  '不满意今天的手感？出门在外可以改装饰，效果立竿见影。',
  '一天只有 3 个任务，全部完成的口碑奖励很可观。'
];

/* ---------------- 装修（效果全部按店累计） ----------------
   eff: flow 客流% / pat 耐心% / ptol 售价容忍% / rep 口碑获取% / tip 小费% / reg 熟客率%
------------------------------------------------------------- */
D.DECOR = [
  { id: 'd_lamp',    name: '暖光吊灯',   cost: 180, icon: '💡', eff: { pat: 0.15 },  desc: '昏黄的光落在杯壁上，等人也不那么急了。' },
  { id: 'd_counter', name: '原木吧台',   cost: 260, icon: '🪵', eff: { ptol: 0.08 }, desc: '厚实的原木台面，贵一点也显得有道理。' },
  { id: 'd_plants',  name: '绿植墙',     cost: 300, icon: '🌿', eff: { flow: 0.08 }, desc: '一整面墙的绿，路过的人忍不住多看两眼。' },
  { id: 'd_board',   name: '手写菜单板', cost: 200, icon: '📋', eff: { ptol: 0.05, rep: 0.10 }, desc: '粉笔字写得歪歪扭扭，反而有人情味。' },
  { id: 'd_window',  name: '窗边木桌椅', cost: 420, icon: '🪟', eff: { flow: 0.10, pat: 0.08 }, desc: '坐下来慢慢喝的人，成了店里的风景。' },
  { id: 'd_teajar',  name: '青瓷茶罐架', cost: 360, icon: '🏺', eff: { rep: 0.20 }, desc: '一排青瓷罐，看着就知道茶是认真选的。' },
  { id: 'd_vinyl',   name: '留声机',     cost: 520, icon: '🎵', eff: { pat: 0.18 }, desc: '老唱片转呀转，等待变成了一件小事。' },
  { id: 'd_bamboo',  name: '竹帘隔断',   cost: 480, icon: '🎋', eff: { pat: 0.10, flow: 0.04 }, desc: '竹帘半卷，店里多了几分清静。' },
  { id: 'd_lantern', name: '小院灯笼',   cost: 380, icon: '🏮', eff: { flow: 0.08, tip: 0.05 }, desc: '傍晚一点亮，整条巷子都知道店还开着。' },
  { id: 'd_sleeve',  name: '手绘杯套',   cost: 240, icon: '🧾', eff: { tip: 0.15 }, desc: '每只杯套上都画了一只猫，客人舍不得扔。' },
  { id: 'd_flower',  name: '四季花艺',   cost: 280, icon: '💐', eff: { flow: 0.06, rep: 0.10 }, desc: '隔壁阿蘅送来的当季花，插在粗陶瓶里。' },
  { id: 'd_sign',    name: '门头木匾',   cost: 600, icon: '🪧', eff: { flow: 0.14 }, desc: '请陈老师题的匾，墨色饱满，老远就能看见。' },
  { id: 'd_cat',     name: '招财猫',     cost: 666, icon: '🐱', eff: { tip: 0.20 }, desc: '不知谁送的，爪子一摇一摇，硬币就多了一点。' },
  { id: 'd_photo',   name: '熟客留影墙', cost: 700, icon: '🖼️', eff: { reg: 0.25, rep: 0.10 }, desc: '一面墙贴满了熟客的拍立得，谁来了都要找找自己。' }
];

/* ---------------- 员工 ---------------- */
D.STAFF = [
  { id: 'st_xiaolu', name: '小鹿',   role: '兼职大学生',   skill: 1, speed: 15.0, acc: 0.82, wage: 18, hire: 60,  reqRep: 0,   desc: '手脚轻快，偶尔走神。' },
  { id: 'st_amei',   name: '阿梅',   role: '麻利阿姨',     skill: 1, speed: 14.0, acc: 0.85, wage: 22, hire: 80,  reqRep: 0,   desc: '街坊出身，记性好，熟客都认得。' },
  { id: 'st_akai',   name: '阿凯',   role: '茶饮科班',     skill: 2, speed: 12.0, acc: 0.90, wage: 32, hire: 160, reqRep: 1.5, desc: '摇茶有章法，出杯不慌。' },
  { id: 'st_jing',   name: '静姐',   role: '前奶茶店员',   skill: 2, speed: 11.0, acc: 0.91, wage: 36, hire: 200, reqRep: 2.0, desc: '出杯稳，话不多。' },
  { id: 'st_qiqi',   name: '七七',   role: '夜班兼职',     skill: 2, speed: 11.5, acc: 0.88, wage: 34, hire: 180, reqRep: 1.8, desc: '夜猫子，越晚越精神。' },
  { id: 'st_afu',    name: '阿福',   role: '店长型',       skill: 2, speed: 12.0, acc: 0.92, wage: 42, hire: 260, reqRep: 2.0, desc: '天生适合守店，当店长最合适。' },
  { id: 'st_mo',     name: '阿墨',   role: '全能帮手',     skill: 2, speed: 12.5, acc: 0.93, wage: 40, hire: 240, reqRep: 2.2, desc: '样样都能顶，店长也能当。' },
  { id: 'st_laopan', name: '老潘',   role: '老茶师',       skill: 3, speed: 9.5,  acc: 0.95, wage: 50, hire: 380, reqRep: 2.6, desc: '三十年茶龄，一闻就知道火候。' },
  { id: 'st_xiaofeng', name: '小枫', role: '茶艺师',       skill: 3, speed: 8.5,  acc: 0.96, wage: 58, hire: 480, reqRep: 3.0, desc: '手比脑子快，出杯像流水。' },
  { id: 'st_rong',   name: '蓉蓉',   role: '店长型',       skill: 3, speed: 10.0, acc: 0.95, wage: 60, hire: 520, reqRep: 3.2, desc: '走过三个城市的分店，气场很稳。' }
];

/* ---------------- 熟客（每人 4 段故事，at = 累计做对次数阈值） ---------------- */
D.REGULARS = [
  {
    id: 'reg_po', name: '林阿婆', full: '林素珍', role: '退休茶厂女工 · 68 岁', locId: 'loc_corner', fromDay: 1, chance: 0.5,
    usual: 'r_puer_grass', look: { bg: '#E9DCC6', hair: '#D9D4CC', style: 3, acc: 'glasses', cloth: '#8C7A66' },
    chapters: [
      { at: 1,  title: '无糖的老规矩', text: '林阿婆每天都来，点同一杯普洱仙草，无糖。「茶要慢慢喝，糖多了就尝不出日子了。」她说这话时，眼睛看着街对面的老槐树。' },
      { at: 4,  title: '茶厂的旧事',   text: '阿婆年轻时在城郊茶厂拣茶，一双手在茶堆里翻了几十年。「那时候的茶香啊，能顺着风飘到宿舍楼。」她笑起来，眼角的纹路像茶叶舒展开。' },
      { at: 8,  title: '那把空椅子',   text: '茶厂的老姐妹们一个个散了。阿婆说，现在每天出门，就是为了找个有人说话的地方。「你这店好，杯子热，人也热。」' },
      { at: 13, title: '一罐旧茶',     text: '阿婆送来一只铁皮茶罐，里头是她当年藏下的老普洱。「放你这儿，煮给来的人喝。往后我走不动了，也有个念想。」罐底刻着一个小小的「珍」字。' }
    ]
  },
  {
    id: 'reg_xiaoman', name: '小满', full: '小满', role: '高三学生 · 17 岁', locId: 'loc_school', fromDay: 1, chance: 0.5,
    usual: 'r_jasmine_pearl', look: { bg: '#DCE8D0', hair: '#2F2A26', style: 1, acc: 'clip', cloth: '#6E8FB8' },
    chapters: [
      { at: 1,  title: '放学的第一杯', text: '下午四点半，小满背着书包冲进来，校服袖口沾着粉笔灰。「阿姨……不对，老板，老样子！」她第一次喊错，脸红了半天。' },
      { at: 4,  title: '草稿纸背面',   text: '她在等茶的工夫背书，笔记本背面画满了房子——有院子的、有落地窗的。「我想去北方学建筑，听说那边的冬天会下很大的雪。」' },
      { at: 8,  title: '模考之后',     text: '模考砸了，小满趴在窗边那张木桌上，半天没动。珍珠一颗一颗沉在杯底，她小声问：「我是不是……不太行啊？」那天多给她加了一勺珍珠。' },
      { at: 13, title: '北方的信',     text: '出分那天，小满举着手机冲进店门，声音都在抖。录取通知书到的那天，她寄来一张明信片，背面画着这间小店，门口写着：「等我学会了盖房子，回来给您翻修。」' }
    ]
  },
  {
    id: 'reg_ali', name: '阿蘅', full: '阿蘅', role: '花店老板娘 · 32 岁', locId: 'loc_corner', fromDay: 2, chance: 0.5,
    usual: 'r_osmanthus_jelly', look: { bg: '#F3E1DC', hair: '#5A3B2E', style: 2, acc: 'flower', acc2: 'apron', cloth: '#D08A5C' },
    chapters: [
      { at: 1,  title: '隔壁的花香', text: '隔壁花店的阿蘅每天下午来一杯，手上还沾着泥土。「你们家窗台上那盆薄荷该浇水了，」她顺口说，「我顺手浇了。」' },
      { at: 4,  title: '花与茶',     text: '她常用卖不完的花换茶喝。今天的杯边别着一小枝洋桔梗。「花不用贵，新鲜就好。茶也是。」' },
      { at: 8,  title: '梅雨季',     text: '梅雨季生意最淡，阿蘅在店里坐了很久，对着一沓进货单发愁。「要不要把花店关了。」她像在问我们，又像在问自己。' },
      { at: 13, title: '窗台上的花', text: '花店没关，门口多了一块小黑板：「买花送茶券」。窗台上从此永远有当季的花。「有花有茶，这条街才算活着嘛。」阿蘅说。' }
    ]
  },
  {
    id: 'reg_chen', name: '陈老师', full: '陈守拙', role: '退休语文老师 · 58 岁', locId: 'loc_corner', fromDay: 3, chance: 0.45,
    usual: 'r_oolong_grass', look: { bg: '#E3E0D2', hair: '#8A8A8A', style: 0, acc: 'glasses', cloth: '#8A8474' },
    chapters: [
      { at: 1,  title: '午后的读书人', text: '陈老师总在午后最清净的时段来，一杯乌龙，一本翻毛了边的书，坐窗边一笔一划在本子上写东西。' },
      { at: 4,  title: '作文本',       text: '有次他忘了合上本子，上面是一篇篇改得密密麻麻的作文，评语写了半页。「闲不住，」他笑着摇头，「隔壁几个孩子，我帮着看看功课。」' },
      { at: 8,  title: '粉笔灰',       text: '他的指腹上有常年握粉笔磨出的茧。「教了三十五年书，最怕的不是学生笨，是没人相信他们能变好。」那天他给店里写了一块手写菜单。' },
      { at: 13, title: '一叶知时',     text: '后来周末的午后，店里偶尔会响起几个孩子的背书声——陈老师借了窗边那张桌子。他给店里留下一幅字：「一叶知时」。' }
    ]
  },
  {
    id: 'reg_doudou', name: '豆豆', full: '豆豆', role: '小学生 · 8 岁', locId: 'loc_corner', fromDay: 4, chance: 0.45,
    usual: 'r_black_pudding', look: { bg: '#F6E7C8', hair: '#3B2E24', style: 4, acc: 'cap', cloth: '#E08A6B' },
    chapters: [
      { at: 1,  title: '踮着脚点单', text: '豆豆要踮着脚才够得着吧台，从零钱袋里倒出几个硬币，数得特别认真。「给妈妈的！她上夜班好辛苦，要最甜的！」' },
      { at: 4,  title: '妈妈的秘密', text: '豆豆说妈妈每次都说「太甜了」，可是每次都喝得干干净净。「大人都是这样的吗？」他歪着头问。' },
      { at: 8,  title: '撒了一地硬币', text: '他的零钱袋拉链坏了，硬币撒了一地，急得眼圈都红了。我们蹲下来帮他一个个捡起来，送了他一杯小杯的布丁奶茶。' },
      { at: 13, title: '小帮手',     text: '暑假里，豆豆用攒下的零花钱买了新钱包，还主动帮店里给门口的盆栽浇水。他妈妈来的那天，杯子上贴着他画的歪歪扭扭的笑脸。' }
    ]
  },
  {
    id: 'reg_zhou', name: '老周', full: '周建国', role: '外卖骑手 · 45 岁', locId: 'loc_night', fromDay: 5, chance: 0.5,
    usual: 'r_black_coconut', look: { bg: '#DDE5EC', hair: '#2C2C2C', style: 0, acc: 'cap', cloth: '#D9A03C' },
    chapters: [
      { at: 1,  title: '五分钟的歇脚', text: '老周的电动车永远停在门口最边上。跑单只歇五分钟，茶要最甜的红茶，一口下去能顶半个下午。「甜的东西，跑起来有劲。」' },
      { at: 4,  title: '后座的旧照片', text: '车后箱夹着一张照片，是个扎马尾的小姑娘。「我闺女，今年初二。在老家，跟她奶奶过。」' },
      { at: 8,  title: '视频通话',     text: '他常在等茶的工夫打视频，声音放得很轻。「钱够花不？……爸这儿都好。」挂了电话，他把杯壁上的水珠抹掉，又戴上了头盔。' },
      { at: 13, title: '暑假',         text: '暑假，老周带着女儿来店里。小姑娘点名要「跟我爸一样的」，喝一口被甜得直皱眉。老周笑得特别大声：「那就对了，这是爸的日子味。」' }
    ]
  },
  {
    id: 'reg_gu', name: '老顾', full: '顾长风', role: '修表匠 · 61 岁', locId: 'loc_corner', fromDay: 6, chance: 0.45,
    usual: 'r_white_aloe', look: { bg: '#E8E2D6', hair: '#B0AEA8', style: 0, acc: 'glasses', cloth: '#7C7F8A' },
    chapters: [
      { at: 1,  title: '对时间的人',   text: '对街修表的老顾每天下午三点整准时到店，误差不超过两分钟。他永远点白茶，说「淡茶才不耽误听表针声」。' },
      { at: 4,  title: '修不完的表',   text: '他的工作台上挂满了表，每一只都说得出主人是谁。「人把时间交给你，你得对得起它。」他修表不额外加急收钱，只收一句谢谢。' },
      { at: 8,  title: '老花镜',       text: '老顾的眼睛开始花了，最小的齿轮已经夹不住。「一天只能修两三只了，」他摘下眼镜，「该教个徒弟了。」' },
      { at: 13, title: '滴答声',       text: '他收了隔壁街一个不爱说话的小伙子当徒弟，两张工作台并排摆在窗边，滴答声连成一片。老顾说：「手艺跟茶一样，要有人接着喝才算数。」' }
    ]
  },
  {
    id: 'reg_zhe', name: '阿哲', full: '许哲', role: '程序员 · 29 岁', locId: 'loc_office', fromDay: 7, chance: 0.5,
    usual: 'r_coldbrew_konjac', look: { bg: '#D9E2EC', hair: '#22252B', style: 2, acc: 'phone', cloth: '#4F5D75' },
    chapters: [
      { at: 1,  title: '十点半的冷萃', text: '阿哲总是十点半才来，眼睛下面两片青。「老板，冷萃，三分糖，不要糖……算了，三分糖吧。」他说话像在改一段没写完的代码。' },
      { at: 4,  title: '芋圆殿下',     text: '他手机屏保是只橘猫，叫芋圆。「它每天踩我键盘叫醒我，比闹钟好使。」说这话时，是他这周第一次笑。' },
      { at: 8,  title: '上线前夜',     text: '系统上线的前一晚，他坐在最角落，冷萃换成了热红茶。「要是搞砸了，就当这半年重来咯。」他嘴上这么说，手指却在杯壁上敲个不停。' },
      { at: 13, title: '带薪休假',     text: '上线成功了。他发来一张照片：芋圆肚皮朝天趴在他的电脑包上，配文「带薪休假第一天」。后来他来得少了，每次来都笑着，黑眼圈淡了不少。' }
    ]
  },
  {
    id: 'reg_jiang', name: '小姜', full: '姜糖', role: '夜班护士 · 26 岁', locId: 'loc_office', fromDay: 9, chance: 0.45,
    usual: 'r_matcha_milkfoam', look: { bg: '#E4EEEA', hair: '#3A2F2A', style: 5, acc: 'scarf', cloth: '#7FA9A6' },
    chapters: [
      { at: 1,  title: '早晨七点',   text: '小姜总是早上来，脸色白白的，口罩拉到下巴。「谢谢啦，我下夜班，喝完就回去睡。」她的声音像要飘起来。' },
      { at: 4,  title: '十三床',     text: '她说病房里有个十三床的小朋友，最爱喝甜甜的奶茶，可惜不能喝。「我就替他喝一口，」她笑，「等他好了，我带他来。」' },
      { at: 8,  title: '熬过来了',   text: '有一阵她好久没来。再来时人瘦了一圈，指了指手机说：「熬过来了。」她要了老样子，坐在窗边慢慢喝，看着街上人来人往。' },
      { at: 13, title: '一杯「出院」', text: '十三床出院的那天早上，小姜真的带着他来了。小朋友捧着一杯无咖啡因的茉莉奶茶，喝得一脸认真。她冲我们比了个「谢谢」的口型。' }
    ]
  },
  {
    id: 'reg_he', name: '阿鹤', full: '鹤鸣', role: '街头歌手 · 24 岁', locId: 'loc_dock', fromDay: 11, chance: 0.5,
    usual: 'r_peach_jelly', look: { bg: '#EFE3D4', hair: '#4A3528', style: 1, acc: 'headphone', cloth: '#B0695C' },
    chapters: [
      { at: 1,  title: '河堤上的吉他', text: '打烊前，常能看见一个背吉他的年轻人从店门口路过，喉咙沙哑地要一杯甜一点的凉茶。「唱一晚上，嗓子冒烟。」' },
      { at: 4,  title: '唱给路灯听',   text: '他的琴盒里没几张钱。「直播没人看，街头也没人停。」他笑，「但是不唱睡不着。」他说自己是在唱给河边的路灯听。' },
      { at: 8,  title: '第一排',       text: '有天路过河堤的人停下了，然后是第二个、第三个。有人举起手机录像，他紧张得把同一首歌唱了两遍，耳朵红了。' },
      { at: 13, title: '街角起风',     text: '现在每周五晚上，店门外会多一把吉他和一只小音箱。阿鹤唱自己写的歌，第一首叫《街角起风》，副歌里有一句是「那一杯甜的记忆」。' }
    ]
  }
];

/* ---------------- 成就 ---------------- */
D.ACHIEVEMENTS = [
  { id: 'a_first',     name: '第一杯',       icon: '🍵', reward: 10,  desc: '卖出第一杯茶',                 check: function (s) { return s.stats.cups >= 1; } },
  { id: 'a_day1',      name: '开张大吉',     icon: '🎉', reward: 20,  desc: '完整营业一天',                 check: function (s) { return s.stats.daysClosed >= 1; } },
  { id: 'a_cup100',    name: '小有名气',     icon: '🥤', reward: 50,  desc: '累计出杯 100 杯',              check: function (s) { return s.stats.cups >= 100; } },
  { id: 'a_cup500',    name: '口口相传',     icon: '📣', reward: 120, desc: '累计出杯 500 杯',              check: function (s) { return s.stats.cups >= 500; } },
  { id: 'a_cup2000',   name: '一条街的招牌', icon: '🏆', reward: 300, desc: '累计出杯 2000 杯',             check: function (s) { return s.stats.cups >= 2000; } },
  { id: 'a_cup5000',   name: '城市传说',     icon: '🌆', reward: 800, desc: '累计出杯 5000 杯',             check: function (s) { return s.stats.cups >= 5000; } },
  { id: 'a_day300',    name: '日进三百',     icon: '💰', reward: 50,  desc: '单日营业额 ≥ 300',             check: function (s) { return s.stats.bestDay >= 300; } },
  { id: 'a_day800',    name: '日进八百',     icon: '💎', reward: 120, desc: '单日营业额 ≥ 800',             check: function (s) { return s.stats.bestDay >= 800; } },
  { id: 'a_day2000',   name: '日进两千',     icon: '👑', reward: 300, desc: '单日营业额 ≥ 2000',            check: function (s) { return s.stats.bestDay >= 2000; } },
  { id: 'a_rep2',      name: '两颗星',       icon: '⭐', reward: 40,  desc: '口碑达到 2.0★',                check: function (s) { return s.rep >= 2; } },
  { id: 'a_rep3',      name: '三颗星',       icon: '🌟', reward: 80,  desc: '口碑达到 3.0★',                check: function (s) { return s.rep >= 3; } },
  { id: 'a_rep4',      name: '四颗星',       icon: '✨', reward: 150, desc: '口碑达到 4.0★',                check: function (s) { return s.rep >= 4; } },
  { id: 'a_rep5',      name: '五星名店',     icon: '🌠', reward: 300, desc: '口碑达到 5.0★',                check: function (s) { return s.rep >= 5; } },
  { id: 'a_branch2',   name: '第二间店',     icon: '🏠', reward: 100, desc: '拥有 2 家门店',                check: function (s) { return s.stores.length >= 2; } },
  { id: 'a_branch3',   name: '三店连锁',     icon: '🏘️', reward: 200, desc: '拥有 3 家门店',                check: function (s) { return s.stores.length >= 3; } },
  { id: 'a_branch5',   name: '五店连锁',     icon: '🏙️', reward: 400, desc: '拥有 5 家门店',                check: function (s) { return s.stores.length >= 5; } },
  { id: 'a_branch6',   name: '六店成行',     icon: '🗺️', reward: 1000, desc: '六处地段全部开店',             check: function (s) { return s.stores.length >= 6; } },
  { id: 'a_combo10',   name: '手感来了',     icon: '🔥', reward: 40,  desc: '最高连击达到 10',              check: function (s) { return s.stats.bestCombo >= 10; } },
  { id: 'a_combo20',   name: '停不下来',     icon: '⚡', reward: 100, desc: '最高连击达到 20',              check: function (s) { return s.stats.bestCombo >= 20; } },
  { id: 'a_combo35',   name: '茶神附体',     icon: '🌈', reward: 250, desc: '最高连击达到 35',              check: function (s) { return s.stats.bestCombo >= 35; } },
  { id: 'a_reg1',      name: '第一位熟客',   icon: '🤝', reward: 30,  desc: '解锁任意一位熟客的故事',       check: function (s) { return Object.keys(s.regulars).some(function (k) { return s.regulars[k].chapter >= 1; }); } },
  { id: 'a_reg3',      name: '老朋友',       icon: '💚', reward: 150, desc: '3 位熟客的故事全部听完',       check: function (s) { return Object.keys(s.regulars).filter(function (k) { return s.regulars[k].chapter >= 4; }).length >= 3; } },
  { id: 'a_regall',    name: '街坊都是老朋友', icon: '🏡', reward: 500, desc: '10 位熟客的故事全部听完',   check: function (s) { return Object.keys(s.regulars).filter(function (k) { return s.regulars[k].chapter >= 4; }).length >= 10; } },
  { id: 'a_recipe10',  name: '菜单渐丰',     icon: '📖', reward: 40,  desc: '掌握 10 个配方',               check: function (s) { return Object.keys(s.recipes).length >= 10; } },
  { id: 'a_recipe25',  name: '半本茶谱',     icon: '📚', reward: 100, desc: '掌握 25 个配方',               check: function (s) { return Object.keys(s.recipes).length >= 25; } },
  { id: 'a_recipe45',  name: '茶谱大成',     icon: '🎓', reward: 250, desc: '掌握 45 个配方',               check: function (s) { return Object.keys(s.recipes).length >= 45; } },
  { id: 'a_decor5',    name: '有模有样',     icon: '🪑', reward: 80,  desc: '任意一间店买 5 件装饰',        check: function (s) { return s.stores.some(function (x) { return x.decors.length >= 5; }); } },
  { id: 'a_decor14',   name: '样板小店',     icon: '🖼️', reward: 300, desc: '同一间店集齐 14 件装饰',       check: function (s) { return s.stores.some(function (x) { return x.decors.length >= 14; }); } },
  { id: 'a_staff3',    name: '小团队',       icon: '👥', reward: 100, desc: '同时雇用 3 名员工',            check: function (s) { return Object.keys(s.staff).length >= 3; } },
  { id: 'a_season',    name: '四季轮转',     icon: '🍃', reward: 100, desc: '经营过春夏秋冬四个季节',       check: function (s) { return Object.keys(s.stats.seasonsSeen).length >= 4; } },
  { id: 'a_fest5',     name: '过节啦',       icon: '🎆', reward: 120, desc: '度过 5 个节日',                check: function (s) { return s.stats.festivals >= 5; } },
  { id: 'a_week',      name: '一周不歇',     icon: '📅', reward: 60,  desc: '营业满 7 天',                  check: function (s) { return s.stats.daysClosed >= 7; } },
  { id: 'a_month',     name: '满月',         icon: '🌕', reward: 200, desc: '营业满 30 天',                 check: function (s) { return s.stats.daysClosed >= 30; } },
  { id: 'a_100days',   name: '百日老店',     icon: '🎋', reward: 500, desc: '营业满 100 天',                check: function (s) { return s.stats.daysClosed >= 100; } },
  { id: 'a_rich1w',    name: '万元户',       icon: '🏦', reward: 200, desc: '存款达到 10000',               check: function (s) { return s.money >= 10000; } },
  { id: 'a_rich5w',    name: '五万积蓄',     icon: '💼', reward: 500, desc: '存款达到 50000',               check: function (s) { return s.money >= 50000; } },
  { id: 'a_perfect',   name: '零差评的一天', icon: '✅', reward: 60,  desc: '单日 0 失误 0 流失且出杯 ≥ 8', check: function (s) { return s.stats.perfectDays >= 1; } }
];

/* ================= v1.1 追加 ================= */

/* ---------------- 冰度（每单独立，不属于配方） ---------------- */
D.ICE = [
  { id: 'hot',    name: '热饮',   short: '热', icon: '♨️' },
  { id: 'none',   name: '去冰',   short: '去冰', icon: '🚫' },
  { id: 'less',   name: '少冰',   short: '少冰', icon: '🧊' },
  { id: 'normal', name: '正常冰', short: '正常', icon: '🧊' }
];
D.ICE_MAP = {}; D.ICE.forEach(function (x) { D.ICE_MAP[x.id] = x; });
// 客群对冰度的基础权重
D.ARCH_ICE = {
  student:  { hot: 0.05, none: 0.20, less: 0.35, normal: 0.40 },
  office:   { hot: 0.06, none: 0.24, less: 0.30, normal: 0.40 },
  elder:    { hot: 0.35, none: 0.45, less: 0.17, normal: 0.03 },
  kid:      { hot: 0.06, none: 0.44, less: 0.32, normal: 0.18 },
  nightowl: { hot: 0.02, none: 0.24, less: 0.30, normal: 0.44 },
  visitor:  { hot: 0.18, none: 0.24, less: 0.28, normal: 0.30 }
};
// 熟客的固定冰度
D.REG_ICE = {
  reg_po: 'hot', reg_xiaoman: 'less', reg_ali: 'none', reg_chen: 'hot', reg_doudou: 'none',
  reg_zhou: 'less', reg_gu: 'hot', reg_zhe: 'less', reg_jiang: 'less', reg_he: 'normal'
};

/* ---------------- 主线「外婆的信」（按顺序解锁，S.mainCh 记录已解锁数） ---------------- */
D.STORY_MAIN = [
  { id: 'm01', title: '开张那天的信', hint: '打烊后', reward: { money: 30 }, rep: 0,
    text: '丫头：\n如果你看到这封信，说明卷帘门又拉开了。铺子不大，够你折腾就好。\n记住三件事：茶要现泡，账要天天记，人要比茶更热乎。\n——外婆',
    check: function (s) { return s.stats.daysClosed >= 1; } },
  { id: 'm02', title: '旧账本的第一页', hint: '营业到第 3 天', reward: { money: 40 }, rep: 0,
    text: '这本账本跟了我三十年，每一页都记着当天的天气和客人。\n你翻翻看，下雨天我总是多煮半壶热茶——淋湿的人，进门先给一杯热的。',
    check: function (s) { return s.day >= 3; } },
  { id: 'm03', title: '巷口的名字', hint: '口碑达到 1.7★', reward: { money: 50 }, rep: 0.02,
    text: '老槐树底下做买卖，靠的不是嗓门，是记性。\n谁家孩子不吃甜的，谁家老人只喝淡茶，记在心里，比挂在墙上管用。',
    check: function (s) { return s.rep >= 1.7; } },
  { id: 'm04', title: '不用开口的那一杯', hint: '任一位熟客的故事开篇', reward: { money: 50 }, rep: 0,
    text: '等有人不用开口，你就知道他要什么的时候，这铺子才算真正开了张。\n到那天，你会明白我为什么在这儿站了一辈子。',
    check: function (s) { return Object.keys(s.regulars).some(function (k) { return s.regulars[k].chapter >= 1; }); } },
  { id: 'm05', title: '第二盏灯', hint: '开出第 2 家店', reward: { money: 80 }, rep: 0,
    text: '听说你在别处也点了一盏灯。别怕，灶上的火分出去，不会变少。\n选店长，要选那种会记得给客人多添半勺料的人。',
    check: function (s) { return s.stores.length >= 2; } },
  { id: 'm06', title: '下雨天', hint: '口碑达到 2.6★', reward: { money: 80 }, rep: 0.02,
    text: '巷口的人开始把这儿当个去处了。\n去处是什么？是下雨天没带伞，第一个想到的地方。',
    check: function (s) { return s.rep >= 2.6; } },
  { id: 'm07', title: '满月', hint: '营业到第 30 天', reward: { money: 100 }, rep: 0,
    text: '一个月了。账本翻到第几页了？\n赚多赚少都不要紧，只别把「认真」两个字弄丢。茶凉了可以再热，人凉了就难了。',
    check: function (s) { return s.stats.daysClosed >= 30; } },
  { id: 'm08', title: '一条街的香气', hint: '开出第 3 家店', reward: { money: 150 }, rep: 0.03,
    text: '一条街上有三盏你点的灯了。\n外婆年轻时最想做的事，就是让整条街在傍晚都闻得到茶香。你替我做到了。',
    check: function (s) { return s.stores.length >= 3; } },
  { id: 'm09', title: '远道而来', hint: '口碑达到 4.0★', reward: { money: 150 }, rep: 0,
    text: '有客人大老远跑来，就为了一杯茶。\n别紧张，照着平常那样做就行。好喝的东西，不需要花哨。',
    check: function (s) { return s.rep >= 4.0; } },
  { id: 'm10', title: '换季', hint: '经历春夏秋冬四季', reward: { money: 120 }, rep: 0,
    text: '一年四季，茶单也要跟着换。\n春天给他们一点花香，夏天给一口凉的，秋天温一点，冬天要烫手。顺着节气走，日子就不会太难。',
    check: function (s) { return Object.keys(s.stats.seasonsSeen).length >= 4; } },
  { id: 'm11', title: '五盏灯', hint: '开出第 5 家店', reward: { money: 200 }, rep: 0.03,
    text: '从巷口到码头，五盏灯了。外婆这辈子没敢想过。\n别累着自己，记得给自己也泡一杯。当掌柜的，也要当自己最好的客人。',
    check: function (s) { return s.stores.length >= 5; } },
  { id: 'm12', title: '外婆的答案', hint: '营业满 100 天', reward: { money: 300 }, rep: 0.05,
    text: '有人问过我，守着一间小铺图什么。那时候我没答上来。\n现在我想，大概是图每天推开门的那一声「老板，早」。\n丫头，你已经比我做得好了。',
    check: function (s) { return s.stats.daysClosed >= 100; } }
];

/* ---------------- 街坊小事件（早上随机触发，二选一） ----------------
   eff: { money, rep, stock: {itemId: qty} } 或 { money, rep, randomStock: {kind:'base'|'top', n} }
   权重：cond(s, today) 不满足则不出现
-------------------------------------------------------------------- */
D.EVENTS = [
  { id: 'ev_cat', icon: '🐱', title: '门口的橘猫', weight: 3,
    text: '早上来开门，一只橘猫端端正正蹲在卷帘门前，尾巴圈着爪子，像来收租的。',
    choices: [
      { label: '分它一点牛奶（¥5）', result: '它舔得鼻尖发亮，从此每天这个点都来。街坊说：猫肯来的店，差不了。', eff: { money: -5, rep: 0.05 } },
      { label: '轻轻把它请到一边', result: '它挪了半步，继续蹲着。', eff: { rep: 0 } }
    ] },
  { id: 'ev_rain', icon: '🌧️', title: '没带伞的人', weight: 0, cond: function (s, t) { return t.weatherId === 'rain'; },
    text: '突降大雨，两个路人挤在屋檐下躲雨，冻得直搓手。',
    choices: [
      { label: '请他们喝两杯热茶（¥6）', result: '两个人捧着杯子暖了半天，走的时候把门口的伞架摆得整整齐齐。', eff: { money: -6, rep: 0.07 } },
      { label: '让他们进来躲着就好', result: '他们连声道谢，说这条街有人情味。', eff: { rep: 0.02 } }
    ] },
  { id: 'ev_kid', icon: '🎒', title: '研学小分队', weight: 2,
    text: '小学老师带着五个孩子路过，问能不能进来看看茶是怎么泡的。',
    choices: [
      { label: '欢迎参观，每人一小杯试饮（¥8）', result: '孩子们趴在吧台前看得目不转睛。老师说过两天写作文就写「街角的茶铺」。', eff: { money: -8, rep: 0.08 } },
      { label: '今天太忙，改天吧', result: '老师笑着说没关系，孩子们隔着玻璃挥了挥手。', eff: { rep: -0.01 } }
    ] },
  { id: 'ev_blogger', icon: '📱', title: '举着稳定器的人', weight: 2,
    text: '一个举着稳定器的年轻人问：能不能拍一条店里的视频？可以，但想免费喝一杯。',
    choices: [
      { label: '送他一杯招牌（成本 ¥4）', result: '他拍得很认真，连杯壁上的水珠都给了特写。「这条街最有故事的小店」——他是这么配文的。', eff: { money: -4, rep: 0.10 } },
      { label: '婉拒，改天预约', result: '「那我改天来排队买！」他笑着走了。', eff: {} }
    ] },
  { id: 'ev_letter', icon: '✉️', title: '错放的信', weight: 2,
    text: '邮差把一封隔壁街的信塞进了店门缝，收件人是位腿脚不便的老奶奶。',
    choices: [
      { label: '跑一趟，亲自送过去', result: '老奶奶拉着你的手说了半天话，回头就托人带话：那家茶铺的姑娘，心善。', eff: { rep: 0.06 } },
      { label: '放回邮筒', result: '信回到了它该去的地方。', eff: {} }
    ] },
  { id: 'ev_supplier', icon: '🍃', title: '茶农的新茶', weight: 3,
    text: '郊外茶农挑着新炒的茶叶进城，说给街坊店便宜些：¥30 给 4 份茶底（随机一款）。',
    choices: [
      { label: '买下（¥30）', result: '茶叶还带着锅气，抓一把闻，满手清香。', eff: { money: -30, randomStock: { kind: 'base', n: 4 } } },
      { label: '下次吧', result: '茶农挑着担子走远了，背影很稳。', eff: {} }
    ] },
  { id: 'ev_school', icon: '🎭', title: '社团包场', weight: 2,
    text: '学校话剧社想借店里拍一段 20 分钟的短片，愿意付 ¥60，只是会挡一会儿门口。',
    choices: [
      { label: '答应（+¥60）', result: '他们演得很投入，有一个镜头是女主角在窗边喝一杯不存在的茶。', eff: { money: 60, rep: -0.02 } },
      { label: '婉拒', result: '「理解理解，我们换别家。」', eff: {} }
    ] },
  { id: 'ev_aunt', icon: '🥟', title: '借钱的老街坊', weight: 2,
    text: '住楼上的王姨红着脸开口，想借 ¥50 应急，说过两天就还。',
    choices: [
      { label: '借给她（¥50）', result: '王姨连声道谢。过两天她来还钱，还多塞了一袋自家包的小馄饨。', eff: { money: -50, rep: 0.06 } },
      { label: '抱歉，最近也在周转', result: '王姨说没事没事，转身走了。', eff: {} }
    ] },
  { id: 'ev_critic', icon: '🧐', title: '挑刺的客人', weight: 3,
    text: '一位大爷喝完茶，把杯子往桌上一放：「珍珠煮老了。」',
    choices: [
      { label: '虚心请教，重做一杯（¥4）', result: '大爷这才露出笑：「火候差一点，心是好的。」后来他成了常客。', eff: { money: -4, rep: 0.07 } },
      { label: '谢谢建议，下次注意', result: '大爷点点头，背着手走了。', eff: { rep: 0.01 } }
    ] },
  { id: 'ev_wedding', icon: '🍬', title: '喜糖', weight: 2,
    text: '巷口有人家办喜事，送了一包喜糖来，问能不能在店里放一摞喜帖。',
    choices: [
      { label: '收下喜糖，摆上喜帖', result: '喜帖红得晃眼。来拿喜帖的人顺手都买了杯茶。', eff: { rep: 0.05 } },
      { label: '祝新人百年好合', result: '喜糖真甜。', eff: { rep: 0.03 } }
    ] },
  { id: 'ev_leak', icon: '🔧', title: '漏水的水龙头', weight: 2,
    text: '后厨水龙头滴答了一早上。',
    choices: [
      { label: '请师傅来修（¥15）', result: '师傅三两下换好垫圈，说这管子还能再用十年。', eff: { money: -15 } },
      { label: '先拿个盆接着', result: '滴答，滴答。滴得人心烦。', eff: { rep: -0.01 } }
    ] },
  { id: 'ev_kidsmenu', icon: '🍭', title: '趴在窗边的孩子', weight: 2,
    text: '放学时分，几个没带钱的孩子趴在玻璃窗边看菜单。',
    choices: [
      { label: '送他们一人一颗珍珠试吃（¥4）', result: '几个小脑袋凑在一起，像分到了宝贝。「明天我带钱来！」', eff: { money: -4, rep: 0.05 } },
      { label: '冲他们笑笑', result: '他们咯咯笑着跑开了。', eff: { rep: 0.01 } }
    ] },
  { id: 'ev_oldphoto', icon: '🖼️', title: '旧照片', weight: 2,
    text: '收拾阁楼时翻出一张旧照片：年轻的外婆站在店门口，手里捧着一杯茶。照片背面写着「第一天」。',
    choices: [
      { label: '裱起来挂在墙上', result: '客人问起，你就讲起外婆的故事。有人听完，多点了一杯。', eff: { rep: 0.08 } },
      { label: '夹回账本里', result: '照片贴着账本第一页，好像外婆还在记着账。', eff: { rep: 0.03 } }
    ] },
  { id: 'ev_cleanup', icon: '🏮', title: '节前大扫除', weight: 2,
    text: '节日快到了，街坊们都在门口扫落叶、挂灯笼。',
    choices: [
      { label: '一起大扫除，挂两盏灯笼（¥12）', result: '整条巷子亮堂堂的，路过的人都说好看。', eff: { money: -12, rep: 0.06 } },
      { label: '专心备货', result: '你在后厨忙了一天，窗外传来了笑声。', eff: {} }
    ] }
];

/* ================= v2.0 追加：周伯 / 渐进教学 / 老街风云 ================= */

// 周伯（外婆的老伙计，教手艺的人）
D.ZHOU_LOOK = { bg: '#E6E2D4', hair: '#BDB8AC', style: 0, acc: 'glasses', cloth: '#7A8B6A' };

/* ---------------- 手艺渐进的五堂课（按顺序解锁；每堂 = 一段周伯的话 + 一条营业中高亮教学） ---------------- */
D.LESSONS = [
  { id: 'ice', key: 'ice', title: '周伯的提醒 · 冰度', from: '周伯',
    text: '天热了，客人开始挑冰度了。热饮、去冰、少冰、正常冰——看气泡上写的来，别凭感觉。\n你外婆常说：一杯茶的凉热对了，人心就顺了。',
    tutSel: '#rowIce', tutText: '看气泡：每单的「冰度」可能不一样。点选对应的冰度（热饮 / 去冰 / 少冰 / 正常冰）。',
    check: function (s) { return s.day >= 2; } },
  { id: 'shake', key: 'shake', title: '周伯的提醒 · 雪克', from: '周伯',
    text: '茶不摇不匀。选齐之后，按住那个按钮别撒手，看着劲道走到绿区再松——那是你外婆教的「七分劲」。',
    tutSel: '#serveBtn', tutText: '按住按钮不放，指针走到绿区（约七分劲）时松手，就是「完美摇匀」，小费更多！',
    check: function (s) { return s.day >= 4; } },
  { id: 'finish', key: 'finish', title: '周伯的提醒 · 收尾', from: '周伯',
    text: '天热起来，带走的人多了。封好盖、插上吸管，杯口朝下都不漏。\n手艺全在收尾，急不得。',
    tutSel: '#serveBtn', tutText: '摇匀之后还要「封盖」再「插吸管」，连点两下就成。',
    check: function (s) { return s.day >= 8; } },
  { id: 'double', key: 'double', title: '周伯的提醒 · 双份', from: '周伯',
    text: '有客人要双份料了。看单子上的「×2」，配料连点两下就是双份——别亏了街坊，也别亏了自己。',
    tutSel: '#rowTop', tutText: '遇到带「×2」的单：配料点一下是 1 份，再点一下变 ×2。',
    check: function (s) { return s.day >= 12; } },
  { id: 'custom', key: 'custom', title: '周伯的提醒 · 自己的茶', from: '周伯',
    text: '你也该有一款自己的茶了。去「茶谱」里自创招牌——\n你外婆当年，就是靠一杯自己琢磨的茶，把这间铺子撑起来的。',
    tutSel: null, tutText: null,
    check: function (s) { return s.day >= 15 && ((s.regulars.reg_chen && s.regulars.reg_chen.chapter >= 2) || s.day >= 25); } }
];

/* ---------------- 老街风云（外部线，8 章；部分章节带客流效果） ---------------- */
D.STORY_TOWN = [
  { id: 't01', icon: '🏗️', title: '街口的新围挡', hint: '营业到第 8 天', reward: { money: 0 }, rep: 0,
    text: '街口斜对面围起了蓝铁皮，招牌上四个大字：千杯茶饮。底下小字：全国连锁，第 1203 家门店。\n周伯路过看了一眼，只说了两个字：「阵仗。」',
    check: function (s) { return s.stats.daysClosed >= 8; } },
  { id: 't02', icon: '📣', title: '买一送一', hint: '营业到第 11 天', reward: { money: 0 }, rep: 0, eff: { compDays: 3 },
    text: '千杯茶饮开业了，喇叭从早响到晚：「买一送一，第二杯不要钱！」\n那几天，巷口的客人被分走了不少。周伯说：「别慌。便宜留不住人的，喝惯了你这一口的，还会回来。」',
    check: function (s) { return s.stats.daysClosed >= 11; } },
  { id: 't03', icon: '📜', title: '老街要改造', hint: '营业到第 17 天', reward: { money: 0 }, rep: 0,
    text: '一张红头公告贴在了老槐树上：老街片区列入改造计划，「影响风貌」的旧铺面限期腾退。\n街坊们围在公告底下，谁也没说话。老槐树的影子落了一地。',
    check: function (s) { return s.stats.daysClosed >= 17; } },
  { id: 't04', icon: '🗣️', title: '街坊议事会', hint: '营业到第 20 天', reward: { money: 50 }, rep: 0,
    text: '晚上的议事会挤满了人。陈老师推了推眼镜：「拆不拆是上面的事，说不说得上话，是咱们的事。」\n大家拍板：办一场「老街茶会」，把这条街的好，摆到明面上来。',
    check: function (s) { return s.stats.daysClosed >= 20; } },
  { id: 't05', icon: '📖', title: '一本《老街志》', hint: '营业到第 23 天', reward: { money: 60 }, rep: 0.02,
    text: '阿蘅把各家的旧照片收了来，陈老师带着孩子们写文章，老顾把自己修了四十年的表摆进了橱窗。\n一本手写的《老街志》装订成册，放在了每家的柜台上。翻到最后一页，有你的茶铺。',
    check: function (s) { return s.stats.daysClosed >= 23; } },
  { id: 't06', icon: '🏮', title: '老街茶会', hint: '营业到第 26 天', reward: { money: 80 }, rep: 0.05, eff: { fairDay: true },
    text: '茶会那天，整条街的门口都摆上了长桌。你门口排起了长队，每个人手里都捏着一张盖满印章的茶券。\n明天，还会有很多人来。',
    check: function (s) { return s.stats.daysClosed >= 26; } },
  { id: 't07', icon: '📰', title: '记者来了', hint: '营业到第 30 天', reward: { money: 100 }, rep: 0.03,
    text: '市报的记者蹲在巷口拍了一下午。报道的标题是：《老街上，有一杯不着急的茶》。\n千杯茶饮的片区经理也来了，站在门口看了很久，最后买了一杯，什么也没说。',
    check: function (s) { return s.stats.daysClosed >= 30; } },
  { id: 't08', icon: '🌳', title: '修旧如旧', hint: '营业到第 36 天', reward: { money: 200 }, rep: 0.05,
    text: '新的公示贴出来了：老街片区改为「原址保留、修旧如旧」，明年开春动工修缮。\n周伯把公告念了两遍，笑着说：「你外婆要是听见，准得说一句——茶还得慢慢喝。」',
    check: function (s) { return s.stats.daysClosed >= 36; } }
];
/* ================================================================
   v3.7 文本修订：剧情重写（更长、更口语、有人味）
   ================================================================ */
(function () {
  var REG_TEXT = {
    reg_po: [
      '林阿婆每天上午九点半到，普洱仙草，无糖，从来不用问。喝第一口之前，她总要把杯子端起来闻一闻，像在验货。「茶要慢慢喝，」她说，「糖一多，日子是甜了，可就尝不出别的味了。」说这话的时候她望着街对面的老槐树，也不知道是在看树，还是在看别的什么。',
      '她十六岁进茶厂，在拣茶车间里一坐就是二十二年。手指头上的老茧如今还在。「那时候车间里全是茶香，下班回家，毛衣袖子里都是味儿，洗都洗不掉。」她把手摊开，掌心朝上，像还能接住一点当年的香气。「后来厂子改了，机器一响，人就不值钱了。」',
      '茶厂的老姐妹一年比一年少，上个月又走了一个，比她还小两岁。阿婆说，如今每天出门，一半是为了这杯茶，一半是为了有人说句话。「你这店好，杯子是热的，人也热。」说完她停了一下，又补一句：「别学那些大店，一句话就把人打发了。」',
      '阿婆送来一只铁皮罐，漆掉了半边，是当年厂里发的劳保茶罐，里头码着半罐老普洱，是她自己藏了二十六年的。「放你这儿，煮给来的人喝。」她用手背抹了抹罐盖上的灰，「等哪天我走不动了，闻着味儿，也知道这儿还有我一杯。」罐底刻着一个小小的「珍」字。'
    ],
    reg_xiaoman: [
      '下午四点半，放学铃过后的七八分钟，小满背着书包冲进来，校服袖口上还沾着粉笔灰。「阿姨——不对，老板，老样子！」喊完她一把捂住嘴，耳朵红了半天。后来每回进门，她都要先清清嗓子，认认真真叫一声「老板」，像在做一道必须全对的题。',
      '等茶的工夫，她背单词，背两行就分出神来，在草稿纸背面画画。画的都是房子：有带院子的，有整面落地窗的，屋檐下还画了两把小竹椅。「我想去北方学建筑。」她说，「听说那儿的雪能下到膝盖，把屋顶都压弯。」说完自己先笑了，「弯了正好，我给它设计个压不弯的。」',
      '那次模考砸了。小满趴在窗边那张木桌上，半天没吭声，珍珠一颗一颗沉在杯底，她也没去搅。过了很久，才听见她很小声地问：「老板，我是不是……不太行啊？」那天我什么也没说，只是多给她舀了一勺珍珠。她抬起头看了看杯子，又低下头，把珍珠一颗一颗吃完了。',
      '出分那天，小满举着手机冲进店门，声音都是抖的。录取通知书到的那天，她寄来一张明信片：背面画着这间小店，连门口的老槐树都画上了，下面歪歪扭扭写着一行字——「等我学会盖房子，回来给您翻修。屋顶给您弄成压不弯的那种。」'
    ],
    reg_ali: [
      '隔壁花店的阿蘅每天下午三点多来，围裙上还沾着泥。「你家窗台上那盆薄荷该浇水了，」人还没站定就开了口，「我顺手给你浇了，叶子有点蔫。」她点单的时候手指在空中比画，像在挑一枝花。',
      '她常把卖不完的花拿来换茶喝。今天杯边别着一小枝洋桔梗，淡紫色的，眼看就要开。「花不用贵，新鲜就好。」她低头看了看那枝花，「客人只看一眼，就知道你有没有上心。」',
      '梅雨季生意最淡。那天她在店里坐了很久，面前摊着一沓进货单，笔尖在一个数字上停了又停。「房租又涨了，」她轻轻地说，「要不要把店关了呢。」她像在问我们，又像在问自己。那杯桂花冻乌龙在她手边凉透了，也没见她喝几口。',
      '花店没关。过了几天，她门口多了一块小黑板，粉笔字写得圆圆的：「买花送茶券，隔壁的茶好喝。」窗台上从此一直有当季的花，冬天是腊梅，春天是风信子。有人问她图什么，她一边剪枝一边说：「一条街要是连一盆花都没有，那还叫街吗。」'
    ],
    reg_chen: [
      '陈老师总在下午两点最清静的时候来，一杯山野乌龙，一本翻得起了毛边的书。他写字用钢笔，一笔一画，写几行就要把笔在纸上顿一顿，像在跟自己商量。',
      '有回他起身接水，本子摊在桌上忘了合。上面密密麻麻全是改过的作文，红笔批注写了半页，有一句写着：「这句写得好，就是连用了三个『很』字，删掉两个，剩下那个就有劲了。」他回来撞见，有点不好意思：「隔壁几个孩子，我帮着看看功课，闲不住。」',
      '他的拇指和食指侧面有一层薄茧，是粉笔磨出来的。「教了三十五年书，最怕的不是学生笨，」他说，「是没人相信他们能变好。孩子自己不信，大人也不信，那就真没救了。」那天他在店里写了一张手写菜单，字真好看，后来一直挂在墙上。',
      '后来周末的下午，窗边那张桌旁会多出两三个孩子，小声背书，陈老师坐在对面批改。他给店里写了一张条幅：「一叶知时」。他说这是从前改作业时想起的句子——叶子黄了，就知道秋天来了；有些事，时候到了，自己就明白了。'
    ],
    reg_doudou: [
      '豆豆要踮起脚才够得着吧台，然后把零钱袋倒过来，硬币叮叮当当倒出一小堆。他一个一个数，数到最后一个，还要抬头确认一遍价钱。「给妈妈的！」他说，「她上夜班好辛苦，要最甜的！」',
      '他神秘兮兮地凑过来，压低了声音：「我发现一个秘密——妈妈每次都嫌太甜，可她每回都喝得干干净净，杯底的布丁都挖光了。」说完歪着头想了想，「大人都是这样的吗？」',
      '零钱袋的拉链坏了，硬币哗啦撒了一地，滚得到处都是。豆豆的眼圈一下就红了，蹲下去捡，越捡越急。我们一起蹲在地上，把硬币一枚一枚捡回来，又给他煮了一小杯布丁奶茶。他捧着杯子，好半天才憋出一句：「谢谢老板。」',
      '暑假里，豆豆用攒下的零花钱买了个新钱包，还主动领了店门口两盆盆栽的「浇水任务」，每天下午准时来，拿个小塑料瓶，一盆一盆浇得很认真。他妈妈来的那天，杯子上贴着一张小纸条，画着一个歪歪扭扭的笑脸，旁边一字一字写着：妈妈辛苦了。'
    ],
    reg_zhou: [
      '老周的电动车永远停在门口最边上，不挡道。跑单只歇五分钟，要最甜的红茶，站着灌两口，「甜的解乏」。说完又戴回头盔，一拧油门，后视镜上挂着的小挂件晃得厉害。',
      '他车箱里夹着一张照片，边上用透明胶粘过好几回，已经翘了角。照片上是个扎马尾的小姑娘，校服穿得板板正正。「我闺女，今年初二，在老家跟她奶奶过。」说完他把照片往里塞了塞，「别看了，再看心就跑了。」',
      '他常在等茶的工夫打视频，声音压得很低。「钱够不够花？……爸这儿都好，吃得好，睡得好。」那头说了什么，他笑着「嗯」了几声，挂了电话，把杯壁上的水珠一抹，又戴上了头盔。走出两步，还回头摆了摆手。',
      '暑假，老周把女儿带来了。小姑娘点单的时候学着爸爸的样子，说要「跟我爸一样的」。茶端上去，她喝了一口，甜得眉毛都皱起来了。老周笑得特别大声：「这就对了！这是你爸的日子味——苦的地方，得自己加糖。」'
    ],
    reg_gu: [
      '对街修表的老顾，每天下午三点整到店，前后差不了两分钟。他永远点白茶，坐最靠里的座位。「淡茶不碍事，」他说，「太甜的东西，会盖住耳朵。」说完就闭上眼歇一会儿，像在听什么声音。',
      '他工作台的玻璃柜里摆满了表，每一只他都说得出主人是谁、哪年修的。「人把时间交到你手里，你得对得起这份信。」他修表从不催工，也不另收急件的钱，「修好了它自然会走，催也是一样。」',
      '老顾的眼睛开始花了。最小的那个齿轮，他捏着镊子试了两次，手都有点抖。「一天修不了两三只了。」他摘下老花镜，用镜布一下一下擦着，「该带个徒弟了。这双手上的活，要是带进棺材里去，可惜。」',
      '后来他收了隔壁街一个不爱说话的小伙子当徒弟。两张工作台并排摆在窗边，一老一少，都低着头，屋子里是连成一片的滴答声。有人问老顾，还修得动吗？他头也不抬：「手艺跟茶一样，有人接着喝，才算数。」'
    ],
    reg_zhe: [
      '阿哲总是十点半才来，眼睛下面两片青，抱着笔记本电脑像抱着块砖。「老板，冷萃，三分糖，不要糖……算了，三分糖吧。」他一边说一边打了个哈欠，说完自己先愣了一下，「我刚才是不是说了两遍糖？」',
      '他手机屏保是只橘猫，叫芋圆。「每天踩我键盘叫醒我，比闹钟好使。」说起猫的时候，他这周第一次笑了，笑完还有点不好意思，把手机扣在桌上，过了一会儿又翻过来看了一眼。',
      '系统上线的前一晚，他坐在最角落，冷萃换成了热红茶。「搞砸了，就当这半年重来咯。」他嘴上这么说着，手指却在杯壁上一一下地敲个不停。走的时候把电脑包往肩上一甩，回头丢下一句：「明天别开门太早啊。」',
      '上线成功了。他发来一张照片：橘猫肚皮朝天，四脚摊开，趴在他的电脑包上，配文「带薪休假第一天」。后来他来得少了，每个月总还会来那么两三回，进门先喊一声「老板」，眼睛弯弯的，黑眼圈也淡了不少。'
    ],
    reg_jiang: [
      '小姜总是早上七点来，脸色白白的，口罩拉到下巴，头发随手扎成一个球。「谢谢啦，我下夜班，喝完就回去睡。」声音很轻，像熬了一整夜之后剩下的那一点力气。',
      '她说病房里有个住十三床的小朋友，最爱喝甜甜的奶茶，可惜不能喝。「我就替他喝一口。」她举起杯子，认真地抿了一下，「嗯，是甜的。等他好了，我带他来，让他自己尝。」',
      '有一阵子她好久没来。再来时人瘦了一圈，坐下就长长地出了一口气，指了指手机里的排班表，说了三个字：「熬过来了。」她要了老样子，坐在窗边慢慢喝，看街上人来人往，不说话，也不急着走。',
      '十三床出院的那天早上，小姜真的带着他来了。小朋友捧着一杯无咖啡因的茉莉奶茶，两只手抱着，喝一口，眼睛亮一下。小姜站在旁边，冲我们比了个口型——「谢谢」。然后她给自己也点了一杯，还是抹茶奶盖。'
    ],
    reg_he: [
      '打烊前，常能看见一个背着吉他的年轻人从店门口路过，嗓子是哑的，点一杯甜些的凉茶。「唱一晚上，嗓子冒烟。」他接杯子的时候，指腹上有几道被琴弦压出来的印子。',
      '他的琴盒里没几张钱，最多的一天，也只够买两瓶矿泉水。「直播没人看，街上也没人停。可是不唱，睡不着。」他把杯子端在手里，望着街口那排路灯，「那就唱给路灯听呗，反正它们也不走。」',
      '有天傍晚，一个路过的大爷停下来听他唱，听完一首还拍了手。后来是第二个、第三个人。有人举起手机来拍，他紧张得把同一首歌唱了两遍，唱完露出一只通红的耳朵。',
      '现在每周五晚上，店门口多了一把吉他和一只小音箱。阿鹤唱自己写的歌，第一首叫《街角起风》，副歌里有一句——「那一杯甜的记忆，热到冬天也不凉」。唱到这一句，他总要朝店里看一眼。'
    ]
  };
  D.REGULARS.forEach(function (r) {
    var t = REG_TEXT[r.id]; if (!t) return;
    r.chapters.forEach(function (ch, i) { if (t[i]) ch.text = t[i]; });
  });

  var MAIN_TEXT = {
    m01: '丫头：\n\n你要真把这卷帘门拉起来了，外婆怕是要睡不着——高兴的那种睡不着。\n\n铺子小，别嫌它小。够你折腾，也够你养一身本事。三句话你记着：茶要现泡，账要天天记，人要比茶更热乎。\n\n头三天最要紧。哪怕只卖出一杯，也要把杯子擦干，递到客人手里。',
    m02: '这本账本跟了我三十年。你翻到第一页看看，字丑，可每一笔都是真的：几月几号，什么天气，来了多少客，谁家孩子又长高了。\n\n下雨天我总是多煮半壶热茶。淋湿的人进门，先给一杯热的，不收钱也不要紧。\n\n这世上的人情，都是这么一杯一杯续出来的。',
    m03: '老槐树底下做买卖，靠的不是嗓门，是记性。\n\n谁家孩子不吃甜的，谁家老人只喝淡茶，谁家姑娘怕凉——记在心里，比挂墙上的招牌管用。\n\n人家肯叫你一声「老板」，是因为你记得住他。',
    m04: '等你哪天遇上一个人，不用他开口，你就知道他要什么——到那一天，这铺子才算真开了张。\n\n到那时你会明白我。我在这条街上站了一辈子，站到最后，记下的都是这些人。',
    m05: '听说你在别处也点了一盏灯。好。\n\n别怕，灶上那点火分出去，不会变少，两头都亮。\n\n只是挑店长，眼睛要毒：挑那个会记得给客人多添半勺料的，别挑只盯着账本的。',
    m06: '巷口的人开始把这儿当个去处了。\n\n去处是什么？是下雨天没带伞，第一个想起来的地方。\n\n街坊不常夸人。要是听见谁说一句「那家的茶，还成」，就当是给你评了奖。',
    m07: '一个月了。账本翻到第几页了？回头看看头一天的自己，是不是有点好笑。\n\n赚多赚少都不要紧，要紧的是别把「认真」两个字弄丢了。茶凉了，可以再热；人要是凉了，就难了。',
    m08: '一条街上有三盏灯是你点的了。\n\n我年轻的时候，最想做的事就是让这条街一到傍晚，家家户户都闻得到茶香。那会儿人家笑我，说一个卖茶的，心怎么这么大。\n\n你替我做到了。',
    m09: '有客人大老远跑来，就为了喝你一杯茶。\n\n别慌，照着平常那样做就行。好喝的东西不需要花里胡哨。人家大老远来，喝的就是你那份平常心。',
    m10: '一年四季，茶单也要跟着换。\n\n春天给一点花香，夏天给一口凉的，秋天要温一点，冬天要烫手。顺着节气走，日子就不会太难。\n\n人也一样。什么季节，做什么季节的事。',
    m11: '从巷口到码头，五盏灯了。我这一辈子，想都没敢想。\n\n可别累坏了自己。当掌柜的，也要学着当自己最好的客人——该歇就歇，该吃就吃，别等到打烊了才想起来一天没喝一口水。',
    m12: '从前有人问我：守着一间小铺子，到底图个什么。那时候我答不上来。\n\n现在我想，大概就是图每天推开门，有人说一声「老板，早」。\n\n丫头，你已经比我做得好了。往后这铺子的香气，是你的了。'
  };
  D.STORY_MAIN.forEach(function (c) {
    if (MAIN_TEXT[c.id]) c.text = MAIN_TEXT[c.id] + '\n\n——外婆';
  });

  var TOWN_TEXT = {
    t01: '街口斜对面围起了蓝铁皮，一围就是半个月。开张那天红布一揭，招牌四个大字：千杯茶饮。底下还有一行小字——全国连锁，第 1203 家门店。\n\n周伯拎着菜篮子路过，站住看了一会儿，只说了两个字：「阵仗。」',
    t02: '千杯茶饮开业大酬宾，大喇叭从早响到晚：买一送一，第二杯不要钱。头三天，队伍从街口排到了巷子口。\n\n那几天，咱店门口的客人被分走了不少。周伯说：「别慌。便宜留不住人的，喝惯了你这一口的，早晚还得回来。」',
    t03: '一张红头公告贴在了老槐树上：老街片区列入改造计划，「影响风貌」的旧铺面限期腾退。\n\n街坊们围在公告底下，看了一遍又一遍，谁也没吭声。\n\n老槐树的影子落了一地，比平日都长。',
    t04: '晚上的议事会，挤了一屋子人。陈老师推了推眼镜：「拆不拆，是上面的事；说说不说得上话，是咱们自己的事。」\n\n大家合计了半宿，拍了板：办一场「老街茶会」，把这条街的好，摆到明面上给人看。',
    t05: '阿蘅挨家挨户收来旧照片，陈老师带着几个孩子写文章，老顾把他修了四十年的那只怀表摆进了橱窗。\n\n一本手写的《老街志》装订成册，放在每家的柜台上。翻到最后一页，写着咱们的茶铺，连门口那只橘猫都记了一笔。',
    t06: '茶会那天，整条街的门口都摆上了长桌。你门口排起了队，每个人手里都捏着一张盖满印章的茶券，一路吃、一路逛。\n\n收摊的时候陈老师问了一句：「这街，还会拆吗？」没人应声，可谁的脸上都没了前些日子的愁。\n\n明天，还会有很多人来。',
    t07: '市报的记者在巷口蹲了一下午，拍了不少照片。见报那天的标题是：《老街上，有一杯不着急的茶》。\n\n千杯茶饮的片区经理也来了，站在门口看了很久，最后买了一杯，什么也没说。喝完，把空杯丢进了垃圾桶，走了。',
    t08: '新的公示贴出来了：老街片区改为「原址保留、修旧如旧」，明年开春动工。\n\n周伯把公告从头到尾念了一遍，又念一遍，笑了：「你外婆要是听见，准得说一句——茶还得慢慢喝。」'
  };
  D.STORY_TOWN.forEach(function (c) { if (TOWN_TEXT[c.id]) c.text = TOWN_TEXT[c.id]; });

  var EV = {
    ev_cat: { text: '清早来开门，卷帘门刚拉起一半，就看见一只橘猫端端正正蹲在门口，尾巴圈着前爪，像是来收租的。见你看它，它也不躲，只眨了眨眼。',
      c: [['分它一小碟牛奶（¥5）', '它吃得鼻尖发亮，吃完还拿脑袋蹭了蹭门框。打那天起，每天这个点它都来蹲一会儿。街坊说：猫肯来的店，差不了。'], ['轻轻把它请到一边', '它挪了半步，换个姿势继续蹲着，像是本来就打算这么待着。']] },
    ev_rain: { text: '午后忽然下起大雨，两个路人挤在屋檐底下躲雨，冻得直搓手，头发上直往下滴水。',
      c: [['请他们喝两杯热茶（¥6）', '两人捧着杯子暖了半天。走的时候，把门口歪了的伞架摆得整整齐齐。'], ['让他们进来躲着就好', '他们连声道谢，说这条街有人情味。临走在门口垫子上跺了跺脚，怕把雨水带进来。']] },
    ev_kid: { text: '小学老师带着五个孩子路过，在门口探头探脑，问能不能进来看看茶是怎么泡的。',
      c: [['欢迎参观，每人一小杯试饮（¥8）', '孩子们趴在吧台前看得目不转睛。老师临走时说，过两天写作文，就写「街角的茶铺」。'], ['今天太忙，改天吧', '老师笑着说没关系。孩子们隔着玻璃朝里头挥了挥手，走远了还回头。']] },
    ev_blogger: { text: '一个举着稳定器的年轻人探进头来：能不能拍条探店视频？可以，但想换一杯免费的。',
      c: [['送他一杯招牌（成本 ¥4）', '他拍得很认真，连杯壁上的水珠都给了特写。视频的标题是：「这条街最有故事的小店」。'], ['婉拒，改天预约', '「那我改天来排队买！」他把稳定器往肩上一扛，笑着走了。']] },
    ev_letter: { text: '邮差赶时间，把一封隔壁街的信塞进了店门缝——收信的人是位腿脚不太方便的老奶奶。',
      c: [['跑一趟，亲自送过去', '老奶奶拉着你的手说了好一会儿话。回头就托人带话给街坊：那家茶铺的姑娘，心善。'], ['放回邮筒', '信回到了它该去的地方，只是多走了两天的路。']] },
    ev_supplier: { text: '郊外的茶农挑着两袋新炒的茶叶进城，说街坊价：¥30 给 4 份茶底（随机一款）。',
      c: [['买下（¥30）', '茶叶还带着锅气，抓一把凑到鼻子底下，满手清香。'], ['下次吧', '茶农挑着担子走远了，背影稳稳的。']] },
    ev_school: { text: '学校话剧社想借店里拍一段 20 分钟的短片，愿意付 ¥60，就是会挡一会儿门口。',
      c: [['答应（+¥60）', '他们演得很投入。有一个镜头，是女主角在窗边，喝一杯不存在的茶。'], ['婉拒', '「理解理解，我们换别家。」社长很客气，临走还道了谢。']] },
    ev_aunt: { text: '住楼上的王姨在门口转了两圈，才红着脸开口：想借 ¥50 应急，说过两天就还。',
      c: [['借给她（¥50）', '王姨连声道谢。过了两天她来还钱，还多塞过来一袋自家包的小馄饨，热乎的。'], ['抱歉，最近也在周转', '王姨说没事没事，转身走了，脚步比来的时候快。']] },
    ev_critic: { text: '一位大爷喝完茶，把杯子往桌上一搁：「珍珠煮老了。」声音不大，可半条街都听见了。',
      c: [['虚心请教，重做一杯（¥4）', '大爷这才露出笑：「火候差一点，心是好的。」后来他成了常客，还带了自己钓的鱼来。'], ['谢谢建议，下次注意', '大爷点点头，背着手走了，没再多说什么。']] },
    ev_wedding: { text: '巷口有人家办喜事，送了一包喜糖过来，问能不能在店里放一摞喜帖。',
      c: [['收下喜糖，摆上喜帖', '喜帖红得晃眼。来拿喜帖的人，顺手都买了杯茶。'], ['祝新人百年好合', '喜糖真甜。剥开一颗，糖纸都舍不得扔。']] },
    ev_leak: { text: '后厨的水龙头滴答了一早上，垫了块抹布也不管用。',
      c: [['请师傅来修（¥15）', '师傅三两下换好了垫圈，说这管子结实，还能再用十年。'], ['先拿个盆接着', '滴答，滴答。声音不大，可听着心烦。']] },
    ev_kidsmenu: { text: '放学时分，几个孩子趴在玻璃窗边看菜单，看了半天，谁也没推门。',
      c: [['送他们一人一颗珍珠试吃（¥4）', '几个小脑袋凑在一起，像分到了什么宝贝。「明天我带钱来！」'], ['冲他们笑笑', '他们咯咯笑着跑开了。跑出去老远，还有一个小家伙回头朝这边挥手。']] },
    ev_oldphoto: { text: '收拾阁楼时翻出一张旧照片：年轻的外婆站在店门口，手里捧着一杯茶。照片背面写着三个字——「第一天」。',
      c: [['裱起来挂在墙上', '客人问起，你就讲起外婆的故事。有人听完，又多点了一杯。'], ['夹回账本里', '照片贴着账本第一页，好像外婆还在记着账。']] },
    ev_cleanup: { text: '节快到了，街坊们都在门口扫落叶、挂灯笼，热热闹闹的。',
      c: [['一起大扫除，挂两盏灯笼（¥12）', '整条巷子亮堂堂的，路过的人都说好看。'], ['专心备货', '你在后厨忙了一天。窗外传来笑声，一会儿就远了。']] }
  };
  D.EVENTS.forEach(function (e) {
    var n = EV[e.id]; if (!n) return;
    e.text = n.text;
    n.c.forEach(function (cc, i) { if (e.choices[i]) { e.choices[i].label = cc[0]; e.choices[i].result = cc[1]; } });
  });

  var LS = {
    ice: { text: '天开始热了，客人的口味也跟着变——热饮、去冰、少冰、正常冰，看气泡上写的来，别凭感觉。\n你外婆常说：一杯茶的凉热对了，人的心气就顺了。', tutText: '看气泡：每一单的冰度可能都不一样，照着气泡上写的点。' },
    shake: { text: '茶不摇不匀。选齐之后按住那个按钮别撒手，看劲道走到绿区再松——你外婆管这叫「七分劲」。过了就洒，不及就淡，七分刚刚好。', tutText: '按住别松手，劲道滑进绿区就松——「完美摇匀」，小费也好看些。' },
    finish: { text: '天热起来，带走的客人多了。盖子封严，吸管插上，杯口朝下也不漏，才敢递给人家。\n手艺全在收尾，急不得。', tutText: '摇匀之后还要再点两下：先「封盖」，再「插吸管」。' },
    double: { text: '这两天有客人要双份料了。单子上写「×2」的，配料点两下就是双份——别多给，也别亏了街坊。', tutText: '带「×2」的单：配料点一下是一份，再点一下变双份。' },
    custom: { text: '你该有一款自己的茶了。去「茶谱」里自创一款招牌。\n你外婆当年，就是凭一杯自己琢磨出来的茶，把这间铺子撑了下来。', tutText: null }
  };
  D.LESSONS.forEach(function (l) {
    var n = LS[l.id]; if (!n) return;
    l.text = n.text; l.tutText = n.tutText;
  });

  D.TIPS = [
    '熟客的口味是固定的——把他们的「老样子」上架、备足料，人来了才接得住。',
    '卖得比推荐价高出一成半，客人会少，等得也急。',
    '天热客流旺，降温会掉；夏冬两季还有各自的当季配料。',
    '学生放学那一阵最集中；上班族最没耐心；长辈最愿意等。',
    '员工从队尾接单。你只管招呼最前面那一位。',
    '分店要有店长才开得成——店长的本事越大，客人越多。',
    '打烊后翻翻「熟客图鉴」，看看谁的故事还差几次。',
    '节日的客人比平日多，料多备一点总不吃亏。',
    '连击越高，小费越厚。别让杯子闲着。',
    '鲜奶、奶盖、芋圆隔夜会损耗，别一次囤太多。',
    '研发新配方，菜单才「对味」——不同客群各有所爱。',
    '扩建一次店面，菜单槽位和员工位都会多一个。',
    '今天手感不好？去装修面板添置一两件，立竿见影。',
    '一天三个任务，全做完的口碑奖励可不少。'
  ];
})();

/* ================================================================
   v4.0 扩展：客群特色 + 二次元客群 + 今日活动 + 特长员工
   ================================================================ */
(function () {
  // —— 六类客群各有「特色」——
  D.ARCHS.student.trait = { name: '成群结队', desc: '三成学生拉着同伴一起来，一单变两单' };
  D.ARCHS.office.trait = { name: '赶时间', desc: '耐心过半前递出，小费 ×1.5；拖过了只给 ×0.7' };
  D.ARCHS.elder.trait = { name: '口口相传', desc: '每招待一位长辈，口碑额外 +0.002' };
  D.ARCHS.kid.trait = { name: '家长买单', desc: '小朋友那一单按 1.15 倍收钱' };
  D.ARCHS.nightowl.trait = { name: '夜里加料', desc: '小费 ×1.2，更爱点双份' };
  D.ARCHS.visitor.trait = { name: '拍照打卡', desc: '每招待一位游客，口碑额外 +0.002' };

  // —— 第七类客群：二次元（平时不出门，靠 COS 店员或联名活动引来）——
  D.ARCHS.otaku = { id: 'otaku', name: '二次元', patience: 26, tip: 1.3, desc: '为爱买单：爱奶盖芝士、爱限定、爱联名',
    trait: { name: '为爱买单', desc: '客单价与小费都高；只有「二次元引力」在场时才会出现' } };
  if (D.ARCH_IDS.indexOf('otaku') < 0) D.ARCH_IDS.push('otaku');
  D.ARCH_ICE.otaku = { hot: 0.08, none: 0.26, less: 0.30, normal: 0.36 };

  // —— 今日活动（联动 / 折扣），开门前在营业前界面选一个 ——
  D.ACTS = [
    { id: 'act_anime', name: '二次元联动', icon: '🎀', cost: 30, flow: 1.15, otaku: 0.26,
      desc: '和隔壁漫展联名挂痛旗：二次元客人成群来（另带一成半客流）。成本 ¥30' },
    { id: 'act_half', name: '第二杯半价', icon: '🥤', cost: 0, flow: 1.30, priceMul: 0.8,
      desc: '全场第二杯半价：客流 +30%，但每一单只按八折收钱' },
    { id: 'act_sticker', name: '打卡送贴纸', icon: '✨', cost: 12, visitor: 1.4, otaku: 0.10,
      desc: '买茶送限定贴纸：游客 ×1.4，还会引来一些二次元客人。成本 ¥12' },
    { id: 'act_elder', name: '街坊茶话日', icon: '🍵', cost: 0, elder: 1.6,
      desc: '给街坊长辈免费续水：长辈客流 ×1.6' },
    { id: 'act_night', name: '夜宵场', icon: '🌙', cost: 0, nightowl: 1.8,
      desc: '城墙根下的夜宵场：夜猫子 ×1.8' }
  ];
  D.ACT_MAP = {}; D.ACTS.forEach(function (a) { D.ACT_MAP[a.id] = a; });

  // —— 带「特长」的新员工 ——
  D.STAFF = D.STAFF.concat([
    { id: 'st_kexinyi', name: '可馨怡', role: 'COS 女孩', skill: 2, speed: 12.5, acc: 0.88, wage: 38, hire: 320, reqRep: 2.2,
      desc: '喜欢扮成各种角色来打工，往门口一站，拍照的人就排起队。',
      spec: { key: 'otaku', mult: 1.3, name: '二次元引力', desc: '当班时店里多出二次元客流（×1.3）' } },
    { id: 'st_daliu', name: '大刘', role: '社区团长', skill: 2, speed: 13.5, acc: 0.86, wage: 34, hire: 240, reqRep: 1.9,
      desc: '管着三个街坊群，谁家要什么都清楚，嗓门大、人缘更好。',
      spec: { key: 'elder', mult: 1.3, name: '街坊人脉', desc: '当班时街坊长辈客流 ×1.3' } },
    { id: 'st_vivi', name: 'Vivi', role: '探店博主', skill: 2, speed: 13.0, acc: 0.90, wage: 44, hire: 380, reqRep: 2.6,
      desc: '随手一拍就是封面图。她来过的小店，第二天总有人举着手机找来。',
      spec: { key: 'visitor', mult: 1.3, name: '种草体质', desc: '当班时游客客流 ×1.3' } },
    { id: 'st_along', name: '阿龙', role: '夜班保安', skill: 1, speed: 14.5, acc: 0.84, wage: 26, hire: 160, reqRep: 1.4,
      desc: '下了夜班来打零工，跟整条街的夜猫子都熟。',
      spec: { key: 'nightowl', mult: 1.4, name: '夜猫子磁场', desc: '当班时夜猫子客流 ×1.4' } }
  ]);
})();

/* v4.0.1：店长型员工当店长时，额外加成 */
(function () {
  var B = { st_afu: 0.15, st_rong: 0.20, st_mo: 0.10 };
  D.STAFF.forEach(function (c) { if (B[c.id]) c.leadBonus = B[c.id]; });
})();

/* ================================================================
   v5.0 剧情完善：外婆在养老院线（m13–m16）· 老街收尾（t09–t10）
   · 街角同好会（SIDE）· 终章 · 员工小传（bio）
   ================================================================ */
(function () {
  // 外婆的样子（漫画分镜用）
  D.GRANDMA_LOOK = { bg: '#F1E6D6', hair: '#E3DFD6', style: 3, acc: 'glasses', cloth: '#8A7F6E' };
  D.ZHOU_LOOK = D.ZHOU_LOOK || { bg: '#E7E2D2', hair: '#D8D4CA', style: 0, acc: 'glasses', cloth: '#6E7C5A' };

  D.STORY_MAIN.push(
    { id: 'm13', title: '城南的地址', hint: '营业到第 120 天', reward: { money: 150 }, rep: 0.02,
      text: '丫头：\n听说你一直往老宅的地址寄信。傻孩子，我早不在那儿住了。\n我在城南的松鹤养老院，三楼靠窗那间，院里有一棵比你还老的桂花树。\n别总托人送东西来。人和我说说话，比什么都强。\n——外婆',
      check: function (s) { return s.day >= 120; } },
    { id: 'm14', title: '带一杯热的', hint: '营业到第 140 天', reward: { money: 200 }, rep: 0.02,
      text: '丫头：\n今天你带来的那杯茶，我喝了两口，就舍不得往下咽了。\n同屋的张阿婆问我，这是谁家做的。我说，是我孙女。\n她不信，说哪有这么年轻又会做茶的。我说，你尝尝就知道了。\n下回来，别带别的，带一杯热的就行。\n——外婆',
      check: function (s) { return s.day >= 140; } },
    { id: 'm15', title: '外婆回店', hint: '营业到第 160 天', reward: { money: 250 }, rep: 0.03,
      text: '丫头：\n周伯推我回了趟老店。我坐在窗边那个老位置上，看了一下午。\n柜台高了，卷帘门新了。可我一抬头，槐树的影子还照在原来的地方。\n街坊一个接一个进来，都说，你家的茶，还是那个味。\n——外婆',
      check: function (s) { return s.day >= 160; } },
    { id: 'm16', title: '外婆的答案（终章）', hint: '营业到第 200 天', reward: { money: 500 }, rep: 0.05,
      text: '丫头：\n你问我，守着这么一间小铺子，一辈子到底图什么。\n我年轻的时候也答不上来。现在坐在这窗边，我想明白了——\n不是图那几文茶钱。是图这条街上，有人路过的时候，会想起你。\n往后，这铺子是你的了。别辜负杯子，也别辜负人的时间。\n——外婆',
      check: function (s) { return s.day >= 200; } }
  );

  D.STORY_TOWN.push(
    { id: 't09', icon: '🧾', title: '千杯茶饮的最后一天', hint: '营业到第 45 天', reward: { money: 80 }, rep: 0.03,
      text: '千杯茶饮的卷帘门落下来了。玻璃门里收拾得干干净净，柜台上压着一张便签：\n「这条街，还是你们的。隔壁街的铺子我盘下来了，那边没有老槐树。」\n落款是那位只在开业那天站过门口、后来买过一杯茶的片区经理。',
      check: function (s) { return s.day >= 45; } },
    { id: 't10', icon: '🌳', title: '老街的春天', hint: '营业到第 60 天', reward: { money: 120 }, rep: 0.04,
      text: '修旧如旧的脚手架拆掉了。老槐树还在原来的地方，树下的石板路重新铺过，缝隙里嵌着一小块一小块新旧不一的名字。\n街坊说，那都是《老街志》里写过的人。\n阿蘅在门口插了第一枝春花。风一吹，整条街都是甜的。',
      check: function (s) { return s.day >= 60; } }
  );

  // 街角同好会（二次元线）+ 终章
  D.SIDE = [
    { id: 'o01', icon: '🎀', kicker: '街角同好会', title: '两个气球跟着她进门', hint: '雇一位 COS 女孩来打工', reward: { money: 60 }, rep: 0.02,
      look: { bg: '#EDE3F5', hair: '#B48FD4', style: 4, acc: 'clip', cloth: '#8E7CC3' }, who: '可馨怡',
      text: '「请问……这里招人吗？」\n门口站着一个戴粉色假发的女孩，手里拎着两袋东西，身后还跟着两个气球。\n她叫可馨怡，是附近美院的。她说自己喜欢「变成别人」的感觉。\n从那天起，店里偶尔会多出几位举着相机的客人——他们说，是来看「今天店里是谁」。',
      check: function (s) { return !!(s.staff && s.staff.st_kexinyi); } },
    { id: 'o02', icon: '🎀', kicker: '街角同好会', title: '漫展那两天', hint: '雇可馨怡并营业到第 30 天', reward: { money: 90 }, rep: 0.02,
      look: { bg: '#EDE3F5', hair: '#B48FD4', style: 4, acc: 'clip', cloth: '#8E7CC3' }, who: '可馨怡',
      text: '漫展那两天，店里挂上了三角小旗，门口立着可馨怡亲手画的立牌。\n一群穿着角色服装的年轻人挤在吧台前，为了一杯名字都念不太顺的奶茶，排了半小时。\n「老板，明年还办吗？」\n你点了点头。',
      check: function (s) { return !!(s.staff && s.staff.st_kexinyi) && s.day >= 30; } },
    { id: 'o03', icon: '🎀', kicker: '街角同好会', title: '街角的同好会', hint: '雇可馨怡并营业到第 50 天', reward: { money: 120 }, rep: 0.03,
      look: { bg: '#EDE3F5', hair: '#B48FD4', style: 4, acc: 'clip', cloth: '#8E7CC3' }, who: '可馨怡',
      text: '每周五晚上，店里多了一张「同好会」的长桌。\n有人交换刚到的徽章，有人对着菜单争论哪款该加奶盖。\n可馨怡坐在最边上，一笔一笔地画着什么。\n你凑过去看——是这家店：门、槐树，还有那个踮着脚、够不到吧台的小孩。',
      check: function (s) { return !!(s.staff && s.staff.st_kexinyi) && s.day >= 50; } },
    { id: 'end', icon: '🍂', kicker: '终章', title: '老街志的最后一页', hint: '读完外婆的信（16 封）与老街记事（10 则）', reward: { money: 888 }, rep: 0.05,
      text: '秋天的时候，《老街志》再版了。\n最后一页添了一行小字：\n「老槐树下，一叶茶铺。老板是个姑娘，茶是热的，人是亮的。」\n周伯把书合上，推了推眼镜：「你外婆让我转告你一句话——」\n「她说，她这辈子最得意的，不是那间铺子。」\n「是你。」',
      check: function (s) { return s.mainCh >= D.STORY_MAIN.length && s.townCh >= D.STORY_TOWN.length; } }
  ];

  // 员工小传（漫画分镜 · 在员工面板点「小传」看）
  var BIOS = {
    st_kexinyi: '可馨怡在美院读大三。第一次来，她问能不能在这儿打工，「工资少点没关系，能穿自己想穿的衣服就行」。\n她会把自己的角色画下来，画了满满一本。\n有人问她为什么喜欢 cos，她想了想说：「因为变成别人的时候，才敢那么大声地笑。」',
    st_daliu: '大刘管着三个街坊群。谁家老人吃药、谁家孩子放学没人接，他都记着。\n他嗓门大，人却细。进门先问一句「今天哪家的娃还没来？」\n街坊说：茶铺有大刘在，就像街口安了一杆秤——心里踏实。',
    st_vivi: 'Vivi 是外地来的探店博主，行李箱比人还高。\n她拍照片有个规矩：不修图，不摆拍。\n「好喝就是好喝，不好喝就写不好喝。」她说，「你们家，我写的是『一杯茶，一条街的脾气』。」',
    st_along: '阿龙在城墙根下当夜班保安，下了班就来打零工。\n夜里两点，街上只剩下路灯、货车和他。\n他总说：「这条街我守了十年，谁家凌晨几点还亮着灯，我闭着眼都知道。」',
    st_laopan: '老潘焙了三十年的茶。他闻一下，就知道这批叶子是晴天采的还是雨后采的。\n他不太会说话，最常讲的一句是：「火候到了，它自己就香了。」\n柜台后头那把旧竹椅，是他自己带来的。',
    st_rong: '蓉蓉走过三个城市的分店，从街边小摊一直做到连锁店的店长。\n「开店不难，」她说，「难的是每天早上开门那一刻，还愿意笑着跟第一个人说早上好。」\n她把这个，叫做「手艺」之外的手艺。'
  };
  D.STAFF.forEach(function (c) { if (BIOS[c.id]) c.bio = BIOS[c.id]; });
})();
