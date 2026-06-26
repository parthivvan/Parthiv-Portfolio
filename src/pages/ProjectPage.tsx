import { ArrowLeft, ArrowUpRight, Check, AlertTriangle, Lightbulb, Zap, ShieldQuestion } from 'lucide-react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { ProjectVisual } from '../components/ProjectVisual'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { getProject } from '../data/projects'
import '../project-page.css'

export default function ProjectPage() {
  const { slug = '' } = useParams()
  const project = getProject(slug)
  const navigate = useNavigate()

  if (!project) return <Navigate to="/404" replace />

  function goBack(event: React.MouseEvent) {
    event.preventDefault()
    navigate('/')
    setTimeout(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }), 100)
  }

  return (
    <>
      <Seo title={`${project.name} — Parthiv`} description={project.summary} path={`/projects/${project.slug}`} />
      <Header />
      <main className="project-page" style={{ '--accent': project.accent } as React.CSSProperties}>
        <div className="container">
          <a className="back-link" href="/#projects" onClick={goBack}>
            <ArrowLeft size={16} /> All projects
          </a>
          <div className="case-hero">
            <div>
              <p className="mono-label">{project.category}</p>
              <h1>{project.name}</h1>
              <p>{project.summary}</p>
              <div className="case-actions">
                <a className="button button--primary" href={project.githubUrl} target="_blank" rel="noreferrer">
                  View GitHub <ArrowUpRight size={16} />
                </a>
                {project.demoUrl ? (
                  <a className="button button--ghost" href={project.demoUrl} target="_blank" rel="noreferrer">
                    Live Demo <ArrowUpRight size={16} />
                  </a>
                ) : null}
              </div>
            </div>
            <ProjectVisual project={project} large />
          </div>
          {project.attribution ? <p className="attribution">{project.attribution}</p> : null}
          <div className="case-body">
            <aside>
              <a href="#overview">Overview</a>
              <a href="#problem">Problem</a>
              <a href="#solution">Solution & Architecture</a>
              <a href="#technologies">System Technologies</a>
              <a href="#features">Engineering Features</a>
              <a href="#performance">Performance & Scale</a>
              <a href="#challenges">Challenges & Trade-offs</a>
              <a href="#impact">Impact & Complexity</a>
            </aside>
            <div className="case-content">
              <Reveal>
                <section id="overview">
                  <span>01</span>
                  <h2>Overview</h2>
                  <div className="section-content">
                    <p>{project.overview}</p>
                  </div>
                </section>
              </Reveal>

              <Reveal>
                <section id="problem">
                  <span>02</span>
                  <h2>Problem</h2>
                  <div className="section-content">
                    <p>{project.problem}</p>
                  </div>
                </section>
              </Reveal>

              <Reveal>
                <section id="solution">
                  <span>03</span>
                  <h2>Solution & Architecture</h2>
                  <div className="section-content">
                    <p>{project.solution}</p>
                    {project.solutionList && (
                      <ul className="pipeline-list">
                        {project.solutionList.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    )}
                    {project.architecture && project.architecture.length > 0 && (
                      <div className="architecture-section">
                        <h3>System Architecture Flow</h3>
                        <div className="architecture-flow">
                          {project.architecture.map((step, i) => (
                            <div className="arch-step" key={i}>
                              <div className="arch-step-number">{i + 1}</div>
                              <div className="arch-step-content">
                                <h4>{step.step}</h4>
                                <p>{step.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              </Reveal>

              <Reveal>
                <section id="technologies">
                  <span>04</span>
                  <h2>System Technologies</h2>
                  <div className="section-content">
                    {project.techGroups && project.techGroups.length > 0 ? (
                      <div className="tech-groups-grid">
                        {project.techGroups.map((group) => (
                          <div className="tech-group-card" key={group.group}>
                            <h3>{group.group}</h3>
                            <div className="tech-group-pills">
                              {group.technologies.map((tech) => (
                                <span key={tech}>{tech}</span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="technology-grid">
                        {project.technologies.map((technology) => (
                          <div key={technology}>{technology}</div>
                        ))}
                      </div>
                    )}
                  </div>
                </section>
              </Reveal>

              <Reveal>
                <section id="features">
                  <span>05</span>
                  <h2>Engineering Features</h2>
                  <div className="section-content">
                    <ul className="feature-list">
                      {project.features.map((feature) => (
                        <li key={feature}>
                          <Check size={17} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </Reveal>

              {project.performance && project.performance.length > 0 && (
                <Reveal>
                  <section id="performance">
                    <span>06</span>
                    <h2>Performance & Scale</h2>
                    <div className="section-content">
                      <ul className="performance-list">
                        {project.performance.map((perf, i) => (
                          <li key={i}>
                            <Zap size={18} />
                            {perf}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>
                </Reveal>
              )}

              {project.challenges && project.challenges.length > 0 && (
                <Reveal>
                  <section id="challenges">
                    <span>07</span>
                    <h2>Challenges & Trade-offs</h2>
                    <div className="section-content">
                      <div className="challenges-grid">
                        {project.challenges.map((item, i) => (
                          <div className="challenge-card" key={i}>
                            <div className="challenge-box">
                              <div>
                                <h4><AlertTriangle size={18} /> Challenge</h4>
                                <p>{item.challenge}</p>
                              </div>
                            </div>
                            <div className="solution-box">
                              <div>
                                <h4><Lightbulb size={18} /> Solution</h4>
                                <p>{item.solution}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                </Reveal>
              )}

              {((project.achievements && project.achievements.length > 0) || project.whyItsHard) && (
                <Reveal>
                  <section id="impact">
                    <span>08</span>
                    <h2>Impact & Complexity</h2>
                    <div className="section-content">
                      {project.achievements && project.achievements.length > 0 && (
                        <div className="achievements-section">
                          <h3>Key Achievements</h3>
                          <ul className="feature-list" style={{ marginBottom: project.whyItsHard ? '1rem' : '0' }}>
                            {project.achievements.map((ach, i) => (
                              <li key={i}>
                                <Check size={17} style={{ color: '#06d6a0' }} />
                                {ach}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {project.whyItsHard && (
                        <div className="why-hard-box">
                          <h3><ShieldQuestion size={24} style={{ color: 'var(--accent, #7c5cfc)' }} /> Why is this hard?</h3>
                          <p>{project.whyItsHard}</p>
                        </div>
                      )}
                    </div>
                  </section>
                </Reveal>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}