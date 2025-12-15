import fs from 'fs'
import path from 'path'
import { ServicePage, Location, BusinessProfile } from '@/types'

// Load business profile
export function getBusinessProfile(): BusinessProfile {
  const profilePath = path.join(process.cwd(), '..', 'business-profile.json')
  try {
    const profileData = fs.readFileSync(profilePath, 'utf8')
    return JSON.parse(profileData)
  } catch (error) {
    console.error('Error loading business profile:', error)
    // Return fallback data
    return {
      businessName: "Handa Elektrotechnik",
      tagline: "Ihr zuverlässiger Partner für professionelle Elektrolösungen in Hamburg",
      contact: {
        phone: "+49 40 12345678",
        emergencyPhone: "+49 40 98765432",
        email: "info@handa-elektrotechnik.de"
      }
    }
  }
}

// Load locations
export function getLocations(): Location[] {
  const locationsPath = path.join(process.cwd(), '..', 'locations.json')
  try {
    const locationsData = fs.readFileSync(locationsPath, 'utf8')
    const parsed = JSON.parse(locationsData)
    return parsed.locations
  } catch (error) {
    console.error('Error loading locations:', error)
    return []
  }
}

// Load service pages
export function getServicePages(): ServicePage[] {
  const pagesDir = path.join(process.cwd(), '..', 'pages')
  try {
    const files = fs.readdirSync(pagesDir).filter(file => file.endsWith('.json'))
    const pages: ServicePage[] = []

    for (const file of files) {
      const filePath = path.join(pagesDir, file)
      const pageData = fs.readFileSync(filePath, 'utf8')
      pages.push(JSON.parse(pageData))
    }

    return pages
  } catch (error) {
    console.error('Error loading service pages:', error)
    return []
  }
}

// Get unique services
export function getUniqueServices() {
  const pages = getServicePages()
  const services = new Map()

  pages.forEach(page => {
    if (!services.has(page.serviceSlug)) {
      services.set(page.serviceSlug, {
        name: page.service,
        slug: page.serviceSlug,
        count: 0
      })
    }
    services.get(page.serviceSlug).count++
  })

  return Array.from(services.values())
}

// Get unique locations
export function getUniqueLocations() {
  const pages = getServicePages()
  const locations = new Map()

  pages.forEach(page => {
    if (!locations.has(page.locationSlug)) {
      locations.set(page.locationSlug, {
        name: page.location,
        slug: page.locationSlug,
        count: 0
      })
    }
    locations.get(page.locationSlug).count++
  })

  return Array.from(locations.values()).sort((a, b) => b.count - a.count)
}

// Get service pages by service
export function getPagesByService(serviceSlug: string): ServicePage[] {
  const pages = getServicePages()
  return pages.filter(page => page.serviceSlug === serviceSlug)
}

// Get service pages by location
export function getPagesByLocation(locationSlug: string): ServicePage[] {
  const pages = getServicePages()
  return pages.filter(page => page.locationSlug === locationSlug)
}

// Get specific service page
export function getServicePage(serviceSlug: string, locationSlug: string): ServicePage | null {
  const pages = getServicePages()
  return pages.find(page =>
    page.serviceSlug === serviceSlug && page.locationSlug === locationSlug
  ) || null
}

// Get pages for sitemap
export function getSitemapPages() {
  const business = getBusinessProfile()
  const services = getUniqueServices()
  const locations = getUniqueLocations()

  const pages = [
    {
      url: '',
      lastModified: new Date().toISOString(),
      changeFrequency: 'daily' as const,
      priority: 1,
    }
  ]

  // Service category pages
  services.forEach(service => {
    pages.push({
      url: `/dienstleistungen/${service.slug}`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })
  })

  // Location pages
  locations.forEach(location => {
    pages.push({
      url: `/standorte/${location.slug}`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })
  })

  // Service+Location pages
  const allPages = getServicePages()
  allPages.forEach(page => {
    pages.push({
      url: `/${page.id}`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })
  })

  // Static pages
  const staticPages = [
    'ueber-uns',
    'kontakt',
    'impressum',
    'datenschutz',
    'agb',
    'notdienst'
  ]

  staticPages.forEach(page => {
    pages.push({
      url: `/${page}`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })
  })

  return pages
}