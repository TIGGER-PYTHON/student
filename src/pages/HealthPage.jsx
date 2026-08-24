import WorkoutSection from '../components/WorkoutSection.jsx'
import MealsSection from '../components/MealsSection.jsx'

export default function HealthPage({ bkk }) {
  return (
    <>
      <WorkoutSection bkk={bkk} />
      <MealsSection bkk={bkk} />
    </>
  )
}
