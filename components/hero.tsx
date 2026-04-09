'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden">
      {/* Gradient background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center py-20">
        <div className="mb-8 inline-block">
          <span className="text-xs font-semibold tracking-wider text-primary uppercase bg-primary/10 px-4 py-2 rounded-full">
            ✨ Welcome to Innovation
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-balance">
          <span className="text-foreground">Where AI meets</span>
          <br />
          <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Seamless Innovation
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed text-balance">
          Transform your business with cutting-edge AI and intelligent software solutions. We deliver seamless experiences that drive growth and innovation.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-base px-8">
            Explore Our Work
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/10 text-foreground text-base px-8">
            Schedule a Demo
          </Button>
        </div>

        {/* Stats section */}
        <div className="mt-16 grid grid-cols-3 gap-8 pt-16 border-t border-border/30">
          <div className="flex flex-col items-center">
            <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">50+</div>
            <p className="text-sm text-muted-foreground">Projects Delivered</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-3xl sm:text-4xl font-bold text-accent mb-2">30+</div>
            <p className="text-sm text-muted-foreground">Happy Clients</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-3xl sm:text-4xl font-bold text-secondary mb-2">15+</div>
            <p className="text-sm text-muted-foreground">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  )
}
