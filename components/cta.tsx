'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Mail, Phone } from 'lucide-react'

export default function CTA() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Main CTA */}
        <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-card to-card/50 p-12 sm:p-16">
          {/* Background elements */}
          <div className="absolute -top-20 -right-20 h-40 w-40 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-40 w-40 bg-accent/10 rounded-full blur-3xl" />

          <div className="relative text-center">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Let&apos;s discuss how CoThinkTech can help you build intelligent solutions that drive growth and innovation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-base px-8">
                Schedule a Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/10 text-foreground text-base px-8">
                View Our Case Studies
              </Button>
            </div>

            {/* Contact info */}
            <div className="border-t border-border/30 pt-8 grid sm:grid-cols-2 gap-8">
              <div className="flex items-center justify-center gap-3 text-foreground hover:text-primary transition-colors cursor-pointer">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">Email us</p>
                  <p className="font-semibold">hello@cothinktech.com</p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3 text-foreground hover:text-primary transition-colors cursor-pointer">
                <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Phone className="h-5 w-5 text-accent" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">Call us</p>
                  <p className="font-semibold">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary CTA */}
        <div className="mt-16 grid sm:grid-cols-3 gap-4">
          <div className="rounded-lg border border-border/50 p-6 text-center hover:border-primary/30 transition-all">
            <div className="text-3xl font-bold text-primary mb-2">24/7</div>
            <p className="text-sm text-muted-foreground">Support Available</p>
          </div>
          <div className="rounded-lg border border-border/50 p-6 text-center hover:border-accent/30 transition-all">
            <div className="text-3xl font-bold text-accent mb-2">100%</div>
            <p className="text-sm text-muted-foreground">Client Satisfaction</p>
          </div>
          <div className="rounded-lg border border-border/50 p-6 text-center hover:border-secondary/30 transition-all">
            <div className="text-3xl font-bold text-secondary mb-2">48h</div>
            <p className="text-sm text-muted-foreground">Response Time</p>
          </div>
        </div>
      </div>
    </section>
  )
}
