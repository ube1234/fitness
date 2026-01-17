import './ClassSchedule.css'

function ClassSchedule({ classes, onBook }) {
  return (
    <div className="class-schedule">
      <div className="schedule-header">
        <h2>Class Schedule</h2>
        <p>Join our dynamic group fitness classes led by expert instructors</p>
      </div>

      <div className="classes-container">
        {classes.map(cls => (
          <div key={cls.id} className="class-card">
            <div className="class-header-info">
              <h3>{cls.name}</h3>
              <span className="trainer-badge">{cls.trainer}</span>
            </div>
            
            <div className="class-details">
              <div className="detail-item">
                <span className="label">📅 Schedule:</span>
                <span className="value">{cls.time}</span>
              </div>
              <div className="detail-item">
                <span className="label">👥 Capacity:</span>
                <span className="value">{cls.enrolled}/{cls.capacity}</span>
              </div>
            </div>

            <div className="capacity-bar">
              <div 
                className="capacity-fill" 
                style={{ width: `${(cls.enrolled / cls.capacity) * 100}%` }}
              ></div>
            </div>

            {cls.enrolled === cls.capacity && (
              <div className="full-notice">Class Full - Join Waitlist</div>
            )}

            <button 
              className="enroll-btn"
              onClick={() => onBook({ type: 'class', name: cls.name, trainer: cls.trainer })}
            >
              {cls.enrolled === cls.capacity ? 'Join Waitlist' : 'Enroll Now'}
            </button>
          </div>
        ))}
      </div>

      <section className="class-benefits">
        <h2>Benefits of Group Classes</h2>
        <div className="benefits-list">
          <div className="benefit-item">
            <div className="benefit-icon">🏃</div>
            <div className="benefit-text">
              <h4>High Energy & Motivation</h4>
              <p>Train with like-minded individuals in an energetic atmosphere</p>
            </div>
          </div>
          <div className="benefit-item">
            <div className="benefit-icon">💰</div>
            <div className="benefit-text">
              <h4>Cost Effective</h4>
              <p>Unlimited classes for a fraction of personal training costs</p>
            </div>
          </div>
          <div className="benefit-item">
            <div className="benefit-icon">🌟</div>
            <div className="benefit-text">
              <h4>Community Connection</h4>
              <p>Build friendships and accountability partnerships</p>
            </div>
          </div>
          <div className="benefit-item">
            <div className="benefit-icon">📊</div>
            <div className="benefit-text">
              <h4>Structured Workouts</h4>
              <p>Professional-designed routines for optimal results</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ClassSchedule
