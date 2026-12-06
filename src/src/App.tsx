
import { useState, useEffect } from 'react';
import { translations, type Language } from './data/translations';
import './App.css';
import homeBackground from './assets/home-background.png';

type SkillCategory =
  | 'programming'
  | 'frontend'
  | 'backend'
  | 'data'
  | 'tools';

const skillDetails: Record<
  SkillCategory,
  { title: string; skills: string[]; description: string }
> = {
  programming: {
    title: 'Programming Languages',
    skills: ['Python', 'C++', 'Java', 'SQL'],
    description: 'Languages for logic and problem solving.',
  },
  frontend: {
    title: 'Frontend Development',
    skills: ['HTML', 'CSS', 'Angular', 'React', 'TypeScript'],
    description: 'Building interfaces and interactive experiences.',
  },
  backend: {
    title: 'Backend Development',
    skills: ['Django'],
    description: 'Working with server-side application logic.',
  },
  data: {
    title: 'Data & Analytics',
    skills: ['Machine Learning', 'Excel'],
    description: 'Exploring data and understanding patterns.',
  },
  tools: {
    title: 'Tools & Technologies',
    skills: ['Git', 'GitHub', 'VS Code'],
    description: 'Tools for development and version control.',
  },
};

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [selectedSkill, setSelectedSkill] =
    useState<SkillCategory | null>(null);

  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedSkill(null);
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <div className="app">
      <header className="header">
        <a href="#home" className="logo">RM.</a>

        <nav className="navigation">
          {Object.entries(t.nav).map(([key, value]) => (
            <a key={key} href={`#${key}`}>
              {value}
            </a>
          ))}
        </nav>

        <div className="languages">
          {(['kk', 'ru', 'en'] as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={language === lang ? 'active' : ''}
              data-testid={`lang-${lang}`}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <main>
        {/* HOME */}
        <section
          className="hero"
          id="home"
          data-section="intro"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(12, 8, 30, 0.88) 0%, rgba(12, 8, 30, 0.65) 50%, rgba(12, 8, 30, 0.15) 100%), url(${homeBackground})`,
          }}
        >
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot"></span>
              INFORMATION SYSTEMS STUDENT
            </div>

            <p className="greeting">{t.hero.greeting}</p>

            <h1>{t.hero.name}</h1>

            <h2>{t.hero.role}</h2>

            <p className="description">{t.hero.description}</p>

            <div className="hero-buttons">
              <a href="#projects" className="hero-button">
                {t.nav.projects}
                <span>↗</span>
              </a>

              <a href="#contact" className="hero-button secondary">
                {t.nav.contact}
              </a>
            </div>

            <div className="hero-info">
              <div className="hero-info-card">
                <span className="hero-info-label">UNIVERSITY</span>
                <strong>KBTU</strong>
              </div>

              <div className="hero-info-card">
                <span className="hero-info-label">STUDY PERIOD</span>
                <strong>2024 — 2028</strong>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-glow"></div>

            <div className="hero-photo-frame">
              <img
                src="/profile-photo.jpg"
                alt="My portrait"
                className="hero-photo"
              />
            </div>

            <div className="hero-orbit orbit-one"></div>
            <div className="hero-orbit orbit-two"></div>
          </div>
        </section>

        {/* ABOUT */}
        <section
          className="content-section about-section"
          id="about"
          data-section="about"
        >
          <p className="section-label">01 / GETTING TO KNOW ME</p>

          <div className="about-heading">
            <div>
              <p className="about-subtitle">BEYOND THE CODE</p>
              <h2>
                More than just
                <br />
                an IT student.
              </h2>
            </div>

            <p className="about-intro">
              A calm mind, ambitious goals and a passion
              for turning ideas into something real.
            </p>
          </div>

          <div className="about-grid">
            <div className="about-card about-profile">
              <img src="/about-me.jpg" alt="My portrait" />

              <div className="about-profile-overlay">
                <span className="about-card-label">01 / WHO I AM</span>
                <h3>
                  Calm mind.
                  <br />
                  Ambitious mindset.
                </h3>
                <p>
                  I enjoy taking initiative, leading teams
                  and turning ideas into results.
                </p>
              </div>
            </div>

            <div className="about-card about-interests">
              <div className="about-card-heading">
                <span className="about-card-label">
                  02 / BEYOND TECHNOLOGY
                </span>
                <h3>Things I enjoy</h3>
              </div>

              <div className="interest-list">
                <div className="interest-item">
                  <img src="/football.jpg" alt="Football stadium" />
                  <span>Football</span>
                </div>

                <div className="interest-item">
                  <img src="/piano.jpg" alt="Piano keys" />
                  <span>Playing piano</span>
                </div>

                <div className="interest-item">
                  <img src="/gaming.jpg" alt="Gaming setup" />
                  <span>Gaming</span>
                </div>

                <div className="interest-item">
                  <img src="/travel.jpg" alt="Travel and city lights" />
                  <span>Travelling</span>
                </div>
              </div>
            </div>

            <div className="about-card about-thinking">
              <span className="about-card-label">03 / HOW I THINK</span>
              <h3>
                Think ahead.
                <br />
                Adapt. Lead.
              </h3>
              <p>
                I am fascinated by people who can predict
                different scenarios and think several steps ahead.
                I value persistence and hard work.
              </p>

              <div className="about-keywords">
                <span>Leadership</span>
                <span>Persistence</span>
                <span>Strategy</span>
              </div>
            </div>

            <div className="about-card about-creative">
              <img src="/creative.jpg" alt="Creative workspace" />

              <div className="about-creative-overlay">
                <span className="about-card-label">
                  04 / CREATIVE MIND
                </span>
                <h3>
                  Ideas into
                  <br />
                  visual experiences.
                </h3>
                <p>Frontend · UI Design · Content Creation</p>
              </div>
            </div>

            <div className="about-card about-ambition">
              <span className="about-card-label">
                05 / WHAT DRIVES ME
              </span>
              <div className="ambition-number">∞</div>
              <h3>Freedom is the goal.</h3>
              <p>
                My ambition is to become independent,
                financially stable and free to choose
                how I spend my time.
              </p>
            </div>
          </div>

          <div className="about-quote">
            <span>MY PERSONAL MINDSET</span>
            <h3>Work hard. Think ahead. Enjoy the process.</h3>
          </div>
        </section>

        {/* EDUCATION */}
        <section
          className="content-section"
          id="education"
          data-section="education"
        >
          <p className="section-label">02 / EDUCATION</p>

          <div className="education-heading">
            <p className="about-subtitle">{t.education.subtitle}</p>
            <h2>{t.education.title}</h2>
          </div>

          <div className="education-card education-horizontal">
            <div className="education-photo">
              <img src="/kbtu.jpg" alt="KBTU" />
            </div>

            <div className="education-info">
              <div className="education-top">
                <span className="education-period">
                  {t.education.period}
                </span>

                <span className="education-status">
                  <span className="status-dot"></span>
                  {t.education.status}
                </span>
              </div>

              <div className="education-main">
                <div>
                  <h3>{t.education.university}</h3>
                  <p className="education-degree">
                    {t.education.degree}
                  </p>
                </div>
              </div>

              <div className="education-bottom">
                <p>{t.education.description}</p>
              </div>
            </div>
          </div>

          <div className="education-card education-horizontal school-card">
            <div className="education-photo">
              <img src="/school.jpg" alt="Gymnasium No. 38" />
            </div>

            <div className="education-info">
              <div className="education-top">
                <span className="education-period">
                  {t.education.schoolPeriod}
                </span>

                <span className="education-status">
                  <span className="status-dot"></span>
                  {t.education.schoolStatus}
                </span>
              </div>

              <div className="education-main">
                <div>
                  <h3>{t.education.school}</h3>
                  <p className="education-degree">
                    {t.education.schoolDegree}
                  </p>
                </div>
              </div>

              <div className="education-bottom">
                <p>{t.education.schoolDescription}</p>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section
          className="content-section skills-section"
          id="skills"
          data-section="skills"
        >
          <p className="section-label">03 / TECHNICAL SKILLS</p>

          <div className="skills-heading">
            <div>
              <p className="about-subtitle">MY TOOLKIT</p>
              <h2>Technologies I work with.</h2>
            </div>

            <p>
              A collection of tools and technologies I use
              to learn, develop and build digital solutions.
            </p>
          </div>

          <div className="skills-grid">
            <button
              type="button"
              className="skill-card skill-programming"
              onClick={() => setSelectedSkill('programming')}
            >
              <div className="skill-card-top">
                <span className="skill-number">01</span>
                <span className="skill-symbol">{"</>"}</span>
              </div>
              <h3>Programming Languages</h3>
              <p>Languages for logic and problem solving.</p>
              <div className="skill-tags">
                {skillDetails.programming.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </button>

            <button
              type="button"
              className="skill-card skill-frontend"
              onClick={() => setSelectedSkill('frontend')}
            >
              <div className="skill-card-top">
                <span className="skill-number">02</span>
                <span className="skill-symbol">◈</span>
              </div>
              <h3>Frontend Development</h3>
              <p>Building interfaces and interactive experiences.</p>
              <div className="skill-tags">
                {skillDetails.frontend.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </button>

            <button
              type="button"
              className="skill-card skill-backend"
              onClick={() => setSelectedSkill('backend')}
            >
              <div className="skill-card-top">
                <span className="skill-number">03</span>
                <span className="skill-symbol">⌘</span>
              </div>
              <h3>Backend Development</h3>
              <p>Working with server-side application logic.</p>
              <div className="skill-tags">
                {skillDetails.backend.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </button>

            <button
              type="button"
              className="skill-card skill-data"
              onClick={() => setSelectedSkill('data')}
            >
              <div className="skill-card-top">
                <span className="skill-number">04</span>
                <span className="skill-symbol">▥</span>
              </div>
              <h3>Data & Analytics</h3>
              <p>Exploring data and understanding patterns.</p>
              <div className="skill-tags">
                {skillDetails.data.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </button>

            <button
              type="button"
              className="skill-card skill-tools"
              onClick={() => setSelectedSkill('tools')}
            >
              <div className="skill-card-top">
                <span className="skill-number">05</span>
                <span className="skill-symbol">⚙</span>
              </div>
              <h3>Tools & Technologies</h3>
              <p>Tools for development and version control.</p>
              <div className="skill-tags">
                {skillDetails.tools.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </button>
          </div>

          {/* SKILL POPUP */}
          {selectedSkill && (
            <div
              className="skill-modal-overlay"
              onClick={() => setSelectedSkill(null)}
            >
              <div
                className="skill-modal"
                onClick={(event) => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="skill-modal-title"
              >
                <button
                  type="button"
                  className="skill-modal-close"
                  onClick={() => setSelectedSkill(null)}
                  aria-label="Close"
                >
                  ×
                </button>

                <span className="skill-number">
                  MY TECHNICAL TOOLKIT
                </span>

                <h3 id="skill-modal-title">
                  {skillDetails[selectedSkill].title}
                </h3>

                <div className="skill-modal-tags">
                  {skillDetails[selectedSkill].skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <p>{skillDetails[selectedSkill].description}</p>
              </div>
            </div>
          )}

        </section>

        {/* LEARNING PORTFOLIO */}
        <section
          id="learning"
          data-section="learning"
          className="section learning-section"
        >
          <div className="section-label">04 / LEARNING</div>

          <div className="learning-heading">
            <p className="section-subtitle">{t.learning.subtitle}</p>
            <h2>{t.learning.title}</h2>
          </div>

          <div className="learning-grid">
            {t.learning.groups.map((group, index) => (
              <div className="learning-card" key={group.name}>
                <div className="learning-card-top">
                  <span className="learning-number">
                    0{index + 1}
                  </span>
                  <span className="learning-icon">✦</span>
                </div>

                <h3>{group.name}</h3>

                <ul>
                  {group.subjects.map((subject) => (
                    <li key={subject}>
                      {subject}
                    </li>
                  ))}
                </ul>


              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section
          id="projects"

          data-section="projects"
          className="section projects-section"
        >
          <div className="section-label">05 / PROJECTS</div>

          <div className="projects-heading">
            <p className="section-subtitle">{t.projects.subtitle}</p>
            <h2>{t.projects.title}</h2>
          </div>

          <div className="projects-grid">
            {t.projects.items.map((project, index) => (
              <div className="project-card" key={project.name}>
                <div className="project-card-top">
                  <span className="project-number">
                    0{index + 1}
                  </span>
                  <span className="project-arrow">↗</span>
                </div>

                <div className="project-card-content">
                  <span className="project-tag">{project.tag}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ACTIVITIES */}
        <section
          id="activities"
          data-section="activities"
          className="section activities-section"
        >
          <div className="section-label">06 / ACTIVITIES</div>

          <div className="activities-heading">
            <p className="section-subtitle">{t.activities.subtitle}</p>
            <h2>{t.activities.title}</h2>
          </div>

          <div className="activities-grid">
            {t.activities.items.map((activity, index) => (
              <div className="activity-card" key={activity.name}>
                <div className="activity-card-top">
                  <span className="activity-number">
                    0{index + 1}
                  </span>
                  <span className="activity-icon">✦</span>
                </div>

                <div className="activity-card-content">
                  <span className="activity-tag">{activity.tag}</span>
                  <h3>{activity.name}</h3>
                  <p>{activity.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PLANS */}
        <section
          id="plans"
          data-section="plans"
          className="section plans-section"
        >
          <div className="section-label">07 / FUTURE GOALS</div>

          <div className="plans-heading">
            <p className="section-subtitle">{t.plans.subtitle}</p>
            <h2>{t.plans.title}</h2>
          </div>

          <div className="plans-grid">
            {t.plans.items.map((plan, index) => (
              <div className="plan-card" key={plan.name}>
                <div className="plan-card-top">
                  <span className="plan-number">0{index + 1}</span>
                  <span className="plan-icon">✧</span>
                </div>

                <div className="plan-card-content">
                  <span className="plan-tag">{plan.tag}</span>
                  <h3>{plan.name}</h3>
                  <p>{plan.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          data-section="contact"
          className="section contact-section"
        >
          <div className="section-label">08 / CONTACT</div>

          <div className="contact-content">
            <p className="section-subtitle">LET'S CONNECT</p>

            <h2>{t.contact.title}</h2>

            <p className="contact-description">
              {t.contact.text}
            </p>

            <a
              href="https://github.com/RamazanMNB"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-button"
            >
              {t.contact.github}
              <span>↗</span>
            </a>
          </div>
        </section>
      </main>


    <footer className="footer">
      <div className="footer-content">
        <p>
          © 2026 {t.hero.name}. {t.footer.rights}
        </p>
        <span>Designed with a Vice City inspiration.</span>
      </div>

      <div className="footer-privacy">
        <h3>{t.footer.privacyTitle}</h3>
        <p>{t.footer.privacyText}</p>
      </div>
    </footer>

    </div>
  );
}

export default App;
