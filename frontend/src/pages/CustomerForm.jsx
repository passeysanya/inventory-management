import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import Notification from '../components/Notification'

function CustomerForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [notification, setNotification] = useState({ message: '', type: '' })

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email address'
    if (!form.phone.trim()) e.phone = 'Phone is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    api.post('/customers', {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    })
      .then(() => navigate('/customers'))
      .catch(err => {
        setNotification({
          message: err.response?.data?.detail || 'Failed to add customer',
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

      <h2 className="page-title">Add Customer</h2>

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" value={form.name} onChange={handleChange('name')}
            className={errors.name ? 'input-error' : ''} placeholder="e.g. John Doe" />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input type="email" value={form.email} onChange={handleChange('email')}
            className={errors.email ? 'input-error' : ''} placeholder="e.g. john@example.com" />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input type="text" value={form.phone} onChange={handleChange('phone')}
            className={errors.phone ? 'input-error' : ''} placeholder="e.g. +91 9876543210" />
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/customers')}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : 'Add Customer'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default CustomerForm
