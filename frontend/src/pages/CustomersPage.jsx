import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import Notification from '../components/Notification'

function CustomersPage() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [notification, setNotification] = useState({ message: '', type: '' })

  const fetchCustomers = () => {
    setLoading(true)
    api.get('/customers')
      .then(res => setCustomers(res.data))
      .catch(() => setNotification({ message: 'Failed to load customers', type: 'error' }))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchCustomers() }, [])

  const handleDelete = (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return
    api.delete(`/customers/${id}`)
      .then(() => {
        setNotification({ message: 'Customer deleted successfully', type: 'success' })
        fetchCustomers()
      })
      .catch(err => {
        setNotification({
          message: err.response?.data?.detail || 'Failed to delete customer',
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
        <h2 className="page-title">Customers</h2>
        <Link to="/customers/new" className="btn btn-primary">+ Add Customer</Link>
      </div>

      {customers.length === 0 ? (
        <div className="empty-state"><p>No customers yet. Add your first customer!</p></div>
      ) : (
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map(c => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                  <td>
                    <button onClick={() => handleDelete(c.id, c.name)} className="btn btn-sm btn-danger">Delete</button>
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

export default CustomersPage
