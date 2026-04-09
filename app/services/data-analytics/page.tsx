'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'
import Link from 'next/link'

export default function DataAnalyticsPage() {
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
            <span className="text-foreground">Data Analytics & BI</span>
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
                  Data Analytics & Business Intelligence
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Transform your raw data into strategic insights. Make data-driven decisions with powerful analytics and BI solutions.
              </p>
              <a href="/contact" className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-colors">
                Start Your Analytics Journey
              </a>
            </div>
            <div className="text-8xl text-center">📊</div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Analytics Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Data Warehouse Design',
                description: 'Build scalable data warehouses for enterprise analytics',
                features: ['Schema design', 'ETL processes', 'Star schema', 'Scalability']
              },
              {
                title: 'Business Intelligence Dashboards',
                description: 'Interactive dashboards for real-time insights',
                features: ['Tableau', 'Power BI', 'Looker', 'Custom dashboards']
              },
              {
                title: 'Real-time Analytics',
                description: 'Instant insights with real-time data processing',
                features: ['Stream processing', 'Live dashboards', 'Alerts', 'Event tracking']
              },
              {
                title: 'Data Pipeline Development',
                description: 'Automated data collection and transformation',
                features: ['ETL/ELT', 'Data integration', 'Automation', 'Quality checks']
              },
              {
                title: 'Reporting & Visualization',
                description: 'Create meaningful reports and visualizations',
                features: ['Custom reports', 'Data visualization', 'Storytelling', 'Export']
              },
              {
                title: 'Predictive Analytics',
                description: 'Forecast trends and predict outcomes',
                features: ['ML models', 'Forecasting', 'Trend analysis', 'Risk modeling']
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

      {/* Tools & Technologies */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Tools & Technologies</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { name: 'Tableau', icon: '📈' },
              { name: 'Power BI', icon: '📊' },
              { name: 'Looker', icon: '🔍' },
              { name: 'Snowflake', icon: '❄️' },
              { name: 'BigQuery', icon: '📦' },
              { name: 'Apache Spark', icon: '⚡' },
              { name: 'Python', icon: '🐍' },
              { name: 'R', icon: '📐' },
              { name: 'SQL', icon: '🗄️' },
              { name: 'Elasticsearch', icon: '🔎' }
            ].map((tech, idx) => (
              <Card key={idx} className="bg-card border-border p-6 text-center hover:border-primary/50 transition-all">
                <div className="text-4xl mb-3">{tech.icon}</div>
                <p className="font-semibold text-foreground">{tech.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Applications */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Industry Applications</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Retail', desc: 'Sales forecasting, customer analytics, inventory optimization' },
              { title: 'Finance', desc: 'Risk analysis, fraud detection, market analytics' },
              { title: 'Healthcare', desc: 'Patient analytics, operational efficiency, outcome tracking' },
              { title: 'Manufacturing', desc: 'Production analytics, quality control, supply chain' },
              { title: 'Technology', desc: 'User behavior, product analytics, performance metrics' },
              { title: 'Telecommunications', desc: 'Churn prediction, usage analytics, network optimization' }
            ].map((app, idx) => (
              <Card key={idx} className="bg-card border-border p-8">
                <h3 className="text-xl font-bold mb-3 text-primary">{app.title}</h3>
                <p className="text-muted-foreground">{app.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 to-accent/10 border-y border-border text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">Unlock the Power of Your Data</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let&apos;s turn your data into actionable insights and competitive advantage.
          </p>
          <a href="/contact" className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-colors">
            Get Started with Analytics
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
