import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getUser } from '../services/api'
import useApi from '../services/useApi'
import { amount, total, today } from '../services/nutrition'

// Shared by Dashboard and My Tracking
export default function TrackList({ title, summary }) {
  const [date, setDate] = useState(today())
  const { data = [], loading, error } = useApi(`/mytrack/${getUser()._id}/${date}`)

  // First-time hint: this route returns one entry, or nothing
  const first = useApi(`/mytrack/${getUser()._id}`)

  return (
    <>
      <header className="top">
        <h1>{title}</h1>
        <input type="date" aria-label="Date" value={date} onChange={(e) => setDate(e.target.value || today())} />
      </header>
      {summary && !first.loading && !first.error && !first.data?._id && <p className="card">Welcome! Track your first food to see your summary.</p>}
      {error && <p className="error">{error}</p>}
      {loading && <p>Loading…</p>}

      {summary && !loading && !error && (
        <section className="stats">
          <div className="main-stat"><b>{total(data, 'calories')}</b>kcal eaten</div>
          <div><b>{total(data, 'protein')} g</b>Protein</div>
          <div><b>{total(data, 'carbs')} g</b>Carbohydrates</div>
          <div><b>{data.length}</b>Foods tracked</div>
        </section>
      )}

      {!loading && !error && data.length === 0 && (
        <p className="card">Nothing tracked on this date. <Link to="/foods">Add a food</Link></p>
      )}

      {data.length > 0 && (
        <div className="card scroll">
          <table>
            <thead><tr><th>Food</th><th>Quantity</th><th>Calories</th><th>Protein</th><th>Carbs</th><th>Date</th></tr></thead>
            <tbody>
              {data.map((e) => (
                <tr key={e._id}>
                  <td>{e.foodId?.name ?? 'Deleted food'}</td>
                  <td>{e.quantity} {e.foodId?.servingUnit}</td>
                  <td>{Math.round(amount(e, 'calories'))} kcal</td>
                  <td>{amount(e, 'protein').toFixed(1)} g</td>
                  <td>{amount(e, 'carbs').toFixed(1)} g</td>
                  <td>{date.split('-').reverse().join('/')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
