import { useEffect, useState } from 'react'
import useApi from '../services/useApi'
import FoodCard from '../components/FoodCard'

export default function Foods() {
  const [search, setSearch] = useState('')
  const [term, setTerm] = useState('')

  // Wait until typing stops before searching on the server
  useEffect(() => {
    const timer = setTimeout(() => setTerm(search.trim()), 300)
    return () => clearTimeout(timer)
  }, [search])

  // The backend searches with a regular expression, so escape special characters
  const safe = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const { data = [], loading, error } = useApi(term ? `/foods/${encodeURIComponent(safe)}` : '/foods')
  const [category, setCategory] = useState('')
  const list = data.filter((f) => !category || f.category === category)

  return (
    <>
      <header className="top">
        <h1>Food Library</h1>
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          <option>Fruits</option>
          <option>Indian Dishes</option>
          <option>Grains</option>
        </select>
        <input placeholder="Search food" value={search} onChange={(e) => setSearch(e.target.value)} />
      </header>
      {loading && <p>Loading…</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && list.length === 0 && <p className="card">No foods found.</p>}
      <div className="grid">{list.map((f) => <FoodCard key={f._id} food={f} />)}</div>
    </>
  )
}
