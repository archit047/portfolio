import { useEffect, useState } from 'react'
import OrbitalScene from './components/OrbitalScene'
import './App.css'

const work = [
  {
    number: '01',
    client: 'LAZARD ASSET MANAGEMENT',
    title: 'Aspire investment intelligence',
    summary:
      'A multi-region reporting platform bringing portfolio, performance, transaction and fund data into one dependable experience.',
    impact: [
      ['90%', 'fewer pricing-load calls'],
      ['9', 'performance reports shipped'],
      ['100K', 'rows handled in large grids'],
    ],
    stack: ['Java', 'Spring GraphQL', 'Angular 21', 'NgRx', 'Azure OpenAI'],
    color: 'lime',
  },
  {
    number: '02',
    client: 'MCKINSEY & COMPANY',
    title: 'Risk of Conflicts insights',
    summary:
      'Secure services and data pipelines that help teams assess client-matter conflicts across 5+ regions, with 100K+ API requests a day and ETL runs processing 1M+ records.',
    impact: [
      ['10K+', 'records checked each day'],
      ['35–40%', 'faster batch execution'],
      ['99%', 'successful batch runs'],
    ],
    stack: ['Spring Boot', 'AWS Glue', 'PySpark', 'Kafka', 'Lambda'],
    color: 'violet',
  },
  {
    number: '03',
    client: 'FEDEX',
    title: 'Modernising the delivery stack',
    summary:
      'Moved legacy ordering services forward while making the customer journey faster, easier to test and simpler to maintain.',
    impact: [
      ['12+', 'legacy components migrated'],
      ['100%', 'test coverage on migration'],
      ['30–35%', 'faster initial page load'],
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'JUnit', 'Cucumber'],
    color: 'coral',
  },
  {
    number: '04',
    client: 'NPCI · BHARAT BILL PAYMENT SYSTEM',
    title: 'Trust at the payment edge',
    summary:
      'Built secure onboarding and KYC capabilities, with encrypted authentication and resilient asynchronous backend services.',
    impact: [
      ['RSA / AES', 'secure authentication'],
      ['Java 21', 'modern service runtime'],
      ['Kafka', 'asynchronous onboarding'],
    ],
    stack: ['Java 21', 'Spring Boot', 'Kafka', 'MySQL', 'Kubernetes'],
    color: 'blue',
  },
]

const experience = [
  {
    period: 'JAN 2026 — NOW',
    company: 'Amtex Systems Inc',
    title: 'Software Engineer 2 · Java Backend & Full Stack',
    client: 'Lazard Asset Management · Aspire',
    detail:
      'Built portfolio reporting and AI assistant capabilities across a six-service Spring Boot platform. Shipped nine analytics reports with 750+ unit tests, reusable enterprise grid patterns, localisation in 10 languages and an Azure OpenAI assistant with 49 GraphQL tools.',
    place: 'Gurugram',
  },
  {
    period: 'JUL 2025 — JAN 2026',
    company: 'StatusNeo',
    title: 'Senior Consultant · Full Stack Engineering with ETL',
    client: 'McKinsey & Company · Risk of Conflicts',
    detail:
      'Delivered resilient services and high-volume ETL, processing 10K+ records daily and 1M+ records per run. Parallelised batch work to cut runtime by 35–40%.',
    place: 'Gurugram',
  },
  {
    period: 'MAR 2025 — JUN 2025',
    company: 'Altimetrik',
    title: 'Senior Engineer · Platform & Product Engineering',
    client: 'NPCI · Bharat Bill Payment System',
    detail:
      'Developed Java 21 and Spring Boot services for customer onboarding and KYC, with Kafka workflows and RSA/AES-backed authentication.',
    place: 'Bengaluru',
  },
  {
    period: 'JUN 2024 — MAR 2025',
    company: 'Quess Corp Ltd',
    title: 'Digital Engineer',
    client: 'Tata Consumer Products · Master Data Management',
    detail:
      'Built React interfaces in an Nx micro-frontend architecture and REST APIs with Spring Boot. Automated payload generation across 20+ attributes, improving data accuracy by 30%+.',
    place: 'Bengaluru',
  },
  {
    period: 'JUL 2021 — JUN 2024',
    company: 'Infogain',
    title: 'Software Engineer',
    client: 'FedEx · Print on Demand, FedEx Services & TODS',
    detail:
      'Delivered customer-facing Angular features and modernised 12+ Spring MVC components. Raised front-end test coverage to 93.3% and reduced initial load time by up to 35%.',
    place: 'Remote',
  },
  {
    period: 'JAN 2021 — MAY 2021',
    company: 'Big Oh Tech',
    title: 'Full-Stack Trainee',
    client: 'Leela Hotels · BOTSHOT',
    detail:
      'Built hotel-operations features with Angular, Spring Boot and MySQL, and contributed to requirements analysis and performance improvements.',
    place: 'Noida',
  },
]

const skills = [
  {
    heading: 'Backend & architecture',
    items: ['Java', 'Spring Boot', 'Microservices', 'REST APIs', 'GraphQL', 'Spring GraphQL', 'Spring JDBC', 'Apollo GraphQL', 'Kafka', 'JPA / Hibernate', 'Hexagonal architecture', 'Resilience4j'],
  },
  {
    heading: 'Frontend',
    items: ['Angular 21', 'React', 'TypeScript', 'JavaScript', 'Python', 'NgRx', 'Redux Toolkit', 'AG Grid Enterprise', 'Tailwind CSS', 'SCSS'],
  },
  {
    heading: 'Cloud, data & AI',
    items: ['AWS', 'Azure', 'Azure OpenAI', 'Azure Container Apps', 'Docker', 'Kubernetes', 'Jenkins', 'GitLab CI/CD', 'GitHub', 'LangChain', 'LangGraph', 'LangSmith'],
  },
  {
    heading: 'Quality & delivery',
    items: ['JUnit 5', 'Mockito', 'Cucumber', 'JaCoCo', 'Jasmine', 'Karma', 'SonarQube', 'Unit testing', 'Liquibase'],
  },
  {
    heading: 'Data & security',
    items: ['MySQL', 'Sybase ASE / IQ', 'SQL Server', 'Snowflake', 'Redis', 'Caffeine Cache', 'AWS Glue', 'PySpark', 'ETL pipelines', 'Multi-region routing', 'Azure AD JWT', 'Azure Key Vault', 'Rate limiting'],
  },
]

const certifications = [
  'Oracle Certified Associate · Java SE 8 Programmer',
  'AWS Certified Developer · Associate',
  'Angular · Udemy',
  'JavaScript Algorithms and Data Structures · freeCodeCamp',
  'Deep Learning · Coursera',
  'Introduction to Mathematical Thinking · Coursera',
  'Introduction to MongoDB · Coursera',
  'Spring Boot & Microservices · Udemy',
  'Apache Kafka Series · Udemy',
  'Learn DevOps: Docker, Kubernetes, Terraform & Azure DevOps · Udemy',
  'Ultimate RAG BootCamp: LangChain, LangGraph & LangSmith · Udemy',
  'Mastering System Design · Udemy',
  'Advanced React: Design Systems, Patterns & Performance · Udemy',
  'Namaste React · Namaste Dev',
  'Node.js: The Complete Guide · Udemy',
  'Namaste Frontend System Design · Namaste Dev',
  'Angular & Node JS: The MEAN Stack Guide · Udemy',
  'Master Java Unit Testing with Spring Boot and Mockito · Packt',
  'Mastering Data Structures and Algorithms using C and C++',
  'Become a Product Manager · Udemy',
]

function ArrowUpRight() {
  return <span className="arrow-up" aria-hidden="true">↗</span>
}

function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const updateOnline = () => setIsOnline(navigator.onLine)
    window.addEventListener('online', updateOnline)
    window.addEventListener('offline', updateOnline)
    return () => {
      window.removeEventListener('online', updateOnline)
      window.removeEventListener('offline', updateOnline)
    }
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.2, 0.4, 0.6] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const navItems = [
    ['work', 'Selected work'],
    ['experience', 'Experience'],
    ['toolkit', 'Toolkit'],
  ]

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Archit Negi, back to top">
          <span className="monogram">AN</span>
          <span className="wordmark-copy">
            <strong>ARCHIT NEGI</strong>
            <small>SOFTWARE ENGINEER</small>
          </span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map(([id, label]) => (
            <a className={activeSection === id ? 'active' : ''} href={`#${id}`} key={id}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <span className={`network-status ${isOnline ? '' : 'is-offline'}`}>
            <i aria-hidden="true" />{isOnline ? 'AVAILABLE · OFFLINE READY' : 'OFFLINE · CONTENT SAVED'}
          </span>
          <a className="header-contact" href="#contact">Let’s talk <ArrowUpRight /></a>
        </div>
      </header>

      {!isOnline && <div className="offline-notice" role="status">Connection lost. Your portfolio and résumé details remain available on this device.</div>}

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> NEW DELHI, INDIA <span className="eyebrow-dot">·</span> OPEN TO THE NEXT CHALLENGE</p>
            <h1>I make complex<br /><span>systems feel</span><br /><em>simple.</em></h1>
            <p className="hero-intro">Senior software engineer building thoughtful products and dependable platforms for the people who rely on them.</p>
            <div className="hero-actions">
              <a className="button button-bright" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
              <a className="button button-quiet" href={`${import.meta.env.BASE_URL}Archit_Negi_Updated_Resume_Final.pdf`} download>Download résumé <span aria-hidden="true">↗</span></a>
            </div>
            <div className="hero-meta">
              <div><strong>5+</strong><span>years building<br />production software</span></div>
              <div><strong>06</strong><span>teams & clients<br />served end to end</span></div>
              <div><strong>01</strong><span>constant: make<br />the work matter</span></div>
            </div>
          </div>
          <div className="hero-visual" aria-label="Interactive 3D orbital form. Drag with a mouse or swipe sideways on a touch screen to rotate it." role="group">
            <div className="visual-grid" />
            <div className="orbit-scene"><OrbitalScene /></div>
            <div className="visual-label visual-label-top"><span>01 / ENGINEERING</span><span>BUILD WITH INTENT</span></div>
            <div className="visual-label visual-label-bottom"><span className="label-pulse" /> JAVA <b>×</b> SYSTEMS <b>×</b> PEOPLE <span className="scene-touch-hint">SWIPE SIDEWAYS TO ROTATE</span></div>
            <div className="visual-index">AN—26</div>
          </div>
          <a className="scroll-note" href="#work"><span className="scroll-stem" /> SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div><p className="eyebrow">SELECTED WORK <span className="eyebrow-dot">/</span> 2021—26</p><h2>Good engineering.<br /><span>Visible outcomes.</span></h2></div>
            <p className="section-aside">A few of the systems I’ve helped move forward — from investment reporting to secure payments and global logistics.</p>
          </div>
          <div className="work-grid">
            {work.map((project) => (
              <article className={`work-card tone-${project.color}`} key={project.number}>
                <div className="work-card-top"><span className="work-number">{project.number}</span><span className="work-client">{project.client}</span><span className="card-arrow" aria-hidden="true">↗</span></div>
                <div className="work-card-art" aria-hidden="true"><div className="art-orbit art-orbit-one" /><div className="art-orbit art-orbit-two" /><div className="art-core" /><span className="art-caption">SYSTEM / {project.number}</span></div>
                <div className="work-card-content"><h3>{project.title}</h3><p>{project.summary}</p>
                  <div className="impact-grid">{project.impact.map(([value, label]) => <div className="impact-item" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
                  <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
          <div className="work-footnote"><span className="footnote-symbol">✳</span><p>Built for scale, shaped around real users, measured by what changes after launch.</p><a href="#experience">See the full journey <ArrowUpRight /></a></div>
        </section>

        <section className="experience-section section-wrap" id="experience">
          <div className="section-heading experience-heading">
            <div><p className="eyebrow">THE JOURNEY <span className="eyebrow-dot">/</span> 5.9+ YEARS</p><h2>Steady growth.<br /><span>Meaningful scale.</span></h2></div>
            <div className="education-card"><span className="education-icon">✳</span><div><p className="education-label">THE STARTING POINT</p><strong>B.Tech, Computer Science</strong><span>DIT University, Dehradun · 2017—2021</span></div></div>
          </div>
          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={item.company}>
                <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
                <div className="timeline-period">{item.period}</div>
                <div className="timeline-entry"><div className="timeline-title-row"><h3>{item.company}</h3><span>{item.place}</span></div><p className="timeline-role">{item.title}</p><p className="timeline-client">{item.client}</p><p className="timeline-detail">{item.detail}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="toolkit-section section-wrap" id="toolkit">
          <div className="section-heading">
            <div><p className="eyebrow">THE TOOLKIT <span className="eyebrow-dot">/</span> ALWAYS LEARNING</p><h2>Broad enough<br /><span>to connect the dots.</span></h2></div>
            <p className="section-aside">Depth in Java and distributed systems, with the range to join the dots across cloud, data, AI and the interface.</p>
          </div>
          <div className="skill-groups">
            {skills.map((group, index) => (
              <article className="skill-group" key={group.heading}><span className="skill-index">0{index + 1}</span><div><h3>{group.heading}</h3><div className="skill-chips">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></div></article>
            ))}
          </div>
          <details className="certifications">
            <summary><span>Certifications & continued learning</span><span className="cert-count">{certifications.length} <b>+</b></span></summary>
            <ul>{certifications.map((certification) => <li key={certification}>{certification}</li>)}</ul>
          </details>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-stamp" aria-hidden="true"><span>LET’S</span><span>MAKE</span><span>IT</span><span>MATTER ↗</span></div>
          <div className="contact-copy"><p className="eyebrow">HAVE A GOOD PROBLEM?</p><h2>Let’s build<br /><span>the next thing.</span></h2><p className="contact-intro">I’m open to conversations about senior engineering roles, platform work and teams that care about the details.</p>
            <a className="contact-email" href="mailto:arnegi007@gmail.com">arnegi007@gmail.com <ArrowUpRight /></a>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/archit-negi-92ab93192/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
              <a href="https://github.com/archit047" target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
              <a href="https://medium.com/@arnegi007" target="_blank" rel="noreferrer">Medium <ArrowUpRight /></a>
            </div>
          </div>
          <div className="contact-orb"><span className="contact-orb-ring" /><span className="contact-orb-core" /></div>
        </section>
      </main>

      <footer className="site-footer section-wrap"><a className="footer-mark" href="#home">AN<span>© 2026</span></a><p>Thoughtful systems. Useful outcomes. Always in progress.</p><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  )
}

export default App
