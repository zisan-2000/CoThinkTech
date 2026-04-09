'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ExternalLink } from 'lucide-react'
import Image from 'next/image'

const projects = [
  {
    title: 'AI-Powered Analytics Platform',
    description: 'Enterprise analytics platform with real-time data processing and AI-driven insights.',
    tags: ['AI/ML', 'Cloud', 'Data'],
    image: 'bg-gradient-to-br from-primary/20 to-accent/20',
  },
  {
    title: 'FinTech Mobile Application',
    description: 'Secure mobile banking solution with blockchain integration and real-time transactions.',
    tags: ['Mobile', 'Security', 'Finance'],
    image: 'bg-gradient-to-br from-accent/20 to-secondary/20',
  },
  {
    title: 'E-Commerce Infrastructure',
    description: 'Scalable cloud infrastructure supporting 10M+ daily transactions with 99.99% uptime.',
    tags: ['Cloud', 'DevOps', 'Infrastructure'],
    image: 'bg-gradient-to-br from-secondary/20 to-primary/20',
  },
  {
    title: 'Healthcare Data Platform',
    description: 'HIPAA-compliant data management system with advanced encryption and privacy controls.',
    tags: ['Security', 'Compliance', 'Data'],
    image: 'bg-gradient-to-br from-primary/20 to-secondary/20',
  },
  {
    title: 'AI Chatbot Assistant',
    description: 'Intelligent conversational AI supporting 25+ languages with natural language processing.',
    tags: ['AI/ML', 'NLP', 'Automation'],
    image: 'bg-gradient-to-br from-accent/20 to-primary/20',
  },
  {
    title: 'Smart IoT Management',
    description: 'IoT platform managing 100K+ connected devices with real-time monitoring and control.',
    tags: ['IoT', 'Cloud', 'Monitoring'],
    image: 'bg-gradient-to-br from-secondary/20 to-accent/20',
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-card/30">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Portfolio</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our latest projects and see how we&apos;ve helped businesses transform through technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group overflow-hidden bg-card/50 border-border/50 hover:border-primary/30 transition-all duration-300 cursor-pointer"
            >
              <div className={`h-48 ${project.image} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <Badge key={i} variant="outline" className="border-primary/30 text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center text-primary group-hover:gap-2 transition-all">
                  <span className="text-sm font-medium">Learn more</span>
                  <ExternalLink className="h-4 w-4 ml-auto" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
