import './Services.css'

function Services({ services, onBook }) {
  return (
    <div className="services">
      <div className="services-header">
        <h2>Our Premium Services</h2>
        <p>Choose the perfect fitness solution for your goals</p>
      </div>

      <div className="services-grid">
        {services.map((service, idx) => (
          <div key={service.id} className={`service-card service-${idx + 1}`}>
            <h3>{service.name}</h3>
            <p className="service-desc">{service.description}</p>
            <div className="service-details">
              <span className="price">{service.price}</span>
              <span className="duration">{service.duration}</span>
            </div>
            <button 
              className="book-btn"
              onClick={() => onBook({ type: 'service', name: service.name })}
            >
              Book Now
            </button>
          </div>
        ))}
      </div>

      <section className="pricing-plans">
        <h2 className="section-title">Membership Plans</h2>
        <div className="plans-grid">
          <div className="plan-card basic">
            <div className="plan-header">
              <h3>Basic Plan</h3>
              <p className="plan-price"><span className="amount">₹599</span>/month</p>
              <p className="plan-yearly">or <span className="yearly-price">₹5,990/year</span> (Save 17%)</p>
            </div>
            <ul className="plan-features">
              <li>✓ Unlimited group classes</li>
              <li>✓ Gym access 24/7</li>
              <li>✓ Basic equipment only</li>
              <li>✓ Community access</li>
            </ul>
            <button className="plan-btn">Choose Plan</button>
          </div>

          <div className="plan-card pro">
            <div className="best-badge">Most Popular</div>
            <div className="plan-header">
              <h3>Pro Plan</h3>
              <p className="plan-price"><span className="amount">₹1,199</span>/month</p>
              <p className="plan-yearly">or <span className="yearly-price">₹11,990/year</span> (Save 17%)</p>
            </div>
            <ul className="plan-features">
              <li>✓ Everything in Basic</li>
              <li>✓ 4 personal training sessions</li>
              <li>✓ Priority class booking</li>
              <li>✓ Nutrition consultation</li>
              <li>✓ Progress tracking</li>
            </ul>
            <button className="plan-btn pro-btn">Choose Plan</button>
          </div>

          <div className="plan-card elite">
            <div className="plan-header">
              <h3>Elite Plan</h3>
              <p className="plan-price"><span className="amount">₹1,999</span>/month</p>
              <p className="plan-yearly">or <span className="yearly-price">₹19,990/year</span> (Save 17%)</p>
            </div>
            <ul className="plan-features">
              <li>✓ Everything in Pro</li>
              <li>✓ Unlimited personal training</li>
              <li>✓ Dedicated trainer</li>
              <li>✓ Custom meal plans</li>
              <li>✓ Priority support</li>
              <li>✓ Guest passes</li>
            </ul>
            <button className="plan-btn">Choose Plan</button>
          </div>
        </div>
        <p className="savings-note">💰 Save up to 17% with yearly plans - paid annually</p>
      </section>

      <section className="why-choose">
        <h2 className="section-title">Why FitZone Stands Out</h2>
        <div className="benefits-grid">
          <div className="benefit benefit-1">
            <h4>🎓 Certified Trainers</h4>
            <p>All trainers are nationally certified and continuously updated</p>
          </div>
          <div className="benefit benefit-2">
            <h4>📈 Personalized Plans</h4>
            <p>Custom programs tailored to your unique goals and fitness level</p>
          </div>
          <div className="benefit benefit-3">
            <h4>🤝 Small Group Classes</h4>
            <p>Intimate class sizes ensure individual attention and better results</p>
          </div>
          <div className="benefit benefit-4">
            <h4>💪 Flexible Scheduling</h4>
            <p>Classes available throughout the day to fit your busy schedule</p>
          </div>
          <div className="benefit benefit-5">
            <h4>🥗 Nutrition Support</h4>
            <p>Expert guidance to complement your fitness journey</p>
          </div>
          <div className="benefit benefit-6">
            <h4>📱 Progress Tracking</h4>
            <p>Monitor your success with detailed reports and metrics</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services

