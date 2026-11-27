/** 分国泳道 + 越老马左→右；泰国接廊开后 **右→左** 排点（只为动线清楚，不表地理北南） */

const STEP = 100
const TH_STEP_NE = 100
const TH_STEP_GULF = 72
const PAD = 72

const Y = { vn0: 52, vn1: 86, la: 148, th: 224, my: 300, vnMargin: 28 }

const COLORS = {
  vn: '#0f766e',
  la: '#b45309',
  th: '#1d4ed8',
  my: '#7c3aed',
  sg: '#be123c',
  transfer: '#dc2626'
}

/** @typedef {{ id: string; x: number; y: number; label: string; sub?: string; color: string; core?: boolean; labelAbove?: boolean }} TopoNode */

export function buildMainRouteTopology() {
  let col = 0
  const xNext = () => PAD + col++ * STEP

  /** @type {TopoNode[]} */
  const nodes = []

  const add = (n) => {
    nodes.push(n)
    return n
  }

  // ── 越南：左→右，第 2 行接续
  add({ id: 'mangjie', x: xNext(), y: Y.vn0, label: '芒街', sub: 'D1', color: COLORS.vn, core: true })
  add({ id: 'hanoi', x: xNext(), y: Y.vn0, label: '河内', sub: 'D4–D7', color: COLORS.vn, core: true })
  add({ id: 'phongnia', x: xNext(), y: Y.vn0, label: '丰芽', sub: 'D11–D13', color: COLORS.vn, core: false })
  add({ id: 'hue', x: xNext(), y: Y.vn0, label: '顺化', sub: 'D14–D16', color: COLORS.vn, core: true })
  add({ id: 'danang', x: xNext(), y: Y.vn0, label: '岘港', sub: 'D17–D19', color: COLORS.vn, core: true })
  add({ id: 'hoian', x: xNext(), y: Y.vn0, label: '会安', sub: 'D20–D21', color: COLORS.vn, core: false })
  add({ id: 'nhatrang', x: xNext(), y: Y.vn1, label: '芽庄', sub: 'D22–D24', color: COLORS.vn, core: true })
  add({ id: 'hcmc', x: xNext(), y: Y.vn1, label: '胡志明', sub: 'D25–D26', color: COLORS.vn, core: true })

  const hueRef = nodeById(nodes, 'hue')
  col = Math.round((hueRef.x - PAD) / STEP)

  for (const n of [
    { id: 'laobao', label: '劳保', sub: 'D28 出境', core: true },
    { id: 'xepon', label: '塞波恩', sub: 'D29', core: false },
    { id: 'savannakhet', label: '沙湾拿吉', sub: 'D30–D31', core: false },
    { id: 'thakhek', label: '他曲', sub: 'D32–D34', core: false },
    { id: 'vientiane', label: '万象', sub: 'D35', core: true },
    { id: 'nongkhai', label: '廊开', sub: 'D36', core: true, labelAbove: true }
  ]) {
    add({
      id: n.id,
      x: xNext(),
      y: Y.la,
      label: n.label,
      sub: n.sub,
      color: COLORS.la,
      core: n.core,
      labelAbove: n.labelAbove
    })
  }

  // ── 泰国：从廊开 x 起，日程仍 D39→D59，点位 **右→左**
  const nongkhai = nodeById(nodes, 'nongkhai')
  let thX = nongkhai.x
  /** 泰国泳道：仅省府（changwat 治所）；**巴冲**非府治但保留（考艾门户）。府间非府过夜写进相邻府 sub */
  const thMeta = [
    { id: 'khonkaen', label: '孔敬', sub: 'D39–D40', core: true, step: TH_STEP_NE },
    { id: 'korat', label: '呵叻', sub: 'D41', core: true, step: TH_STEP_NE },
    { id: 'pakchong', label: '巴冲', sub: 'D42·考艾', core: false, step: TH_STEP_NE },
    { id: 'ayutthaya', label: '大城', sub: 'D43–D44', core: true, step: TH_STEP_NE },
    { id: 'bangkok', label: '曼谷', sub: 'D44–D47', core: true, step: TH_STEP_NE },
    { id: 'phetchaburi', label: '碧武里', sub: 'D48–D50经华欣', core: true, step: TH_STEP_GULF },
    { id: 'prachuap', label: '巴蜀府', sub: 'D51–D52', core: true, step: TH_STEP_GULF },
    { id: 'chumphon', label: '春蓬', sub: 'D53–D54', core: true, step: TH_STEP_GULF },
    { id: 'surat', label: '素叻', sub: 'D55–D56经猜雅', core: true, step: TH_STEP_GULF },
    { id: 'songkhla', label: '宋卡', sub: 'D57–D58·合艾止', core: true, step: TH_STEP_GULF }
  ]
  for (const n of thMeta) {
    add({
      id: n.id,
      x: thX,
      y: Y.th,
      label: n.label,
      sub: n.sub,
      color: COLORS.th,
      core: n.core
    })
    thX -= n.step ?? TH_STEP_NE
  }

  const songkhla = nodeById(nodes, 'songkhla')
  col = Math.round((songkhla.x - PAD) / STEP) + 1

  for (const n of [
    { id: 'alorSetar', label: '亚罗士打', sub: 'D59 过境', core: true },
    { id: 'penang', label: '槟城', sub: 'D60–D61', core: true },
    { id: 'taiping', label: '太平', sub: 'D62', core: false },
    { id: 'ipoh', label: '怡保', sub: 'D63', core: true },
    { id: 'kl', label: '吉隆坡', sub: 'D65–D66', core: true },
    { id: 'melaka', label: '马六甲', sub: 'D68–D69', core: true },
    { id: 'jb', label: '新山', sub: 'D70–D71', core: true },
    { id: 'singapore', label: '新加坡', sub: 'D72–D73', core: true }
  ]) {
    add({
      id: n.id,
      x: xNext(),
      y: Y.my,
      label: n.label,
      sub: n.sub,
      color: n.id === 'singapore' ? COLORS.sg : COLORS.my,
      core: n.core
    })
  }

  const byId = (id) => nodeById(nodes, id)
  /** @type {{ id: string; d: string; className: string; stroke: string }[]} */
  const paths = []

  const rideChain = (ids, stroke) => {
    for (let i = 0; i < ids.length - 1; i++) {
      const a = byId(ids[i])
      const b = byId(ids[i + 1])
      paths.push({
        id: `ride-${ids[i]}-${ids[i + 1]}`,
        d: ortho(a, b),
        className: 'line-ride',
        stroke
      })
    }
  }

  rideChain(
    ['mangjie', 'hanoi', 'phongnia', 'hue', 'danang', 'hoian', 'nhatrang', 'hcmc'],
    COLORS.vn
  )

  paths.push({
    id: 'transfer-d26',
    d: marginTransfer(byId('hcmc'), byId('hue'), Y.vnMargin),
    className: 'line-transfer',
    stroke: COLORS.transfer
  })

  paths.push({
    id: 'ride-hue-laobao',
    d: `M ${byId('hue').x} ${byId('hue').y} L ${byId('laobao').x} ${byId('laobao').y}`,
    className: 'line-ride',
    stroke: COLORS.la
  })

  rideChain(
    ['laobao', 'xepon', 'savannakhet', 'thakhek', 'vientiane', 'nongkhai'],
    COLORS.la
  )

  paths.push({
    id: 'transfer-d36',
    d: `M ${nongkhai.x} ${nongkhai.y} L ${byId('khonkaen').x} ${byId('khonkaen').y}`,
    className: 'line-transfer',
    stroke: COLORS.transfer
  })

  rideChain(
    [
      'khonkaen',
      'korat',
      'pakchong',
      'ayutthaya',
      'bangkok',
      'phetchaburi',
      'prachuap',
      'chumphon',
      'surat',
      'songkhla'
    ],
    COLORS.th
  )

  rideChain(['songkhla', 'alorSetar'], COLORS.my)

  paths.push({
    id: 'transfer-d60-ferry',
    d: ortho(byId('alorSetar'), byId('penang')),
    className: 'line-transfer',
    stroke: COLORS.transfer
  })

  rideChain(['penang', 'taiping', 'ipoh', 'kl', 'melaka', 'jb', 'singapore'], COLORS.my)

  const annotations = [
    {
      id: 'anno-d26',
      x: (byId('hcmc').x + byId('hue').x) / 2,
      y: Y.vnMargin - 2,
      text: 'D26 整车转场'
    },
    {
      id: 'anno-d36',
      x: nongkhai.x - 18,
      y: (Y.la + Y.th) / 2,
      text: 'D36↓桥',
      className: 'svg-alert'
    },
    {
      id: 'anno-d60',
      x: (byId('alorSetar').x + byId('penang').x) / 2,
      // 勿放在泰/马泳道之间：x 与春蓬 (≈228) 重合，y≈258 会与 D53–D54 副标叠字
      y: Y.my + 38,
      text: 'D60 轮渡',
      className: 'svg-alert svg-alert-ferry'
    }
  ]

  const maxX = Math.max(...nodes.map((n) => n.x)) + PAD + 24
  const viewW = Math.max(920, maxX)

  return {
    nodes,
    paths,
    annotations,
    viewW,
    viewH: 348,
    lanes: [
      { id: 'vn', y: 24, h: 88, label: '越南' },
      { id: 'la', y: 120, h: 56, label: '老挝' },
      { id: 'th', y: 188, h: 88, label: '泰国' },
      { id: 'my', y: 284, h: 52, label: '新马' }
    ]
  }
}

/** @param {TopoNode[]} nodes @param {string} id */
function nodeById(nodes, id) {
  const n = nodes.find((item) => item.id === id)
  if (!n) throw new Error(`Unknown node: ${id}`)
  return n
}

/** 正交连线：同行横连；跨行先竖后横（换行点在行末） */
function ortho(a, b) {
  if (a.y === b.y) {
    return `M ${a.x} ${a.y} L ${b.x} ${b.y}`
  }
  if (a.x === b.x) {
    return `M ${a.x} ${a.y} L ${b.x} ${b.y}`
  }
  return `M ${a.x} ${a.y} L ${a.x} ${b.y} L ${b.x} ${b.y}`
}

function marginTransfer(from, to, marginY) {
  return `M ${from.x} ${from.y} L ${from.x} ${marginY} L ${to.x} ${marginY} L ${to.x} ${to.y}`
}

/** 首页：泰马入境三选一（版式对齐「老挝 B」支线：viewBox 960、无泳道底条、并入点 x=812） */
export function buildThMyEntryForkTopology() {
  const TH = COLORS.th
  const MY = COLORS.my
  const ALT = '#475569'
  const VIEW_W = 960
  const ROW_GAP = 44
  const rowA = 68
  const rowB1 = rowA + ROW_GAP
  const rowB2 = rowB1 + ROW_GAP
  const VIEW_H = rowB2 + 56
  const X0 = 180
  const MERGE_X = 840

  const aSk = X0 + 100
  const aHy = X0 + 200
  const aXferEnd = X0 + 260
  const aAlor = X0 + 380

  const b1St = X0 + 120
  const b1Wkl = X0 + 320
  const b1Alor = X0 + 520

  const b2St = X0 + 100
  const b2Lgk = X0 + 240
  const b2Kp = X0 + 380
  const b2Alor = X0 + 520

  /** @type {TopoNode[]} */
  const nodes = [
    { id: 'th-a-pt', x: X0, y: rowA, label: '博他仑', sub: 'D57', color: TH, core: true },
    { id: 'th-a-sk', x: aSk, y: rowA, label: '宋卡', sub: 'D58', color: TH },
    { id: 'th-a-hy', x: aHy, y: rowA, label: '合艾', sub: 'D58止', color: TH, core: true },
    { id: 'th-a-alor', x: aAlor, y: rowA, label: '亚罗士打', sub: 'D59↑主图', color: MY, core: true },

    { id: 'th-b1-pt', x: X0, y: rowB1, label: '博他仑', sub: '绕合艾', color: ALT },
    { id: 'th-b1-st', x: b1St, y: rowB1, label: '沙敦', sub: 'B1·1', color: ALT },
    { id: 'th-b1-wkl', x: b1Wkl, y: rowB1, label: '旺吉利安', sub: '旺巴占陆路', color: ALT, core: true },
    { id: 'th-b1-alor', x: b1Alor, y: rowB1, label: '亚罗士打', sub: '未定案', color: MY, core: true },

    { id: 'th-b2-pt', x: X0, y: rowB2, label: '博他仑', sub: '绕合艾', color: ALT },
    { id: 'th-b2-st', x: b2St, y: rowB2, label: '沙敦', sub: 'Thammalang', color: ALT },
    { id: 'th-b2-lgk', x: b2Lgk, y: rowB2, label: '兰卡威', sub: '国际渡轮', color: ALT, core: true },
    { id: 'th-b2-kp', x: b2Kp, y: rowB2, label: '玻璃市', sub: '国内渡轮', color: ALT },
    { id: 'th-b2-alor', x: b2Alor, y: rowB2, label: '亚罗士打', sub: '+1 日', color: MY, core: true }
  ]

  /** @type {{ id: string; d: string; className: string; stroke: string }[]} */
  const paths = [
    {
      id: 'thmy-a-ride-1',
      d: `M ${X0} ${rowA} L ${aSk} ${rowA} L ${aHy} ${rowA}`,
      className: 'line-ride',
      stroke: TH
    },
    {
      id: 'thmy-a-transfer',
      d: `M ${aHy} ${rowA} L ${aXferEnd} ${rowA}`,
      className: 'line-transfer',
      stroke: COLORS.transfer
    },
    {
      id: 'thmy-a-ride-2',
      d: `M ${aXferEnd} ${rowA} L ${aAlor} ${rowA}`,
      className: 'line-ride',
      stroke: MY
    },
    {
      id: 'thmy-a-merge',
      d: `M ${aAlor} ${rowA} L ${MERGE_X} ${rowA}`,
      className: 'line-merge',
      stroke: '#94a3b8'
    },
    {
      id: 'thmy-b1-ride-1',
      d: `M ${X0} ${rowB1} L ${b1St} ${rowB1}`,
      className: 'line-ride-backup',
      stroke: ALT
    },
    {
      id: 'thmy-b1-transfer',
      d: `M ${b1St} ${rowB1} L ${b1Wkl} ${rowB1}`,
      className: 'line-transfer',
      stroke: COLORS.transfer
    },
    {
      id: 'thmy-b1-ride-2',
      d: `M ${b1Wkl} ${rowB1} L ${b1Alor} ${rowB1}`,
      className: 'line-ride-backup',
      stroke: MY
    },
    {
      id: 'thmy-b1-merge',
      d: `M ${b1Alor} ${rowB1} L ${MERGE_X} ${rowB1}`,
      className: 'line-merge',
      stroke: '#94a3b8'
    },
    {
      id: 'thmy-b2-ride-1',
      d: `M ${X0} ${rowB2} L ${b2St} ${rowB2}`,
      className: 'line-ride-backup',
      stroke: ALT
    },
    {
      id: 'thmy-b2-ferry-1',
      d: `M ${b2St} ${rowB2} L ${b2Lgk} ${rowB2}`,
      className: 'line-transfer',
      stroke: COLORS.transfer
    },
    {
      id: 'thmy-b2-ferry-2',
      d: `M ${b2Lgk} ${rowB2} L ${b2Kp} ${rowB2}`,
      className: 'line-transfer',
      stroke: COLORS.transfer
    },
    {
      id: 'thmy-b2-ride-2',
      d: `M ${b2Kp} ${rowB2} L ${b2Alor} ${rowB2}`,
      className: 'line-ride-backup',
      stroke: MY
    },
    {
      id: 'thmy-b2-merge',
      d: `M ${b2Alor} ${rowB2} L ${MERGE_X} ${rowB2}`,
      className: 'line-merge',
      stroke: '#94a3b8'
    }
  ]

  const annotations = [
    {
      id: 'thmy-hint-a',
      x: (aHy + aXferEnd) / 2,
      y: rowA - 14,
      text: 'D59 · Sadao / BKIT',
      className: 'svg-alert'
    },
    {
      id: 'thmy-merge',
      x: 812,
      y: (rowA + rowB2) / 2 + 4,
      text: '并入主图马来段',
      className: 'svg-merge-hint'
    }
  ]

  return {
    viewW: VIEW_W,
    viewH: VIEW_H,
    nodes,
    paths,
    annotations,
    diagramTitle: '泰马入境分叉（D57–D59）',
    diagramLead: '接主图 D53–D56 海湾南段',
    header: { titleY: 22, leadY: 36, centerX: VIEW_W / 2 }
  }
}