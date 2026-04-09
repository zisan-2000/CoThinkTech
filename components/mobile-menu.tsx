'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null)

  const toggleMenu = () => setIsOpen(!isOpen)
  const toggleSubmenu = (menu: string) => {
    setExpandedMenu(expandedMenu === menu ? null : menu)
  }

  return (
    <>
      {/* Menu Button */}
      <button
        onClick={toggleMenu}
        className="md:hidden p-2 hover:bg-primary/10 rounded-lg transition-all duration-300 hover:text-primary"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <X className="h-6 w-6 transition-transform duration-300 rotate-90" />
        ) : (
          <Menu className="h-6 w-6 transition-transform duration-300" />
        )}
      </button>

      {/* Mobile Drawer */}
      {isOpen && (
        <>
          {/* Backdrop with blur */}
          <div
            className="fixed inset-0 top-16 bg-gradient-to-b from-black/40 to-black/20 backdrop-blur-md md:hidden z-40 animate-in fade-in duration-300"
            onClick={() => setIsOpen(false)}
          />

          {/* Drawer Menu */}
          <div className="fixed top-16 left-0 right-0 bg-gradient-to-b from-card via-background to-background border-b border-border shadow-2xl md:hidden z-50 animate-in slide-in-from-top duration-300 max-h-[calc(100vh-64px)] overflow-y-auto">
            <nav className="flex flex-col p-4 space-y-2">
              <Link
                href="/about"
                className="px-4 py-3 rounded-lg hover:bg-primary/20 hover:text-primary transition-all duration-200 text-sm font-medium text-foreground flex items-center gap-3 group"
                onClick={() => setIsOpen(false)}
              >
                <span className="text-lg">ℹ️</span>
                <span className="group-hover:translate-x-1 transition-transform duration-200">About</span>
              </Link>

              {/* Services Submenu */}
              <div className="space-y-2">
                <button
                  onClick={() => toggleSubmenu('services')}
                  className="w-full text-left px-4 py-3 rounded-lg hover:bg-primary/20 hover:text-primary transition-all duration-200 text-sm font-medium flex items-center justify-between group"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-lg">⚙️</span>
                    <span className="group-hover:translate-x-1 transition-transform duration-200">Services</span>
                  </span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-300 ${
                      expandedMenu === 'services' ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </button>
                {expandedMenu === 'services' && (
                  <div className="pl-4 space-y-2 mt-2 animate-in fade-in slide-in-from-top duration-200">
                    <Link
                      href="/services"
                      className="block px-4 py-2 rounded-lg text-xs hover:bg-accent/20 hover:text-accent transition-all duration-200 text-muted-foreground font-medium group"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="group-hover:translate-x-1 transition-transform inline-block">🏆 All Services</span>
                    </Link>
                    <Link
                      href="/services/ai-machine-learning"
                      className="block px-4 py-2 rounded-lg text-xs hover:bg-accent/20 hover:text-accent transition-all duration-200 text-muted-foreground group"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="group-hover:translate-x-1 transition-transform inline-block">🧠 AI & Machine Learning</span>
                    </Link>
                    <Link
                      href="/services/software-development"
                      className="block px-4 py-2 rounded-lg text-xs hover:bg-accent/20 hover:text-accent transition-all duration-200 text-muted-foreground group"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="group-hover:translate-x-1 transition-transform inline-block">💻 Software Development</span>
                    </Link>
                    <Link
                      href="/services/cloud-infrastructure"
                      className="block px-4 py-2 rounded-lg text-xs hover:bg-accent/20 hover:text-accent transition-all duration-200 text-muted-foreground group"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="group-hover:translate-x-1 transition-transform inline-block">☁️ Cloud Infrastructure</span>
                    </Link>
                    <Link
                      href="/services/data-analytics"
                      className="block px-4 py-2 rounded-lg text-xs hover:bg-accent/20 hover:text-accent transition-all duration-200 text-muted-foreground group"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="group-hover:translate-x-1 transition-transform inline-block">📊 Data Analytics</span>
                    </Link>
                    <Link
                      href="/services/cybersecurity"
                      className="block px-4 py-2 rounded-lg text-xs hover:bg-accent/20 hover:text-accent transition-all duration-200 text-muted-foreground group"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="group-hover:translate-x-1 transition-transform inline-block">🔒 Cybersecurity</span>
                    </Link>
                    <Link
                      href="/services/mobile-development"
                      className="block px-4 py-2 rounded-lg text-xs hover:bg-accent/20 hover:text-accent transition-all duration-200 text-muted-foreground group"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="group-hover:translate-x-1 transition-transform inline-block">📱 Mobile Development</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* Projects Submenu */}
              <div className="space-y-2">
                <button
                  onClick={() => toggleSubmenu('projects')}
                  className="w-full text-left px-4 py-3 rounded-lg hover:bg-primary/20 hover:text-primary transition-all duration-200 text-sm font-medium flex items-center justify-between group"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-lg">🎯</span>
                    <span className="group-hover:translate-x-1 transition-transform duration-200">Projects</span>
                  </span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-300 ${
                      expandedMenu === 'projects' ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </button>
                {expandedMenu === 'projects' && (
                  <div className="pl-4 space-y-2 mt-2 animate-in fade-in slide-in-from-top duration-200">
                    <Link
                      href="/projects"
                      className="block px-4 py-2 rounded-lg text-xs hover:bg-accent/20 hover:text-accent transition-all duration-200 text-muted-foreground font-medium group"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="group-hover:translate-x-1 transition-transform inline-block">🏆 All Projects</span>
                    </Link>
                    <Link
                      href="/projects/web-apps"
                      className="block px-4 py-2 rounded-lg text-xs hover:bg-accent/20 hover:text-accent transition-all duration-200 text-muted-foreground group"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="group-hover:translate-x-1 transition-transform inline-block">🌐 Web Apps</span>
                    </Link>
                    <Link
                      href="/projects/mobile-apps"
                      className="block px-4 py-2 rounded-lg text-xs hover:bg-accent/20 hover:text-accent transition-all duration-200 text-muted-foreground group"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="group-hover:translate-x-1 transition-transform inline-block">📱 Mobile Apps</span>
                    </Link>
                    <Link
                      href="/projects/ui-ux-design"
                      className="block px-4 py-2 rounded-lg text-xs hover:bg-accent/20 hover:text-accent transition-all duration-200 text-muted-foreground group"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="group-hover:translate-x-1 transition-transform inline-block">🎨 UI/UX Design</span>
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/blog"
                className="px-4 py-3 rounded-lg hover:bg-primary/20 hover:text-primary transition-all duration-200 text-sm font-medium text-foreground flex items-center gap-3 group"
                onClick={() => setIsOpen(false)}
              >
                <span className="text-lg">📝</span>
                <span className="group-hover:translate-x-1 transition-transform duration-200">Blog</span>
              </Link>

              <div className="h-px bg-gradient-to-r from-border via-border to-transparent my-2"></div>

              <Link
                href="/contact"
                className="px-4 py-3 rounded-lg bg-gradient-to-r from-primary/20 to-accent/20 hover:from-primary/30 hover:to-accent/30 hover:text-primary transition-all duration-200 text-sm font-medium text-foreground flex items-center gap-3 group border border-primary/30"
                onClick={() => setIsOpen(false)}
              >
                <span className="text-lg">✉️</span>
                <span className="group-hover:translate-x-1 transition-transform duration-200">Contact Us</span>
                <span className="ml-auto text-primary group-hover:translate-x-1 transition-transform duration-200">→</span>
              </Link>
            </nav>
          </div>
        </>
      )}
    </>
  )
}
