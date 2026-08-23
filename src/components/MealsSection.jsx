import { MEALS } from '../data/meals.js'
import { usePersistentState } from '../hooks/usePersistentState.js'
import { todayDateKey } from '../utils/time.js'

export default function MealsSection({ bkk }) {
  const dateKey = todayDateKey(bkk)
  const [eaten, setEaten] = usePersistentState('m52-meals-eaten', {})
  const [lunchChoice, setLunchChoice] = usePersistentState('m52-lunch-choice', {})

  const toggleEaten = (mealKey) => {
    const k = `${dateKey}:${mealKey}`
    setEaten((prev) => ({ ...prev, [k]: !prev[k] }))
  }

  const chooseLunch = (idx) => {
    setLunchChoice((prev) => ({ ...prev, [dateKey]: prev[dateKey] === idx ? null : idx }))
  }

  const isEaten = (mealKey) => !!eaten[`${dateKey}:${mealKey}`]
  const selectedLunch = lunchChoice[dateKey]

  return (
    <section id="meals" className="section section--meals">
      <div className="section__head">
        <p className="section__eyebrow section__eyebrow--pink">พลังงานดี ฟอร์มดี</p>
        <h2 className="section__title">เมนูอาหารแนะนำวันนี้</h2>
        <p className="section__lead">แตะ “ทานแล้ว” เพื่อติ๊กมื้อที่ทานไปวันนี้ — ข้อมูลนี้เป็นแนวทางส่วนตัว ไม่ใช่คำแนะนำทางการแพทย์</p>
      </div>

      <div className="meal-grid">
        <article className="meal-card">
          <header className="meal-card__head">
            <span className="meal-card__icon" aria-hidden="true">
              {MEALS.morning.icon}
            </span>
            <div>
              <p className="meal-card__label">{MEALS.morning.label}</p>
              <p className="meal-card__tagline">{MEALS.morning.tagline}</p>
            </div>
          </header>
          <p className="meal-card__menu">{MEALS.morning.menu}</p>
          <p className="meal-card__note">{MEALS.morning.note}</p>
          <button
            type="button"
            className={`eaten-btn${isEaten('morning') ? ' is-active' : ''}`}
            onClick={() => toggleEaten('morning')}
          >
            {isEaten('morning') ? '✓ ทานแล้ว' : 'ทานแล้ว?'}
          </button>
        </article>

        <article className="meal-card">
          <header className="meal-card__head">
            <span className="meal-card__icon" aria-hidden="true">
              {MEALS.lunch.icon}
            </span>
            <div>
              <p className="meal-card__label">{MEALS.lunch.label}</p>
              <p className="meal-card__tagline">{MEALS.lunch.tagline}</p>
            </div>
          </header>
          <ol className="meal-card__options">
            {MEALS.lunch.options.map((opt, idx) => (
              <li key={idx}>
                <button
                  type="button"
                  className={`option-btn${selectedLunch === idx ? ' is-active' : ''}`}
                  onClick={() => chooseLunch(idx)}
                >
                  <span className="option-btn__num">{idx + 1}</span>
                  <span>{opt}</span>
                </button>
              </li>
            ))}
          </ol>
        </article>

        <article className="meal-card">
          <header className="meal-card__head">
            <span className="meal-card__icon" aria-hidden="true">
              {MEALS.dinner.icon}
            </span>
            <div>
              <p className="meal-card__label">{MEALS.dinner.label}</p>
              <p className="meal-card__tagline">{MEALS.dinner.tagline}</p>
            </div>
          </header>
          <dl className="meal-card__rows">
            {MEALS.dinner.rows.map((row) => (
              <div key={row.label} className="meal-card__row">
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className="meal-card__example">
            <strong>ตัวอย่างการจัดจาน:</strong> {MEALS.dinner.example}
          </p>
          <button
            type="button"
            className={`eaten-btn${isEaten('dinner') ? ' is-active' : ''}`}
            onClick={() => toggleEaten('dinner')}
          >
            {isEaten('dinner') ? '✓ ทานแล้ว' : 'ทานแล้ว?'}
          </button>
        </article>
      </div>
    </section>
  )
}
