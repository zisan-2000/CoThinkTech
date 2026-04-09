'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'
import Link from 'next/link'

export default function CloudInfrastructurePage() {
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
            <span className="text-foreground">Cloud Infrastructure</span>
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
                  Cloud Infrastructure Solutions
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Scale your business with secure, reliable cloud infrastructure. From migration to optimization, we handle it all.
              </p>
              <a href="/contact" className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-colors">
                Migrate to Cloud Today
              </a>
            </div>
            <div className="text-8xl text-center">☁️</div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Cloud Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Cloud Migration Services',
                description: 'Seamlessly migrate your applications and data to the cloud',
                features: ['Zero downtime migration', 'Data consistency', 'Legacy system support', 'Risk mitigation']
              },
              {
                title: 'AWS, Azure & GCP Solutions',
                description: 'Expert implementation across major cloud platforms',
                features: ['Multi-cloud strategy', 'Cost optimization', 'Platform selection', 'Best practices']
              },
              {
                title: 'Infrastructure as Code (IaC)',
                description: 'Automated, reproducible infrastructure management',
                features: ['Terraform', 'CloudFormation', 'Ansible', 'Version control']
              },
              {
                title: 'Serverless Architecture',
                description: 'Build scalable applications without managing servers',
                features: ['Lambda/Functions', 'Event-driven', 'Auto-scaling', 'Cost efficiency']
              },
              {
                title: 'Cloud Security & Compliance',
                description: 'Secure your cloud infrastructure with enterprise-grade security',
                features: ['Data encryption', 'IAM management', 'Compliance audits', 'Threat detection']
              },
              {
                title: 'DevOps & CI/CD',
                description: 'Automated deployment pipelines and continuous integration',
                features: ['Jenkins/GitHub Actions', 'Container orchestration', 'Monitoring', 'Auto-scaling']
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

      {/* Cloud Providers */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Cloud Platforms We Support</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Amazon AWS', icon: '📦', services: 'EC2, S3, Lambda, RDS' },
              { name: 'Microsoft Azure', icon: 'Ⓜ️', services: 'VMs, App Service, SQL' },
              { name: 'Google Cloud', icon: '⚡', services: 'Compute, Storage, BigQuery' }
            ].map((provider, idx) => (
              <Card key={idx} className="bg-card border-border p-8 hover:border-primary/50 transition-all text-center">
                <div className="text-6xl mb-4">{provider.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-primary">{provider.name}</h3>
                <p className="text-muted-foreground">{provider.services}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Benefits of Cloud Infrastructure</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: '💰', title: 'Cost Reduction', desc: 'Pay only for what you use' },
              { icon: '📈', title: 'Scalability', desc: 'Grow without infrastructure limits' },
              { icon: '🔒', title: 'Security', desc: 'Enterprise-grade protection' },
              { icon: '⚡', title: 'Performance', desc: 'Global network coverage' }
            ].map((benefit, idx) => (
              <Card key={idx} className="bg-card border-border p-6 text-center">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="font-bold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 to-accent/10 border-y border-border text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">Move to the Cloud with Confidence</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Our cloud experts will guide you through every step of your cloud journey.
          </p>
          <a href="/contact" className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-colors">
            Plan Your Migration
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
