import { WEEKDAY_ORDER, WEEKDAY_TH, WEEKDAY_SHORT_TH, WORKOUT_PLAN, WORKOUT_TIPS } from '../data/workout.js'
import { getWeekDates } from '../utils/time.js'
import { usePersistentState } from '../hooks/usePersistentState.js'

function DayCard({ weekday, dateInfo, plan, isToday, progress, onToggle }) {
  const total = plan.items?.length ?? 0
  const checkedCount = plan.items?.filter((item) => progress[`${dateInfo.dateKey}:${item.id}`]).length ?? 0
  const pct = total ? Math.round((checkedCount / total) * 100) : 0

  return (
    <article className={`workout-card workout-card--${plan.type}${isToday ? ' is-today' : ''}`}>
      <div className="workout-card__head">
        <div>
          <p className="workout-card__day">
            {WEEKDAY_SHORT_TH[weekday]} {dateInfo.dayNum} {dateInfo.monthShort}
            {isToday && <span className="workout-card__today-tag">วันนี้</span>}
          </p>
          <p className="workout-card__title">
            <span aria-hidden="true">{plan.icon}</span> {plan.title}
          </p>
          {plan.subtitle && <p className="workout-card__subtitle">{plan.subtitle}</p>}
        </div>
      </div>

      {plan.type === 'rest' && <p className="workout-card__rest-note">{plan.note}</p>}

      {plan.type !== 'rest' && (
        <>
          {plan.equipment && (
            <div className="workout-card__equipment">
              {plan.equipment.map((eq) => (
                <span key={eq} className="chip">
                  {eq}
                </span>
              ))}
            </div>
          )}
          <ul className="workout-card__list">
            {plan.items.map((item) => {
              const key = `${dateInfo.dateKey}:${item.id}`
              const checked = !!progress[key]
              return (
                <li key={item.id}>
                  <label className={`checkline${checked ? ' is-checked' : ''}`}>
                    <input type="checkbox" checked={checked} onChange={() => onToggle(key)} />
                    <span className="checkline__box" aria-hidden="true" />
                    <span className="checkline__name">{item.name}</span>
                    {item.detail && <span className="checkline__detail">{item.detail}</span>}
                  </label>
                </li>
              )
            })}
          </ul>
          <div className="workout-card__progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            <div className="workout-card__progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <p className="workout-card__progress-label">
            {checkedCount}/{total} เสร็จแล้ว
          </p>
        </>
      )}
    </article>
  )
}

export default function WorkoutSection({ bkk }) {
  const [progress, setProgress] = usePersistentState('m52-workout-progress', {})
  const weekDates = getWeekDates(bkk)
  const dateByKey = Object.fromEntries(weekDates.map((d) => [d.key, d]))

  const toggle = (key) => setProgress((prev) => ({ ...prev, [key]: !prev[key] }))

  const clearAll = () => {
    if (window.confirm('ล้างเช็คลิสต์ออกกำลังกายของสัปดาห์นี้ทั้งหมดใช่ไหม?')) {
      setProgress((prev) => {
        const next = { ...prev }
        weekDates.forEach((d) => {
          Object.keys(next).forEach((k) => {
            if (k.startsWith(`${d.dateKey}:`)) delete next[k]
          })
        })
        return next
      })
    }
  }

  return (
    <section id="workout" className="section section--workout">
      <div className="section__head">
        <p className="section__eyebrow section__eyebrow--blue">เน้นโฟกัสฟอร์ม / เซ็ตละ 20 ครั้ง</p>
        <h2 className="section__title">ตารางออกกำลังกายประจำสัปดาห์</h2>
        <button type="button" className="text-btn" onClick={clearAll}>
          ล้างเช็คลิสต์สัปดาห์นี้
        </button>
      </div>

      <div className="workout-grid">
        {WEEKDAY_ORDER.map((weekday) => (
          <DayCard
            key={weekday}
            weekday={weekday}
            dateInfo={dateByKey[weekday]}
            plan={WORKOUT_PLAN[weekday]}
            isToday={weekday === bkk.weekdayShort}
            progress={progress}
            onToggle={toggle}
          />
        ))}
      </div>

      <div className="tip-card">
        <p className="tip-card__head">💡 เคล็ดลับก่อนออกกำลังกาย</p>
        <ul>
          {WORKOUT_TIPS.map((tip) => (
            <li key={tip.title}>
              <span aria-hidden="true">{tip.icon}</span> <strong>{tip.title}:</strong> {tip.body}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
