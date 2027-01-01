'use client'

import { useState } from 'react'

const JOURNEY = [
  {
    year: 'September 2025 – December 2025',
    role: 'DevOps Engineer',
    company: 'CHEZ DARKOUM',
    desc: 'Designed the technical and business strategy for a Moroccan fast-food project, including branding, communication strategy, online presence, and cloud-based infrastructure planning.',
    stack: ['Business Strategy', 'ArgoCD', 'Terraform', 'GCP', 'Project Management'],
    icon: '🚀',
  },
  {
    year: '2024 – 2025',
    role: 'Infrastructure Engineer',
    company: 'ATOS',
    desc: 'Deployment and administration of GitLab and Keycloak on GCP/GKE. Built CI/CD pipelines with GitLab CI, managed Kubernetes environments with Helm and Terraform, and configured monitoring and cloud infrastructure automation',
    stack: ['Gitlab CI/CD', 'Kubernetes', 'Docker', 'ArgoCD', 'Terraform', 'VMware', 'Prometheus', 'Grafana'],
    icon: '⚙️',
  },
  {
    year: ' September 2023 – September 2024',
    role: 'Full Stack Developer',
    company: 'Atos',
    desc: 'Developed and maintained web applications using Next.js and NestJS. Worked on REST APIs, authentication with JWT, database integration with Prisma, and front-end/back-end feature implementation.',
    stack: ['Next.js', 'Nest.js', 'PostgreSQL', 'Docker', 'Prisma'],
    icon: '🛡️',
  },
  {
    year: 'September 2022 – September 2023',
    role: 'OUT',
    company: 'Full Stack Developer',
    desc: 'Developed and maintained internal mobile applications using C#, ASP.NET MVC, and Xamarin. Implemented SQL Server databases and built APIs for data management and system integrations.',
    stack: ['C#', 'ASP.NET MVC', 'Xamarin', 'SQL Server', 'API'],
    icon: '🖥️',
  },
]

const SKILLS = [
  { name: 'CI/CD Pipelines', pct: 95, color: 'var(--purple)' },
  { name: 'Kubernetes / Helm', pct: 92, color: 'var(--cyan)' },
  { name: 'Terraform / IaC', pct: 90, color: 'var(--purple)' },
  { name: 'GCP / Cloud', pct: 88, color: 'var(--cyan)' },
  { name: 'Docker / OCI', pct: 93, color: 'var(--cyan)' },
  { name: 'Observability', pct: 82, color: 'var(--purple)' },
]

export default function Journey() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="journey" className="section">
      <div style={{ maxWidth: 1100, margin: 'auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>
            Experience
          </div>
          <h2 className="section-title gradient-text">My Tech Journey</h2>
          <p className="section-subtitle">
            From sysadmin to cloud-native — the road that shaped me
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 60,
            alignItems: 'start',
          }}
          className="journey-grid"
        >
          {/* Timeline Accordion */}
          <div style={{ position: 'relative', paddingLeft: 48 }}>
            <div className="timeline-line " />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {JOURNEY.map((item, i) => (
                <div key={i} style={{ position: 'relative' }}>
                  <div
                    className="timeline-dot"
                    style={{ background: open === i ? 'var(--cyan)' : 'var(--bg)' }}
                  />
                  <div
                    className="glass"
                    style={{
                      borderColor:
                        open === i ? 'rgba(0,212,255,0.3)' : 'var(--border)',
                      transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                    }}
                  >
                    <button
                      id={`journey-item-${i}`}
                      type="button"
                      aria-expanded={open === i}
                      aria-controls={`journey-panel-${i}`}
                      onClick={() => setOpen(open === i ? null : i)}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '16px 34px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 14,
                      }}
                    >
                      <span>
                        <span
                          style={{
                            display: 'block',
                            fontSize: '0.75rem',
                            fontFamily: 'var(--font-mono)',
                            color: 'var(--cyan)',
                          }}
                        >
                          {item.year.trim()}
                        </span>
                        <span
                          style={{
                            display: 'block',
                            fontWeight: 700,
                            color: 'var(--text)',
                            fontSize: '0.95rem',
                            marginTop: 2,
                          }}
                        >
                          <span aria-hidden="true">{item.icon}</span> {item.role}
                        </span>
                        <span
                          style={{
                            display: 'block',
                            color: 'var(--text-muted)',
                            fontSize: '0.8rem',
                          }}
                        >
                          @ {item.company}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        style={{
                          color: 'var(--cyan)',
                          transition: 'transform 0.3s ease',
                          transform: open === i ? 'rotate(90deg)' : 'none',
                          flexShrink: 0,
                        }}
                      >
                        ▶
                      </span>
                    </button>

                    <div
                      id={`journey-panel-${i}`}
                      role="region"
                      aria-labelledby={`journey-item-${i}`}
                      className={`accordion-body${open === i ? ' open' : ''}`}
                    >
                      <div>
                        <p
                          style={{
                            color: 'var(--text-muted)',
                            fontSize: '0.875rem',
                            lineHeight: 1.7,
                            padding: '0 34px 12px',
                          }}
                        >
                          {item.desc}
                        </p>
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 6,
                            padding: '0 34px 16px',
                          }}
                        >
                          {item.stack.map((s) => (
                            <span key={s} className="badge badge-cyan">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skill Bars */}
          <div>
            <h3
              style={{
                fontWeight: 700,
                fontSize: '1.25rem',
                marginBottom: '1.5rem',
                color: 'var(--text)',
              }}
            >
              Core Competencies
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              {SKILLS.map((skill, i) => (
                <div key={skill.name}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: 8,
                      fontSize: '0.875rem',
                    }}
                  >
                    <span style={{ fontWeight: 600, color: 'var(--text)' }}>
                      {skill.name}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        color: skill.color === 'var(--purple)' ? 'var(--purple-text)' : skill.color,
                        fontSize: '0.8rem',
                      }}
                    >
                      {skill.pct}%
                    </span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-bar-fill"
                      style={{
                        width: `${skill.pct}%`,
                        animationDelay: `${i * 0.15}s`,
                        background: `linear-gradient(90deg, ${skill.color}, ${i % 2 === 0 ? 'var(--purple)' : 'var(--cyan)'})`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 16,
                marginTop: 40,
              }}
            >
              {[
                { val: '3+', label: 'Years Exp.' },
                { val: '10+', label: 'Projects' },
                { val: '99.9%', label: 'Uptime SLA' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="glass"
                  style={{ padding: '16px', textAlign: 'center' }}
                >
                  <div
                    className="gradient-text"
                    style={{ fontSize: '1.5rem', fontWeight: 800 }}
                  >
                    {s.val}
                  </div>
                  <div
                    style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: 4 }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .journey-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
