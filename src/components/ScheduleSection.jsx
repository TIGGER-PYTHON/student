import { DAY_ORDER, SCHEDULE, BELL_SCHEDULES, BELL_KEY_LABEL, DAY_TO_BELL_KEY } from '../data/schedule.js'
import { DAY_MAP, SEGMENTS_BY_DAY } from '../utils/time.js'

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

const pad2 = (n) => String(n).padStart(2, '0')
const minutesToHHMM = (total) => `${pad2(Math.floor(total / 60))}:${pad2(total % 60)}`

function BellTimeTable({ bellKey, isToday }) {
  const segments = SEGMENTS_BY_DAY[bellKey]
  return (
    <div className={`bell-table${isToday ? ' is-today' : ''}`}>
      <p className="bell-table__title">
        {BELL_KEY_LABEL[bellKey]}
        {isToday && <span className="bell-table__today-tag">ใช้วันนี้</span>}
      </p>
      <table className="bell-table__grid">
        <tbody>
          {segments.map((seg, i) => (
            <tr key={i} className={seg.type === 'break' ? 'is-break' : ''}>
              <th scope="row">{seg.type === 'break' ? seg.label : `คาบที่ ${seg.period}`}</th>
              <td>
                {minutesToHHMM(seg.start)}–{minutesToHHMM(seg.end)} น.
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function ScheduleSection({ bkk, status }) {
  const todayKey = DAY_MAP[bkk.weekdayShort]
  const todayBellKey = DAY_TO_BELL_KEY[todayKey]

  return (
    <section id="schedule" className="section section--schedule">
      <div className="section__head">
        <p className="section__eyebrow section__eyebrow--yellow">ภาคเรียนที่ 1 · ปีการศึกษา 2569</p>
        <h2 className="section__title">ตารางเรียน ม.5/2</h2>
        <p className="section__lead">
          เวลาคาบเรียนไม่เท่ากันทุกวัน — วันจันทร์/อังคาร/ศุกร์, วันพุธ และวันพฤหัสบดี มีช่วงพักคนละช่วง ดูเวลาละเอียดแต่ละวันได้ด้านล่างตาราง
        </p>
      </div>

      <div className="table-scroll">
        <table className="timetable">
          <thead>
            <tr>
              <th className="timetable__corner">วัน / คาบ</th>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((p) => (
                <th key={p} className="timetable__period-head">
                  <span className="timetable__period-num">คาบ {p}</span>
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

      <div className="bell-tables">
        <p className="section__caption bell-tables__intro">เวลาคาบเรียนละเอียดของแต่ละวัน</p>
        <div className="bell-tables__grid">
          {Object.keys(BELL_SCHEDULES).map((key) => (
            <BellTimeTable key={key} bellKey={key} isToday={key === todayBellKey} />
          ))}
        </div>
      </div>
    </section>
  )
}
