import './Skills.css'

function Skills() {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'React' ]
    },
    // {
    //   title: 'Backend',
    //   skills: ['Node.js', 'Express.js', 'Python', 'MongoDB', 'PostgreSQL', 'REST APIs']
    // },
    // {
    //   title: 'Tools & DevOps',
    //   skills: ['Git', 'Docker', 'AWS', 'Webpack', 'Jest', 'CI/CD']
    // },
    {
      title: 'Other',
      skills: ['UI/UX Design', 'Figma', 'Wordpress', 'Technical Writing', 'Problem Solving', 'Team Leadership']
    }
  ]

  return (
    <section className="skills" id="skills">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        <p className="section-subtitle">Technologies and tools I work with</p>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="proficiency-section">
          <h3 className="proficiency-title">Proficiency Levels</h3>
          <div className="proficiency-items">
            <div className="proficiency-item">
              <div className="proficiency-header">
                <span>HTML/CSS</span>
                <span>95%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '95%' }}></div>
              </div>
            </div>

            <div className="proficiency-item">
              <div className="proficiency-header">
                <span>Bootstrap</span>
                <span>90%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '90%' }}></div>
              </div>
            </div>

            <div className="proficiency-item">
              <div className="proficiency-header">
                <span>JavaScript</span>
                <span>85%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '85%' }}></div>
              </div>
            </div>

            <div className="proficiency-item">
              <div className="proficiency-header">
                <span>React</span>
                <span>88%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '88%' }}></div>
              </div>
            </div>

            <div className="proficiency-item">
              <div className="proficiency-header">
                <span>Figma Design</span>
                <span>82%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '82%' }}></div>
              </div>
            </div>

            <div className="proficiency-item">
              <div className="proficiency-header">
                <span>Wordpress</span>
                <span>78%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '78%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
