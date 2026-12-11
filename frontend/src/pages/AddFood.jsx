import { useState } from 'react'
import { api } from '../services/api'

const numbers = [
  'servingSize',
  'calories',
  'protein',
  'carbs',
  'fiber',
  'sugar',
  'fats',
  'saturatedFat',
  'cholesterol',
  'sodium',
  'potassium',
  'vitaminC',
  'calcium',
  'iron'
]
export default function AddFood() {
  const [status, setStatus] = useState({})
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    const form = e.target
    const food = Object.fromEntries(new FormData(form))
    numbers.forEach((key) => (food[key] = Number(food[key])))
    setBusy(true)
    setStatus({})
    try {
      const data = await api('/addnew', food)
      setStatus({ type: 'success', text: data.message })
      form.reset()
    } catch (err) {
      setStatus({ type: 'error', text: err.message })
    }
    setBusy(false)
  }

  return (
    <>
      <h1>Add Food</h1>
      <form className="card form-grid" onSubmit={submit}>
        <label>name<input name="name" required minLength="3" /></label>
        <label>image URL<input name="image" type="url" required /></label>
        <label>category<select name="category"><option>Fruits</option><option>Indian Dishes</option><option>Grains</option></select></label>
        <label>foodType<select name="foodType"><option>Vegetarian</option><option>Non-Vegetarian</option></select></label>
        <label>servingUnit<input name="servingUnit" defaultValue="g" required /></label>
        {numbers.map((key) => (
  <label key={key}>
    {key}
    <input
      name={key}
      type="number"
      step="any"
      min={key === 'servingSize' ? 1 : 0}
      required
    />
  </label>
))}
        <button disabled={busy}>{busy ? 'Saving…' : 'Add food'}</button>
        <p role="status" className={status.type}>{status.text}</p>
      </form>
    </>
  )
}
