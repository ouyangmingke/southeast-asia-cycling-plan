const CHECKLIST_LINES = [
  { category: '签证', label: '越南电子签证及芒街、劳保口岸适用性确认，并核对入境章允许停留截止日' },
  { category: '签证', label: '老挝签证及劳保口岸入境资格核实' },
  { category: '签证', label: '泰国入境要求及停留期限确认' },
  { category: '签证', label: '马来西亚入境要求确认' },
  { category: '签证', label: '新加坡入境要求确认' },
  { category: '越南', label: '越南转场方案定案（A 顺化 / B 岘港），及 D26 整车随人转场车辆落实' },
  { category: '越南', label: '若选方案 B：D27 海云岭北向、D28 顺化—劳保长日 GPX 与体力评估' },
  { category: '老挝', label: '老挝方案定案（A 万象/廊开 或 B 穆达汉）；主方案：他曲—北汕 GPX、第一友谊大桥整车接驳（D36）' },
  { category: '老挝', label: '备方案：沙湾拿吉至穆达汉（D32）第二友谊桥自行车接驳确认' },
  { category: '马来西亚', label: '槟城北海—乔治市轮渡携车（票价、班次）确认' },
  {
    category: '马来西亚',
    label: '马来西亚：怡保—丹绒马林—吉隆坡 GPX；槟城轮渡自行车政策；丹绒马林住宿'
  },
  { category: '马来西亚', label: '马来西亚：不混用卢穆特/适耕庄沿海支线于 13 天主序' },
  { category: '跨境', label: '新马边境（主 D71 / 备 D67 Causeway）及泰马口岸自行车通行方式核实' },
  {
    category: '泰马',
    label: '泰马主序 A：Sadao CIQ / BKIT ICQS 新动线 GPX；合艾出发前宋卡府安全通告；自行车指定通道'
  },
  {
    category: '泰马',
    label: '泰马支线 B1（未定案）：旺巴占—旺吉利安中国护照出入境 + 携自行车'
  },
  {
    category: '泰马',
    label: '泰马支线 B2（未定案）：Thammalang—兰卡威、兰卡威—瓜拉玻璃市渡轮自行车政策与班次'
  },
  { category: '老挝', label: '主方案：Xepon、北汕住宿与 9 号公路路况；英杭塔/锡科塔邦塔顺路点' },
  { category: '老挝', label: '备方案：老挝塞波恩、Phine 涉外住宿提前预订确认' },
  {
    category: '越南',
    label: '越南：D4/D12/D13（保持两日）、D20 大岭角、D24 头顿方向进城、海云岭自行车道'
  },
  { category: '越南', label: '越南：胡志明→顺化携车转场（A 默认）；B 仅作备份' },
  { category: '老挝', label: '老挝 9 号公路路况' },
  {
    category: '泰国',
    label:
      '分支 TH-NK-BKK：默认考艾 A（往返→大城→曼谷）或备选 B；考艾自行车政策；Khao Suan Kwang、Phon PTT；孔敬—呵叻 194 km；大城/巴真进城 GPX；M6 不得入轨迹'
  },
  { category: '泰国', label: '分支 TH-MD-BKK：黎逸/呵叻/巴冲—大城 GPX；大城—曼谷进城合规道路' },
  {
    category: '泰国',
    label: '泰国海湾：曼谷出城、春蓬—猜雅沿海、主序 D57/D58 是否拆段、备序 D46 春蓬进城距离'
  },
  { category: '泰国', label: '泰国：猜雅涉外住宿提前确认' },
  { category: '后勤', label: '车辆保险、境外旅行保险及随车维修耗材备齐' }
]

/**
 * @param {{ crossingNodes?: unknown[]; itinerarySections?: unknown[]; countries?: string[] }} _ctx
 * @returns {{ id: string; category: string; label: string }[]}
 */
export function buildPreDepartureChecklist(_ctx = {}) {
  return CHECKLIST_LINES.map((row, index) => ({
    id: `pre-${index + 1}`,
    category: row.category,
    label: row.label
  }))
}