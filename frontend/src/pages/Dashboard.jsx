import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

function Dashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/dashboard')
      .then(res => setData(res.data))
      .catch(() => setError('Failed to load dashboard data'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="spinner-container"><div className="spinner" /></div>
  if (error) return <div className="error-message">{error}</div>

  return (
    <div className="page">
      <h2 className="page-title">Dashboard</h2>

      <div className="dashboard-cards">
        <Link to="/products" className="dash-card">
          <div className="dash-card-icon">📦</div>
          <div className="dash-card-value">{data.total_products}</div>
          <div className="dash-card-label">Products</div>
        </Link>
        <Link to="/customers" className="dash-card">
          <div className="dash-card-icon">👥</div>
          <div className="dash-card-value">{data.total_customers}</div>
          <div className="dash-card-label">Customers</div>
        </Link>
        <Link to="/orders" className="dash-card">
          <div className="dash-card-icon">🛒</div>
          <div className="dash-card-value">{data.total_orders}</div>
          <div className="dash-card-label">Orders</div>
        </Link>
        <div className="dash-card warning">
          <div className="dash-card-icon">⚠️</div>
          <div className="dash-card-value">{data.low_stock_products.length}</div>
          <div className="dash-card-label">Low Stock</div>
        </div>
      </div>

      {data.low_stock_products.length > 0 && (
        <div className="section">
          <h3>Low Stock Products (under 10 units)</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>SKU</th>
                <th>Price</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              {data.low_stock_products.map(p => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td><code>{p.sku}</code></td>
                  <td>${p.price.toFixed(2)}</td>
                  <td><span className="badge-warning">{p.quantity_in_stock}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Dashboard
