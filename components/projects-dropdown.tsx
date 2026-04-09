'use client'

import Link from 'next/link'
import { useState } from 'react'

const projectsList = [
  {
    id: 1,
    title: 'Web Apps',
    slug: 'web-apps',
    description: 'Scalable web applications and platforms',
    icon: '🌐'
  },
  {
    id: 2,
    title: 'Mobile Apps',
    slug: 'mobile-apps',
    description: 'Native iOS and Android solutions',
    icon: '📱'
  },
  {
    id: 3,
    title: 'UI/UX Design',
    slug: 'ui-ux-design',
    description: 'Beautiful and intuitive interfaces',
    icon: '🎨'
  }
]

export default function ProjectsDropdown() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative group">
      <button
        className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        Projects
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
          {/* All Projects Link */}
          <Link
            href="/projects"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary/10 border-b border-border mb-2 transition-colors"
          >
            <span className="text-xl">🏆</span>
            <div>
              <div className="font-semibold text-foreground">All Projects</div>
              <div className="text-xs text-muted-foreground">View our complete portfolio</div>
            </div>
          </Link>

          {/* Individual Categories */}
          {projectsList.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary/10 transition-colors group"
            >
              <span className="text-xl">{project.icon}</span>
              <div className="flex-1">
                <div className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </div>
                <div className="text-xs text-muted-foreground">{project.description}</div>
              </div>
              <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
