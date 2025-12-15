import type { Metadata } from 'next'
import Link from 'next/link'
import { getUniqueServices, getBusinessProfile } from '@/lib/data'
import ClientLayout from '@/components/ClientLayout'

export const metadata: Metadata = {
  title: 'Handa Elektrotechnik - Ihr Elektriker in Hamburg | 24/7 Notdienst',
  description: 'Professionelle Elektrodienstleistungen in Hamburg. 24/7 Notdienst, Installationen, Photovoltaik, Smart Home & E-Mobilität. Zertifizierter Meisterbetrieb mit 7 Jahren Erfahrung.',
  keywords: [
    'Elektriker Hamburg',
    'Notdienst Elektriker Hamburg',
    'Elektroinstallation Hamburg',
    'Photovoltaik Hamburg',
    'Smart Home Installation',
    'E-Mobilität Wallbox',
    'Meisterbetrieb Hamburg',
    '24/7 Elektriker'
  ]
}

export default function HomePage() {
  const services = getUniqueServices().slice(0, 6)
  const business = getBusinessProfile()

  return (
    <ClientLayout business={business}>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Profi-Elektriker in<br />
              <span className="highlight">Hamburg & Umgebung</span>
            </h1>
            <p className="hero-subtitle">
              Zertifizierte Elektrofachkräfte für Installationen, Reparaturen & Wartung.
              Schneller Service zu fairen Preisen.
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">7+</span>
                <span className="stat-label">Jahre Erfahrung</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">2500+</span>
                <span className="stat-label">Zufriedene Kunden</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">1500+</span>
                <span className="stat-label">Abgeschlossene Projekte</span>
              </div>
            </div>
            <div className="hero-buttons">
              <a href={`tel:${business.contact.phone}`} className="btn btn-primary btn-large">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                {business.contact.phone}
              </a>
              <Link href="/kontakt" className="btn btn-secondary btn-large">
                Angebot Anfordern
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="services-overview">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Unsere Dienstleistungen</h2>
            <p className="section-subtitle">Komplettlösungen für alle Ihre Elektrobedürfnisse</p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <Link key={service.slug} href={`/${service.slug}`} className="service-card">
                <div className="service-icon">
                  ⚡
                </div>
                <h3 className="service-name">{service.name}</h3>
                <p className="service-description">Professionelle Lösungen für Ihr Projekt</p>
                <div className="service-locations">
                  <span className="location-count">{service.count} Standorte</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="view-all-services">
            <Link href="/dienstleistungen" className="btn btn-outline">
              Alle Dienstleistungen Ansehen
            </Link>
          </div>
        </div>
      </section>

      {/* Emergency Service */}
      <section className="emergency">
        <div className="container">
          <div className="emergency-content">
            <div className="emergency-text">
              <span className="emergency-label">🚨 24/7 NOTDIENST</span>
              <h2>
                Elektriker <span className="highlight-white">Notdienst Hamburg</span><br />
                Soforthilfe bei Stromausfällen
              </h2>
              <p>
                Echte Notfälle erfordern schnelle Lösungen. Unser 24/7 Notdienst ist
                rund um die Uhr für Sie da - auch an Wochenenden und Feiertagen.
              </p>
              <div className="emergency-features">
                <div className="feature-item">
                  <span className="feature-icon">⚡</span>
                  <span>Schnelle Reaktionszeit</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🔧</span>
                  <span>Volle Service-Fahrzeuge</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">✓</span>
                  <span>Zertifizierte Fachkräfte</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">💰</span>
                  <span>Faire Transparenzpreise</span>
                </div>
              </div>
              <a href={`tel:${business.contact.emergencyPhone}`} className="btn btn-white btn-large">
                🚨 Notdienst Anrufen: {business.contact.emergencyPhone}
              </a>
            </div>
            <div className="emergency-image">
              <img
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop&auto=format"
                alt="Elektriker Notdienst Hamburg"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="trust-section">
        <div className="container">
          <div className="trust-items">
            <div className="trust-item">
              <span className="trust-icon">🏆</span>
              <div className="trust-content">
                <h3>Meisterbetrieb</h3>
                <p>Zertifiziert nach DIN VDE 0100</p>
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon">✅</span>
              <div className="trust-content">
                <h3>7 Jahre Erfahrung</h3>
                <p>Über 2.500 zufriedene Kunden</p>
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon">🔒</span>
              <div className="trust-content">
                <h3>Versicherung & Garantie</h3>
                <p>5 Jahre Herstellergarantie</p>
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon">⚡</span>
              <div className="trust-content">
                <h3>24/7 Notdienst</h3>
                <p>Schnelle Hilfe bei Notfällen</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Was unsere Kunden sagen</h2>
            <p className="section-subtitle">Echte Erfahrungen von zufriedenen Kunden</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-rating">
                <span className="stars">★★★★★</span>
                <span className="rating-text">5.0</span>
              </div>
              <p className="testimonial-text">
                "Super schneller Service bei unserem Stromausfall! Der Techniker war innerhalb von 30 Minuten da und hat das Problem professionell gelöst."
              </p>
              <div className="author-info">
                <span className="author-name">Michael Schmidt</span>
                <span className="author-location">Hamburg-Altona</span>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-rating">
                <span className="stars">★★★★★</span>
                <span className="rating-text">5.0</span>
              </div>
              <p className="testimonial-text">
                "Habe unsere neue Photovoltaikanlage von Handa installieren lassen. Top Arbeit, saubere Ausführung und tolle Beratung!"
              </p>
              <div className="author-info">
                <span className="author-name">Sabine Müller</span>
                <span className="author-location">Hamburg-Eppendorf</span>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-rating">
                <span className="stars">★★★★★</span>
                <span className="rating-text">5.0</span>
              </div>
              <p className="testimonial-text">
                "Wallbox Installation lief perfekt. Alles sehr professionell, von der Angebotserstellung bis zur finalen Abnahme."
              </p>
              <div className="author-info">
                <span className="author-name">Thomas Weber</span>
                <span className="author-location">Hamburg-Mitte</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Benötigen Sie einen Elektriker in Hamburg?</h2>
            <p className="cta-subtitle">Kontaktieren Sie uns jetzt für eine unverbindliche Beratung und schnelle Hilfe</p>
            <div className="cta-buttons">
              <a href={`tel:${business.contact.phone}`} className="btn btn-primary btn-large">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                Sofort Anrufen
              </a>
              <Link href="/kontakt" className="btn btn-secondary btn-large">
                Online Angebot Anfordern
              </Link>
            </div>
          </div>
        </div>
      </section>
    </ClientLayout>
  )
}