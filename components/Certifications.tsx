'use client'

type Cert = {
  name: string
  shortName: string
  issuer: string
  icon: string
  color: string
  glow: string
  border: string
  year: string
  id: string
  /** Public verification URL. The card is a link only when this is set. */
  url?: string
}

export const CERTS: Cert[] = [
  {
    name: 'Develop Serverless Applications on Cloud Run',
    shortName: 'GCP DevOps',
    issuer: 'Google Cloud',
    icon: '☁️',
    color: '#4285F4',
    glow: 'rgba(66,133,244,0.3)',
    border: 'rgba(66,133,244,0.3)',
    year: '2024',
    id: 'GCP-DEVOPS-2024',
    url: undefined,
  },
  {
    name: 'Integrate Vertex AI Search and Conversation into Voice and Chat Apps',
    shortName: 'GCP Vertex AI',
    issuer: 'Google Cloud',
    icon: '⎈',
    color: '#326CE5',
    glow: 'rgba(50,108,229,0.3)',
    border: 'rgba(50,108,229,0.3)',
    year: '2024',
    id: 'GCP-AI',
    url: undefined,
  },
  {
    name: 'HashiCorp Certified:\nTerraform Associate',
    shortName: 'Terraform',
    issuer: 'HashiCorp',
    icon: '🔷',
    color: '#7B42BC',
    glow: 'rgba(123,66,188,0.3)',
    border: 'rgba(123,66,188,0.3)',
    year: '2023',
    id: 'TF-ASSOC-2023',
    url: undefined,
  },
  {
    name: 'IT Essentials',
    shortName: 'IT Essentials',
    issuer: 'Cisco',
    icon: '🟠',
    color: '#FF9900',
    glow: 'rgba(255,153,0,0.3)',
    border: 'rgba(255,153,0,0.3)',
    year: '2018',
    id: 'IT-ESSENTIALS',
    url: undefined,
  },
  {
    name: 'Session de l\'etudiant Créateur',
    shortName: 'Session de l\'etudiant Créateur',
    issuer: 'CGI GRAND LILLE',
    icon: '⎈',
    color: '#00D8FF',
    glow: 'rgba(0,216,255,0.3)',
    border: 'rgba(0,216,255,0.3)',
    year: '2020',
    id: 'CKAD-2023',
    url: undefined,
  },

]

function CertLink({ cert, children }: { cert: Cert; children: React.ReactNode }) {
  if (!cert.url) return <div>{children}</div>
  return (
    <a
      href={cert.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${cert.shortName} certificate`}
      style={{ textDecoration: 'none', display: 'block' }}
    >
      {children}
    </a>
  )
}

export default function Certifications() {
  return (
    <section id="certs" className="section">
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>
            Credentials
          </div>
          <h2 className="section-title gradient-text">Certifications</h2>
          <p className="section-subtitle">
            Verified expertise across cloud, Kubernetes, and infrastructure
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(300px, 100%), 1fr))',
            gap: 20,
          }}
        >
          {CERTS.map((cert) => (
            <CertLink key={cert.id} cert={cert}>
              <div
                className="glass"
                style={{
                  padding: '24px',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement
                  el.style.borderColor = cert.border
                  el.style.boxShadow = `0 0 30px ${cert.glow}, 0 8px 32px rgba(0,0,0,0.3)`
                  el.style.transform = 'translateY(-4px)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement
                  el.style.borderColor = 'var(--border)'
                  el.style.boxShadow = 'none'
                  el.style.transform = 'none'
                }}
              >
                {/* Accent line */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 2,
                    background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)`,
                    opacity: 0.6,
                  }}
                />

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                  {/* Icon */}
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 12,
                      background: `rgba(${cert.color.slice(1).match(/.{2}/g)!.map(h => parseInt(h, 16)).join(',')}, 0.15)`,
                      border: `1px solid ${cert.border}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.4rem',
                      flexShrink: 0,
                    }}
                  >
                    {cert.icon}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        color: 'var(--text)',
                        lineHeight: 1.4,
                        marginBottom: 4,
                        whiteSpace: 'pre-line',
                      }}
                    >
                      {cert.name}
                    </div>
                    <div
                      style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginBottom: 12 }}
                    >
                      {cert.issuer}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem',
                          color: `color-mix(in srgb, ${cert.color} 60%, white)`,
                          border: `1px solid ${cert.border}`,
                          padding: '2px 8px',
                          borderRadius: 4,
                        }}
                      >
                        {cert.id}
                      </span>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          color: 'var(--text-muted)',
                          fontFamily: 'var(--font-mono)',
                        }}
                      >
                        {cert.year}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CertLink>
          ))}
        </div>
      </div>
    </section>
  )
}
