
import { useState } from 'react'
import { api, getUser } from '../services/api'

export default function FoodCard({ food }) {
  const [grams, setGrams] = useState(food.servingSize)
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const [broken, setBroken] = useState(false)

  const { name, image, servingSize, servingUnit } = food

  async function track(e) {
    e.preventDefault()
    setSaving(true)
    setMessage('')

    try {
      const user = getUser()

      if (!user || !user._id) {
        throw new Error('Please login again to track food.')
      }

      await api('/add', {
        userId: user._id,
        foodId: food._id,
        quantity: Number(grams)
      })

      setMessage('Food tracked ✓')
    } catch (err) {
      setMessage(err.message)
    }

    setSaving(false)
  }

  return (
    <article className="card food">
      {image && !broken
        ? <img src={image} alt={name} onError={() => setBroken(true)} />
        : <div className="no-image">{name?.[0]}</div>}

      <h3>{name}</h3>

      <small>
        {food.category}, {food.foodType}. Per {servingSize} {servingUnit}
      </small>

      <dl>
        <div><dt>Calories</dt><dd>{food.calories} kcal</dd></div>
        <div><dt>Protein</dt><dd>{food.protein} g</dd></div>
        <div><dt>Carbs</dt><dd>{food.carbs} g</dd></div>
        <div><dt>Fiber</dt><dd>{food.fiber} g</dd></div>
      </dl>

      <details>
        <summary>More nutrients</summary>
        <dl>
          <div><dt>Sugar</dt><dd>{food.sugar} g</dd></div>
          <div><dt>Saturated fat</dt><dd>{food.saturatedFats} g</dd></div>
          <div><dt>Cholesterol</dt><dd>{food.cholestrol} mg</dd></div>
          <div><dt>Sodium</dt><dd>{food.sodium} mg</dd></div>
          <div><dt>Potassium</dt><dd>{food.potassium} mg</dd></div>
          <div><dt>Vitamin C</dt><dd>{food.vitaminC} mg</dd></div>
          <div><dt>Calcium</dt><dd>{food.calcium} mg</dd></div>
          <div><dt>Iron</dt><dd>{food.iron} mg</dd></div>
        </dl>
      </details>

      <form onSubmit={track}>
        <input
          type="number"
          min="1"
          required
          aria-label={`Quantity in ${servingUnit}`}
          value={grams}
          onChange={(e) => setGrams(e.target.value)}
        />

        <span>{servingUnit}</span>

        <button disabled={saving}>
          {saving ? 'Saving...' : 'Track Food'}
        </button>
      </form>

      <p role="status">{message}</p>
    </article>
  )
}
