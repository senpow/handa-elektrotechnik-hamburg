import Link from 'next/link'

interface BusinessProfile {
  businessName: string
  tagline: string
  contact: {
    phone: string
    emergencyPhone: string
    email: string
  }
  socialMedia?: {
    facebook?: string
    instagram?: string
  }
}

interface FooterProps {
  business: BusinessProfile
}

export default function Footer({ business }: FooterProps) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <div className="logo-icon">⚡</div>
              <div className="logo-text">
                <span className="logo-name">{business.businessName}</span>
                <span className="logo-subtitle">Ihr Elektriker in Hamburg</span>
              </div>
            </div>
            <p className="footer-description">
              Professionelle Elektrodienstleistungen für Privat- und Gewerbekunden in Hamburg und Umgebung.
            </p>
            <div className="footer-contact">
              <div className="contact-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <a href={`tel:${business.contact.phone}`}>{business.contact.phone}</a>
              </div>
              <div className="contact-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <a href={`mailto:${business.contact.email}`}>{business.contact.email}</a>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Dienstleistungen</h3>
            <ul className="footer-links">
              <li><Link href="/notdienst">24/7 Notdienst</Link></li>
              <li><Link href="/dienstleistungen/elektroinstallationen">Elektroinstallationen</Link></li>
              <li><Link href="/dienstleistungen/photovoltaik-anlagen">Photovoltaik</Link></li>
              <li><Link href="/dienstleistungen/emobilitaet-wallbox">E-Mobilität</Link></li>
              <li><Link href="/dienstleistungen/smart-home-installation">Smart Home</Link></li>
              <li><Link href="/dienstleistungen/elektrosanierung">Sanierung</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Standorte</h3>
            <ul className="footer-links">
              <li><Link href="/elektriker-hamburg-mitte">Hamburg-Mitte</Link></li>
              <li><Link href="/elektriker-hamburg-altona">Altona</Link></li>
              <li><Link href="/elektriker-hamburg-eppendorf">Eppendorf</Link></li>
              <li><Link href="/elektriker-hamburg-winterhude">Winterhude</Link></li>
              <li><Link href="/elektriker-hamburg-harvestehude">Harvestehude</Link></li>
              <li><Link href="/dienstleistungen">Alle Standorte</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Unternehmen</h3>
            <ul className="footer-links">
              <li><Link href="/ueber-uns">Über Uns</Link></li>
              <li><Link href="/kontakt">Kontakt</Link></li>
              <li><Link href="/impressum">Impressum</Link></li>
              <li><Link href="/datenschutz">Datenschutz</Link></li>
              <li><Link href="/agb">AGB</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>&copy; 2024 {business.businessName}. Alle Rechte vorbehalten.</p>
          </div>
          <div className="footer-social">
            {business.socialMedia?.facebook && (
              <a href={business.socialMedia.facebook} className="social-link" aria-label="Facebook">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z"/>
                </svg>
              </a>
            )}
            {business.socialMedia?.instagram && (
              <a href={business.socialMedia.instagram} className="social-link" aria-label="Instagram">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.405a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z"/>
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}