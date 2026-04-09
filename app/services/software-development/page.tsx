'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'
import Link from 'next/link'

export default function SoftwareDevelopmentPage() {
  return (
    <main className="bg-background text-foreground">
      <Header />

      {/* Breadcrumb */}
      <div className="bg-card/30 border-b border-border px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl py-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
            <span>/</span>
            <span className="text-foreground">Software Development</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-semibold">Service Overview</span>
              <h1 className="text-5xl sm:text-6xl font-bold mt-4 mb-6">
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                  Custom Software Development
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Build scalable, robust applications with our expert development team. From concept to deployment, we deliver solutions that drive real business value.
              </p>
              <a href="/contact" className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-colors">
                Start Your Project
              </a>
            </div>
            <div className="text-8xl text-center">💻</div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Development Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Web Application Development',
                description: 'Modern, responsive web applications built with latest technologies',
                features: ['React/Next.js', 'TypeScript', 'Real-time features', 'Progressive Web Apps']
              },
              {
                title: 'Mobile App Development',
                description: 'Native iOS and Android apps with exceptional user experience',
                features: ['Swift/Kotlin', 'React Native', 'App Store ready', 'Cross-platform']
              },
              {
                title: 'Desktop Applications',
                description: 'Powerful desktop solutions for Windows, Mac, and Linux',
                features: ['Electron', 'Native performance', 'Offline capability', 'System integration']
              },
              {
                title: 'API Development & Integration',
                description: 'Robust APIs and seamless third-party integrations',
                features: ['RESTful APIs', 'GraphQL', 'Webhooks', 'OAuth/Security']
              },
              {
                title: 'Database Design & Optimization',
                description: 'Efficient database architecture for scale and performance',
                features: ['PostgreSQL/MySQL', 'MongoDB', 'Caching solutions', 'Optimization']
              },
              {
                title: 'Full-Stack Solutions',
                description: 'Complete end-to-end development from frontend to backend',
                features: ['Frontend', 'Backend', 'Database', 'DevOps']
              }
            ].map((service, idx) => (
              <Card key={idx} className="bg-card border-border p-8 hover:border-primary/50 transition-all">
                <h3 className="text-2xl font-bold mb-4 text-primary">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-accent mt-1">✓</span>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Tech Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { name: 'React', icon: '⚛️' },
              { name: 'Next.js', icon: '▲' },
              { name: 'Node.js', icon: '🟢' },
              { name: 'TypeScript', icon: '📘' },
              { name: 'Vue.js', icon: '💚' },
              { name: 'PostgreSQL', icon: '🐘' },
              { name: 'MongoDB', icon: '🍃' },
              { name: 'Docker', icon: '🐳' },
              { name: 'Kubernetes', icon: '☸️' },
              { name: 'AWS', icon: '☁️' }
            ].map((tech, idx) => (
              <Card key={idx} className="bg-card border-border p-6 text-center hover:border-primary/50 transition-all">
                <div className="text-4xl mb-3">{tech.icon}</div>
                <p className="font-semibold text-foreground">{tech.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Development Approach */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Development Approach</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Requirements', desc: 'Deep dive into your business goals' },
              { step: '2', title: 'Design', desc: 'Create detailed architecture & mockups' },
              { step: '3', title: 'Development', desc: 'Agile development with sprints' },
              { step: '4', title: 'Testing', desc: 'QA and performance optimization' }
            ].map((item, idx) => (
              <Card key={idx} className="bg-card border-border p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-4">{item.step}</div>
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 to-accent/10 border-y border-border text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">Ready to Build Your Next Application?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let&apos;s discuss your project and turn your ideas into reality.
          </p>
          <a href="/contact" className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-colors">
            Get Started Today
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
