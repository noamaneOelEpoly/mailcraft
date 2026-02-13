import { useState, useEffect } from 'react'
import { Mail, Menu, X } from 'lucide-react'

interface NavbarProps {
  onTryDemo: () => void
}

export default function Navbar({ onTryDemo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group" onClick={() => window.scrollTo({ top: 0 })}>
            <div className="w-9 h-9 bg-gradient-to-br from-coral-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-coral-500/25 group-hover:shadow-coral-500/40 transition-shadow">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Mail<span className="text-coral-500">Craft</span></span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-coral-500 transition-colors">Features</a>
            <a href="#templates" className="text-sm font-medium text-gray-600 hover:text-coral-500 transition-colors">Templates</a>
            <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-coral-500 transition-colors">Pricing</a>
            <a href="#integrations" className="text-sm font-medium text-gray-600 hover:text-coral-500 transition-colors">Integrations</a>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button className="text-sm font-medium text-gray-600 hover:text-gray-900 px-4 py-2 transition-colors">
              Sign In
            </button>
            <button
              onClick={onTryDemo}
              className="text-sm font-semibold text-white bg-gradient-to-r from-coral-500 to-orange-500 px-5 py-2.5 rounded-xl hover:shadow-lg hover:shadow-coral-500/25 transition-all hover:-translate-y-0.5"
            >
              Try Demo
            </button>
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t shadow-lg fade-in">
          <div className="px-4 py-4 space-y-3">
            <a href="#features" className="block text-gray-600 hover:text-coral-500 py-2" onClick={() => setMobileOpen(false)}>Features</a>
            <a href="#templates" className="block text-gray-600 hover:text-coral-500 py-2" onClick={() => setMobileOpen(false)}>Templates</a>
            <a href="#pricing" className="block text-gray-600 hover:text-coral-500 py-2" onClick={() => setMobileOpen(false)}>Pricing</a>
            <a href="#integrations" className="block text-gray-600 hover:text-coral-500 py-2" onClick={() => setMobileOpen(false)}>Integrations</a>
            <button
              onClick={() => { setMobileOpen(false); onTryDemo() }}
              className="w-full text-center text-sm font-semibold text-white bg-gradient-to-r from-coral-500 to-orange-500 px-5 py-3 rounded-xl"
            >
              Try Demo
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
