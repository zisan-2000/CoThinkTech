'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'
import Link from 'next/link'

export default function CybersecurityPage() {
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
            <span className="text-foreground">Cybersecurity Solutions</span>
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
                  Cybersecurity Solutions
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Protect your business from evolving cyber threats. We deliver comprehensive security solutions tailored to your industry.
              </p>
              <a href="/contact" className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-colors">
                Secure Your Business
              </a>
            </div>
            <div className="text-8xl text-center">🔒</div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Security Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Security Audits & Assessments',
                description: 'Comprehensive evaluation of your security posture',
                features: ['Vulnerability scanning', 'Risk assessment', 'Compliance review', 'Recommendations']
              },
              {
                title: 'Penetration Testing',
                description: 'Ethical hacking to find and fix vulnerabilities',
                features: ['Network testing', 'Application testing', 'Social engineering', 'Report & remediation']
              },
              {
                title: 'Application Security',
                description: 'Secure your applications from code to deployment',
                features: ['SAST/DAST', 'Code review', 'Dependency scanning', 'Security training']
              },
              {
                title: 'Data Encryption Solutions',
                description: 'Protect sensitive data with advanced encryption',
                features: ['End-to-end encryption', 'Key management', 'Data masking', 'Compliance']
              },
              {
                title: 'Compliance Management',
                description: 'Achieve and maintain regulatory compliance',
                features: ['GDPR', 'HIPAA', 'SOC 2', 'ISO 27001']
              },
              {
                title: 'Incident Response',
                description: 'Rapid response to security incidents',
                features: ['24/7 monitoring', 'Alert management', 'Investigation', 'Recovery']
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

      {/* Security Frameworks */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Security Frameworks & Standards</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'NIST', icon: '🛡️' },
              { name: 'ISO 27001', icon: '📋' },
              { name: 'SOC 2', icon: '✓' },
              { name: 'GDPR', icon: '🔐' },
              { name: 'HIPAA', icon: '⚕️' },
              { name: 'PCI DSS', icon: '💳' },
              { name: 'CIS', icon: '🎯' },
              { name: 'OWASP', icon: '⚠️' }
            ].map((framework, idx) => (
              <Card key={idx} className="bg-card border-border p-6 text-center hover:border-primary/50 transition-all">
                <div className="text-4xl mb-3">{framework.icon}</div>
                <p className="font-semibold text-foreground">{framework.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Threat Landscape */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Threats We Protect Against</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { threat: 'Ransomware', protection: 'Backup, monitoring, and rapid recovery' },
              { threat: 'Data Breaches', protection: 'Encryption, access controls, monitoring' },
              { threat: 'DDoS Attacks', protection: 'Traffic filtering, load balancing' },
              { threat: 'Malware', protection: 'Endpoint protection, threat intelligence' },
              { threat: 'Phishing', protection: 'User training, email filtering' },
              { threat: 'Zero-day', protection: 'Behavioral analysis, real-time detection' }
            ].map((item, idx) => (
              <Card key={idx} className="bg-card border-border p-8">
                <h3 className="text-xl font-bold mb-3 text-primary">{item.threat}</h3>
                <p className="text-muted-foreground">{item.protection}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 to-accent/10 border-y border-border text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">Protect Your Business Today</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Don&apos;t wait for a breach. Get a free security assessment from our experts.
          </p>
          <a href="/contact" className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-colors">
            Schedule Security Assessment
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
