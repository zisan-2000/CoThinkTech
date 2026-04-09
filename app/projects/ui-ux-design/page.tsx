'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function UIUXDesignPage() {
  const designProjects = [
    {
      id: 1,
      title: 'Dashboard UI Kit',
      description: 'Comprehensive analytics dashboard design system with dark mode, interactive charts, and responsive components',
      image: '/projects/dashboard.jpg',
      techStack: ['Figma', 'Design System', 'Tailwind CSS', 'Component Library'],
      liveLink: 'https://example.com',
      caseStudy: '/case-studies/dashboard'
    },
    {
      id: 2,
      title: 'Marketing Website Design',
      description: 'Modern marketing website design with smooth animations, conversions optimized, and brand consistency',
      image: '/projects/marketing.jpg',
      techStack: ['Figma', 'React', 'Framer Motion', 'Tailwind CSS', 'Prototyping'],
      liveLink: 'https://example.com',
      caseStudy: '/case-studies/marketing'
    },
    {
      id: 3,
      title: 'Mobile App UI Design',
      description: 'Complete mobile application UI design with user flows, wireframes, high-fidelity mockups, and design system',
      image: '/projects/mobile-ui.jpg',
      techStack: ['Figma', 'Adobe XD', 'Prototyping', 'User Research', 'Accessibility'],
      liveLink: 'https://example.com',
      caseStudy: '/case-studies/mobile-ui'
    },
    {
      id: 4,
      title: 'SaaS Product Design',
      description: 'Enterprise SaaS product design with focus on usability, accessibility, and scalable design patterns',
      image: '/projects/saas-design.jpg',
      techStack: ['Figma', 'Design Tokens', 'Component System', 'User Testing', 'Documentation'],
      liveLink: 'https://example.com',
      caseStudy: '/case-studies/saas-design'
    },
  ]

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Hero */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Link href="/projects" className="text-primary hover:text-accent mb-4 inline-block">
            ← Back to All Projects
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            UI/UX Design
          </h1>
          <p className="text-xl text-muted-foreground">
            Beautiful, functional designs that enhance user experience
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8">
            {designProjects.map((project) => (
              <div
                key={project.id}
                className="group rounded-xl overflow-hidden border border-border bg-card hover:border-primary/50 transition-all duration-300"
              >
                <div className="relative h-40 bg-gradient-to-br from-primary/20 to-accent/20">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                  <div className="absolute inset-0 flex items-center justify-center text-primary text-5xl opacity-20">
                    🎨
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <p className="text-xs font-semibold text-muted-foreground mb-2">Tools & Process</p>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, idx) => (
                        <span key={idx} className="px-2 py-1 text-xs rounded bg-accent/10 text-accent">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                        View Design
                      </Button>
                    </a>
                    <Link href={project.caseStudy} className="flex-1">
                      <Button size="sm" variant="outline" className="w-full">
                        Case Study
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
