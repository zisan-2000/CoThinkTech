'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'
import Link from 'next/link'

export default function MobileDevelopmentPage() {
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
            <span className="text-foreground">Mobile Development</span>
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
                  Mobile Development Services
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Create powerful native and cross-platform mobile applications. From iOS to Android, we build apps that users love.
              </p>
              <a href="/contact" className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-colors">
                Build Your App
              </a>
            </div>
            <div className="text-8xl text-center">📱</div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Mobile Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'iOS Development',
                description: 'Native iOS apps built with Swift for maximum performance',
                features: ['Swift development', 'App Store optimization', 'iOS best practices', 'Performance tuning']
              },
              {
                title: 'Android Development',
                description: 'Robust Android applications using Kotlin and Java',
                features: ['Kotlin/Java', 'Play Store optimization', 'Material Design', 'API integration']
              },
              {
                title: 'React Native Solutions',
                description: 'Cross-platform apps with shared code between iOS and Android',
                features: ['Code reusability', 'Faster development', 'Cost efficiency', 'Large community']
              },
              {
                title: 'App Store Optimization',
                description: 'Maximize visibility and downloads on app stores',
                features: ['ASO strategy', 'Keyword research', 'Icon & screenshots', 'Rating management']
              },
              {
                title: 'Mobile Backend Services',
                description: 'Scalable backend infrastructure for mobile apps',
                features: ['API development', 'Database design', 'Authentication', 'Real-time sync']
              },
              {
                title: 'Push Notifications & Analytics',
                description: 'Engage users with smart notifications and track app metrics',
                features: ['Push campaigns', 'User analytics', 'Crash reporting', 'Performance monitoring']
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

      {/* Technologies */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Technologies & Frameworks</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { name: 'Swift', icon: '🍎' },
              { name: 'Kotlin', icon: '🤖' },
              { name: 'React Native', icon: '⚛️' },
              { name: 'Flutter', icon: '🦋' },
              { name: 'Firebase', icon: '🔥' },
              { name: 'GraphQL', icon: '📊' },
              { name: 'Realm', icon: '💾' },
              { name: 'Stripe', icon: '💳' },
              { name: 'Mapbox', icon: '🗺️' },
              { name: 'AR Kit', icon: '🎮' }
            ].map((tech, idx) => (
              <Card key={idx} className="bg-card border-border p-6 text-center hover:border-primary/50 transition-all">
                <div className="text-4xl mb-3">{tech.icon}</div>
                <p className="font-semibold text-foreground">{tech.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">App Features We Implement</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { feature: 'Offline Support', desc: 'Work without internet connectivity' },
              { feature: 'Real-time Sync', desc: 'Data synchronization across devices' },
              { feature: 'Push Notifications', desc: 'Engage users with timely messages' },
              { feature: 'In-app Purchases', desc: 'Monetization and payment processing' },
              { feature: 'Maps & Location', desc: 'Location services and mapping' },
              { feature: 'Camera & Media', desc: 'Photo, video, and media capabilities' },
              { feature: 'Biometric Auth', desc: 'Fingerprint and face recognition' },
              { feature: 'Social Integration', desc: 'Social media sharing and login' },
              { feature: 'AR Features', desc: 'Augmented reality experiences' }
            ].map((item, idx) => (
              <Card key={idx} className="bg-card border-border p-8">
                <h3 className="text-xl font-bold mb-3 text-primary">{item.feature}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 to-accent/10 border-y border-border text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">Turn Your Idea Into an App</h2>
          <p className="text-xl text-muted-foreground mb-8">
            From concept to App Store, we handle every aspect of mobile development.
          </p>
          <a href="/contact" className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-colors">
            Start Your Project
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
