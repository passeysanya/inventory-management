import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../api/axios'
import Notification from '../components/Notification'

function ProductForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)

  const [form, setForm] = useState({ name: '', sku: '', price: '', quantity_in_stock: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [notification, setNotification] = useState({ message: '', type: '' })

  useEffect(() => {
    if (isEdit) {
      api.get(`/products/${id}`)
        .then(res => {
          const p = res.data
          setForm({ name: p.name, sku: p.sku, price: String(p.price), quantity_in_stock: String(p.quantity_in_stock) })
        })
        .catch(() => setNotification({ message: 'Product not found', type: 'error' }))
    }
  }, [id, isEdit])

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.sku.trim()) e.sku = 'SKU is required'
    if (!form.price || Number(form.price) < 0) e.price = 'Price must be 0 or greater'
    if (form.quantity_in_stock === '' || Number(form.quantity_in_stock) < 0) e.quantity_in_stock = 'Quantity must be 0 or greater'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    const payload = {
      name: form.name.trim(),
      sku: form.sku.trim(),
      price: parseFloat(form.price),
      quantity_in_stock: parseInt(form.quantity_in_stock),
    }

    const request = isEdit ? api.put(`/products/${id}`, payload) : api.post('/products', payload)

    request
      .then(() => navigate('/products'))
      .catch(err => {
        setNotification({
          message: err.response?.data?.detail || 'Failed to save product',
          type: 'error',
        })
      })
      .finally(() => setLoading(false))
  }

  const handleChange = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  return (
    <div className="page">
      {notification.message && (
        <Notification message={notification.message} type={notification.type}
          onClose={() => setNotification({ message: '', type: '' })} />
      )}

      <h2 className="page-title">{isEdit ? 'Edit Product' : 'Add Product'}</h2>

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Product Name</label>
          <input type="text" value={form.name} onChange={handleChange('name')}
            className={errors.name ? 'input-error' : ''} placeholder="e.g. Wireless Mouse" />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>SKU / Code</label>
          <input type="text" value={form.sku} onChange={handleChange('sku')}
            className={errors.sku ? 'input-error' : ''} placeholder="e.g. WM-001" />
          {errors.sku && <span className="field-error">{errors.sku}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Price ($)</label>
            <input type="number" step="0.01" min="0" value={form.price} onChange={handleChange('price')}
              className={errors.price ? 'input-error' : ''} placeholder="0.00" />
            {errors.price && <span className="field-error">{errors.price}</span>}
          </div>
          <div className="form-group">
            <label>Quantity in Stock</label>
            <input type="number" min="0" value={form.quantity_in_stock} onChange={handleChange('quantity_in_stock')}
              className={errors.quantity_in_stock ? 'input-error' : ''} placeholder="0" />
            {errors.quantity_in_stock && <span className="field-error">{errors.quantity_in_stock}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/products')}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : (isEdit ? 'Update Product' : 'Add Product')}
          </button>
        </div>
      </form>
    </div>
  )
}

export default ProductForm
