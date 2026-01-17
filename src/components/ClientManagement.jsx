import { useState } from 'react'
import './ClientManagement.css'

function ClientManagement({ clients, onAddClient, onDeleteClient }) {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ name: '', goal: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name.trim()) {
      onAddClient(formData)
      setFormData({ name: '', goal: '' })
      setShowForm(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="client-management">
      <div className="client-header">
        <h2>Client Management</h2>
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Add Client'}
        </button>
      </div>

      {showForm && (
        <form className="client-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Client Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="goal"
            placeholder="Fitness Goal (e.g., Weight Loss, Muscle Gain)"
            value={formData.goal}
            onChange={handleChange}
          />
          <button type="submit" className="submit-btn">Add Client</button>
        </form>
      )}

      <div className="clients-container">
        {clients.length > 0 ? (
          <div className="clients-grid">
            {clients.map(client => (
              <div key={client.id} className="client-card">
                <div className="card-header">
                  <h3>{client.name}</h3>
                  <button 
                    className="delete-btn"
                    onClick={() => onDeleteClient(client.id)}
                    title="Delete client"
                  >
                    🗑️
                  </button>
                </div>
                <div className="card-body">
                  <p><strong>Goal:</strong> {client.goal || 'Not specified'}</p>
                  <p><strong>Joined:</strong> {client.joinDate}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No clients yet. Add your first client to get started!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ClientManagement
