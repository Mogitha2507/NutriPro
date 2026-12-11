import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { user } = useAuth()
  return (
    <>
      <section className="hero">
        <h1>Know what you eat, every day.</h1>
        <p>Log your food and see your calories, protein and carbohydrates add up.</p>
        <Link to={user ? '/dashboard' : '/register'} className="button">{user ? 'Open Dashboard' : 'Get started'}</Link>
      </section>
      <div className="grid">
        <div className="card"><h3>Food Library</h3><p>Search foods and compare their nutrients.</p></div>
        <div className="card"><h3>Daily Tracking</h3><p>Record how much you ate in one click.</p></div>
        <div className="card"><h3>Summary</h3><p>Review your totals for any date.</p></div>
      </div>
    </>
  )
}
