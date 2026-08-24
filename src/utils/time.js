import { BELL_SCHEDULES, DAY_TO_BELL_KEY } from '../data/schedule.js'

export const TIMEZONE = 'Asia/Bangkok'

export const DAY_MAP = {
  Mon: 'จันทร์',
  Tue: 'อังคาร',
  Wed: 'พุธ',
  Thu: 'พฤหัส',
  Fri: 'ศุกร์',
  Sat: 'เสาร์',
  Sun: 'อาทิตย์',
}

const SCHOOL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const WEEKDAY_ORDER_INTERNAL = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const THAI_MONTHS_SHORT = [
  'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
  'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.',
]

const pad2 = (n) => String(n).padStart(2, '0')

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

/** Extract Bangkok-local date/time fields from any JS Date, regardless of the device's own timezone. */
export function getBangkokParts(date = new Date()) {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: TIMEZONE,
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    weekday: 'short',
  })
  const parts = {}
  fmt.formatToParts(date).forEach((p) => {
    parts[p.type] = p.value
  })
  let hour = parseInt(parts.hour, 10)
  if (hour === 24) hour = 0
  const minute = parseInt(parts.minute, 10)
  return {
    year: parseInt(parts.year, 10),
    month: parseInt(parts.month, 10),
    day: parseInt(parts.day, 10),
    hour,
    minute,
    second: parseInt(parts.second, 10),
    weekdayShort: parts.weekday, // "Mon".."Sun"
    minutesSinceMidnight: hour * 60 + minute,
  }
}

export function formatBangkokClock(date = new Date()) {
  const p = getBangkokParts(date)
  return `${pad2(p.hour)}:${pad2(p.minute)}:${pad2(p.second)}`
}

export function formatBangkokDateThai(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('th-TH-u-ca-buddhist', {
      timeZone: TIMEZONE,
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date)
  } catch {
    const p = getBangkokParts(date)
    return `${p.day}/${p.month}/${p.year + 543}`
  }
}

// Build the full daily timeline for one bell schedule: classes plus the breaks
// that fall in the gaps between periods. Break length varies (10-45 min); we
// label anything 40+ minutes as lunch and anything shorter as a short break.
function buildSegments(periods) {
  const segs = []
  periods.forEach((p, idx) => {
    segs.push({ type: 'class', period: p.period, start: toMinutes(p.start), end: toMinutes(p.end) })
    const nextP = periods[idx + 1]
    if (nextP) {
      const end = toMinutes(p.end)
      const nextStart = toMinutes(nextP.start)
      if (nextStart > end) {
        segs.push({
          type: 'break',
          label: nextStart - end >= 40 ? 'พักเที่ยง' : 'พักเบรก',
          start: end,
          end: nextStart,
        })
      }
    }
  })
  return segs
}

export const SEGMENTS_BY_DAY = Object.fromEntries(
  Object.entries(BELL_SCHEDULES).map(([key, periods]) => [key, buildSegments(periods)])
)

function getSegmentsForWeekday(weekdayShort) {
  const bellKey = DAY_TO_BELL_KEY[DAY_MAP[weekdayShort]]
  return SEGMENTS_BY_DAY[bellKey] || []
}

/**
 * Figure out what's happening right now on the school bell schedule.
 * Returns a discriminated-union-ish object keyed by `kind`:
 *   'weekend' | 'before' | 'after' | 'class' | 'break'
 */
export function getScheduleStatus(bkk) {
  if (!SCHOOL_DAYS.includes(bkk.weekdayShort)) {
    return { kind: 'weekend' }
  }
  const segments = getSegmentsForWeekday(bkk.weekdayShort)
  if (!segments.length) {
    return { kind: 'after' }
  }
  const t = bkk.minutesSinceMidnight
  const first = segments[0]
  const last = segments[segments.length - 1]

  if (t < first.start) {
    return { kind: 'before', minutesToStart: first.start - t }
  }
  if (t >= last.end) {
    return { kind: 'after' }
  }
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i]
    if (t >= seg.start && t < seg.end) {
      const next = segments[i + 1]
      return {
        kind: seg.type,
        period: seg.period,
        label: seg.label,
        minutesLeft: seg.end - t,
        next: next
          ? { kind: next.type, period: next.period, label: next.label }
          : null,
      }
    }
  }
  return { kind: 'after' }
}

/** Mon..Sun calendar dates for the current Bangkok week, for the workout planner. */
export function getWeekDates(bkk) {
  const todayIdx = WEEKDAY_ORDER_INTERNAL.indexOf(bkk.weekdayShort)
  const base = new Date(Date.UTC(bkk.year, bkk.month - 1, bkk.day))
  const monday = new Date(base)
  monday.setUTCDate(base.getUTCDate() - todayIdx)

  return WEEKDAY_ORDER_INTERNAL.map((key, i) => {
    const d = new Date(monday)
    d.setUTCDate(monday.getUTCDate() + i)
    const y = d.getUTCFullYear()
    const m = d.getUTCMonth()
    const day = d.getUTCDate()
    return {
      key,
      dateKey: `${y}-${pad2(m + 1)}-${pad2(day)}`,
      dayNum: day,
      monthShort: THAI_MONTHS_SHORT[m],
    }
  })
}

export function todayDateKey(bkk) {
  return `${bkk.year}-${pad2(bkk.month)}-${pad2(bkk.day)}`
}
