import { useState } from 'react'
import Button from '../ui/button.jsx'

function Count() {
  const [count, setCount] = useState(0)

  return (
    <section className="counter-card">
      <h1>Counter</h1>
      <p className="counter-card__value" aria-live="polite">
        Count: {count}
      </p>
      <div className="counter-card__actions">
        <Button onClick={() => setCount((current) => current + 1)}>
          Increase
        </Button>
        <Button onClick={() => setCount(0)}>Reset</Button>
      </div>
    </section>
  )
}

export default Count
