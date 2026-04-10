import { Link } from 'react-router-dom'

function Dashboard() {
  return (
    <section>
      <div className="section-header">
        <h2>Navigation Dashboard</h2>
        <p>Select a module to explore different data fetching methods in React.</p>
      </div>

      <div className="dashboard-grid">
        <article className="feature-card">
          <h3>Local Users</h3>
          <p>Load data from a local JSON file in the public folder using Fetch API.</p>
          <Link to="/local-users" className="button-link">
            Open Local Users
          </Link>
        </article>

        <article className="feature-card">
          <h3>Users API</h3>
          <p>Fetch and display user data from JSONPlaceholder using Axios.</p>
          <Link to="/users-api" className="button-link">
            Open Users API
          </Link>
        </article>

        <article className="feature-card">
          <h3>Fake API Posts</h3>
          <p>Fetch posts from DummyJSON using Fetch API with refresh and filters.</p>
          <Link to="/fake-posts" className="button-link">
            Open Fake API Posts
          </Link>
        </article>
      </div>
    </section>
  )
}

export default Dashboard