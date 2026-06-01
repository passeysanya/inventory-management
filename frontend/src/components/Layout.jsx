import { useState } from 'react'
import { NavLink } from 'react-router-dom'

function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navItems = [
    { to: '/', label: 'Dashboard', icon: '📊' },
    { to: '/products', label: 'Products', icon: '📦' },
    { to: '/customers', label: 'Customers', icon: '👥' },
    { to: '/orders', label: 'Orders', icon: '🛒' },
  ]

  return (
    <div className="app-layout">
      <header className="top-bar">
        <button className="hamburger" onClick={() => setSidebarOpen(!sidebarOpen)}>
          ☰
        </button>
        <h1 className="app-title">Inventory Manager</h1>
      </header>

      <div className="app-body">
        <nav className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-header">
            <span className="sidebar-logo">📋</span>
            <span className="sidebar-brand">InvManager</span>
          </div>
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

        <main className="main-content">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout
