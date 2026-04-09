'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function WebAppsPage() {
  const webApps = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration, inventory management, and analytics dashboard',
      image: '/projects/ecommerce.jpg',
      techStack: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Docker'],
      liveLink: 'https://example.com',
      caseStudy: '/case-studies/ecommerce'
    },
    {
      id: 2,
      title: 'SaaS Platform',
      description: 'Multi-tenant SaaS application with advanced features, role-based access, and real-time collaboration',
      image: '/projects/saas.jpg',
      techStack: ['Next.js', 'PostgreSQL', 'Prisma', 'Auth.js', 'WebSocket'],
      liveLink: 'https://example.com',
      caseStudy: '/case-studies/saas'
    },
    {
      id: 3,
      title: 'Project Management Tool',
      description: 'Collaborative project management platform with Kanban boards, task tracking, and team communication',
      image: '/projects/project-mgmt.jpg',
      techStack: ['React', 'Firebase', 'Tailwind CSS', 'Redux', 'WebRTC'],
      liveLink: 'https://example.com',
      caseStudy: '/case-studies/project-mgmt'
    },
    {
      id: 4,
      title: 'Analytics Dashboard',
      description: 'Real-time analytics dashboard for business intelligence with interactive charts and data visualization',
      image: '/projects/analytics.jpg',
      techStack: ['Vue.js', 'GraphQL', 'Apache Kafka', 'D3.js', 'PostgreSQL'],
      liveLink: 'https://example.com',
      caseStudy: '/case-studies/analytics'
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
            Web Applications
          </h1>
          <p className="text-xl text-muted-foreground">
            Powerful, scalable web applications built with modern technologies
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8">
            {webApps.map((project) => (
              <div
                key={project.id}
                className="group rounded-xl overflow-hidden border border-border bg-card hover:border-primary/50 transition-all duration-300"
              >
                <div className="relative h-40 bg-gradient-to-br from-primary/20 to-accent/20">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                  <div className="absolute inset-0 flex items-center justify-center text-primary text-5xl opacity-20">
                    🌐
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
                    <p className="text-xs font-semibold text-muted-foreground mb-2">Technology</p>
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
                        View Live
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
