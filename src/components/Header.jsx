import './Header.css'

function Header({ activeSection, setActiveSection }) {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(sectionId)
    }
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <span className="logo-text">Kalaiyarasan</span>
          <span className="logo-dot">V</span>
        </div>
        <nav className="navbar">
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home') }} className={activeSection === 'home' ? 'active' : ''}>Home</a>
          <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about') }} className={activeSection === 'about' ? 'active' : ''}>About</a>
          <a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills') }} className={activeSection === 'skills' ? 'active' : ''}>Skills</a>
          <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects') }} className={activeSection === 'projects' ? 'active' : ''}>Projects</a>
          {/* <a href="#experience" onClick={(e) => { e.preventDefault(); scrollToSection('experience') }} className={activeSection === 'experience' ? 'active' : ''}>Experience</a> */}
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }} className={activeSection === 'contact' ? 'active' : ''}>Contact</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
