// Service page data structure
export interface ServicePage {
  id: string
  service: string
  serviceSlug: string
  location: string
  locationSlug: string
  serviceNiche: string

  // SEO
  pageTitle: string
  metaDescription: string

  // Hero section
  heroHeadline: string
  heroSubheadline: string

  // Content
  description: string
  shortDescription: string
  benefits: string[]
  process: ProcessStep[]

  // Additional content
  pricingInfo?: string
  serviceArea?: string
  availability?: string
  qualifications?: string[]
  yearsExperience?: string
  guarantees?: string[]
  emergencyAvailable?: boolean

  // Images
  images: {
    heroImage: {
      url: string
      alt: string
      caption: string
    }
    gallery?: {
      url: string
      alt: string
      caption: string
    }[]
  }

  // SEO
  h2Headings?: string[]
  faq?: FAQ[]
  keywords?: string[]
  localKeywords?: string[]
  hamburgSpecific?: string[]

  // CTA
  ctaPhone?: string
  ctaText?: string
  ctaSecondary?: string
}

export interface ProcessStep {
  step: number
  title: string
  description: string
}

export interface FAQ {
  question: string
  answer: string
}

// Location data structure
export interface Location {
  id: string
  name: string
  type: string
  isMainCity: boolean
  distanceFromMain: {
    value: number
    unit: string
  }
  borough?: string
  postalCodes?: string[]
  population?: number
  coordinates: {
    latitude: number
    longitude: number
  }
  priority: string
  searchTerms: string[]
}

// Business profile structure
export interface BusinessProfile {
  businessName: string
  tagline: string
  established?: string
  yearsInBusiness?: string

  about?: {
    story?: string
    founder?: string
    employees?: string
    familyOwned?: boolean
    headquarters?: string
  }

  qualifications?: {
    licenses?: string[]
    certifications?: string[]
    memberships?: string[]
    insurance?: string
    guarantees?: string[]
  }

  serviceAreas?: string[]

  availability?: {
    emergency?: string
    standardHours?: string
    responseTime?: string
    bookingAdvance?: string
  }

  stats?: {
    yearsInBusiness?: number
    customersServed?: string
    projectsCompleted?: string
    teamSize?: number
    responseTime?: string
    solarInstallations?: number
    commercialProjects?: number
    emergencyJobs?: number
  }

  reviews?: {
    googleRating?: number
    googleReviewCount?: number
    trustpilotRating?: number
    overallRating?: number
    totalReviews?: number
    testimonials?: Testimonial[]
  }

  uniqueSellingPoints?: string[]

  specializations?: string[]

  services?: {
    private?: ServiceItem[]
    commercial?: ServiceItem[]
  }

  awards?: string[]

  values?: {
    mission?: string
    coreValues?: string[]
    communityInvolvement?: string
  }

  contact: {
    phone: string
    emergencyPhone?: string
    email: string
    website?: string
    address?: string
    ustId?: string
    taxNumber?: string
  }

  images?: {
    logo?: string
    teamPhoto?: string
    office?: string
    vanPhotos?: string[]
    projectGallery?: string[]
  }

  socialMedia?: {
    facebook?: string
    instagram?: string
    linkedin?: string
    youtube?: string
  }

  pricing?: {
    hourlyRate?: string
    emergencyRate?: string
    minimumCharge?: string
    billingUnit?: string
    travelCosts?: string
    weekendSurcharge?: string
    nightSurcharge?: string
  }
}

export interface ServiceItem {
  service: string
  description: string
  startingPrice: string
}

export interface Testimonial {
  text: string
  author: string
  location: string
  rating: number
  date: string
}

// Form data structures
export interface ContactFormData {
  name: string
  email: string
  phone?: string
  company?: string
  service: string
  location: string
  urgency?: string
  subject?: string
  message: string
}

export interface QuoteFormData {
  name: string
  email: string
  phone: string
  company?: string
  serviceType: string
  serviceDescription?: string
  location: string
  propertyType?: string
  projectScope?: string
  budget?: string
  preferredDate?: Date
  flexibleDates?: boolean
  propertyAge?: string
  accessInfo?: string
  currentIssue?: string
  previousWork?: boolean
  urgent?: boolean
}

export interface EmergencyFormData {
  name: string
  phone: string
  email?: string
  emergencyType: string
  description: string
  location: string
  riskLevel?: string
  peopleAffected?: number
  childrenPresent?: boolean
  elderlyPresent?: boolean
  petsPresent?: boolean
  propertyType?: string
  accessInfo?: string
  electricityAvailable?: boolean
  smellGas?: boolean
  visibleSmoke?: boolean
  waterDamage?: boolean
  fireDepartmentNotified?: boolean
}

export interface CallbackFormData {
  name: string
  phone: string
  email?: string
  bestTimeToCall?: string
  specificTime?: Date
  serviceInterest?: string
  location?: string
}