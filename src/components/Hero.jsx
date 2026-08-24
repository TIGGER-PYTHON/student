import { formatBangkokDateThai } from '../utils/time.js'
import { BELL_SCHEDULES } from '../data/schedule.js'

const pad2 = (n) => String(n).padStart(2, '0')
// Period 1 starts at the same time (08:30) on every day type, so any schedule works here.
const FIRST_PERIOD_START = BELL_SCHEDULES.mtf[0]?.start ?? '08:30'

function StatusPill({ status, currentSubject, nextSubject }) {
  let emoji = '🔔'
  let title = ''
  let subtitle = ''

  switch (status.kind) {
    case 'weekend':
      emoji = '🌴'
      title = 'วันหยุดสุดสัปดาห์ ไม่มีเรียน'
      subtitle = 'พักผ่อนเต็มที่ แล้วเจอกันวันจันทร์'
      break
    case 'before':
      emoji = '🌅'
      title = 'ยังไม่เข้าเรียน'
      subtitle = `เริ่มคาบแรกเวลา ${FIRST_PERIOD_START} น. (อีก ${status.minutesToStart} นาที)`
      break
    case 'after':
      emoji = '🏁'
      title = 'เลิกเรียนแล้ว'
      subtitle = 'เก็บแรงไว้ออกกำลังกาย แล้วพักผ่อนให้พอครับ'
      break
    case 'break':
      emoji = '☕'
      title = status.label
      subtitle = status.next
        ? `อีก ${status.minutesLeft} นาที เข้าคาบที่ ${status.next.period}${nextSubject ? ` · ${nextSubject}` : ''}`
        : `อีก ${status.minutesLeft} นาที`
      break
    case 'class':
      emoji = '🔔'
      title = `คาบที่ ${status.period}${currentSubject ? ` · ${currentSubject}` : ''}`
      subtitle = status.next
        ? status.next.kind === 'break'
          ? `อีก ${status.minutesLeft} นาที ถึง${status.next.label}`
          : `อีก ${status.minutesLeft} นาที ถึงคาบที่ ${status.next.period}${nextSubject ? ` · ${nextSubject}` : ''}`
        : `อีก ${status.minutesLeft} นาที`
      break
    default:
      title = 'กำลังโหลดตาราง...'
  }

  return (
    <div className="status-pill">
      <span className="status-pill__emoji" aria-hidden="true">{emoji}</span>
      <div className="status-pill__text">
        <p className="status-pill__title">{title}</p>
        {subtitle && <p className="status-pill__subtitle">{subtitle}</p>}
      </div>
    </div>
  )
}

export default function Hero({ now, bkk, status, currentSubject, nextSubject }) {
  const timeStr = `${pad2(bkk.hour)}:${pad2(bkk.minute)}:${pad2(bkk.second)}`

  return (
    <header className="hero">
      <div className="hero__chalk-dust" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="hero__card">
        <p className="hero__eyebrow">{formatBangkokDateThai(now)}</p>
        <div className="hero__clock" aria-live="off">
          {timeStr}
        </div>
        <StatusPill status={status} currentSubject={currentSubject} nextSubject={nextSubject} />
      </div>
    </header>
  )
}
