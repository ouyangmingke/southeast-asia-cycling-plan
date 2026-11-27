/**
 * 从 itinerarySections 汇总主方案 A（排除「备方案」区块与支线 branch）KPI。
 */

const MAIN_COUNTRY_BY_SECTION_ID = {
  vietnam: 'vietnam',
  laos: 'laos',
  'thailand-a': 'thailand',
  malaysia: 'malaysia',
  singapore: 'singapore'
}

/** 备线相对主序马来 D 起点提前的天数（D59→D55） */
const ALT_SHIFT_FROM_MY = 4

function parseDayNum(day) {
  const m = String(day).match(/D(\d+)/)
  return m ? Number.parseInt(m[1], 10) : null
}

function isMainTimelineSection(sec) {
  return !sec.countryName?.includes('备方案') && sec.planRole !== 'branch'
}

/**
 * @param {{ countryId?: string, countryName: string, planRole?: string, days: Array<{ day: string, date?: string, distance?: string, type: string }> }[]} sections
 * @param {(sec: { countryId?: string }) => boolean} sectionFilter
 */
function collectDaysByCountry(sections, sectionFilter) {
  /** @type {Map<number, { date?: string, distance?: string, type: string, countryKey: string }>} */
  const byDay = new Map()

  for (const sec of sections) {
    if (!sectionFilter(sec)) continue
    const countryKey = sec.countryId ? MAIN_COUNTRY_BY_SECTION_ID[sec.countryId] : null
    if (!countryKey) continue
    for (const d of sec.days) {
      const n = parseDayNum(d.day)
      if (n == null) continue
      byDay.set(n, {
        date: d.date,
        distance: d.distance,
        type: d.type,
        countryKey
      })
    }
  }

  return byDay
}

/** @param {string | undefined} raw */
function parseMdDate(raw) {
  if (!raw) return null
  const s = raw.replace(/^约\s*/, '').trim()
  if (!/^\d{1,2}\/\d{1,2}$/.test(s)) return null
  const [m, d] = s.split('/').map((x) => Number.parseInt(x, 10))
  const year = m >= 11 ? 2026 : 2027
  return new Date(year, m - 1, d)
}

/** @param {Date} dt */
function fmtMd(dt) {
  return `${dt.getMonth() + 1}/${dt.getDate()}`
}

/** @param {Date} dt */
function fmtLongDate(dt) {
  return `${dt.getFullYear()}年${dt.getMonth() + 1}月${dt.getDate()}日`
}

/** @param {Map<number, { date?: string }>} dayMap */
function calendarSpan(dayMap, dayNums) {
  const dates = dayNums
    .map((n) => parseMdDate(dayMap.get(n)?.date))
    .filter((d) => d != null)
  if (dates.length === 0) return null
  const sorted = [...dates].sort((a, b) => a.getTime() - b.getTime())
  return { first: sorted[0], last: sorted[sorted.length - 1] }
}

function fmtDaySpan(min, max) {
  return min === max ? `D${min}` : `D${min} – D${max}`
}

/** @param {string | undefined} dist */
export function parsePlannedDistance(dist) {
  if (!dist || dist === '—' || dist.includes('不计') || dist.includes('视游览')) return null
  const nums = [...dist.matchAll(/(\d+(?:\.\d+)?)/g)].map((m) => Number.parseFloat(m[1]))
  if (nums.length === 0) return null
  const a = nums[0]
  const b = nums[1] ?? nums[0]
  return { low: Math.min(a, b), high: Math.max(a, b) }
}

function roundKm(n) {
  return Math.round(n / 50) * 50
}

function fmtRange(low, high, unit = 'km') {
  const lo = roundKm(low)
  const hi = roundKm(high)
  const loStr = lo.toLocaleString('en-US')
  const hiStr = hi.toLocaleString('en-US')
  return lo === hi ? `约 ${loStr} ${unit}` : `约 ${loStr}–${hiStr} ${unit}`
}

/**
 * @param {Map<number, { date?: string, distance?: string, type: string, countryKey: string }>} mainByDay
 */
function countryDayNums(mainByDay, countryKey) {
  return [...mainByDay.entries()]
    .filter(([, v]) => v.countryKey === countryKey)
    .map(([n]) => n)
    .sort((a, b) => a - b)
}

/** @param {{ countryId?: string, countryName: string, planRole?: string, days: Array<{ day: string, date?: string, distance?: string, type: string }> }[]} sections */
function collectSchemeBDays(sections) {
  /** @type {Map<number, { date?: string }>} */
  const map = new Map()
  for (const sec of sections) {
    if (sec.countryId !== 'scheme-b') continue
    for (const d of sec.days) {
      const n = parseDayNum(d.day)
      if (n != null) map.set(n, { date: d.date })
    }
  }
  return map
}

/**
 * @param {Array<{ id: string, name: string, flag: string, tasks: string, color: string }>} template
 * @param {{ countryId?: string, countryName: string, planRole?: string, days: Array<{ day: string, date?: string, distance?: string, type: string }> }[]} sections
 */
export function summarizeCountryAllocation(template, sections) {
  const mainByDay = collectDaysByCountry(sections, isMainTimelineSection)
  const schemeB = collectSchemeBDays(sections)

  const altLaos = [...schemeB.keys()].filter((n) => n >= 31 && n <= 32).sort((a, b) => a - b)
  const altThai = [...schemeB.keys()].filter((n) => n >= 33 && n <= 36).sort((a, b) => a - b)

  const myNums = countryDayNums(mainByDay, 'malaysia')
  const sgNums = countryDayNums(mainByDay, 'singapore')
  const myMin = myNums[0]
  const myMax = myNums[myNums.length - 1]
  const sgMin = sgNums[0]
  const sgMax = sgNums[sgNums.length - 1]
  const altMy = { min: myMin - ALT_SHIFT_FROM_MY, max: myMax - ALT_SHIFT_FROM_MY }
  const altSg = { min: sgMin - ALT_SHIFT_FROM_MY, max: sgMax - ALT_SHIFT_FROM_MY }

  const allMain = [...mainByDay.keys()].sort((a, b) => a - b)

  return template.map((row) => {
    const nums = countryDayNums(mainByDay, row.id)
    const min = nums[0]
    const max = nums[nums.length - 1]
    const days = nums.length
    const span = calendarSpan(mainByDay, nums)

    let dates = '—'
    let dayRange = fmtDaySpan(min, max)

    if (span) {
      if (row.id === 'vietnam') {
        dates = `${fmtMd(span.first)} – ${fmtMd(span.last)}`
      } else {
        dates = `${fmtMd(span.first)} – ${fmtMd(span.last)}（主）`
      }
    }

    if (row.id === 'laos' && altLaos.length) {
      const a0 = altLaos[0]
      const a1 = altLaos[altLaos.length - 1]
      dayRange = `${fmtDaySpan(min, max)}（主）/ D${a0}–D${a1}（备）`
      if (span) {
        dates = `${fmtMd(span.first)} – ${fmtMd(span.last)}（主）`
      }
    } else if (row.id === 'thailand' && altThai.length) {
      const a0 = altThai[0]
      const a1 = altThai[altThai.length - 1]
      dayRange = `D${min}–D${max}（主）/ D${a0}–D${a1}（备）`
    } else if (row.id === 'malaysia') {
      dayRange = `D${min}–D${max}（主）/ D${altMy.min}–D${altMy.max}（备）`
      if (span) {
        dates = `${fmtMd(span.first)} – ${fmtMd(span.last)}（主）`
      }
    } else if (row.id === 'singapore') {
      dayRange = `D${min}–D${max}（主）/ D${altSg.min}–D${altSg.max}（备）`
      if (span) {
        dates = `${fmtMd(span.first)} – ${fmtMd(span.last)}（主）`
      }
    }

    return { ...row, days, dayRange, dates }
  })
}

/** @param {{ countryId?: string, countryName: string, planRole?: string, days: Array<{ day: string, date?: string, distance?: string, type: string }> }[]} sections */
export function summarizeMainPlan(sections) {
  const mainByDay = collectDaysByCountry(sections, isMainTimelineSection)
  const dayNums = [...mainByDay.keys()].sort((a, b) => a - b)
  const totalDays = dayNums.length > 0 ? dayNums[dayNums.length - 1] - dayNums[0] + 1 : 0

  const spanAll = calendarSpan(mainByDay, dayNums)
  const tripDateRange = spanAll
    ? `${fmtLongDate(spanAll.first)} — ${fmtLongDate(spanAll.last)}`
    : ''

  /** @type {Record<string, number>} */
  const byType = {}
  let distLow = 0
  let distHigh = 0
  /** @type {Record<string, [number, number]>} */
  const countryKm = { vietnam: [0, 0], laos: [0, 0], thailand: [0, 0], malaysia: [0, 0], singapore: [0, 0] }

  let rideBorderKmLow = 0
  let rideBorderKmHigh = 0
  let rideBorderWithKm = 0

  for (const [n, d] of mainByDay) {
    byType[d.type] = (byType[d.type] ?? 0) + 1
    const p = parsePlannedDistance(d.distance)
    if (p) {
      distLow += p.low
      distHigh += p.high
      const ck = d.countryKey
      if (countryKm[ck]) {
        countryKm[ck][0] += p.low
        countryKm[ck][1] += p.high
      }
    }
    if ((d.type === 'ride' || d.type === 'border') && p) {
      rideBorderKmLow += p.low
      rideBorderKmHigh += p.high
      rideBorderWithKm += 1
    }
  }

  const ride = byType.ride ?? 0
  const border = byType.border ?? 0
  const rest = byType.rest ?? 0
  const transfer = byType.transfer ?? 0
  const flex = byType.flex ?? 0

  const avgLow =
    rideBorderWithKm > 0 ? Math.round(rideBorderKmLow / rideBorderWithKm / 5) * 5 : 0
  const avgHigh =
    rideBorderWithKm > 0 ? Math.round(rideBorderKmHigh / rideBorderWithKm / 5) * 5 : 0

  const vn = countryKm.vietnam ?? [0, 0]
  const th = countryKm.thailand ?? [0, 0]
  const my = countryKm.malaysia ?? [0, 0]
  const la = countryKm.laos ?? [0, 0]

  return {
    totalDays,
    dayRange: dayNums.length ? `D${dayNums[0]}–D${dayNums[dayNums.length - 1]}` : '',
    tripDateRange,
    totalDistance: fmtRange(distLow, distHigh),
    totalDistanceKm: [distLow, distHigh],
    ridingDays: `${ride + border} 天`,
    ridingDaysDetail: `${ride} 骑 + ${border} 跨境`,
    restAndTransferDays: `${rest + transfer + flex} 天`,
    restAndTransferDetail: `${rest} 休 · ${transfer} 转场 · ${flex} 浮动`,
    distanceHint: `越南 ${fmtRange(vn[0], vn[1])}；老 ${fmtRange(la[0], la[1])}；泰 ${fmtRange(th[0], th[1])}；马 ${fmtRange(my[0], my[1])}`,
    ridingHint:
      rideBorderWithKm > 0 ? `日均约 ${avgLow}–${avgHigh} km（表内估算）` : '日均以 GPX 为准',
    byType,
    countryKm
  }
}