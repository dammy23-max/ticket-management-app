<template>
  <div class="landing-page">
    <a href="#main-content" class="skip-link">Skip to main content</a>
    
    <header class="hero-section">
      <div class="decorative-circle" aria-hidden="true"></div>
      <div class="decorative-circle-2" aria-hidden="true"></div>
      <div class="decorative-circle-3" aria-hidden="true"></div>
      
      <div class="container">
        <h1>TicketMaster Pro</h1>
        <p>Streamline your support ticket management with our powerful solution</p>
        <div class="cta-buttons">
          <router-link to="/auth/login" class="btn btn-primary">Login</router-link>
          <router-link to="/auth/signup" class="btn btn-secondary">Get Started</router-link>
        </div>
      </div>
    </header>
    
    <main id="main-content">
      <section class="features">
        <div class="container">
          <h2>Powerful Features</h2>
          <div class="features-grid">
            <div class="feature-card">
              <h3>Easy Ticket Creation</h3>
              <p>Create and manage support tickets in seconds with our intuitive interface</p>
            </div>
            <div class="feature-card">
              <h3>Real-time Tracking</h3>
              <p>Monitor ticket status and progress in real-time with live updates</p>
            </div>
            <div class="feature-card">
              <h3>Team Collaboration</h3>
              <p>Work together seamlessly with your team to resolve issues faster</p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="container">
        <p>&copy; 2025 TicketMaster Pro. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'LandingPage'
}
</script>