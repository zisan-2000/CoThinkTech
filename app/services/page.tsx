'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'

const services = [
  {
    id: 1,
    title: 'AI & Machine Learning',
    description: 'Custom AI solutions tailored to your business needs',
    features: [
      'Predictive Analytics & Forecasting',
      'Natural Language Processing',
      'Computer Vision Solutions',
      'Custom ML Model Development',
      'AI Integration & Automation',
      'Intelligent Chatbots & Assistants'
    ],
    icon: '🤖'
  },
  {
    id: 2,
    title: 'Custom Software Development',
    description: 'Scalable, robust applications built for your success',
    features: [
      'Web Application Development',
      'Mobile App Development (iOS & Android)',
      'Desktop Applications',
      'API Development & Integration',
      'Database Design & Optimization',
      'Full-Stack Solutions'
    ],
    icon: '💻'
  },
  {
    id: 3,
    title: 'Cloud Infrastructure',
    description: 'Secure, scalable cloud solutions for modern businesses',
    features: [
      'Cloud Migration Services',
      'AWS, Azure & GCP Solutions',
      'Infrastructure as Code (IaC)',
      'Serverless Architecture',
      'Cloud Security & Compliance',
      'DevOps & Continuous Integration'
    ],
    icon: '☁️'
  },
  {
    id: 4,
    title: 'Data Analytics & BI',
    description: 'Transform raw data into actionable insights',
    features: [
      'Data Warehouse Design',
      'Business Intelligence Dashboards',
      'Real-time Analytics',
      'Data Pipeline Development',
      'Reporting & Visualization',
      'Predictive Analytics'
    ],
    icon: '📊'
  },
  {
    id: 5,
    title: 'Cybersecurity Solutions',
    description: 'Protect your business with enterprise-grade security',
    features: [
      'Security Audits & Assessments',
      'Penetration Testing',
      'Application Security',
      'Data Encryption Solutions',
      'Compliance Management',
      'Incident Response'
    ],
    icon: '🔒'
  },
  {
    id: 6,
    title: 'Mobile Development',
    description: 'Native and cross-platform mobile applications',
    features: [
      'iOS Development (Swift)',
      'Android Development (Kotlin)',
      'React Native Solutions',
      'App Store Optimization',
      'Mobile Backend Services',
      'Push Notifications & Analytics'
    ],
    icon: '📱'
  }
]

export default function ServicesPage() {
  return (
    <main className="bg-background text-foreground">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Our Services
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive technology solutions designed to drive your business forward. From AI to cloud infrastructure, we have the expertise you need.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <Card key={service.id} className="bg-card border-border p-8 hover:border-primary/50 transition-all duration-300">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h2 className="text-2xl font-bold mb-2 text-foreground">{service.title}</h2>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                
                <div className="border-t border-border pt-6">
                  <h3 className="font-semibold text-primary mb-4">Key Features:</h3>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-accent mt-1">✓</span>
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-16 text-center">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Discovery',
                description: 'We understand your business goals, challenges, and requirements.'
              },
              {
                step: '2',
                title: 'Strategy',
                description: 'We develop a comprehensive plan tailored to your needs.'
              },
              {
                step: '3',
                title: 'Implementation',
                description: 'Our experts execute the solution with precision and care.'
              },
              {
                step: '4',
                title: 'Support',
                description: 'We provide ongoing support and optimization for your success.'
              }
            ].map((item, idx) => (
              <Card key={idx} className="bg-card border-border p-6 text-center hover:border-primary/50 transition-all">
                <div className="text-4xl font-bold text-primary mb-4">{item.step}</div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Contact us today to discuss how we can help transform your business with our services.
          </p>
          <a href="/contact" className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-medium transition-colors">
            Schedule Consultation
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
