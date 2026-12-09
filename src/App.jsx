
import './App.css'

const products = [
  {
    number: '01',
    title: 'ATS Resume Store',
    description:
      'Professionally structured resumes for experienced QA Engineers, SDETs and Test Architects.',
    tag: 'Available first',
    icon: '01',
    status: 'available',
  },
  {
    number: '02',
    title: 'SQL Preparation Store',
    description:
      'Build the SQL knowledge needed to progress towards SDET and Test Architect roles.',
    tag: 'Kits coming soon',
    icon: '02',
    status: 'soon',
  },
]

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="#home">
          DOCTORED<span>QA.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#resources">Resources</a>
          <a href="#youtube">YouTube</a>
        </nav>

        <a className="nav-cta" href="#resources">
          Explore resources <span>↗</span>
        </a>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot" />
              FOR THE NEXT GENERATION OF QA LEADERS
            </div>

            <h1>
              Your next career move
              <br />
              deserves <span>better preparation.</span>
            </h1>

            <p className="hero-description">
              Practical resources for QA Engineers, SDETs and Test Architects.
              Build your skills, strengthen your profile and prepare for what
              comes next.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#resources">
                Explore resources <span>→</span>
              </a>
              <a className="secondary-button" href="#about">
                Discover Doctored QA
              </a>
            </div>

            <div className="hero-proof">
              <span>ATS Resume Kits</span>
              <span>SQL Preparation</span>
              <span>Technical Learning</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="visual-card">
              <div className="visual-card-top">
                <span>CAREER DEVELOPMENT</span>
                <span className="visual-indicator">● LIVE LEARNING</span>
              </div>

              <div className="visual-heading">
                <span className="visual-icon">DQ</span>
                <div>
                  <h3>Quality Engineering</h3>
                  <p>Build skills that move you forward.</p>
                </div>
              </div>

              <div className="skill-row">
                <span>SQL & Database Testing</span>
                <span>01</span>
              </div>
              <div className="skill-row">
                <span>Automation Engineering</span>
                <span>02</span>
              </div>
              <div className="skill-row">
                <span>API Testing</span>
                <span>03</span>
              </div>
              <div className="skill-row">
                <span>Test Architecture</span>
                <span>04</span>
              </div>

              <div className="visual-footer">
                <span>LEARN. PRACTISE. PROGRESS.</span>
                <span>DOCTOR QA.</span>
              </div>
            </div>
            <div className="floating-label">Designed for working professionals</div>
          </div>
        </section>

    
<section className="about-section" id="about">
  <div className="about-heading">
    <span className="section-label">ABOUT DOCTOR QA</span>
    <h2>
      We believe better QA professionals
      <br />
      <span>build better technology.</span>
    </h2>
    <p>
      Doctor QA is a learning and career development initiative focused on
      helping Quality Assurance professionals strengthen their technical
      skills, prepare for career opportunities and grow into advanced
      engineering roles.
    </p>
  </div>

  <div className="about-grid">
    <article>
      <span>01 / LEARN</span>
      <h3>Build your foundation.</h3>
      <p>Structured preparation material and practical learning resources.</p>
    </article>

    <article>
      <span>02 / PRACTISE</span>
      <h3>Learn by doing.</h3>
      <p>Real-world SQL, automation and API testing exercises.</p>
    </article>

    <article>
      <span>03 / PREPARE</span>
      <h3>Be interview ready.</h3>
      <p>Career-focused resumes and technical interview preparation.</p>
    </article>

    <article>
      <span>04 / PROGRESS</span>
      <h3>Move beyond the basics.</h3>
      <p>Build towards SDET, Senior QA and Test Architect roles.</p>
    </article>
  </div>
</section>


        <section className="resources-section" id="resources">
          <div className="section-heading">
            <div>
              <span className="section-label">THE RESOURCE STORE</span>
              <h2>Invest in your next move.</h2>
            </div>
            <p>
              Carefully structured resources to help you prepare with
              confidence.
            </p>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.number}>
                <div className="product-card-top">
                  <span className="product-number">{product.number}</span>
                  <span className="product-tag">{product.tag}</span>
                </div>

                <div className="product-symbol">{product.icon}</div>

                <h3>{product.title}</h3>
                <p>{product.description}</p>

                {product.status === 'available' ? (
                  <a className="product-link" href="#contact">
                    Explore resume kits <span>→</span>
                  </a>
                ) : (
                  <span className="coming-soon">Coming soon</span>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="youtube-section" id="youtube">
          <div>
            <span className="section-label">LEARN WITH US</span>
            <h2>Continue learning. <span>One video at a time.</span></h2>
            <p>
              Explore our YouTube tutorials, technical discussions and
              practical learning sessions.
            </p>
          </div>
          <a
            className="youtube-button"
            href="#"
            target="_blank"
            rel="noreferrer"
          >
            <span>▶</span> Visit our YouTube channel
          </a>
        </section>

        <section className="upcoming-section">
          <span className="section-label">WHAT'S NEXT</span>
          <h2>More ways to grow.</h2>
          <div className="upcoming-list">
            <span>Selenium with Java</span>
            <span>Selenium with Python</span>
            <span>Playwright with TypeScript</span>
            <span>API Testing Playground</span>
          </div>
          <p>We're working on something useful. More resources coming soon.</p>
        </section>
      </main>

      <footer id="contact">
        <a className="brand" href="#home">
          DOCTORED<span>QA.</span>
        </a>
        <p>Practical learning for the future of Quality Engineering.</p>
        <span>© {new Date().getFullYear()} Doctor QA. All rights reserved.</span>
      </footer>
    </div>
  )
}

export default App
