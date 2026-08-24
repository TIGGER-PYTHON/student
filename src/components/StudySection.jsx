import { useEffect, useRef, useState } from 'react'
import { WEEKDAY_ORDER, WEEKDAY_SHORT_TH } from '../data/workout.js'
import { STUDY_PLAN } from '../data/studyPlan.js'
import { usePersistentState } from '../hooks/usePersistentState.js'
import { playCompletionChime } from '../utils/sound.js'
import { todayDateKey } from '../utils/time.js'

const PRESETS_MIN = [25, 45, 60]
const DEFAULT_MIN = 25
const SIZE = 220
const STROKE = 12
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const pad2 = (n) => String(n).padStart(2, '0')

function DayChip({ weekday, subject, isToday }) {
  return (
    <div className={`study-chip${isToday ? ' is-today' : ''}${subject ? '' : ' is-rest'}`}>
      <span className="study-chip__day">{WEEKDAY_SHORT_TH[weekday]}</span>
      <span className="study-chip__subject">{subject || 'พัก'}</span>
      {isToday && <span className="study-chip__today-tag">วันนี้</span>}
    </div>
  )
}

export default function StudySection({ bkk }) {
  const dateKey = todayDateKey(bkk)
  const todaySubject = STUDY_PLAN[bkk.weekdayShort]

  const [durationMin, setDurationMin] = useState(DEFAULT_MIN)
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_MIN * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [justFinished, setJustFinished] = useState(false)
  const [sessions, setSessions] = usePersistentState('m52-study-sessions', {})
  const originalTitleRef = useRef(typeof document !== 'undefined' ? document.title : '')

  // Tick every second while running.
  useEffect(() => {
    if (!isRunning) return
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1))
    }, 1000)
    return () => clearInterval(id)
  }, [isRunning])

  // Fire completion exactly once when the countdown reaches zero.
  useEffect(() => {
    if (!isRunning || secondsLeft !== 0) return
    setIsRunning(false)
    setJustFinished(true)
    playCompletionChime()
    setSessions((prev) => ({ ...prev, [dateKey]: (prev[dateKey] || 0) + 1 }))
    const t = setTimeout(() => setJustFinished(false), 4500)
    return () => clearTimeout(t)
  }, [secondsLeft, isRunning, dateKey, setSessions])

  // Reflect the countdown in the browser tab title so it's visible even when not looking at this tab.
  useEffect(() => {
    if (isRunning) {
      document.title = `⏳ ${pad2(Math.floor(secondsLeft / 60))}:${pad2(secondsLeft % 60)} · กำลังอ่านหนังสือ`
    } else {
      document.title = originalTitleRef.current
    }
  }, [isRunning, secondsLeft])
  useEffect(() => () => { document.title = originalTitleRef.current }, [])

  const applyDuration = (min) => {
    if (isRunning) return
    const clamped = Math.max(1, Math.min(180, min))
    setDurationMin(clamped)
    setSecondsLeft(clamped * 60)
    setJustFinished(false)
  }

  const toggleStart = () => {
    if (secondsLeft === 0) setSecondsLeft(durationMin * 60)
    setJustFinished(false)
    setIsRunning((r) => !r)
  }

  const reset = () => {
    setIsRunning(false)
    setJustFinished(false)
    setSecondsLeft(durationMin * 60)
  }

  const totalSeconds = durationMin * 60
  const progress = totalSeconds > 0 ? (totalSeconds - secondsLeft) / totalSeconds : 0
  const dashOffset = CIRCUMFERENCE * (1 - progress)
  const mm = pad2(Math.floor(secondsLeft / 60))
  const ss = pad2(secondsLeft % 60)
  const todaySessions = sessions[dateKey] || 0

  let statusText = 'พร้อมเริ่ม'
  if (justFinished) statusText = '🎉 ครบเวลาแล้ว!'
  else if (isRunning) statusText = 'กำลังอ่าน...'
  else if (secondsLeft !== totalSeconds) statusText = 'หยุดพักไว้'

  return (
    <section id="study" className="section section--study">
      <div className="section__head">
        <p className="section__eyebrow section__eyebrow--coral">โฟกัสแน่น ไม่ฟุ้งซ่าน</p>
        <h2 className="section__title">ตารางอ่านหนังสือ</h2>
        <p className="section__lead">สลับวิชาไปตามวันในสัปดาห์ ตั้งเวลาแล้วโฟกัสไปเลย ครบเวลาจะมีเสียงแจ้งเตือนให้เอง</p>
      </div>

      <div className="study-chip-row">
        {WEEKDAY_ORDER.map((wd) => (
          <DayChip key={wd} weekday={wd} subject={STUDY_PLAN[wd]} isToday={wd === bkk.weekdayShort} />
        ))}
      </div>

      <div className="timer-card">
        <p className="timer-card__focus">
          {todaySubject ? (
            <>
              โฟกัสวันนี้: <strong>{todaySubject}</strong>
            </>
          ) : (
            'วันนี้พัก — จะอ่านเพิ่มก็ได้ตามใจนะครับ'
          )}
        </p>

        <div className="timer-ring-wrap">
          <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className="timer-ring" role="img" aria-label={`เหลือเวลา ${mm} นาที ${ss} วินาที`}>
            <circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} className="timer-ring__track" strokeWidth={STROKE} fill="none" />
            <circle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS}
              className="timer-ring__progress"
              strokeWidth={STROKE}
              fill="none"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
            />
          </svg>
          <div className="timer-ring__center">
            <span className="timer-ring__time">
              {mm}:{ss}
            </span>
            <span className="timer-ring__status">{statusText}</span>
          </div>
        </div>

        <div className="timer-presets">
          {PRESETS_MIN.map((min) => (
            <button
              key={min}
              type="button"
              className={`preset-btn${durationMin === min ? ' is-active' : ''}`}
              onClick={() => applyDuration(min)}
              disabled={isRunning}
            >
              {min} นาที
            </button>
          ))}
          <label className="preset-custom">
            <input
              type="number"
              min={1}
              max={180}
              value={durationMin}
              disabled={isRunning}
              onChange={(e) => applyDuration(Number(e.target.value) || 1)}
            />
            <span>นาที (กำหนดเอง)</span>
          </label>
        </div>

        <div className="timer-controls">
          <button type="button" className="timer-btn timer-btn--primary" onClick={toggleStart}>
            {isRunning ? '⏸ หยุดชั่วคราว' : secondsLeft === 0 ? '↻ เริ่มใหม่' : '▶ เริ่มอ่าน'}
          </button>
          <button type="button" className="timer-btn" onClick={reset}>
            รีเซ็ต
          </button>
        </div>

        <p className="timer-sessions">วันนี้อ่านครบแล้ว {todaySessions} รอบ 🔥</p>
      </div>
    </section>
  )
}
