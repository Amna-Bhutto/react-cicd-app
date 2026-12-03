import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <h1>CI/CD Demo App v2</h1>
      <p>Name: Amna Maryam Bhutto | Roll No: 24SP-059-CS</p>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
    </div>
  )
}
