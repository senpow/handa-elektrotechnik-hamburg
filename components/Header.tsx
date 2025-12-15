'use client'

import Link from 'next/link'
import { useState } from 'react'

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

interface HeaderProps {
  business: BusinessProfile
}

export default function Header({ business }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  return (
    <>
      {/* Emergency Banner */}
      <div className="emergency-banner">
        <div className="container">
          <span className="emergency-icon">⚡</span>
          <span className="emergency-text">24/7 Notdienst verfügbar</span>
          <a href={`tel:${business.contact.emergencyPhone}`} className="emergency-phone">
            JETZT ANRUFEN: {business.contact.emergencyPhone}
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-top">
            <Link href="/" className="logo">
              <div className="logo-icon">⚡</div>
              <div className="logo-text">
                <span className="logo-name">{business.businessName}</span>
                <span className="logo-subtitle">Ihr Elektriker in Hamburg</span>
              </div>
            </Link>
            <div className="header-contact">
              <a href={`tel:${business.contact.phone}`} className="phone-top">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                {business.contact.phone}
              </a>
              <button className="quote-btn-top">KOSTENLOSES ANGEBOT</button>
            </div>
          </div>
          <nav className="main-nav">
            <ul className="nav-list">
              <li><Link href="/" className="nav-link">Startseite</Link></li>
              <li><Link href="/dienstleistungen" className="nav-link">Dienstleistungen</Link></li>
              <li><Link href="/notdienst" className="nav-link">Notdienst</Link></li>
              <li><Link href="/ueber-uns" className="nav-link">Über Uns</Link></li>
              <li><Link href="/standorte" className="nav-link">Standorte</Link></li>
              <li><Link href="/kontakt" className="nav-link">Kontakt</Link></li>
            </ul>
            <button className="mobile-menu-toggle" aria-label="Mobile menu" onClick={toggleMobileMenu}>
              <span></span>
              <span></span>
              <span></span>
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${mobileMenuOpen ? 'active' : ''}`}>
        <div className="container">
          <ul className="mobile-nav-list">
            <li><Link href="/" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Startseite</Link></li>
            <li><Link href="/dienstleistungen" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Dienstleistungen</Link></li>
            <li><Link href="/notdienst" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Notdienst</Link></li>
            <li><Link href="/ueber-uns" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Über Uns</Link></li>
            <li><Link href="/standorte" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Standorte</Link></li>
            <li><Link href="/kontakt" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Kontakt</Link></li>
          </ul>
        </div>
      </div>
    </>
  )
}