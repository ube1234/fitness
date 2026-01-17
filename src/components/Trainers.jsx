import './Trainers.css'

function Trainers({ trainers }) {
  return (
    <div className="trainers">
      <div className="trainers-header">
        <h2>Meet Our Expert Trainers</h2>
        <p>Learn from the best in the fitness industry</p>
      </div>

      <div className="trainers-grid">
        {trainers.map(trainer => (
          <div key={trainer.id} className="trainer-card">
            <img src={trainer.image} alt={trainer.name} className="trainer-avatar" />
            <div className="trainer-info">
              <h3>{trainer.name}</h3>
              <p className="specialization">{trainer.specialization}</p>
              <div className="rating">
                {'⭐'.repeat(Math.floor(trainer.rating))} {trainer.rating}
              </div>
              <p className="bio">{trainer.bio}</p>
              <div className="classes-taught">
                <strong>Specializes in:</strong>
                <div className="class-tags">
                  {trainer.classes.map((cls, idx) => (
                    <span key={idx} className="tag">{cls}</span>
                  ))}
                </div>
              </div>
              <button className="contact-btn">Book a Session</button>
            </div>
          </div>
        ))}
      </div>

      <section className="trainer-testimonials">
        <h2>Trainer Credentials</h2>
        <div className="credentials-grid">
          <div className="credential">
            <img src="https://images.unsplash.com/photo-1532198188525-38ae6fa115ca?w=60&h=60&fit=crop" alt="Certified" className="credential-icon" />
            <h4>Certified</h4>
            <p>All trainers hold nationally recognized certifications</p>
          </div>
          <div className="credential">
            <img src="https://images.unsplash.com/photo-1567621539414-1d6fc8a89a27?w=60&h=60&fit=crop" alt="Experienced" className="credential-icon" />
            <h4>Experienced</h4>
            <p>Average 7+ years of professional training experience</p>
          </div>
          <div className="credential">
            <img src="https://images.unsplash.com/photo-1552058544-f53b5bdd0744?w=60&h=60&fit=crop" alt="Dedicated" className="credential-icon" />
            <h4>Dedicated</h4>
            <p>Committed to personalized client success and results</p>
          </div>
          <div className="credential">
            <img src="https://images.unsplash.com/photo-1516876437184-593fda40c7ce?w=60&h=60&fit=crop" alt="Specialized" className="credential-icon" />
            <h4>Specialized</h4>
            <p>Expertise in multiple fitness disciplines and training methods</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Trainers
