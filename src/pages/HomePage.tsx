import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Download, Mail, MapPin, Users } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { AnimatedText } from '../components/AnimatedText'
import { ContactForm } from '../components/ContactForm'
import { Footer } from '../components/Footer'
import { GitHubSection } from '../components/GitHubSection'
import { Header } from '../components/Header'
import { MeshGradient } from '../components/MeshGradient'
import { ProjectVisual } from '../components/ProjectVisual'
import { RecruiterSnapshot } from '../components/RecruiterSnapshot'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { featuredProjects } from '../data/projects'
import { site } from '../data/site'

const skills = [
  ['Programming', ['Java', 'Python', 'C++', 'C']],
  ['Backend', ['JavaScript', 'Node.js', 'Express.js', 'Flask', 'FastAPI']],
  ['Frontend', ['HTML', 'CSS', 'React.js', 'TypeScript', 'Tailwind CSS']],
  ['AI & ML', ['LLMs', 'RAG', 'Prompt Engineering', 'Vector Databases', 'PyTorch', 'Hugging Face']],
  ['Data', ['MongoDB', 'MySQL', 'ChromaDB', 'PostgreSQL', 'FAISS']],
  ['Engineering', ['Docker', 'Git', 'CI/CD', 'Jenkins', 'REST APIs', 'WebSockets']],
]

function SectionTitle({ number, title, text }: { number: string; title: string; text?: string }) {
  return (
    <div className="section-title">
      <span>{number}</span>
      <div>
        <h2>{title}</h2>
        {text ? <p>{text}</p> : null}
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <>
      <Seo
        title="Parthiv Vanapalli — AI Engineer · Open to Internships 2026–27"
        description="B.Tech CSE (2027) · AI intern at VISWAM.AI · RAG systems, async backends, React. Resume, live demo, and case studies for recruiters."
      />
      <Header />
      <main id="main-content">
        <div id="top" />

        {/* ═══ HERO ═══ */}
        <section className="hero" aria-labelledby="hero-title">
          <MeshGradient />
          <div className="hero-copy">
            <motion.div
              className="status-badge"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: .25, duration: .5 }}
            >
              <span className="status-badge__dot" aria-hidden="true" />
              {site.availability}
            </motion.div>

            <motion.p
              className="hero-location"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: .4, duration: .5 }}
            >
              <MapPin size={15} /> {site.location}
            </motion.p>

            <AnimatedText
              id="hero-title"
              text={site.name}
              highlight={site.shortName}
              delay={0.5}
            />

            <motion.p
              className="role-line"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1, duration: .5, ease: [.22, 1, .36, 1] }}
            >
              {site.role}
            </motion.p>

            <motion.p
              className="hero-intro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: .6 }}
            >
              {site.hook}
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: .5 }}
            >
              <a className="button button--primary" href={site.resumePath} target="_blank" rel="noreferrer">
                Download Resume <Download size={16} />
              </a>
              <a className="button button--ghost" href={`mailto:${site.email}?subject=Opportunity%20—%20Parthiv%20Vanapalli`}>
                <Mail size={17} /> {site.email}
              </a>
              <a className="button button--ghost" href={site.github} target="_blank" rel="noreferrer">
                <Code2 size={17} /> GitHub
              </a>
              <a className="button button--ghost" href={site.linkedin} target="_blank" rel="noreferrer">
                <Users size={17} /> LinkedIn
              </a>
            </motion.div>

            <RecruiterSnapshot />
          </div>

          <motion.div
            className="portrait-wrap"
            initial={{ opacity: 0, scale: .92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: .6, duration: .8, ease: [.22, 1, .36, 1] }}
          >
            <div className="portrait-index">01 / 07</div>
            <picture>
              <source media="(max-width: 640px)" srcSet="/assets/parthiv-portrait-560.webp" />
              <img
                src="/assets/parthiv-portrait.webp"
                width="960"
                height="1280"
                fetchPriority="high"
                alt="Vanapalli Venkata Parthiv wearing a navy suit"
              />
            </picture>
            <span className="portrait-line" />
          </motion.div>

          <motion.a
            className="scroll-cue"
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: .5 }}
          >
            Explore work <ArrowDown size={16} />
          </motion.a>
        </section>

        {/* ═══ ABOUT ═══ */}
        <section id="about" className="section section--soft">
          <div className="container">
            <Reveal><SectionTitle number="01" title="About" /></Reveal>
            <div className="about-grid">
              <Reveal variant="fade-left">
                <h3>Engineering systems that turn complex ideas into <em>reliable products.</em></h3>
              </Reveal>
              <Reveal variant="fade-right" className="about-copy">
                <p>
                  I am a {site.degree} student at {site.college}, graduating {site.graduation}. I work across AI applications, backend architecture, and full-stack product development — with a recent AI engineering internship at VISWAM.AI (IIIT Hyderabad & Swecha).
                </p>
                <p>
                  Recruiters: start with my <a href={site.resumePath} target="_blank" rel="noreferrer">resume</a>, the <a href="https://site-security-analyzer.vercel.app" target="_blank" rel="noreferrer">live demo</a>, or email me directly at <a href={`mailto:${site.email}`}>{site.email}</a>.
                </p>
                <div className="education">
                  <span>Education</span>
                  <strong>{site.degree}</strong>
                  <p>{site.college} · 2023–2027</p>
                  <b>CGPA {site.cgpa}</b>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ═══ EXPERIENCE ═══ */}
        <section id="experience" className="section">
          <div className="container">
            <Reveal><SectionTitle number="02" title="Experience" /></Reveal>
            <Reveal variant="scale">
              <article className="experience-row">
                <div className="experience-date">June 2025 — August 2025</div>
                <div>
                  <p className="mono-label">AI Engineering Internship</p>
                  <h3>AI Intern · VISWAM.AI</h3>
                  <p className="experience-org">IIIT Hyderabad & Swecha</p>
                  <ul>
                    <li>Built modular LLM pipelines for data preprocessing, inference, and structured response generation.</li>
                    <li>Debugged end-to-end AI workflows in a production-like environment at IIIT Hyderabad.</li>
                    <li>Collaborated on scalable backend integrations with emphasis on reliability and maintainability.</li>
                  </ul>
                </div>
              </article>
            </Reveal>
          </div>
        </section>

        {/* ═══ PROJECTS ═══ */}
        <section id="projects" className="section section--dark">
          <div className="container">
            <Reveal><SectionTitle number="03" title="Featured Projects" text="Five strongest builds — each with a full case study. One live demo deployed." /></Reveal>
            <div className="projects-list">
              {featuredProjects.map((project, index) => (
                <Reveal key={project.slug} variant={index % 2 === 0 ? 'fade-left' : 'fade-right'} delay={index * 0.05}>
                  <article className="project-row" style={{ '--project-accent': project.accent } as React.CSSProperties}>
                    <span className="project-number">0{index + 1}</span>
                    <ProjectVisual project={project} />
                    <div className="project-copy">
                      <p className="mono-label">{project.category}</p>
                      <h3>{project.name}</h3>
                      <p>{project.summary}</p>
                      <div className="tech-list">
                        {project.technologies.slice(0, 5).map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                      <div className="project-actions">
                        <Link to={`/projects/${project.slug}`}>View case study <ArrowRight size={16} /></Link>
                        <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
                        {project.demoUrl ? <a href={project.demoUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a> : null}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ SKILLS ═══ */}
        <section id="skills" className="section">
          <div className="container">
            <Reveal><SectionTitle number="04" title="Technical Skills" /></Reveal>
            <div className="skills-grid">
              {skills.map(([group, items], index) => (
                <Reveal className="skill-group" key={group as string} variant="scale" delay={index * 0.06}>
                  <h3>{group}</h3>
                  <div>
                    {(items as string[]).map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="achievement-rail">
              <Reveal variant="fade-left">
                <div>
                  <strong>300+</strong>
                  <span>Data Structures & Algorithms problems solved on LeetCode</span>
                </div>
              </Reveal>
              <Reveal variant="fade-right">
                <div>
                  <strong>Top 10,000</strong>
                  <span>Teams shortlisted in AI For Bharat Round 1 (ongoing)</span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ═══ GITHUB ═══ */}
        <section id="github" className="section section--soft">
          <div className="container">
            <Reveal><SectionTitle number="05" title="GitHub" text="Live repository stats when deployed — curated project repos only in fallback mode." /></Reveal>
            <Reveal variant="scale"><GitHubSection /></Reveal>
          </div>
        </section>

        {/* ═══ RESUME ═══ */}
        <section id="resume" className="section">
          <div className="container">
            <Reveal><SectionTitle number="06" title="Resume" /></Reveal>
            <Reveal variant="blur">
              <div className="resume-panel">
                <div className="resume-copy">
                  <p className="mono-label">Two-page engineering resume · PDF</p>
                  <h3>A concise view of my education, experience, projects, achievements, and technical foundation.</h3>
                  <div className="resume-facts">
                    <span>AI Intern · VISWAM.AI · June–August 2025</span>
                    <span>B.Tech CSE · 2023–2027 · CGPA 8.3/10</span>
                    <span>Hyderabad, India</span>
                  </div>
                  <div className="hero-actions">
                    <a className="button button--primary" href={site.resumePath} target="_blank" rel="noreferrer">
                      View Resume <ArrowUpRight size={16} />
                    </a>
                    <a className="button button--ghost" href={site.resumePath} download>
                      <Download size={17} /> Download PDF
                    </a>
                  </div>
                </div>
                <div className="resume-sheet" aria-hidden="true">
                  <div className="sheet-name">Vanapalli Venkata Parthiv</div>
                  <div className="sheet-line sheet-line--blue" />
                  <div className="sheet-section">EDUCATION</div>
                  <div className="sheet-line" />
                  <div className="sheet-line short" />
                  <div className="sheet-section">EXPERIENCE</div>
                  <div className="sheet-line" />
                  <div className="sheet-line" />
                  <div className="sheet-line short" />
                  <div className="sheet-section">PROJECTS</div>
                  <div className="sheet-line" />
                  <div className="sheet-line" />
                  <div className="sheet-line short" />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ═══ CONTACT ═══ */}
        <section id="contact" className="section section--contact">
          <div className="container">
            <Reveal><SectionTitle number="07" title="Contact" /></Reveal>
            <div className="contact-grid">
              <Reveal variant="fade-left">
                <div className="contact-copy">
                  <h3>Ready to hire? <em>Let's talk.</em></h3>
                  <p>I respond to recruiter and hiring-manager emails within 24 hours. For AI engineering, full-stack, or internship roles, send a message or connect on LinkedIn.</p>
                  <div className="contact-links">
                    <a href={`mailto:${site.email}?subject=Opportunity%20—%20Parthiv%20Vanapalli`}>{site.email} <ArrowUpRight size={15} /></a>
                    <a href={site.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
                    <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
                    <a href={site.resumePath} target="_blank" rel="noreferrer">Resume PDF <ArrowUpRight size={15} /></a>
                  </div>
                </div>
              </Reveal>
              <Reveal variant="fade-right"><ContactForm /></Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
