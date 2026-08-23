import { useEffect, useState } from 'react'
import { useClock } from './hooks/useClock.js'
import { getBangkokParts, getScheduleStatus, DAY_MAP } from './utils/time.js'
import { SCHEDULE } from './data/schedule.js'
import Header from './components/Header.jsx'
import ScheduleSection from './components/ScheduleSection.jsx'
import WorkoutSection from './components/WorkoutSection.jsx'
import MealsSection from './components/MealsSection.jsx'
import Footer from './components/Footer.jsx'

const SECTIONS = [
  { id: 'schedule', label: 'ตารางเรียน' },
  { id: 'workout', label: 'ออกกำลังกาย' },
  { id: 'meals', label: 'อาหารแนะนำ' },
]

export default function App() {
  const now = useClock(1000)
  const bkk = getBangkokParts(now)
  const status = getScheduleStatus(bkk)
  const todayKey = DAY_MAP[bkk.weekdayShort]

  const currentSubject = status.kind === 'class' ? SCHEDULE[todayKey]?.[status.period - 1] : null
  const nextSubject =
    status.next && status.next.kind === 'class' ? SCHEDULE[todayKey]?.[status.next.period - 1] : null

  const [activeSection, setActiveSection] = useState('schedule')

  useEffect(() => {
    const observers = []
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(id)
          })
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="app">
      <Header
        now={now}
        bkk={bkk}
        status={status}
        currentSubject={currentSubject}
        nextSubject={nextSubject}
        sections={SECTIONS}
        activeSection={activeSection}
        onNavClick={scrollTo}
      />
      <main>
        <ScheduleSection bkk={bkk} status={status} />
        <WorkoutSection bkk={bkk} />
        <MealsSection bkk={bkk} />
      </main>
      <Footer />
    </div>
  )
}
