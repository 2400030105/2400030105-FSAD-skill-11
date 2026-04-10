import { useEffect, useState } from 'react'
import axios from 'axios'

function UsersAPI() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true)
        setError('')

        // Axios returns response data in response.data.
        const response = await axios.get('https://jsonplaceholder.typicode.com/users')
        setUsers(response.data)
      } catch (axiosError) {
        setError(axiosError.message || 'Unable to fetch users from API.')
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  return (
    <section>
      <div className="section-header">
        <h2>Users API (Axios)</h2>
        <p>Data fetched from JSONPlaceholder using Axios.</p>
      </div>

      {loading && <p className="status-message">Loading users from API...</p>}
      {error && <p className="status-message error">{error}</p>}

      {!loading && !error && (
        <div className="card-grid">
          {users.map((user) => (
            <article key={user.id} className="data-card">
              <h3>{user.name}</h3>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              <p>
                <strong>Phone:</strong> {user.phone}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default UsersAPI