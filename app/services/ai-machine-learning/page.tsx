'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'
import Link from 'next/link'

export default function AIMLServicePage() {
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
            <span className="text-foreground">AI & Machine Learning</span>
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
                  AI & Machine Learning Solutions
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Harness the power of artificial intelligence and machine learning to transform your business. From predictive analytics to intelligent automation, we deliver cutting-edge AI solutions tailored to your specific needs.
              </p>
              <a href="/contact" className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-colors">
                Start Your AI Journey
              </a>
            </div>
            <div className="text-8xl text-center">🤖</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Our AI Capabilities
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Predictive Analytics & Forecasting',
                description: 'Use historical data to predict future trends, customer behavior, and market movements with high accuracy.',
                details: [
                  'Time-series forecasting',
                  'Demand prediction',
                  'Risk assessment models',
                  'Trend analysis'
                ]
              },
              {
                title: 'Natural Language Processing',
                description: 'Extract insights from text, implement sentiment analysis, and build intelligent text-based systems.',
                details: [
                  'Sentiment analysis',
                  'Text classification',
                  'Named entity recognition',
                  'Language understanding'
                ]
              },
              {
                title: 'Computer Vision Solutions',
                description: 'Teach machines to understand and analyze images and videos for automated insights and quality control.',
                details: [
                  'Object detection',
                  'Image classification',
                  'Facial recognition',
                  'Quality assurance automation'
                ]
              },
              {
                title: 'Custom ML Model Development',
                description: 'Build and train custom machine learning models specifically designed for your business problems.',
                details: [
                  'Model training & optimization',
                  'Feature engineering',
                  'Performance tuning',
                  'Model deployment'
                ]
              },
              {
                title: 'AI Integration & Automation',
                description: 'Seamlessly integrate AI capabilities into your existing systems and automate complex workflows.',
                details: [
                  'Process automation',
                  'Workflow optimization',
                  'System integration',
                  'Custom API development'
                ]
              },
              {
                title: 'Intelligent Chatbots & Assistants',
                description: 'Deploy AI-powered conversational agents to enhance customer service and user engagement.',
                details: [
                  'Chatbot development',
                  'Voice assistants',
                  'Customer support automation',
                  '24/7 availability'
                ]
              }
            ].map((feature, idx) => (
              <Card key={idx} className="bg-card border-border p-8 hover:border-primary/50 transition-all">
                <h3 className="text-2xl font-bold mb-4 text-primary">{feature.title}</h3>
                <p className="text-muted-foreground mb-6">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-accent mt-1">✓</span>
                      <span className="text-muted-foreground">{detail}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Technology Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'TensorFlow', icon: '🧠' },
              { name: 'PyTorch', icon: '🔥' },
              { name: 'Scikit-learn', icon: '📚' },
              { name: 'Keras', icon: '⚡' },
              { name: 'OpenAI API', icon: '🌐' },
              { name: 'Hugging Face', icon: '🤗' },
              { name: 'XGBoost', icon: '🎯' },
              { name: 'Computer Vision', icon: '👁️' }
            ].map((tech, idx) => (
              <Card key={idx} className="bg-card border-border p-6 text-center hover:border-primary/50 transition-all">
                <div className="text-4xl mb-3">{tech.icon}</div>
                <p className="font-semibold text-foreground">{tech.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Real-World Use Cases</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Retail & E-Commerce',
                description: 'Personalized recommendations, inventory optimization, and fraud detection to boost sales and reduce costs.'
              },
              {
                title: 'Healthcare',
                description: 'Disease diagnosis, patient risk prediction, and treatment optimization for better health outcomes.'
              },
              {
                title: 'Financial Services',
                description: 'Credit risk assessment, algorithmic trading, and fraud detection for enhanced security.'
              },
              {
                title: 'Manufacturing',
                description: 'Predictive maintenance, quality control automation, and production optimization.'
              },
              {
                title: 'Marketing & Sales',
                description: 'Customer segmentation, churn prediction, and campaign personalization for higher ROI.'
              },
              {
                title: 'Logistics',
                description: 'Route optimization, demand forecasting, and supply chain efficiency improvements.'
              }
            ].map((useCase, idx) => (
              <Card key={idx} className="bg-card border-border p-8">
                <h3 className="text-xl font-bold mb-3 text-primary">{useCase.title}</h3>
                <p className="text-muted-foreground">{useCase.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Process */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-16 text-center">Our AI Implementation Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {[
              {
                step: '1',
                title: 'Assessment',
                description: 'Evaluate your business needs and identify AI opportunities'
              },
              {
                step: '2',
                title: 'Strategy',
                description: 'Develop a roadmap for AI implementation'
              },
              {
                step: '3',
                title: 'Development',
                description: 'Build and train custom models'
              },
              {
                step: '4',
                title: 'Integration',
                description: 'Deploy solutions into your systems'
              },
              {
                step: '5',
                title: 'Optimization',
                description: 'Monitor and continuously improve performance'
              }
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <Card className="bg-card border-border p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-4">{item.step}</div>
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </Card>
                {idx < 4 && (
                  <div className="hidden md:block absolute top-12 -right-3 w-6 h-1 bg-gradient-to-r from-primary to-accent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 to-accent/10 border-y border-border text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Business with AI?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let&apos;s discuss how AI and machine learning can solve your most challenging business problems.
          </p>
          <a href="/contact" className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-colors">
            Schedule a Free Consultation
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
