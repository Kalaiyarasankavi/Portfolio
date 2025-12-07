import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">Hi, I'm <span className="highlight">Kalai</span></h1>
            <p className="hero-subtitle">Frontend Developer & UI/UX Designer</p>
            <p className="hero-description">
              I work with React, JavaScript, and Figma to design and develop products that feel smooth, intuitive, and enjoyable for users.
              I always aim for the perfect balance between creativity and functionality.

            </p>
            <div className="hero-buttons">
              <button className="btn-primary">View My Work</button>
              <button className="btn-secondary">Download Resume</button>
            </div>
            <div className="social-links">
              <a href="https://github.com/Kalaiyarasankavi" target="_blank" rel="noopener noreferrer">
                <i className="icon">Github</i>
              </a>
              <a href="www.linkedin.com/in/kalaiyarasan-v-" target="_blank" rel="noopener noreferrer">
                <i className="icon">LinkedIn</i>
              </a>
              <a href="https://www.behance.net/kalaikvskalai" target="_blank" rel="noopener noreferrer">
                <i className="icon">Be</i>
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="profile-card">
              <div className="avatar">K</div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
