'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'

const team = [
  {
    id: 1,
    name: 'Alex Thompson',
    role: 'Founder & CEO',
    bio: 'Visionary leader with 15+ years in AI and software innovation. Previously led tech initiatives at Fortune 500 companies.',
    avatar: '👨‍💼'
  },
  {
    id: 2,
    name: 'Emma Williams',
    role: 'CTO & Co-Founder',
    bio: 'Expert in cloud architecture and machine learning. Stanford graduate with 12 years of engineering experience.',
    avatar: '👩‍💼'
  },
  {
    id: 3,
    name: 'David Park',
    role: 'Head of Product',
    bio: 'Strategic product leader focused on user-centric innovation. Built products for millions of users globally.',
    avatar: '👨‍💻'
  },
  {
    id: 4,
    name: 'Lisa Chen',
    role: 'Head of Design',
    bio: 'Creative innovator specializing in UX/UI design. Award-winning designer with international recognition.',
    avatar: '👩‍💻'
  },
  {
    id: 5,
    name: 'James Sullivan',
    role: 'VP Engineering',
    bio: 'Infrastructure expert passionate about scalability. Managed engineering teams of 50+ developers.',
    avatar: '👨‍🔬'
  },
  {
    id: 6,
    name: 'Rachel Martin',
    role: 'VP Business Development',
    bio: 'Strategic partnerships specialist. Built relationships with leading enterprises worldwide.',
    avatar: '👩‍🔬'
  }
]

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="mx-auto max-w-4xl text-center">
  <h1 className="text-5xl sm:text-6xl font-bold mb-6">
  <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
  About CoThinkTech
  </span>
  </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We&apos;re building the future of technology through innovation, collaboration, and relentless pursuit of excellence.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <Card className="bg-card border-border p-8">
              <h2 className="text-2xl font-bold mb-4 text-primary">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To empower businesses worldwide by delivering cutting-edge software solutions that drive innovation, streamline operations, and create measurable impact. We believe technology should be seamless, intelligent, and transformative.
              </p>
            </Card>

            <Card className="bg-card border-border p-8">
              <h2 className="text-2xl font-bold mb-4 text-accent">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                To become the most trusted partner for digital transformation, recognized globally for our expertise in AI, cloud computing, and custom software solutions that shape the future of industry.
              </p>
            </Card>
          </div>

          {/* Core Values */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8 text-center">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Innovation',
                  description: 'We continuously push boundaries and embrace new technologies to solve complex challenges.'
                },
                {
                  title: 'Excellence',
                  description: 'We maintain the highest standards in everything we do, from code quality to customer service.'
                },
                {
                  title: 'Collaboration',
                  description: 'We believe great solutions come from diverse teams working together towards shared goals.'
                },
                {
                  title: 'Integrity',
                  description: 'We operate with transparency, honesty, and accountability in all our business relationships.'
                },
                {
                  title: 'Impact',
                  description: 'We measure success by the positive change we create for our clients and the industry.'
                },
                {
                  title: 'Agility',
                  description: 'We adapt quickly to market changes and emerging technologies to stay ahead.'
                }
              ].map((value, idx) => (
                <Card key={idx} className="bg-card border-border p-6 hover:border-primary/50 transition-all">
                  <h3 className="text-xl font-semibold mb-3 text-primary">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-t border-b border-border">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-16 text-center">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <Card key={member.id} className="bg-card border-border p-8 hover:border-primary/50 transition-all duration-300">
                <div className="text-6xl mb-4">{member.avatar}</div>
                <h3 className="text-xl font-bold mb-2 text-foreground">{member.name}</h3>
                <p className="text-primary font-medium mb-4">{member.role}</p>
                <p className="text-muted-foreground leading-relaxed text-sm">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <p className="text-muted-foreground">Projects Delivered</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">200+</div>
              <p className="text-muted-foreground">Happy Clients</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <p className="text-muted-foreground">Team Members</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">15+</div>
              <p className="text-muted-foreground">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
