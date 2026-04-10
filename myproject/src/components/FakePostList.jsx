import { useEffect, useMemo, useState } from 'react'

function FakePostList() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedUserId, setSelectedUserId] = useState('all')

  const loadPosts = async () => {
    try {
      setLoading(true)
      setError('')

      // Fetch fake post data and store only the posts array.
      const response = await fetch('https://dummyjson.com/posts')
      if (!response.ok) {
        throw new Error('Unable to load posts from fake API.')
      }

      const data = await response.json()
      setPosts(data.posts || [])
    } catch (fetchError) {
      setError(fetchError.message || 'Something went wrong while loading posts.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPosts()
  }, [])

  const userIds = useMemo(() => {
    const ids = posts.map((post) => post.userId)
    return [...new Set(ids)].sort((a, b) => a - b)
  }, [posts])

  const filteredPosts = useMemo(() => {
    if (selectedUserId === 'all') {
      return posts
    }

    return posts.filter((post) => String(post.userId) === selectedUserId)
  }, [posts, selectedUserId])

  return (
    <section>
      <div className="section-header">
        <h2>Fake API Posts (Fetch)</h2>
        <p>Posts fetched from DummyJSON using Fetch API.</p>
      </div>

      <div className="control-row">
        <label htmlFor="user-filter">Filter by User ID:</label>
        <select
          id="user-filter"
          value={selectedUserId}
          onChange={(event) => setSelectedUserId(event.target.value)}
        >
          <option value="all">All Users</option>
          {userIds.map((id) => (
            <option key={id} value={String(id)}>
              User {id}
            </option>
          ))}
        </select>
        <button type="button" className="btn" onClick={loadPosts}>
          Refresh Posts
        </button>
      </div>

      {loading && <p className="status-message">Loading posts...</p>}
      {error && <p className="status-message error">{error}</p>}

      {!loading && !error && (
        <div className="card-grid">
          {filteredPosts.map((post) => (
            <article key={post.id} className="data-card">
              <h3>{post.title}</h3>
              <p>{post.body}</p>
              <p>
                <strong>User ID:</strong> {post.userId}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default FakePostList