import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import Notification from '../components/Notification'

function OrderForm() {
  const navigate = useNavigate()
  const [customers, setCustomers] = useState([])
  const [products, setProducts] = useState([])
  const [customerId, setCustomerId] = useState('')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [dataLoading, setDataLoading] = useState(true)
  const [errors, setErrors] = useState({})
  const [notification, setNotification] = useState({ message: '', type: '' })

  useEffect(() => {
    Promise.all([api.get('/customers'), api.get('/products')])
      .then(([cRes, pRes]) => {
        setCustomers(cRes.data)
        setProducts(pRes.data)
      })
      .catch(() => setNotification({ message: 'Failed to load data', type: 'error' }))
      .finally(() => setDataLoading(false))
  }, [])

  const addItem = () => {
    setItems(prev => [...prev, { product_id: '', quantity: 1 }])
  }

  const removeItem = (index) => {
    setItems(prev => prev.filter((_, i) => i !== index))
  }

  const updateItem = (index, field, value) => {
    setItems(prev => prev.map((item, i) => i === index ? { ...item, [field]: value } : item))
  }

  const getTotal = () => {
    return items.reduce((sum, item) => {
      const product = products.find(p => p.id === Number(item.product_id))
      if (product && item.quantity > 0) {
        return sum + product.price * item.quantity
      }
      return sum
    }, 0)
  }

  const validate = () => {
    const e = {}
    if (!customerId) e.customer = 'Please select a customer'
    if (items.length === 0) e.items = 'Add at least one product'
    items.forEach((item, i) => {
      if (!item.product_id) e[`item_${i}_product`] = 'Select a product'
      if (!item.quantity || item.quantity < 1) e[`item_${i}_qty`] = 'Quantity must be at least 1'
    })
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    api.post('/orders', {
      customer_id: Number(customerId),
      items: items.map(item => ({
        product_id: Number(item.product_id),
        quantity: Number(item.quantity),
      })),
    })
      .then(() => navigate('/orders'))
      .catch(err => {
        setNotification({
          message: err.response?.data?.detail || 'Failed to create order',
          type: 'error',
        })
      })
      .finally(() => setLoading(false))
  }

  if (dataLoading) return <div className="spinner-container"><div className="spinner" /></div>

  return (
    <div className="page">
      {notification.message && (
        <Notification message={notification.message} type={notification.type}
          onClose={() => setNotification({ message: '', type: '' })} />
      )}

      <h2 className="page-title">Create Order</h2>

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Customer</label>
          <select value={customerId} onChange={e => setCustomerId(e.target.value)}
            className={errors.customer ? 'input-error' : ''}>
            <option value="">-- Select Customer --</option>
            {customers.map(c => (
              <option key={c.id} value={c.id}>{c.name} ({c.email})</option>
            ))}
          </select>
          {errors.customer && <span className="field-error">{errors.customer}</span>}
        </div>

        <div className="form-group">
          <label>Order Items</label>
          {errors.items && <span className="field-error">{errors.items}</span>}

          {items.map((item, index) => {
            const selectedProduct = products.find(p => p.id === Number(item.product_id))
            return (
              <div key={index} className="order-item-row">
                <select value={item.product_id}
                  onChange={e => updateItem(index, 'product_id', e.target.value)}
                  className={errors[`item_${index}_product`] ? 'input-error' : ''}>
                  <option value="">-- Select Product --</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} (${p.price.toFixed(2)}) — Stock: {p.quantity_in_stock}
                    </option>
                  ))}
                </select>
                <input type="number" min="1" value={item.quantity}
                  onChange={e => updateItem(index, 'quantity', parseInt(e.target.value) || 1)}
                  className={`qty-input ${errors[`item_${index}_qty`] ? 'input-error' : ''}`}
                  placeholder="Qty" />
                <span className="item-subtotal">
                  ${selectedProduct ? (selectedProduct.price * item.quantity).toFixed(2) : '0.00'}
                </span>
                <button type="button" className="btn btn-sm btn-danger" onClick={() => removeItem(index)}>✕</button>
              </div>
            )
          })}

          <button type="button" className="btn btn-secondary" onClick={addItem}>+ Add Item</button>
        </div>

        <div className="order-total">
          <strong>Total: ${getTotal().toFixed(2)}</strong>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/orders')}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={loading || items.length === 0}>
            {loading ? 'Creating...' : 'Create Order'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default OrderForm
