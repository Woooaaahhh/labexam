import './About.css'

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>About Us</h1>
        <p className="about-subtitle">Learn more about the Student Info App</p>
      </section>

      <section className="about-content">
        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            The Student Info App is designed to provide an intuitive and modern way to manage 
            and browse student information. We believe in creating tools that are both powerful 
            and easy to use, helping educators and administrators stay organized and efficient.
          </p>
        </div>

        <div className="about-section">
          <h2>What We Offer</h2>
          <div className="about-features">
            <div className="about-feature-item">
              <div className="feature-dot"></div>
              <div>
                <h3>Real-Time Data</h3>
                <p>Fetch live student data from reliable APIs with profile pictures and detailed information.</p>
              </div>
            </div>
            <div className="about-feature-item">
              <div className="feature-dot"></div>
              <div>
                <h3>Modern Interface</h3>
                <p>Built with React and modern web technologies for a smooth, responsive experience.</p>
              </div>
            </div>
            <div className="about-feature-item">
              <div className="feature-dot"></div>
              <div>
                <h3>Easy Navigation</h3>
                <p>Intuitive routing and layout make it simple to find and manage student information.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="about-section">
          <h2>Technology Stack</h2>
          <div className="tech-stack">
            <div className="tech-item">
              <span className="tech-label">Frontend</span>
              <span className="tech-value">React + Vite</span>
            </div>
            <div className="tech-item">
              <span className="tech-label">Routing</span>
              <span className="tech-value">React Router</span>
            </div>
            <div className="tech-item">
              <span className="tech-label">Styling</span>
              <span className="tech-value">CSS Variables</span>
            </div>
            <div className="tech-item">
              <span className="tech-label">API</span>
              <span className="tech-value">Random User API</span>
            </div>
          </div>
        </div>

        <div className="about-section">
          <h2>Our Values</h2>
          <p>
            We are committed to creating software that is accessible, performant, and user-friendly. 
            Our focus is on clean code, thoughtful design, and continuous improvement to deliver 
            the best possible experience for our users.
          </p>
        </div>
      </section>
    </div>
  )
}
