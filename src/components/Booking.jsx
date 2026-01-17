import { useState } from 'react'
import './Booking.css'

function Booking({ data }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.phone) {
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
      setFormData({ name: '', email: '', phone: '', notes: '' })
    }
  }

  return (
    <div className="booking">
      <div className="booking-container">
        <div className="booking-info">
          <h2>Book Your Session</h2>
          <div className="booking-details">
            <h3>{data?.name}</h3>
            <p className="booking-type">{data?.type === 'service' ? '📋 Service' : '👥 Class'}</p>
            {data?.trainer && <p className="trainer-info">Trainer: {data.trainer}</p>}
          </div>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          {submitted && (
            <div className="success-message">
              ✓ Booking request submitted! We'll contact you soon.
            </div>
          )}

          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="(555) 123-4567"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="notes">Additional Notes</label>
            <textarea
              id="notes"
              name="notes"
              placeholder="Tell us about your fitness goals, any injuries, or special requests..."
              value={formData.notes}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">Complete Booking</button>
          </div>

          <div className="booking-guarantee">
            <p>✓ No credit card required • ✓ Instant confirmation • ✓ Free consultation</p>
          </div>
        </form>
      </div>

      <section className="next-steps">
        <h3>What Happens Next?</h3>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h4>Submit Request</h4>
            <p>Fill out the form with your information</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h4>Consultation Call</h4>
            <p>We'll contact you for a free consultation</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h4>Start Training</h4>
            <p>Begin your fitness transformation journey</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Booking
