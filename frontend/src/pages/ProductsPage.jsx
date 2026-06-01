import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import Notification from '../components/Notification'

function ProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [notification, setNotification] = useState({ message: '', type: '' })

  const fetchProducts = () => {
    setLoading(true)
    api.get('/products')
      .then(res => setProducts(res.data))
      .catch(() => setNotification({ message: 'Failed to load products', type: 'error' }))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchProducts() }, [])

  const handleDelete = (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return
    api.delete(`/products/${id}`)
      .then(() => {
        setNotification({ message: 'Product deleted successfully', type: 'success' })
        fetchProducts()
      })
      .catch(err => {
        setNotification({
          message: err.response?.data?.detail || 'Failed to delete product',
          type: 'error',
        })
      })
  }

  if (loading) return <div className="spinner-container"><div className="spinner" /></div>

  return (
    <div className="page">
      {notification.message && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification({ message: '', type: '' })}
        />
      )}

      <div className="page-header">
        <h2 className="page-title">Products</h2>
        <Link to="/products/new" className="btn btn-primary">+ Add Product</Link>
      </div>

      {products.length === 0 ? (
        <div className="empty-state">
          <p>No products yet. Add your first product!</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>SKU</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td><code>{p.sku}</code></td>
                  <td>${p.price.toFixed(2)}</td>
                  <td>
                    <span className={p.quantity_in_stock < 10 ? 'badge-warning' : 'badge-ok'}>
                      {p.quantity_in_stock}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <Link to={`/products/edit/${p.id}`} className="btn btn-sm btn-secondary">Edit</Link>
                    <button onClick={() => handleDelete(p.id, p.name)} className="btn btn-sm btn-danger">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default ProductsPage
