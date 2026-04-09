'use client'

import { Card } from '@/components/ui/card'
import { Code2, Database, Cloud, LineChart, Lock, Smartphone } from 'lucide-react'

const services = [
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    description: 'Custom ML models and AI systems designed to solve your unique business challenges with cutting-edge technology.',
    color: 'text-primary'
  },
  {
    icon: Code2,
    title: 'Software Development',
    description: 'Full-stack development services from mobile apps to complex enterprise systems, built with modern tech stacks.',
    color: 'text-accent'
  },
  {
    icon: Cloud,
    title: 'Cloud Infrastructure',
    description: 'Scalable cloud solutions leveraging AWS, Google Cloud, and Azure for maximum performance and reliability.',
    color: 'text-secondary'
  },
  {
    icon: Database,
    title: 'Data Solutions',
    description: 'Data engineering, analytics, and visualization services to unlock insights from your business data.',
    color: 'text-primary'
  },
  {
    icon: Lock,
    title: 'Cybersecurity',
    description: 'Comprehensive security audits, implementation, and monitoring to protect your digital assets.',
    color: 'text-accent'
  },
  {
    icon: Smartphone,
    title: 'Mobile Development',
    description: 'Native and cross-platform mobile apps that engage users and drive business growth.',
    color: 'text-secondary'
  },
]

import { Brain } from 'lucide-react'

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions to accelerate your digital transformation and drive innovation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <Card
                key={index}
                className="p-8 bg-card/50 border-border/50 hover:border-primary/30 hover:bg-card/80 transition-all duration-300 group cursor-pointer"
              >
                <div className={`h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors ${service.color}`}>
                  <IconComponent className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
