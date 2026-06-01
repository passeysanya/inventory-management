import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../api/axios'

function OrderDetail() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get(`/orders/${id}`)
      .then(res => setOrder(res.data))
      .catch(() => setError('Order not found'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="spinner-container"><div className="spinner" /></div>
  if (error) return <div className="page"><div className="error-message">{error}</div><Link to="/orders" className="btn btn-secondary">Back to Orders</Link></div>

  return (
    <div className="page">
      <div className="page-header">
        <h2 className="page-title">Order #{order.id}</h2>
        <Link to="/orders" className="btn btn-secondary">Back to Orders</Link>
      </div>

      <div className="detail-cards">
        <div className="detail-card">
          <h3>Order Info</h3>
          <p><strong>Order ID:</strong> #{order.id}</p>
          <p><strong>Date:</strong> {new Date(order.created_at).toLocaleString()}</p>
          <p><strong>Total:</strong> <span className="total-highlight">${order.total_amount.toFixed(2)}</span></p>
        </div>

        <div className="detail-card">
          <h3>Customer</h3>
          <p><strong>Name:</strong> {order.customer_name || `Customer #${order.customer_id}`}</p>
          <p><strong>Customer ID:</strong> #{order.customer_id}</p>
        </div>
      </div>

      <div className="section">
        <h3>Order Items</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Unit Price</th>
              <th>Quantity</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map(item => (
              <tr key={item.id}>
                <td>{item.product_name || `Product #${item.product_id}`}</td>
                <td>${item.unit_price.toFixed(2)}</td>
                <td>{item.quantity}</td>
                <td><strong>${(item.unit_price * item.quantity).toFixed(2)}</strong></td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="3" style={{ textAlign: 'right' }}><strong>Total:</strong></td>
              <td><strong className="total-highlight">${order.total_amount.toFixed(2)}</strong></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}

export default OrderDetail
