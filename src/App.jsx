import { useClock } from './hooks/useClock.js'
import { useHashRoute } from './hooks/useHashRoute.js'
import { getBangkokParts, getScheduleStatus, DAY_MAP } from './utils/time.js'
import { SCHEDULE } from './data/schedule.js'
import TopNav from './components/TopNav.jsx'
import SchedulePage from './pages/SchedulePage.jsx'
import HealthPage from './pages/HealthPage.jsx'
import StudyPage from './pages/StudyPage.jsx'
import Footer from './components/Footer.jsx'

const PAGES = [
  { id: 'schedule', label: 'ตารางเรียน' },
  { id: 'health', label: 'สุขภาพ' },
  { id: 'study', label: 'อ่านหนังสือ' },
]

export default function App() {
  const now = useClock(1000)
  const bkk = getBangkokParts(now)
  const status = getScheduleStatus(bkk)
  const todayKey = DAY_MAP[bkk.weekdayShort]

  const currentSubject = status.kind === 'class' ? SCHEDULE[todayKey]?.[status.period - 1] : null
  const nextSubject =
    status.next && status.next.kind === 'class' ? SCHEDULE[todayKey]?.[status.next.period - 1] : null

  const [route, navigate] = useHashRoute(
    PAGES.map((p) => p.id),
    'schedule'
  )

  return (
    <div className="app">
      <TopNav bkk={bkk} pages={PAGES} activePage={route} onNavigate={navigate} />
      <main>
        <div className="page" hidden={route !== 'schedule'}>
          <SchedulePage
            now={now}
            bkk={bkk}
            status={status}
            currentSubject={currentSubject}
            nextSubject={nextSubject}
          />
        </div>
        <div className="page" hidden={route !== 'health'}>
          <HealthPage bkk={bkk} />
        </div>
        <div className="page" hidden={route !== 'study'}>
          <StudyPage bkk={bkk} />
        </div>
      </main>
      <Footer />
    </div>
  )
}
