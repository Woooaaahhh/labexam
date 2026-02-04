import { Link } from 'react-router-dom'
import StudentComponent from '../components/StudentComponent'
import './Home.css'

export default function Home() {
  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">Student Management</div>
          <h1 className="hero-title">Welcome to Student Info App</h1>
          <p className="hero-lead">
            Browse student profiles, view key details, and stay up to date with live data pulled from our API.
          </p>
          <div className="hero-ctas">
            <Link to="/students" className="btn btn-primary">
              <span>View Students</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>

        <div className="hero-preview">
          <div className="preview-label">Preview</div>
          <div className="preview-cards">
            <StudentComponent name="Jane Doe" course="Computer Science" year={2} />
            <StudentComponent name="John Smith" course="Information Tech" year={3} />
          </div>
        </div>
      </section>

      <section id="features" className="features-section">
        <div className="features-header">
          <h2>Key Features</h2>
          <p className="features-subtitle">Everything you need to manage student information</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3>Live Data</h3>
            <p>Fetches real user data from Random User API with profile pictures and detailed information.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                <path d="M9 9H15M9 15H15M9 12H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <h3>Reusable Components</h3>
            <p>Built with modular React components that are easy to maintain and extend.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3>Client Routing</h3>
            <p>Fast navigation between pages using React Router for seamless user experience.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
