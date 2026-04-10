import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import LocalUserList from './components/LocalUserList'
import UsersAPI from './components/UsersAPI'
import FakePostList from './components/FakePostList'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-content">
          <h1>React API Integration</h1>
          <p>
            Fetching data using Fetch API, Axios, and local JSON with React Router navigation.
          </p>
        </div>
        <nav className="top-nav" aria-label="Main Navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Dashboard
          </NavLink>
          <NavLink to="/local-users" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Local Users
          </NavLink>
          <NavLink to="/users-api" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Users API
          </NavLink>
          <NavLink to="/fake-posts" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Fake API Posts
          </NavLink>
        </nav>
      </header>

      <main className="page-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/local-users" element={<LocalUserList />} />
          <Route path="/users-api" element={<UsersAPI />} />
          <Route path="/fake-posts" element={<FakePostList />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>College Assignment Project - React API Integration</p>
      </footer>
    </div>
  )
}

export default App
