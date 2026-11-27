import { summarizeCountryAllocation, summarizeMainPlan } from './computePlanStats.js'
import { buildPreDepartureChecklist } from './buildPreDepartureChecklist.js'

export const planMeta = {
  title: '东南亚跨国公路车骑行：完整执行计划',
  subtitle: '东兴出发 · 越老泰马新五国连续行程',
  dateRange: '2026年12月2日 — 2027年2月12日',
  totalDays: 0,
  totalDistance: '',
  ridingDays: '',
  restAndTransferDays: '',
  bufferDays: '越南 28 天上限（12/29 出境）；泰马不设锁死收官日，随路况顺延',
  calendarNote:
    '逐日表「日期」列为参考日历；标注浮动日的休整、游览与机动不占固定日程，按路况与体力插入。'
}

/** 总览页「计划核心原则」：只写上图没展开的口径，不重复走廊/分叉细节 */
export const principles = [
  '骑行为主；友谊桥接驳、整车转场、轮渡、新马过境为例外，须出发前落实。',
  '边境日计入出发国；跨国 D 序号连续；表内日期为参考，泰马可整体顺延。',
  '全程自行车随车、不托运；转场须确认可载整车。',
  '硬节点仅越南 28 天（12/29 劳保出境，以入境章为准）；其余靠浮动日调节。'
]

/** 总览页「机动时间与出发前提醒」 */
export const overviewFlexibility = {
  paragraphs: [
    '越南段压在停留许可内；越境后至新加坡用浮动日吸收天气、故障与改期，不设锁死收官日。',
    '出发前定老挝 A/B 与 D26 人车同行；友谊桥、泰马入境、新马过境政策与五国签证一并核实。',
    '里程与五国天数由逐日表汇总，为规划估算；长日与进城路线见「后勤」核验清单。'
  ]
}

/** 国家分配表静态文案；天数、区间、日期由逐日表重算后写入 */
const countrySummaryTemplate = [
  {
    id: 'vietnam',
    name: '越南',
    flag: '🇻🇳',
    sightseeing:
      '河内老城、宁平三谷乘船、丰芽洞、顺化皇城、海云岭—会安古城、美奈沙丘、胡志明统一宫等',
    crossing:
      '东兴—芒街入境（核对停留期限）；D26 整车随人转场（顺化/岘港二选一）；劳保—Dansavanh 出境（12/29 硬节点）',
    color: '#0f766e'
  },
  {
    id: 'laos',
    name: '老挝',
    flag: '🇱🇦',
    sightseeing: '沙湾法殖老城与恐龙馆、他曲锡科塔邦、万象塔銮/凯旋门/市柱、COPE',
    crossing:
      '劳保入境首宿塞波恩；主 A：万象—第一友谊大桥整车接驳→廊开；备 B：沙湾—第二友谊桥→穆达汉',
    color: '#b45309'
  },
  {
    id: 'thailand',
    name: '泰国',
    flag: '🇹🇭',
    sightseeing:
      '乌隆红莲湖（浮动）、考艾瀑布、大城古迹、曼谷皇城寺庙群、海湾三百峰/华欣/宋卡 Samila',
    crossing:
      '友谊大桥入泰（禁止骑车过桥，须整车接驳）；泰段止于合艾；D59 Sadao 新口岸陆路入马（宋卡安全差可改 B1/B2）',
    color: '#1d4ed8'
  },
  {
    id: 'malaysia',
    name: '马来西亚',
    flag: '🇲🇾',
    sightseeing: '槟城世遗与极乐寺、太平雨树、吉隆坡双子塔/独立广场、马六甲红屋鸡场街',
    crossing: 'Sadao—亚罗士打陆路入境；北海轮渡携车上槟城；新山 Causeway/兀兰抵新加坡（单车政策出发前核实）',
    color: '#7c3aed'
  },
  {
    id: 'singapore',
    name: '新加坡',
    flag: '🇸🇬',
    sightseeing: '滨海湾花园、鱼尾狮、东海岸公园骑行道；圣淘沙视收官时间',
    crossing: '新山长堤或第二通道入境；本段无出境节点（五国终点）',
    color: '#be123c'
  }
]

export const countrySummary = [...countrySummaryTemplate]

// type: 'ride' | 'rest' | 'border' | 'transfer'
export const itinerarySections = [
  {
    id: 'vn-1',
    countryId: 'vietnam',
    countryName: '第一段：越南（D1–D28，28天上限）',
    sectionTitle: '1. 北部：东兴 — 下龙 — 河内 — 宁平',
    highlights: [
      '海防不停留；下龙湾游船非默认',
      '河内：巴亭广场、升龙皇城、还剑湖等',
      'D4 长日须 GPX'
    ],
    days: [
      {
        day: 'D1',
        date: '12/2',
        route: '东兴 — 芒街，办理越南入境',
        distance: '15–25 km',
        type: 'border',
        note: '核对停留期限；湄公河滨步道、Tha Sadet 市场；茶古海滩/Sala Keoku 可绕行'
      },
      { day: 'D2', date: '12/3', route: '芒街 — 先安', distance: '80–90 km', type: 'ride', note: '海岸国道；先安补给节点' },
      { day: 'D3', date: '12/4', route: '先安 — 下龙', distance: '90–100 km', type: 'ride', note: '白斋桥/海滩、广宁博物馆；游船非默认行程' },
      {
        day: 'D4',
        date: '12/5',
        route: '下龙 — 海防方向 — 河内',
        distance: '约 150–170 km',
        type: 'ride',
        note: '海防不停留；核查自行车可通行道路（勿照搬汽车导航）'
      },
      {
        day: 'D5',
        date: '12/6',
        route: '河内城市游览',
        distance: '—',
        type: 'rest',
        note: '巴亭广场、陵寝/主席府、升龙皇城、还剑湖、玉山祠、三十六行街、大教堂、歌剧院'
      },
      { day: 'D6', date: '12/7', route: '河内 — 宁平', distance: '95–110 km', type: 'ride', note: '红河三角洲南部' },
      {
        day: 'D7',
        date: '12/8',
        route: '宁平周边游览／机动',
        distance: '市区短途',
        type: 'rest',
        note: '长安/三谷乘船、舞洞、碧洞寺、华闾古都；乘船至少预留半天'
      }
    ]
  },
  {
    id: 'vn-2',
    countryId: 'vietnam',
    countryName: '第一段：越南（D1–D28，28天上限）',
    sectionTitle: '2. 中北部：宁平 — 中北部 — 丰芽 — 顺化',
    highlights: [
      '演州—河静—同海；不增清化/荣市住宿',
      '丰芽—东河、东河—顺化两日；不合并超长日',
      'D12 须 GPX'
    ],
    days: [
      {
        day: 'D8',
        date: '12/9',
        route: '宁平 — 演州（Dien Chau）',
        distance: '约 150–165 km',
        type: 'ride',
        note: '不增清化、荣市住宿；确认演州订房'
      },
      {
        day: 'D9',
        date: '12/10',
        route: '演州 — 河静',
        distance: '约 100–115 km',
        type: 'ride',
        note: '沿海平原；荣市/Làng Sen 金莲村不绕主线'
      },
      {
        day: 'D10',
        date: '12/11',
        route: '河静 — 同海',
        distance: '约 140–155 km',
        type: 'ride',
        note: '日丽海滩/河口、Tam Tòa 遗址'
      },
      {
        day: 'D11',
        date: '12/12',
        route: '同海 — 丰芽',
        distance: '约 45–50 km',
        type: 'ride',
        note: '同海可上午机动；下午丰芽洞船游（天堂洞/黑暗洞另排）'
      },
      {
        day: 'D12',
        date: '12/13',
        route: '丰芽 — 东河',
        distance: '约 140–155 km',
        type: 'ride',
        note: '东河：广治古城、Hiền Lương（时间紧择优）；须 GPX'
      },
      { day: 'D13', date: '12/14', route: '东河 — 顺化', distance: '约 70–85 km', type: 'ride', note: '沿 1 号公路；与 D12 分两日' },
      {
        day: 'D14',
        date: '12/15',
        route: '顺化城市游览',
        distance: '—',
        type: 'rest',
        note: '皇城、天姥寺、香江/长钱桥；启定陵/嗣德陵需额外交通'
      }
    ]
  },
  {
    id: 'vn-3',
    countryId: 'vietnam',
    countryName: '第一段：越南（D1–D28，28天上限）',
    sectionTitle: '3. 中部海岸：顺化 — 岘港 — 会安 — 归仁 — 芽庄',
    highlights: [
      'D14/D15 不顺化+海云岭同日',
      '三岐、沙黄过路；Eo Gió/Kỳ Co、盘石滩绕行',
      'D20 大岭角纳入备注'
    ],
    days: [
      {
        day: 'D15',
        date: '12/16',
        route: '顺化 — 海云岭 — 岘港',
        distance: '约 95–115 km',
        type: 'ride',
        note: '兰姑湾、Lap An、海云关；走山路不走隧道；爬升留时'
      },
      {
        day: 'D16',
        date: '12/17',
        route: '岘港 ↔ 会安游览',
        distance: '约 40–60 km',
        type: 'rest',
        note: '龙桥、美溪、灵应寺/五行山；会安古城、日本廊桥、夜市（傍晚为佳）'
      },
      {
        day: 'D17',
        date: '12/18',
        route: '岘港/会安 — 三岐 — 广义',
        distance: '约 140–165 km',
        type: 'ride',
        note: '三岐过路不停宿；广义天印山、山美村（绕）'
      },
      {
        day: 'D18',
        date: '12/19',
        route: '广义 — 沙黄 — 归仁',
        distance: '约 150–175 km',
        type: 'ride',
        note: '沙黄海盐路景观；归仁双塔、Ghềnh Ráng'
      },
      {
        day: 'D19',
        date: '12/20',
        route: '归仁 — 绥和',
        distance: '约 100–120 km',
        type: 'ride',
        note: 'Eo Gió/Kỳ Co 向北绕，不单列；巴拿山不进主线'
      },
      {
        day: 'D20',
        date: '12/21',
        route: '绥和 — 大岭角 — 芽庄',
        distance: '约 130–160 km',
        type: 'ride',
        note: 'Mũi Điện 灯塔、Vũng Rô；盘石滩另绕'
      }
    ]
  },
  {
    id: 'vn-4',
    countryId: 'vietnam',
    countryName: '第一段：越南（D1–D28，28天上限）',
    sectionTitle: '4. 南部：芽庄 — 潘朗 — 美奈 — 胡志明市',
    highlights: [
      '藩里过路；头顿过路不住',
      'D24 长日经头顿方向进城',
      'Ke Ga/Ta Cu 不默认主线'
    ],
    days: [
      {
        day: 'D21',
        date: '12/22',
        route: '芽庄 — 潘朗',
        distance: '约 100–120 km',
        type: 'ride',
        note: '出发前婆那加占婆塔、钟屿石岬角、龙山寺短停'
      },
      {
        day: 'D22',
        date: '12/23',
        route: '潘朗 — 藩里 — 美奈',
        distance: '约 150–170 km',
        type: 'ride',
        note: 'Po Klong Garai、南姜沙丘；藩里过路'
      },
      { day: 'D23', date: '12/24', route: '美奈 — La Gi', distance: '约 90–110 km', type: 'ride', note: '晨起沙丘/仙女溪' },
      {
        day: 'D24',
        date: '12/25',
        route: 'La Gi — 头顿方向 — 胡志明市',
        distance: '约 150–180 km',
        type: 'ride',
        note: '头顿路过不住宿；基督像等另眼；核实安全进 Saigon 路线（GPX）'
      },
      {
        day: 'D25',
        date: '12/26',
        route: '胡志明市游览／机动',
        distance: '—',
        type: 'rest',
        note: '统一宫、邮局、圣母堂、阮惠步行街、战争遗迹博物馆；转场准备'
      }
    ]
  },
  {
    id: 'vn-5',
    countryId: 'vietnam',
    countryName: '第一段：越南（D1–D28，28天上限）',
    sectionTitle: '5. 转场与越老边境：胡志明市 → 顺化 → 劳保口岸',
    highlights: [
      'A 顺化转场默认；B 岘港仅交通备选',
      'D27/D28 分两日出境；不用一日 150–170 合并至劳保（除非改 B 且 GPX 确认）',
      '12/29 最晚出境'
    ],
    days: [
      {
        day: 'D26',
        date: '12/27',
        route: '胡志明市 — 顺化（整车随人转场，A）',
        distance: '不计骑行',
        type: 'transfer',
        note: '极高优先级：不拆车、人车同行；B 备选落点岘港（近 D16 熟悉片区）'
      },
      {
        day: 'D27',
        date: '12/28',
        route: '顺化 — 东河',
        distance: '约 70–85 km',
        type: 'ride',
        note: '沿 1 号公路；B 方案：岘港—顺化海云岭北向（走山路不走隧道）'
      },
      {
        day: 'D28',
        date: '12/29',
        route: '东河 — 劳保口岸 — 老挝方向',
        distance: '约 80–95 km',
        type: 'border',
        note: '越南最晚出境日；过境后宿塞波恩附近；B 或合并长日至劳保（须 GPX）'
      }
    ]
  },
  {
    id: 'laos-a',
    countryId: 'laos',
    countryName: '第二段：老挝方案 A（主，D29–D36）',
    sectionTitle: '6A. 9号—13号公路 — 万象 — 廊开',
    highlights: [
      '默认执行：12/30 塞波恩—沙湾约 190 km 超长日；Phine 仅补给不住',
      '英杭佛塔、锡科塔邦佛塔顺路；他曲—北汕须境内 GPX',
      'D36 第一友谊大桥整车接驳，不可骑车直接过桥'
    ],
    days: [
      {
        day: 'D29',
        date: '12/30',
        route: '塞波恩 — 沙湾拿吉市',
        distance: '约 190–195 km',
        type: 'ride',
        note: '9 号公路；途经 Phine、Seno；抵后英杭佛塔（约 12 km）；超长日须早出发'
      },
      {
        day: 'D30',
        date: '12/31',
        route: '沙湾拿吉休息、游览',
        distance: '—',
        type: 'rest',
        note: '法殖老城、圣特雷莎教堂、恐龙博物馆、湄公河滨；Beung Va Lake 可短途'
      },
      {
        day: 'D31',
        date: '1/1',
        route: '沙湾拿吉元旦休息',
        distance: '—',
        type: 'rest',
        note: '采购补给；检查车辆；部分场馆营业时间可能调整'
      },
      {
        day: 'D32',
        date: '1/2',
        route: '沙湾拿吉 — 他曲',
        distance: '约 121–130 km',
        type: 'ride',
        note: '13 号公路；近他曲锡科塔邦佛塔（约 6 km 顺路）；洞穴群仅备选'
      },
      {
        day: 'D33',
        date: '1/3',
        route: '他曲 — 北汕（Pakxan）',
        distance: '约 180–200 km',
        type: 'ride',
        note: '须确认全程在老挝境内；勿抄经泰国 ~201 km 驾车线'
      },
      { day: 'D34', date: '1/4', route: '北汕 — 万象', distance: '约 149–163 km', type: 'ride', note: '顺路 Wat Phabath；北汕住宿提前确认' },
      {
        day: 'D35',
        date: '1/5',
        route: '万象休息、游览',
        distance: '—',
        type: 'rest',
        note: '凯旋门、万象市柱（Hor Lak Muang）、塔銮、西萨格寺、玉佛博物馆、COPE'
      },
      {
        day: 'D36',
        date: '1/6',
        route: '万象 — 香坤寺 — 第一友谊大桥 — 廊开',
        distance: '约 20–30 km + 接驳',
        type: 'border',
        note: '极高优先级：整车合规接驳过桥；香坤寺可放出境路上；宿廊开'
      }
    ]
  },
  {
    id: 'th-a-isaan',
    countryId: 'thailand-a',
    countryName: '第三段：泰国主方案 A（廊开入境 · D37–D58）',
    sectionTitle: '1. 北部 · 东北廊：廊开 — 乌隆 — 孔敬 — 呵叻 — 巴冲',
    highlights: [
      '接老挝主 A（D36 廊开）；Mittraphap 2 号公路走廊',
      'Khao Suan Kwang、Phon 为 PTT 固定补给；M6 禁止纳入 GPX',
      'D38 乌隆浮动；抵巴冲后接「考艾分叉」独立表'
    ],
    days: [
      {
        day: 'D37',
        date: '约 1/7',
        route: '廊开 — 乌隆他尼',
        distance: '约 54–60 km',
        type: 'ride',
        note: '第一友谊大桥过境规则遵 D36 接驳定案；Tha Sadet 顺路；Sala Keoku 东侧需绕行'
      },
      {
        day: 'D38',
        date: '浮动',
        route: '乌隆他尼机动（可选）',
        distance: '视安排',
        type: 'flex',
        note: '红莲湖 Talay Bua Daeng 宜清晨专程；Nong Prajak、泰中友谊文化中心顺路；Wat Pa Phu Kon 远，专程'
      },
      {
        day: 'D39',
        date: '约 1/8',
        route: '乌隆 — Khao Suan Kwang — 孔敬',
        distance: '约 121–130 km',
        type: 'ride',
        note: 'PTT 补给不住；Wat Nong Wang、Bueng Kaen Nakhon、孔敬城柱神社'
      },
      {
        day: 'D40',
        date: '约 1/9',
        route: '孔敬 — Phon — 呵叻',
        distance: '约 194–200 km',
        type: 'ride',
        note: 'Phon PTT 午餐；Ya Mo、Wat Sala Loi；避开 M6；乡村景观顺路'
      },
      {
        day: 'D41',
        date: '约 1/10',
        route: '呵叻 — 巴冲',
        distance: '约 87–100 km',
        type: 'ride',
        note: 'Chokchai Farm、PB Valley 酒庄可绕行；考艾北门门户；入园前备饮水'
      }
    ]
  },
  {
    id: 'th-a-pakchong-bkk',
    countryId: 'thailand-a',
    countryName: '第三段：泰国主方案 A（廊开入境 · D37–D58）',
    sectionTitle: '2. 北部 · 考艾分叉：巴冲 — 曼谷（方案 A 默认 / 方案 B 备选）',
    highlights: [
      '默认 A：考艾往返→大城→曼谷（D42–D44）',
      '备选 B：南穿考艾→巴真→曼谷（D42·B–D43·B），少 1 骑日',
      '园方自行车准入与 B 线南门为定案前必核项'
    ],
    days: [
      {
        day: 'D42',
        date: '约 1/11',
        route: '【默认 A】巴冲 — 考艾往返 — 巴冲',
        distance: '约 70–100 km',
        type: 'ride',
        note: 'Thanarat Rd；Haew Suwat/Haew Narok 园内步行；游客中心、Lam Takhong；须园方确认自行车（北 086-092-6531，南 090-728-1929）'
      },
      {
        day: 'D43',
        date: '约 1/12',
        route: '【默认 A】巴冲 — 大城',
        distance: '约 125–145 km',
        type: 'ride',
        note: '经北标/邦芭茵方向；玛哈泰寺、帕席桑佩寺、柴瓦塔那兰寺（日落）、拉差布拉那寺；邦芭茵离主线'
      },
      {
        day: 'D44',
        date: '约 1/13',
        route: '【默认 A】大城 — 曼谷',
        distance: '约 75–90 km',
        type: 'ride',
        note: 'Rangsit 辅路进城；胜利纪念碑锚点；大皇宫/郑王庙/卧佛寺抵城后浮动日游览，当日不硬塞'
      },
      {
        day: 'D42·B',
        date: '约 1/11',
        route: '【方案 B】巴冲 — 考艾穿园 — 巴真府',
        distance: '约 90–105 km',
        type: 'ride',
        note: '替代 A 的 D42–D44；Noen Hom 南门出园；Wat Kaeo Phichit；巴真—曼谷须单独 GPX'
      },
      {
        day: 'D43·B',
        date: '约 1/12',
        route: '【方案 B】巴真府 — 曼谷',
        distance: '约 130–145 km',
        type: 'ride',
        note: '那空那育、翁卡拉补给；Future Park Rangsit；比 A 少 1 骑日、不经大城'
      }
    ]
  },
  {
    id: 'th-a-bangkok-flex',
    countryId: 'thailand-a',
    countryName: '第三段：泰国主方案 A（廊开入境 · D37–D58）',
    sectionTitle: '3. 北部 · 曼谷机动：抵城后浮动日（入湾前）',
    highlights: ['D45–D47 不占固定日历', '入湾前维修、GPX 与城内景点按体力拆分', '之后接南部 D48 曼谷出城'],
    days: [
      {
        day: 'D45',
        date: '浮动',
        route: '曼谷机动（休整 / 城内骑游）',
        distance: '视情况',
        type: 'flex',
        note: '大皇宫、玉佛寺、郑王庙、卧佛寺、金山寺、湄南河岸；按体力拆分'
      },
      {
        day: 'D46',
        date: '浮动',
        route: '曼谷机动（维修 / GPX）',
        distance: '—',
        type: 'flex',
        note: '车辆检修补给；可续市区景点'
      },
      { day: 'D47', date: '浮动', route: '曼谷机动（入湾前）', distance: '—', type: 'flex', note: '整休或压缩为 0–2 浮动日后 D48 出城' }
    ]
  },
  {
    id: 'th-a-south',
    countryId: 'thailand-a',
    countryName: '第三段：泰国主方案 A（廊开入境 · D37–D58）',
    sectionTitle: '4. 南部（曼谷以南）：曼谷 — 泰国湾 — 合艾',
    highlights: [
      'D48 起自曼谷出城；核验 GPX',
      '华欣、春蓬浮动日（不经 Lamae）；猜雅历史文化停点',
      'D57–D58 主序压缩长日；合艾止，D59 含 Sadao 过境'
    ],
    days: [
      {
        day: 'D48',
        date: '约 1/18',
        route: '曼谷 — 碧武里',
        distance: '约 139 km',
        type: 'ride',
        note: '对齐备 D41；核验曼谷出城；拷汪宫可抵碧武里后短停'
      },
      {
        day: 'D49',
        date: '1/19',
        route: '碧武里 — 华欣',
        distance: '约 92 km',
        type: 'ride',
        note: 'Cha-Am 海岸顺路；华欣海滩、火车站'
      },
      {
        day: 'D50',
        date: '浮动',
        route: '华欣机动',
        distance: '视安排',
        type: 'flex',
        note: '海滨休整、夜市；时间缓冲，非固定休整日'
      },
      {
        day: 'D51',
        date: '1/21',
        route: '华欣 — 巴蜀府直辖市',
        distance: '约 115 km',
        type: 'ride',
        note: '三百峰须绕行；帕亚那空洞徒步，里程另算'
      },
      {
        day: 'D52',
        date: '1/22',
        route: '巴蜀府直辖市 — 班克鲁特',
        distance: '约 71 km',
        type: 'ride',
        note: 'Ao Manao、Khao Chong Krachok；班克鲁特海滩；住宿落在海滩区'
      },
      {
        day: 'D53',
        date: '1/23',
        route: '班克鲁特 — 春蓬',
        distance: '115–132 km',
        type: 'ride',
        note: '132 km 抵春蓬；更长沿海方案须 GPX'
      },
      {
        day: 'D54',
        date: '浮动',
        route: '春蓬机动',
        distance: '视安排',
        type: 'flex',
        note: 'Khao Matsee；Thung Wua Laen 绕行；不经 Lamae'
      },
      {
        day: 'D55',
        date: '1/25',
        route: '春蓬 — 猜雅',
        distance: '约 136 km',
        type: 'ride',
        note: '须核验沿海路；猜雅订房'
      },
      {
        day: 'D56',
        date: '1/26',
        route: '猜雅 — 素叻他尼',
        distance: '约 81 km',
        type: 'ride',
        note: '塔皮河滨；卡农海岸短停，主序不单列过夜'
      },
      {
        day: 'D57',
        date: '1/27',
        route: '素叻他尼 — 洛坤 — 博他仑',
        distance: '约 175–185 km',
        type: 'ride',
        note: '压缩备 D50–D52；洛坤大佛塔顺路；Thale Noi 另交通；GPX 拆段'
      },
      {
        day: 'D58',
        date: '1/28',
        route: '博他仑 — 宋卡 — 合艾',
        distance: '约 145–170 km',
        type: 'ride',
        note: 'Samila、宋卡老城；合艾钟楼/Kim Yong；D59 含 Sadao 过境'
      }
    ]
  },
  {
    id: 'scheme-b-laos',
    countryId: 'scheme-b',
    countryName: '老挝-泰国支线：沙湾拿吉 → 呵叻（呵叻起与泰国主 A 重合）',
    sectionTitle: '老挝 B 出境（D31–D32）',
    highlights: ['D31 起与老挝主 A 分岔；第二友谊桥整车接驳'],
    days: [
      {
        day: 'D31',
        date: '1/1',
        route: '沙湾拿吉休息、准备过境',
        distance: '—',
        type: 'rest',
        note: '安全存车；补充食物与维修品'
      },
      {
        day: 'D32',
        date: '1/2',
        route: '沙湾拿吉 — 穆达汉（第二友谊桥接驳）',
        distance: '不计骑行',
        type: 'border',
        note: '人车合规接驳；下接伊桑 D33'
      }
    ]
  },
  {
    id: 'scheme-b-th-isaan',
    countryId: 'scheme-b',
    countryName: '老挝-泰国支线：沙湾拿吉 → 呵叻（呵叻起与泰国主 A 重合）',
    sectionTitle: '泰国伊桑：穆达汉 — 黎逸 — 呵叻（D33–D36）',
    highlights: ['TH-MD-BKK 穆达汉方向', 'D41 起见「泰国主 A」'],
    days: [
      { day: 'D33', date: '1/3', route: '穆达汉 — 黎逸', distance: '145–150 km', type: 'ride', note: '印度支那市场' },
      { day: 'D34', date: '1/4', route: '黎逸休息', distance: '—', type: 'rest', note: '帕兰猜湖' },
      { day: 'D35', date: '1/5', route: '黎逸 — 武里南', distance: '145–155 km', type: 'ride', note: '城柱神庙' },
      { day: 'D36', date: '1/6', route: '武里南 — 呵叻', distance: '125–135 km', type: 'ride', note: '塔奥苏拉纳丽纪念碑；抵呵叻后接主 A D41' }
    ]
  },
  {
    id: 'th-my-entry-a',
    countryId: 'th-my-a',
    planRole: 'branch',
    countryName: '泰马入境支线 · 主序 A（合艾陆路）',
    sectionTitle: '接泰国海湾 D58 抵合艾；本支线路径即马来 D59',
    highlights: [
      'Sadao CIQ / BKIT ICQS 新动线（勿旧 Danok）',
      '合艾 Kim Yong 补给；出发前复核宋卡府安全',
      '抵亚罗士打后接马来 D60 北海轮渡'
    ],
    days: [
      {
        day: 'A·衔接',
        date: 'D58',
        route: '博他仑 — 宋卡 — 合艾（见泰国主 A 海湾表）',
        distance: '约 145–170 km',
        type: 'ride',
        note: '主序海湾压缩日；Samila、Kim Yong；本支线从合艾起算入境'
      },
      {
        day: 'D59',
        date: '1/29',
        route: '合艾 — Sadao CIQ — Bukit Kayu Hitam — 日參 — 亚罗士打',
        distance: '合艾段约 60–75 km + 境后段',
        type: 'border',
        note: '新口岸；自行车通关须确认；日參可补给'
      }
    ]
  },
  {
    id: 'th-my-entry-b1',
    countryId: 'th-my-b1',
    planRole: 'branch',
    countryName: '泰马入境支线 · B1（沙敦陆路）',
    sectionTitle: '绕开合艾 · 旺巴占—旺吉利安 · 未定案',
    highlights: [
      '替代 D58 合艾段 + D59 主口岸',
      '中国护照与自行车过境：未核实',
      '定案前不占五国主 D 号'
    ],
    days: [
      {
        day: 'B1·1',
        date: '未定',
        route: '博他仑 — 沙敦（Satun）',
        distance: '约 132 km',
        type: 'ride',
        note: 'Kuden Mansion、钟楼；Khuan Khanun / Khuan Kalong 补给'
      },
      {
        day: 'B1·2',
        date: '未定',
        route: '沙敦 — 旺巴占 — 旺吉利安 — 加央 — 亚罗士打',
        distance: '约 110–130 km',
        type: 'border',
        note: '旺巴占边境市场；Thale Ban 须绕行；口岸资格出发前须核实'
      }
    ]
  },
  {
    id: 'th-my-entry-b2',
    countryId: 'th-my-b2',
    planRole: 'branch',
    countryName: '泰马入境支线 · B2（沙敦海路）',
    sectionTitle: 'Thammalang — 兰卡威 — 瓜拉玻璃市 · 未定案',
    highlights: [
      '比主序 A 多约 1 个日历日',
      '客运渡轮班次可查；自行车上船：未核实',
      '勿混用 RoRo 车渡班次'
    ],
    days: [
      {
        day: 'B2·1',
        date: '未定',
        route: '博他仑 — 沙敦',
        distance: '约 132 km',
        type: 'ride',
        note: '同 B1·1'
      },
      {
        day: 'B2·2',
        date: '未定',
        route: '沙敦 — Thammalang 码头 — 渡轮 — 兰卡威瓜镇',
        distance: '骑行约 10–15 km + 海路',
        type: 'border',
        note: 'Thammalang—Kuah 国际渡轮；泰马出境入境；自行车托运须向船公司确认'
      },
      {
        day: 'B2·3',
        date: '未定',
        route: '兰卡威 — 渡轮 — 瓜拉玻璃市 — 亚罗士打',
        distance: '约 45–55 km + 渡轮',
        type: 'ride',
        note: 'Langkawi Ferry Line；Kuah—Kuala Perlis 携车政策须核实'
      }
    ]
  },
  {
    id: 'my-1',
    countryId: 'malaysia',
    countryName: '第四段：马来西亚（主 D59–D71 / 备 D55–D67）',
    sectionTitle: '9. 马来半岛西海岸：合艾 — 槟城 — 吉隆坡 — 新山',
    highlights: [
      'D60 亚罗士打—北海轮渡携车上槟城岛，勿默认骑跨海通道',
      'D61 浮动日：世遗城区、环岛或维修补给按需组合',
      '太平、怡保、马六甲沿途游览；吉隆坡整日休与车辆检查',
      '不拆超长单日：怡保—丹绒马林—吉隆坡、芙蓉中继、马六甲—麻坡—峇株巴辖合并'
    ],
    days: [
      {
        day: 'D59',
        date: '1/29',
        route: '合艾 — Sadao — 亚罗士打（过境马来西亚）',
        distance: '合艾—Sadao 约 60–75 km + 境后段',
        type: 'border',
        note:
          '主序 A：Sadao CIQ 新口岸（勿旧 Danok）；Kim Yong 补给；安全差改见逐日「泰马支线 B1/B2」专表（备 D55 = 1/25）'
      },
      {
        day: 'D60',
        date: '1/30',
        route: '亚罗士打 — 北海码头 — 轮渡 — 乔治市',
        distance: '约 95–110 km + 轮渡',
        type: 'ride',
        note: '确认自行车登船规定；轮渡约 RM2'
      },
      {
        day: 'D61',
        date: '浮动',
        route: '槟城机动',
        distance: '视安排',
        type: 'flex',
        note: '世遗城区 2–3 h；姓氏桥、邱公司；极乐寺/升旗山可同窗；环岛与城内可组合'
      },
      { day: 'D62', date: '2/1', route: '乔治市 — 太平', distance: '约 95–105 km', type: 'ride', note: '太平湖公园、雨树；抵后老城短逛' },
      { day: 'D63', date: '2/2', route: '太平 — 怡保', distance: '约 90–100 km', type: 'ride', note: '怡保老街、白咖啡、洞穴寺庙' },
      {
        day: 'D64',
        date: '2/3',
        route: '怡保 — 丹绒马林',
        distance: '约 125–140 km',
        type: 'ride',
        note: '中段过渡；须 GPX 核验；丹绒马林住宿提前订'
      },
      { day: 'D65', date: '2/4', route: '丹绒马林 — 吉隆坡', distance: '约 85–100 km', type: 'ride', note: '进城辅路；双子塔外景可傍晚' },
      {
        day: 'D66',
        date: '浮动',
        route: '吉隆坡机动',
        distance: '视安排',
        type: 'flex',
        note: '双子塔、独立广场、国家清真寺；车辆耗材检查'
      },
      { day: 'D67', date: '2/6', route: '吉隆坡 — 芙蓉', distance: '约 100–110 km', type: 'ride', note: '芙蓉湖滨公园' },
      { day: 'D68', date: '2/7', route: '芙蓉 — 马六甲', distance: '约 100–120 km', type: 'ride', note: '荷兰红屋、鸡场街傍晚' },
      { day: 'D69', date: '2/8', route: '马六甲 — 麻坡 — 峇株巴辖', distance: '约 100–115 km', type: 'ride', note: '麻坡午餐短停' },
      { day: 'D70', date: '2/9', route: '峇株巴辖 — 新山', distance: '约 120–135 km', type: 'ride', note: '宿近 JB Sentral' },
      {
        day: 'D71',
        date: '2/10',
        route: '新山 — 新加坡，办理入境',
        distance: '约 30–40 km',
        type: 'border',
        note: 'Causeway 人工通道；避开通勤高峰'
      }
    ]
  },
  {
    id: 'sg-1',
    countryId: 'singapore',
    countryName: '第五段：新加坡（主 D72–D73 / 备 D68–D69）',
    sectionTitle: '10. 终点收官：新加坡城市骑行与游览',
    highlights: [
      '滨海湾花园、鱼尾狮公园、滨海湾金沙周边',
      '东海岸公园骑行道、圣淘沙（视时间安排）'
    ],
    days: [
      {
        day: 'D72',
        date: '2/11',
        route: '新加坡城市骑行和游览',
        distance: '视游览情况',
        type: 'ride',
        note: '滨海湾花园、鱼尾狮、东海岸公园骑行道（备 D68 = 2/7）'
      },
      {
        day: 'D73',
        date: '2/12',
        route: '新加坡游览、行程结束',
        distance: '视游览情况',
        type: 'rest',
        note: '圣淘沙视时间安排；五国骑行收官'
      }
    ]
  }
]

export const crossingNodes = [
  {
    id: 'node-1',
    route: '东兴 — 芒街',
    day: 'D1 (12/2)',
    category: '中国出境 / 越南入境',
    priority: '高',
    summary: '起点口岸，需确保越南签证类型与芒街陆路口岸完全匹配，并核对入境章上的最后允许停留日期。',
    checks: ['确认中国出境与越南入境口岸办公时间与通关流程']
  },
  {
    id: 'node-2',
    route: '胡志明市 — 顺化',
    day: 'D26 (12/27)',
    category: '长途整车随人转场',
    priority: '极高',
    summary: '越南段最大后勤风险。因要求自行车全程随人，不能把普通铁路托运或大巴行李舱作为默认方案，且 12/27 必须完成转场以保住 12/29 出境。',
    checks: [
      '优先落实可装下整车的包车或专用车辆',
      '确认车内空间及车架固定方式，允许不拆车上车',
      '确认车辆可直达顺化且司机接受长途跨省行程'
    ]
  },
  {
    id: 'node-3',
    route: '劳保 — Dansavanh',
    day: 'D28 (12/29)',
    category: '越南出境 / 老挝入境',
    priority: '极高',
    summary: '越南 28 天最晚出境节点。老挝签证政策随口岸有差异，切勿在未确认口岸适用性的情况下只办电子签证。',
    checks: ['过境后塞波恩附近住宿，提前电话确认涉外接待资格']
  },
  {
    id: 'node-4',
    route: '万象 — 廊开（第一友谊大桥）',
    day: 'D36 (1/6)',
    category: '老挝出境 / 泰国入境（主方案）',
    priority: '极高',
    summary: '主方案出境节点。大桥不允许自行车直接骑行通过，须提前预订可装整车的接驳车辆。',
    checks: [
      '确认通关时间（常见 06:00–22:00，出发前再核实）',
      '落地前落实整车装车方式与费用',
      '香坤寺若安排在同日，主路线与 POI 分轨做 GPX'
    ]
  },
  {
    id: 'node-4b',
    route: '沙湾拿吉 — 穆达汉（第二友谊桥）',
    day: 'D32 (1/2)',
    category: '老挝出境 / 泰国入境（备方案）',
    priority: '极高',
    summary: '备方案出境。第二友谊桥不能默认自行车可直接骑过。',
    checks: [
      '提前确认桥面自行车通行政策',
      '预约人车合规接驳',
      '预订穆达汉酒店，接 D33 出发'
    ]
  },
  {
    id: 'node-5',
    route: '合艾 / Sadao CIQ — Bukit Kayu Hitam（主序 A）',
    day: 'D59 (1/29)',
    category: '泰国出境 / 马来西亚入境（主序）',
    priority: '高',
    summary:
      '泰段 D58 止于合艾。主序陆路过境：合艾—Sadao 新检查楼（Sadao CIQ）—BKIT ICQS（2026-07 起新动线，勿导航旧 Danok）—日參—亚罗士打。合艾出发前须复核宋卡府安全；不佳时改支线 B1/B2（见 node-5b/5c），仍抵亚罗士打后接 D60。',
    checks: [
      '导航 Sadao CIQ / Bukit Kayu Hitam ICQS，勿沿用旧 Danok 通道',
      '核实口岸开放时间与自行车指定通关通道',
      '出发前查看合艾/宋卡府安全通告；Kim Yong 补给',
      '马来西亚入境申报与亚罗士打住宿'
    ]
  },
  {
    id: 'node-5b',
    route: '沙墩 — 旺巴占 — 旺吉利安 — 亚罗士打（支线 B1）',
    day: '替代 D58+D59（未定案）',
    category: '泰国出境 / 马来西亚入境（研究支线）',
    priority: '中',
    summary:
      '绕开合艾：博他仑→沙墩（约 132 km）→次日旺巴占—旺吉利安陆路口岸→加央→亚罗士打（约 110–130 km）。口岸客观存在，但中国普通护照与自行车国际通道 **尚未核实**；定案前不占主 D 表。',
    checks: [
      '确认外国旅客能否在旺巴占—旺吉利安办理正常出入境',
      '确认自行车可否直接通关及有无限制',
      '定案后单独做 GPX；启用则海湾末段改不经合艾'
    ]
  },
  {
    id: 'node-5c',
    route: '沙墩 Thammalang — 兰卡威 — 瓜拉玻璃市 — 亚罗士打（支线 B2）',
    day: '替代 D58+D59（+1 日，未定案）',
    category: '泰国出境 / 马来西亚入境（研究支线 · 海路）',
    priority: '中',
    summary:
      '绕开合艾：D1 博他仑→沙墩；D2 沙墩→Thammalang 码头→渡轮 Kuah（兰卡威）；D3 兰卡威→Kuala Perlis 渡轮→骑至亚罗士打。国际及国内客运渡轮可查，**自行车上船规则未核实**；勿混用 RoRo 车渡班次。',
    checks: [
      '向 Thammalang—Kuah 船公司确认自行车托运与费用',
      '向 Langkawi Ferry Line 确认 Kuah—Kuala Perlis 携车政策',
      '预订与出境日匹配的班次；比主序 A 多预留约 1 个日历日'
    ]
  },
  {
    id: 'node-6',
    route: '新山 — 新加坡',
    day: 'D71 (2/10)',
    category: '马来西亚出境 / 新加坡入境（Causeway）',
    priority: '高',
    summary: '新柔长堤（Causeway）通关车流密集，不能默认所有通道都能骑行通过。',
    checks: [
      '出发前再次核对 Causeway 自行车通行规定及具体过境设施',
      '避开早晚通勤高峰时段过关，预留充足通关时间'
    ]
  }
]

/** 五国主方案跨境节点（含泰马主序 A；不含老挝备方案、泰马 B1/B2） */
export const crossingNodesGeneral = crossingNodes.filter(
  (n) => n.id !== 'node-4b' && n.id !== 'node-5b' && n.id !== 'node-5c'
)

/** 老挝出境 · 备方案 B（第二友谊桥，与 node-4 互斥） */
export const crossingNodeLaThBackup = crossingNodes.find((n) => n.id === 'node-4b')

/** 泰马入境：研究支线（B1、B2 各占一卡） */
export const crossingNodesThMyAlt = crossingNodes.filter((n) => n.id === 'node-5b' || n.id === 'node-5c')

export const accommodationRules = [
  '是否允许自行车直接进入房间',
  '如不允许进房，是否有安全的室内上锁存放空间',
  '是否有电梯，且电梯尺寸能让公路车顺利通过',
  '是否允许在指定区域拆装、清洗自行车',
  '是否支持提前寄存行李或自行车（尤其转场/休整城市）'
]

export const accommodationByRegion = [
  { region: '越南北部', strategy: '河内、下龙、宁平住舒适型酒店', focus: '游览与体能恢复' },
  { region: '越南中部', strategy: '丰芽、顺化、岘港住舒适型酒店', focus: '重点景点停留' },
  { region: '越南海岸', strategy: '归仁、芽庄、美奈适当提高住宿标准', focus: '海景与充分休息' },
  { region: '胡志明市', strategy: '选交通方便、带安全停车空间的酒店', focus: '整车转场准备' },
  { region: '老挝', strategy: '主：沙湾拿吉 3 晚、北汕提前订、万象 2 晚；备：塞波恩/Phine 电话确认', focus: '长距离日与过桥接驳' },
  { region: '泰国', strategy: '曼谷、华欣、合艾住舒适型酒店', focus: '城市补给与修车' },
  { region: '马来西亚', strategy: '槟城、吉隆坡住舒适型酒店；马六甲傍晚游览不设整日休', focus: '环岛日维修补给与车辆检查' },
  { region: '新加坡', strategy: '提前预订交通便利的住宿', focus: '住宿价格较高，早订省钱' }
]

export const supplyStrategies = [
  { country: '越南', status: '城镇密度较高，沿海地区便利', advice: '每天规律补水，中北部与偏远路段携带备用能量食品' },
  { country: '老挝', status: '部分路段补给间隔较大、住宿稀疏', advice: '切勿在塞波恩、Phine 临时找店；出发前备足饮水、电解质和干粮' },
  { country: '泰国', status: '城镇与 7-11 等便利店密集', advice: '补给最友好，适合维持 110–130 km 高里程骑行节奏' },
  { country: '马来西亚', status: '西海岸城市与乡镇补给方便', advice: '按常规长途骑行节奏安排即可' },
  { country: '新加坡', status: '城市补给极其便利', advice: '无需额外囤货' }
]

export const repairCities = ['河内', '岘港', '芽庄', '胡志明市', '曼谷', '合艾', '槟城', '吉隆坡']

export const repairGearChecklist = [
  { id: 'gear-1', label: '内胎 / 补胎工具、撬胎棒' },
  { id: 'gear-2', label: '打气筒或 CO2 气瓶（注意航空运输限制）' },
  { id: 'gear-3', label: '链条快扣、截链器' },
  { id: 'gear-4', label: '备用刹车皮' },
  { id: 'gear-5', label: '外胎补胎靴' },
  { id: 'gear-6', label: '多功能组合工具、常用螺丝工具' },
  { id: 'gear-7', label: '备用变速线及相关维修耗材' },
  { id: 'gear-8', label: '前后车灯、充电设备、备用充电宝' },
  { id: 'gear-9', label: '适配东南亚气候的防雨与高倍防晒用品' }
]

export const preDepartureChecklist = buildPreDepartureChecklist({
  crossingNodes,
  itinerarySections,
  countries: countrySummaryTemplate.map((c) => c.id)
})

const mainPlanStats = summarizeMainPlan(itinerarySections)
planMeta.totalDays = mainPlanStats.totalDays
planMeta.totalDistance = mainPlanStats.totalDistance
planMeta.ridingDays = mainPlanStats.ridingDays
planMeta.restAndTransferDays = mainPlanStats.restAndTransferDays
if (mainPlanStats.tripDateRange) {
  planMeta.dateRange = mainPlanStats.tripDateRange
}

const countryRows = summarizeCountryAllocation(countrySummaryTemplate, itinerarySections)
countrySummary.splice(0, countrySummary.length, ...countryRows)

export const planSummaryKpis = {
  dayRange: mainPlanStats.dayRange,
  distanceHint: mainPlanStats.distanceHint,
  ridingHint: mainPlanStats.ridingHint,
  restHint: mainPlanStats.restAndTransferDetail,
  ridingDetail: mainPlanStats.ridingDaysDetail
}
