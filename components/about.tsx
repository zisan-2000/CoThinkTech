'use client'

import { Card } from '@/components/ui/card'
import { Brain, Zap, Shield, Users } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-card/50">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            About <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">CoThinkTech</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We&apos;re a team of passionate technologists dedicated to building intelligent solutions that transform businesses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold mb-6">Deep Tech Meets Human Expertise</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              At CoThinkTech, we combine cutting-edge AI technology with human-centered design to create solutions that truly matter. Our approach bridges the gap between complex innovation and practical business value.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Whether you&apos;re looking to automate workflows, implement AI-driven analytics, or build intelligent systems from scratch, we&apos;re here to make it seamless.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <span className="text-foreground">Custom AI and ML Solutions</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="h-2 w-2 rounded-full bg-accent" />
                </div>
                <span className="text-foreground">Enterprise Software Development</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="h-2 w-2 rounded-full bg-secondary" />
                </div>
                <span className="text-foreground">Cloud Infrastructure & DevOps</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6 bg-card/50 border-border/50 hover:border-primary/30 transition-all duration-300">
              <Brain className="h-8 w-8 text-primary mb-4" />
              <h4 className="font-semibold mb-2">AI Innovation</h4>
              <p className="text-sm text-muted-foreground">Next-generation AI solutions tailored to your needs</p>
            </Card>
            <Card className="p-6 bg-card/50 border-border/50 hover:border-accent/30 transition-all duration-300">
              <Zap className="h-8 w-8 text-accent mb-4" />
              <h4 className="font-semibold mb-2">Lightning Fast</h4>
              <p className="text-sm text-muted-foreground">Optimized performance and rapid deployment</p>
            </Card>
            <Card className="p-6 bg-card/50 border-border/50 hover:border-secondary/30 transition-all duration-300">
              <Shield className="h-8 w-8 text-secondary mb-4" />
              <h4 className="font-semibold mb-2">Secure & Reliable</h4>
              <p className="text-sm text-muted-foreground">Enterprise-grade security and uptime</p>
            </Card>
            <Card className="p-6 bg-card/50 border-border/50 hover:border-primary/30 transition-all duration-300">
              <Users className="h-8 w-8 text-primary mb-4" />
              <h4 className="font-semibold mb-2">Team Support</h4>
              <p className="text-sm text-muted-foreground">Dedicated support throughout your journey</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
