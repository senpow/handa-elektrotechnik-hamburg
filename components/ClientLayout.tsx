'use client'

import Header from './Header'
import Footer from './Footer'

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

interface ClientLayoutProps {
  children: React.ReactNode
  business: BusinessProfile
}

export default function ClientLayout({ children, business }: ClientLayoutProps) {
  return (
    <>
      <Header business={business} />
      {children}
      <Footer business={business} />
    </>
  )
}