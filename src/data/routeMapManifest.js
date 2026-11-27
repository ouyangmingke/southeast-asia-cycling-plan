/** 主方案 A 地图：GPX 链 + 缺段连线（与 gpx/ 目录、逐日表大致一致，局部 GPX 或老版本路线） */

export const MAP_COUNTRY_COLORS = {
  vn: '#0f766e',
  la: '#b45309',
  th: '#1d4ed8',
  my: '#7c3aed',
  sg: '#be123c',
  transfer: '#dc2626'
}

/** @type {{ id: string; file: string; country: keyof typeof MAP_COUNTRY_COLORS }[]} */
export const MAIN_ROUTE_GPX_CHAIN = [
  { id: 'vn-d1', file: '越南D1芒街-下龙湾.gpx', country: 'vn' },
  { id: 'vn-d2', file: '越南D2下龙-河内.gpx', country: 'vn' },
  { id: 'vn-nb', file: '东南亚-越南day1_河内-宁平.gpx', country: 'vn' },
  { id: 'vn-nb-th', file: '东南亚-越南day2_宁平-清化.gpx', country: 'vn' },
  { id: 'vn-th-yz', file: '东南亚-day3_清化-演州.gpx', country: 'vn' },
  { id: 'vn-d4', file: '越南D4清化-荣市.gpx', country: 'vn' },
  { id: 'vn-d5', file: '越南D5荣市-三河.gpx', country: 'vn' },
  { id: 'vn-d6', file: '越南D6songtri-洞海市.gpx', country: 'vn' },
  { id: 'vn-d7', file: '越南D7洞海市-顺化.gpx', country: 'vn' },
  { id: 'vn-d8', file: '越南D8顺化-会安.gpx', country: 'vn' },
  { id: 'vn-d9', file: '越南D9-10会安-归仁.gpx', country: 'vn' },
  { id: 'vn-d11', file: '越南D11-12归仁-芽庄.gpx', country: 'vn' },
  { id: 'vn-d13', file: '越南D13-14芽庄-潘切.gpx', country: 'vn' },
  { id: 'vn-south', file: '越南芽庄-胡志明.gpx', country: 'vn' },
  { id: 'vn-north', file: '越南岘港-东河.gpx', country: 'vn' },
  { id: 'vn-border', file: '越南东河-劳保.gpx', country: 'vn' },
  { id: 'la-1', file: '老挝劳保-sepon.gpx', country: 'la' },
  { id: 'la-2', file: '老挝sepon-沙湾拿吉.gpx', country: 'la' },
  { id: 'la-3', file: '老挝他曲-北汕.gpx', country: 'la' },
  { id: 'la-4', file: '老挝北汕-万象.gpx', country: 'la' },
  { id: 'th-1', file: '泰国廊开-乌隆.gpx', country: 'th' },
  { id: 'th-2', file: '泰国乌隆-孔敬.gpx', country: 'th' },
  { id: 'th-3', file: '泰国孔敬-呵叻.gpx', country: 'th' },
  { id: 'th-4', file: '泰国呵叻-曼谷.gpx', country: 'th' },
  { id: 'th-5', file: '泰国曼谷-碧武里.gpx', country: 'th' },
  { id: 'th-6', file: '泰国碧武里-合艾.gpx', country: 'th' }
]

/**
 * 无 GPX 或须单独标示的区段（虚线=转场/示意）
 * @type {{ id: string; country: keyof typeof MAP_COUNTRY_COLORS; dashed?: boolean; label?: string; coords: [number, number][] }[]}
 */
export const MAIN_ROUTE_LINE_SEGMENTS = [
  {
    id: 'transfer-hcm-hue',
    country: 'transfer',
    dashed: true,
    label: 'D26 胡志明→顺化（整车转场）',
    coords: [
      [10.7769, 106.7009],
      [11.2, 107.8],
      [14.05, 108.2],
      [16.4637, 107.5909]
    ]
  },
  {
    id: 'la-svk-thk',
    country: 'la',
    dashed: true,
    label: '沙湾→他曲（GPX 待补）',
    coords: [
      [16.556, 104.7525],
      [17.1, 104.85],
      [17.41, 104.83]
    ]
  },
  {
    id: 'la-vte-nk',
    country: 'la',
    label: '万象→廊开',
    coords: [
      [17.9757, 102.6331],
      [17.92, 102.68],
      [17.8783, 102.7412]
    ]
  },
  {
    id: 'my-west',
    country: 'my',
    label: '亚罗士打→新山（示意）',
    coords: [
      [6.1248, 100.3673],
      [5.4141, 100.3288],
      [4.8519, 100.7414],
      [4.5975, 101.0901],
      [3.6845, 101.5192],
      [3.139, 101.6869],
      [2.7258, 101.9424],
      [2.1896, 102.2501],
      [1.8545, 102.9325],
      [1.4927, 103.7414]
    ]
  },
  {
    id: 'sg-end',
    country: 'sg',
    label: '新山→新加坡',
    coords: [
      [1.4927, 103.7414],
      [1.42, 103.82],
      [1.3521, 103.8198]
    ]
  },
  {
    id: 'th-my',
    country: 'my',
    dashed: true,
    label: '合艾→亚罗士打（过境示意）',
    coords: [
      [7.0084, 100.4767],
      [6.65, 100.38],
      [6.1248, 100.3673]
    ]
  }
]

/** 主节点标记（与 §二 核心过夜城对齐，GPX 上叠加便于定位） */
export const MAIN_ROUTE_CITY_MARKERS = [
  { name: '芒街', lat: 21.5248, lng: 107.9679, country: 'vn' },
  { name: '河内', lat: 21.0285, lng: 105.8542, country: 'vn' },
  { name: '顺化', lat: 16.4637, lng: 107.5909, country: 'vn' },
  { name: '胡志明', lat: 10.7769, lng: 106.7009, country: 'vn' },
  { name: '万象', lat: 17.9757, lng: 102.6331, country: 'la' },
  { name: '廊开', lat: 17.8783, lng: 102.7412, country: 'la' },
  { name: '曼谷', lat: 13.7563, lng: 100.5018, country: 'th' },
  { name: '合艾', lat: 7.0084, lng: 100.4767, country: 'th' },
  { name: '吉隆坡', lat: 3.139, lng: 101.6869, country: 'my' },
  { name: '新加坡', lat: 1.3521, lng: 103.8198, country: 'sg' }
]

export function gpxAssetUrl(fileName) {
  return new URL(`../../gpx/${fileName}`, import.meta.url).href
}