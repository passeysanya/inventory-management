import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import Notification from '../components/Notification'

function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [notification, setNotification] = useState({ message: '', type: '' })

  const fetchOrders = () => {
    setLoading(true)
    api.get('/orders')
      .then(res => setOrders(res.data))
      .catch(() => setNotification({ message: 'Failed to load orders', type: 'error' }))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchOrders() }, [])

  const handleDelete = (id) => {
    if (!window.confirm(`Are you sure you want to delete Order #${id}?`)) return
    api.delete(`/orders/${id}`)
      .then(() => {
        setNotification({ message: 'Order deleted successfully', type: 'success' })
        fetchOrders()
      })
      .catch(err => {
        setNotification({
          message: err.response?.data?.detail || 'Failed to delete order',
          type: 'error',
        })
      })
  }

  if (loading) return <div className="spinner-container"><div className="spinner" /></div>

  return (
    <div className="page">
      {notification.message && (
        <Notification message={notification.message} type={notification.type}
          onClose={() => setNotification({ message: '', type: '' })} />
      )}

      <div className="page-header">
        <h2 className="page-title">Orders</h2>
        <Link to="/orders/new" className="btn btn-primary">+ Create Order</Link>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state"><p>No orders yet. Create your first order!</p></div>
      ) : (
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Order #</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id}>
                  <td><strong>#{o.id}</strong></td>
                  <td>{o.customer_name || `Customer #${o.customer_id}`}</td>
                  <td>{o.items.length} item(s)</td>
                  <td><strong>${o.total_amount.toFixed(2)}</strong></td>
                  <td>{new Date(o.created_at).toLocaleDateString()}</td>
                  <td className="actions-cell">
                    <Link to={`/orders/${o.id}`} className="btn btn-sm btn-secondary">View</Link>
                    <button onClick={() => handleDelete(o.id)} className="btn btn-sm btn-danger">Delete</button>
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

export default OrdersPage
