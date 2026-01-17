import './Landing.css'

function Landing({ onExplore }) {
  return (
    <div className="landing">
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h2 className="hero-title">Transform Your Body, Transform Your Life</h2>
            <p className="hero-subtitle">Join thousands of members achieving their fitness goals with expert trainers and dynamic classes</p>
            <button className="cta-btn hero-btn" onClick={onExplore}>Start Your Journey</button>
          </div>
          <div className="hero-visual">
            <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=500&fit=crop" alt="Fitness Training" className="hero-image" />
          </div>
        </div>
      </section>

      <section className="highlights">
        <h2 className="section-title">Why Choose FitZone?</h2>
        <div className="highlights-grid">
          <div className="highlight-card card-1">
            <img src="https://images.unsplash.com/photo-1560750588-f1b6a26a8c8c?w=100&h=100&fit=crop" alt="Expert Trainers" className="card-icon" />
            <h3>Expert Trainers</h3>
            <p>Certified professionals with 8+ years of experience</p>
          </div>
          <div className="highlight-card card-2">
            <img src="https://images.unsplash.com/photo-1552258987-868a4f3f4c55?w=100&h=100&fit=crop" alt="Results-Driven" className="card-icon" />
            <h3>Results-Driven</h3>
            <p>Proven methods to reach your fitness goals faster</p>
          </div>
          <div className="highlight-card card-3">
            <img src="https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=100&h=100&fit=crop" alt="Community" className="card-icon" />
            <h3>Community</h3>
            <p>Join a supportive family of fitness enthusiasts</p>
          </div>
          <div className="highlight-card card-4">
            <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=100&h=100&fit=crop" alt="Premium Equipment" className="card-icon" />
            <h3>Premium Equipment</h3>
            <p>State-of-the-art facility with modern technology</p>
          </div>
        </div>
      </section>

      <section className="special-offers">
        <h2 className="section-title">🎉 Limited Time Offers</h2>
        <div className="offers-grid">
          <div className="offer-card offer-1">
            <div className="offer-badge">50% OFF</div>
            <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=300&h=200&fit=crop" alt="First Month Free" className="offer-image" />
            <h3>First Month Free</h3>
            <p>Get your first month completely free on any membership plan</p>
            <div className="offer-details">Valid until Jan 31, 2026</div>
            <button className="offer-btn">Claim Offer</button>
          </div>
          <div className="offer-card offer-2">
            <div className="offer-badge">30% OFF</div>
            <img src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=300&h=200&fit=crop" alt="Personal Training Bundle" className="offer-image" />
            <h3>Personal Training Bundle</h3>
            <p>Buy 5 sessions, get 2 free personal training sessions</p>
            <div className="offer-details">Limited spots available</div>
            <button className="offer-btn">Learn More</button>
          </div>
          <div className="offer-card offer-3">
            <div className="offer-badge">FREE</div>
            <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=300&h=200&fit=crop" alt="Fitness Assessment" className="offer-image" />
            <h3>Fitness Assessment</h3>
            <p>Complimentary fitness evaluation + nutrition plan ($100 value)</p>
            <div className="offer-details">New members only</div>
            <button className="offer-btn">Book Now</button>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <h2 className="section-title">Success Stories</h2>
        <div className="testimonial-cards">
          <div className="testimonial-card testi-1">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop" alt="Arun Verma" className="testimonial-avatar" />
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"FitZone transformed my life! I lost 15 kg in 6 months with Rajesh's training. Highly recommend!"</p>
            <div className="testimonial-author">Arun Verma</div>
            <div className="testimonial-role">Transformed in 6 months</div>
          </div>
          <div className="testimonial-card testi-2">
            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop" alt="Meera Singh" className="testimonial-avatar" />
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"Priya's yoga classes are incredible. I feel more flexible, peaceful, and energized than ever!"</p>
            <div className="testimonial-author">Meera Singh</div>
            <div className="testimonial-role">Yoga Enthusiast</div>
          </div>
          <div className="testimonial-card testi-3">
            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop" alt="Vikram Desai" className="testimonial-avatar" />
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"The group classes are motivating and fun. I've made amazing friends and achieved my goals!"</p>
            <div className="testimonial-author">Vikram Desai</div>
            <div className="testimonial-role">Community Member</div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Transform Your Life?</h2>
        <p>Join FitZone today and get access to expert trainers, premium classes, and a supportive community</p>
        <button className="cta-btn large" onClick={onExplore}>Get Started Now</button>
      </section>
    </div>
  )
}

export default Landing

