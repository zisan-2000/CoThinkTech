'use client'

import Link from 'next/link'
import { useState } from 'react'

const servicesList = [
  {
    id: 1,
    title: 'AI & Machine Learning',
    slug: 'ai-machine-learning',
    description: 'Custom AI solutions and predictive analytics',
    icon: '🤖'
  },
  {
    id: 2,
    title: 'Custom Software Development',
    slug: 'software-development',
    description: 'Scalable web and mobile applications',
    icon: '💻'
  },
  {
    id: 3,
    title: 'Cloud Infrastructure',
    slug: 'cloud-infrastructure',
    description: 'AWS, Azure & GCP solutions',
    icon: '☁️'
  },
  {
    id: 4,
    title: 'Data Analytics & BI',
    slug: 'data-analytics',
    description: 'Transform data into insights',
    icon: '📊'
  },
  {
    id: 5,
    title: 'Cybersecurity Solutions',
    slug: 'cybersecurity',
    description: 'Enterprise-grade security services',
    icon: '🔒'
  },
  {
    id: 6,
    title: 'Mobile Development',
    slug: 'mobile-development',
    description: 'iOS and Android applications',
    icon: '📱'
  }
]

export default function ServicesDropdown() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative group">
      <button
        className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        Services
        <svg
          className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      <div
        className={`absolute left-0 mt-0 w-96 bg-card border border-border rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 pt-2`}
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        <div className="p-4 space-y-1">
          {/* All Services Link */}
          <Link
            href="/services"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary/10 border-b border-border mb-2 transition-colors"
          >
            <span className="text-xl">🎯</span>
            <div>
              <div className="font-semibold text-foreground">All Services</div>
              <div className="text-xs text-muted-foreground">View complete overview</div>
            </div>
          </Link>

          {/* Individual Services */}
          {servicesList.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary/10 transition-colors group"
            >
              <span className="text-xl">{service.icon}</span>
              <div className="flex-1">
                <div className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </div>
                <div className="text-xs text-muted-foreground">{service.description}</div>
              </div>
              <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
