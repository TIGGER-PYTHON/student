import Hero from '../components/Hero.jsx'
import ScheduleSection from '../components/ScheduleSection.jsx'

export default function SchedulePage({ now, bkk, status, currentSubject, nextSubject }) {
  return (
    <>
      <Hero now={now} bkk={bkk} status={status} currentSubject={currentSubject} nextSubject={nextSubject} />
      <ScheduleSection bkk={bkk} status={status} />
    </>
  )
}
