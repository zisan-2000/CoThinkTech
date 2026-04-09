'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

export default function ProjectsPage() {
  const allProjects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'Web Apps',
      description: 'Full-stack e-commerce solution with payment integration',
      image: '/projects/ecommerce.jpg',
      techStack: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      liveLink: 'https://example.com',
      caseStudy: '/case-studies/ecommerce'
    },
    {
      id: 2,
      title: 'Fitness Tracker App',
      category: 'Mobile Apps',
      description: 'Native iOS app for fitness tracking and workouts',
      image: '/projects/fitness.jpg',
      techStack: ['Swift', 'Firebase', 'HealthKit'],
      liveLink: 'https://example.com',
      caseStudy: '/case-studies/fitness'
    },
    {
      id: 3,
      title: 'Dashboard UI Kit',
      category: 'UI/UX Design',
      description: 'Modern analytics dashboard with dark mode',
      image: '/projects/dashboard.jpg',
      techStack: ['Figma', 'Design System', 'Tailwind CSS'],
      liveLink: 'https://example.com',
      caseStudy: '/case-studies/dashboard'
    },
    {
      id: 4,
      title: 'SaaS Platform',
      category: 'Web Apps',
      description: 'Multi-tenant SaaS application with advanced features',
      image: '/projects/saas.jpg',
      techStack: ['Next.js', 'PostgreSQL', 'Prisma', 'Auth.js'],
      liveLink: 'https://example.com',
      caseStudy: '/case-studies/saas'
    },
    {
      id: 5,
      title: 'Social Media Android',
      category: 'Mobile Apps',
      description: 'Feature-rich Android social media application',
      image: '/projects/social.jpg',
      techStack: ['Kotlin', 'Firebase', 'Jetpack Compose'],
      liveLink: 'https://example.com',
      caseStudy: '/case-studies/social'
    },
    {
      id: 6,
      title: 'Marketing Website',
      category: 'UI/UX Design',
      description: 'Responsive marketing website with smooth animations',
      image: '/projects/marketing.jpg',
      techStack: ['React', 'Framer Motion', 'Tailwind CSS'],
      liveLink: 'https://example.com',
      caseStudy: '/case-studies/marketing'
    },
  ]

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Our Portfolio
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Explore our latest projects showcasing cutting-edge technology and innovative solutions
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProjects.map((project) => (
              <div
                key={project.id}
                className="group rounded-xl overflow-hidden border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              >
                {/* Project Image */}
                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                  <div className="absolute inset-0 flex items-center justify-center text-primary text-6xl opacity-20 group-hover:scale-110 transition-transform duration-300">
                    📦
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-3">
                    {project.category}
                  </span>
                  
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground mb-4">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <p className="text-xs font-semibold text-muted-foreground mb-2">Tech Stack</p>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 text-xs rounded bg-accent/10 text-accent font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2 text-sm rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-colors text-center"
                    >
                      Live Demo
                    </a>
                    <Link
                      href={project.caseStudy}
                      className="flex-1 px-4 py-2 text-sm rounded-lg border border-primary/30 hover:border-primary hover:bg-primary/5 text-primary font-medium transition-colors text-center"
                    >
                      Case Study
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Have a Project in Mind?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let&apos;s collaborate and bring your vision to life with our expertise
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Start Your Project
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
