'use client'

import { Card } from '@/components/ui/card'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CEO, TechStart Inc',
    content: 'CoThinkTech transformed our entire infrastructure. Their AI solutions reduced our operational costs by 40% while improving efficiency.',
    avatar: '👨‍💼'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Product Manager, InnovateCo',
    content: 'The team\'s expertise in cloud architecture was exceptional. They delivered our project on time and exceeded all expectations.',
    avatar: '👩‍💼'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'CTO, DataFlow Systems',
    content: 'Working with CoThinkTech was a game-changer. Their data solutions provided insights we never thought possible.',
    avatar: '👨‍💻'
  }
]

export default function Testimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join hundreds of companies that have transformed their business with CoThinkTech
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="bg-card border-border p-8 hover:border-primary/50 transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <h3 className="font-semibold text-foreground">{testimonial.name}</h3>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex gap-1 mt-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-accent">★</span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
