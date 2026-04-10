import { useEffect, useState } from 'react'

function LocalUserList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchLocalUsers = async () => {
      try {
        setLoading(true)
        setError('')

        // Local files inside /public are available from the app root path.
        const response = await fetch('/users.json')
        if (!response.ok) {
          throw new Error('Unable to load local users data.')
        }

        const data = await response.json()
        setUsers(data)
      } catch (fetchError) {
        setError(fetchError.message || 'Something went wrong while loading users.')
      } finally {
        setLoading(false)
      }
    }

    fetchLocalUsers()
  }, [])

  return (
    <section>
      <div className="section-header">
        <h2>Local Users (From users.json)</h2>
        <p>Data fetched from a local JSON file using the Fetch API.</p>
      </div>

      {loading && <p className="status-message">Loading local users...</p>}
      {error && <p className="status-message error">{error}</p>}

      {!loading && !error && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.address}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default LocalUserList