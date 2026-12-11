import { useEffect, useState } from 'react'

const LARAVEL_API = import.meta.env.VITE_LARAVEL_API_URL
const NODE_API = import.meta.env.VITE_NODE_API_URL

function App() {
  const [users, setUsers] = useState([])
  const [products, setProducts] = useState([])
  const [errors, setErrors] = useState([])

  useEffect(() => {
    fetch(`${LARAVEL_API}/users`)
      .then((res) => res.json())
      .then(setUsers)
      .catch((err) => setErrors((e) => [...e, 'Laravel API: ' + err.message]))

    fetch(`${NODE_API}/products`)
      .then((res) => res.json())
      .then(setProducts)
      .catch((err) => setErrors((e) => [...e, 'Node API: ' + err.message]))
  }, [])

  return (
    <div style={{ padding: 24, fontFamily: 'sans-serif', textAlign: 'left' }}>
      <h1>Team Project - Microservices</h1>
      {errors.map((e) => (
        <p key={e} style={{ color: 'red' }}>{e}</p>
      ))}

      <h2>Users (Laravel API - cong 8000)</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.name} - {u.email}</li>
        ))}
      </ul>

      <h2>Products (Node.js API - cong 3001)</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>{p.name} - {Number(p.price).toLocaleString('vi-VN')} đ</li>
        ))}
      </ul>
    </div>
  )
}

export default App
