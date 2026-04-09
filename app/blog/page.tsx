'use client'

import { useState } from 'react'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'

const articles = [
  {
    id: 1,
    title: 'The Future of AI in Enterprise Solutions',
    excerpt: 'Explore how artificial intelligence is revolutionizing enterprise software and creating new opportunities for businesses.',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    category: 'AI',
    date: '2024-04-08',
    author: 'Alex Thompson',
    readTime: '5 min',
    image: '🤖'
  },
  {
    id: 2,
    title: 'Cloud Migration: Best Practices & Common Pitfalls',
    excerpt: 'Learn the strategies that help companies successfully migrate to the cloud while minimizing risks and downtime.',
    content: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    category: 'Cloud',
    date: '2024-04-05',
    author: 'Emma Williams',
    readTime: '7 min',
    image: '☁️'
  },
  {
    id: 3,
    title: 'Building Scalable Applications with Microservices',
    excerpt: 'Discover how microservices architecture enables faster development cycles and improved system scalability.',
    content: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
    category: 'Development',
    date: '2024-04-01',
    author: 'David Park',
    readTime: '6 min',
    image: '🏗️'
  },
  {
    id: 4,
    title: 'Data Security: Protecting Your Most Valuable Asset',
    excerpt: 'Understand the critical importance of data security and implement strategies to protect your organization.',
    content: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
    category: 'Security',
    date: '2024-03-28',
    author: 'James Sullivan',
    readTime: '8 min',
    image: '🔒'
  },
  {
    id: 5,
    title: 'Machine Learning Model Deployment at Scale',
    excerpt: 'Learn how to deploy and manage machine learning models in production environments effectively.',
    content: 'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.',
    category: 'AI',
    date: '2024-03-25',
    author: 'Lisa Chen',
    readTime: '9 min',
    image: '📊'
  },
  {
    id: 6,
    title: 'The Role of UX Design in Software Success',
    excerpt: 'Explore why user experience design is crucial for the success of modern software applications.',
    content: 'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur.',
    category: 'Design',
    date: '2024-03-20',
    author: 'Rachel Martin',
    readTime: '5 min',
    image: '🎨'
  }
]

const categories = ['All', 'AI', 'Cloud', 'Development', 'Security', 'Design']

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredArticles = selectedCategory === 'All' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory)

  return (
    <main className="bg-background text-foreground">
      <Header />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Our Blog
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the latest trends, insights, and best practices in technology and software development.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card border border-border text-muted-foreground hover:border-primary/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <Card
                key={article.id}
                className="bg-card border-border overflow-hidden hover:border-primary/50 transition-all duration-300 cursor-pointer hover:shadow-lg"
              >
                {/* Image/Icon */}
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-8 text-center border-b border-border">
                  <div className="text-6xl">{article.image}</div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary">
                      {article.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{article.readTime}</span>
                  </div>

                  <h2 className="text-xl font-bold mb-3 text-foreground hover:text-primary transition-colors">
                    {article.title}
                  </h2>

                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                    {article.excerpt}
                  </p>

                  <div className="border-t border-border pt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{article.author}</span>
                    <span>{new Date(article.date).toLocaleDateString()}</span>
                  </div>

                  <a href="#" className="inline-block mt-4 text-primary hover:text-accent font-medium text-sm transition-colors">
                    Read More →
                  </a>
                </div>
              </Card>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No articles found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-t border-border">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-muted-foreground mb-8">
            Get the latest insights and updates delivered to your inbox every week.
          </p>

          <form className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>

          <p className="text-xs text-muted-foreground mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
