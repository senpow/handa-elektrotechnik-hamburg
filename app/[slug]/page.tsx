import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getServicePage, getBusinessProfile } from '@/lib/data'
import ClientLayout from '@/components/ClientLayout'

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

// Generate static params for all service pages
export async function generateStaticParams() {
  const { getServicePages } = require('@/lib/data')
  const pages = getServicePages()

  return pages.map((page: any) => ({
    slug: page.id,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const pageData = getServicePage(slug.split('-').slice(0, -1).join('-'), slug.split('-').pop() || '')

  if (!pageData) {
    return {
      title: 'Seite nicht gefunden | Handa Elektrotechnik',
    }
  }

  return {
    title: pageData.pageTitle,
    description: pageData.metaDescription,
    keywords: [
      ...pageData.keywords || [],
      ...pageData.localKeywords || [],
      'Handa Elektrotechnik',
      'Elektriker Hamburg'
    ],
    openGraph: {
      title: pageData.pageTitle,
      description: pageData.metaDescription,
      images: [pageData.images.heroImage.url],
      type: 'article',
    },
  }
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params
  const business = getBusinessProfile()

  // Parse slug to get service and location
  const parts = slug.split('-')
  const locationSlug = parts.pop() || ''
  const serviceSlug = parts.join('-')

  const pageData = getServicePage(serviceSlug, locationSlug)

  if (!pageData) {
    notFound()
  }

  const breadcrumbItems = [
    { name: 'Startseite', href: '/' },
    { name: 'Dienstleistungen', href: '/dienstleistungen' },
    { name: pageData.service, href: `/dienstleistungen/${serviceSlug}` },
    { name: `${pageData.service} in ${pageData.location}`, href: `/${slug}` },
  ]

  return (
    <ClientLayout business={business}>
      {/* Breadcrumbs */}
      <div className="container py-4">
        <nav className="flex text-sm" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            {breadcrumbItems.map((item, index) => (
              <li key={index} className="inline-flex items-center">
                {index > 0 && (
                  <svg className="w-3 h-3 text-gray-400 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"></path>
                  </svg>
                )}
                <Link href={item.href} className="text-gray-700 hover:text-primary-600">
                  {item.name}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-12">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                {pageData.service} in<br />
                <span className="text-primary-600">{pageData.location}</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                {pageData.introText}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={`tel:${business.contact.phone}`} className="btn btn-primary btn-large">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  Jetzt Anrufen
                </a>
                <Link href="/kontakt" className="btn btn-outline btn-large">
                  Angebot Anfordern
                </Link>
              </div>
            </div>
            <div className="order-first lg:order-last">
              <img
                src={pageData.images.heroImage.url}
                alt={pageData.images.heroImage.alt}
                className="rounded-2xl shadow-2xl"
                width={600}
                height={400}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service Description */}
      <section className="py-16">
        <div className="container">
          <h2 className="section-title text-center mb-12">
            {pageData.service} in {pageData.location}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-4">Beschreibung</h3>
              <div className="prose prose-lg max-w-none">
                <p>{pageData.description}</p>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Vorteile</h3>
              <ul className="space-y-3">
                {pageData.benefits.map((benefit: string, index: number) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <h2 className="section-title text-center mb-12">
            So funktioniert's
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pageData.process.map((step: any, index: number) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold">{index + 1}</span>
                </div>
                <h3 className="font-bold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      {pageData.images.gallery && pageData.images.gallery.length > 0 && (
        <section className="py-16">
          <div className="container">
            <h2 className="section-title text-center mb-12">
              Unsere Arbeiten in {pageData.location}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pageData.images.gallery.map((image: any, index: number) => (
                <div key={index} className="rounded-xl overflow-hidden shadow-lg">
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-64 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="container max-w-4xl">
          <h2 className="section-title text-center mb-12">
            Häufig gestellte Fragen
          </h2>
          <div className="space-y-6">
            {pageData.faq.map((item: any, index: number) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow">
                <h3 className="font-bold text-lg mb-3">{item.question}</h3>
                <p className="text-gray-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Benötigen Sie {pageData.service.toLowerCase()} in {pageData.location}?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Kontaktieren Sie uns für eine unverbindliche Beratung und schnelle Hilfe
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${business.contact.phone}`} className="btn btn-white btn-large">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              Sofort Anrufen
            </a>
            <Link href="/kontakt" className="btn btn-outline btn-large">
              Online Angebot Anfordern
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16">
        <div className="container">
          <div className="bg-gray-50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-6">Kontakt für {pageData.location}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-bold mb-2">Telefon</h3>
                <a href={`tel:${business.contact.phone}`} className="text-primary-600 hover:underline">
                  {business.contact.phone}
                </a>
              </div>
              <div>
                <h3 className="font-bold mb-2">Notdienst</h3>
                <a href={`tel:${business.contact.emergencyPhone}`} className="text-red-600 hover:underline font-bold">
                  {business.contact.emergencyPhone}
                </a>
              </div>
              <div>
                <h3 className="font-bold mb-2">E-Mail</h3>
                <a href={`mailto:${business.contact.email}`} className="text-primary-600 hover:underline">
                  {business.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </ClientLayout>
  )
}