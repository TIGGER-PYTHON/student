import { DAY_ORDER, PERIOD_TIMES, SCHEDULE } from '../data/schedule.js'
import { DAY_MAP } from '../utils/time.js'

function buildRowCells(periods) {
  const cells = []
  let i = 0
  while (i < periods.length) {
    let span = 1
    while (i + span < periods.length && periods[i + span] === periods[i]) span++
    cells.push({ value: periods[i], span, startPeriod: i + 1, endPeriod: i + span })
    i += span
  }
  return cells
}

export default function ScheduleSection({ bkk, status }) {
  const todayKey = DAY_MAP[bkk.weekdayShort]

  return (
    <section id="schedule" className="section section--schedule">
      <div className="section__head">
        <p className="section__eyebrow section__eyebrow--yellow">ภาคเรียนที่ 1 · ปีการศึกษา 2569</p>
        <h2 className="section__title">ตารางเรียน ม.5/2</h2>
        <p className="section__lead">
          เริ่มคาบแรก {PERIOD_TIMES[0].start} น. · คาบละ 45 นาที · พัก 20 นาทีหลังคาบ 2 · พักเที่ยง 45 นาทีหลังคาบ 4 · พัก 10
          นาทีหลังคาบ 6
        </p>
      </div>

      <div className="table-scroll">
        <table className="timetable">
          <thead>
            <tr>
              <th className="timetable__corner">วัน / คาบ</th>
              {PERIOD_TIMES.map((p) => (
                <th key={p.period} className="timetable__period-head">
                  <span className="timetable__period-num">คาบ {p.period}</span>
                  <span className="timetable__period-time">
                    {p.start}-{p.end}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DAY_ORDER.map((day) => {
              const isToday = day === todayKey
              const cells = buildRowCells(SCHEDULE[day])
              return (
                <tr key={day} className={isToday ? 'is-today' : ''}>
                  <th scope="row" className="timetable__day">
                    {day}
                    {isToday && <span className="timetable__today-tag">วันนี้</span>}
                  </th>
                  {cells.map((cell) => {
                    const isCurrent =
                      isToday &&
                      status.kind === 'class' &&
                      status.period >= cell.startPeriod &&
                      status.period <= cell.endPeriod
                    const isFree = cell.value == null
                    return (
                      <td
                        key={cell.startPeriod}
                        colSpan={cell.span}
                        className={`timetable__cell${isFree ? ' is-free' : ''}${isCurrent ? ' is-current' : ''}`}
                      >
                        {isFree ? 'ว่าง' : cell.value}
                        {isCurrent && <span className="timetable__now-dot">ตอนนี้</span>}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="section__caption">แถบไฮไลต์สีเหลือง = คาบเรียนที่กำลังดำเนินอยู่ตอนนี้</p>
    </section>
  )
}
