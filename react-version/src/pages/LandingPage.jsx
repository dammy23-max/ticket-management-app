import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      
      <header className="hero-section">
        <div className="decorative-circle" aria-hidden="true"></div>
        <div className="decorative-circle-2" aria-hidden="true"></div>
        <div className="decorative-circle-3" aria-hidden="true"></div>
        
        <div className="container">
          <h1>TicketMaster Pro</h1>
          <p>Streamline your support ticket management with our powerful solution</p>
          <div className="cta-buttons">
            <Link to="/auth/login" className="btn btn-primary">Login</Link>
            <Link to="/auth/signup" className="btn btn-secondary">Get Started</Link>
          </div>
        </div>
      </header>
      
      <main id="main-content">
        <section className="features">
          <div className="container">
            <h2>Powerful Features</h2>
            <div className="features-grid">
              <div className="feature-card">
                <h3>Easy Ticket Creation</h3>
                <p>Create and manage support tickets in seconds with our intuitive interface</p>
              </div>
              <div className="feature-card">
                <h3>Real-time Tracking</h3>
                <p>Monitor ticket status and progress in real-time with live updates</p>
              </div>
              <div className="feature-card">
                <h3>Team Collaboration</h3>
                <p>Work together seamlessly with your team to resolve issues faster</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 TicketMaster Pro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;