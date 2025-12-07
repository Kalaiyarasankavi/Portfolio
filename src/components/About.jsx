import './About.css'

function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">Get to know me better</p>

        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a Frontend Developer & UI/UX Designer who enjoys creating clean, modern, and responsive web interfaces. I focus on building digital products that are both visually appealing and easy to use.


            </p>
            <p>
              I work with React, JavaScript, HTML, CSS, Tailwind, and design tools like Figma to turn ideas into smooth user experiences. I love transforming concepts into real working websites that feel natural to users.

            </p>
            <p>
              My goal is to design and develop products that solve problems, improve user experience, and make a positive impact. I believe in continuous learning and always improving my skills to deliver my best.

            </p>
          </div>

          <div className="about-stats">
            {/* <div className="stat">
              <h3>5+</h3>
              <p>Years of Experience</p>
            </div> */}
            <div className="stat">
              <h3>3+</h3>
              <p>Projects Completed</p>
            </div>
            {/* <div className="stat">
              <h3>3+</h3>
              <p>Happy Clients</p>
            </div> */}
            {/* <div className="stat">
              <h3>100+</h3>
              <p>Code Commits</p>
            </div> */}
          </div>
        </div>

        <div className="about-highlights">
          <div className="highlight-card">
            <div className="highlight-icon">💡</div>
            <h3>Problem Solver</h3>
            <p>I love solving complex problems and finding elegant solutions that benefit users.</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">🎯</div>
            <h3>Goal Oriented</h3>
            <p>Every project has clear objectives, and I focus on delivering measurable results.</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">🤝</div>
            <h3>Team Player</h3>
            <p>I value collaboration and believe great things are built when working together.</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">📚</div>
            <h3>Continuous Learner</h3>
            <p>The tech world evolves fast, and I'm committed to staying ahead of the curve.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
