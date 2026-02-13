import { ArrowRight, Play, Sparkles } from 'lucide-react'

interface HeroProps {
  onTryDemo: () => void
}

export default function Hero({ onTryDemo }: HeroProps) {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-coral-100/60 to-orange-100/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-40 w-[400px] h-[400px] bg-gradient-to-tr from-orange-100/50 to-coral-50/30 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="slide-up">
            <div className="inline-flex items-center gap-2 bg-coral-50 border border-coral-200 text-coral-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              Now with AI-powered templates
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
              Email templates that{' '}
              <span className="bg-gradient-to-r from-coral-500 to-orange-500 bg-clip-text text-transparent">
                actually convert
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-500 leading-relaxed max-w-xl">
              Design beautiful, responsive emails in minutes — not hours. Drag & drop editor, 
              100+ templates, A/B testing, and powerful analytics. No coding required.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={onTryDemo}
                className="group inline-flex items-center gap-2 text-white bg-gradient-to-r from-coral-500 to-orange-500 font-semibold px-7 py-3.5 rounded-2xl shadow-xl shadow-coral-500/25 hover:shadow-coral-500/40 hover:-translate-y-0.5 transition-all"
              >
                Try the Editor
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group inline-flex items-center gap-2 text-gray-700 bg-white border border-gray-200 font-semibold px-7 py-3.5 rounded-2xl hover:border-coral-300 hover:text-coral-600 transition-all">
                <Play className="w-4 h-4" />
                Watch Demo
              </button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-gray-400">
              <div className="flex -space-x-2">
                {['bg-coral-400','bg-orange-400','bg-amber-400','bg-rose-400'].map((c, i) => (
                  <div key={i} className={`w-8 h-8 ${c} rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold`}>
                    {['JD','SK','AL','MR'][i]}
                  </div>
                ))}
              </div>
              <span><strong className="text-gray-600">12,000+</strong> marketers already on board</span>
            </div>
          </div>

          {/* Right: Email Preview Mockup */}
          <div className="relative fade-in">
            {/* Browser frame */}
            <div className="bg-white rounded-2xl shadow-2xl shadow-gray-900/10 border border-gray-100 overflow-hidden">
              {/* Browser bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-100">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-white rounded-lg px-4 py-1.5 text-xs text-gray-400 border border-gray-200 text-center">
                    app.mailcraft.io/editor
                  </div>
                </div>
              </div>
              {/* Email preview */}
              <div className="p-6 bg-gray-50">
                <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
                  {/* Email header */}
                  <div className="bg-gradient-to-r from-coral-500 to-orange-500 px-6 py-8 text-center">
                    <div className="w-12 h-12 bg-white/20 rounded-xl mx-auto mb-3 flex items-center justify-center">
                      <span className="text-white text-xl">✉️</span>
                    </div>
                    <h3 className="text-white text-xl font-bold">Welcome to MailCraft!</h3>
                    <p className="text-white/80 text-sm mt-1">Your journey starts here</p>
                  </div>
                  {/* Email body */}
                  <div className="px-6 py-6">
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Hi there 👋<br /><br />
                      Thanks for signing up! We're thrilled to have you. Start building your first email campaign in minutes.
                    </p>
                    <button className="mt-4 w-full bg-gradient-to-r from-coral-500 to-orange-500 text-white font-semibold py-3 rounded-xl text-sm">
                      Get Started →
                    </button>
                    <div className="mt-4 flex gap-3">
                      <div className="flex-1 bg-coral-50 rounded-lg p-3 text-center">
                        <div className="text-coral-600 font-bold text-lg">100+</div>
                        <div className="text-gray-500 text-xs">Templates</div>
                      </div>
                      <div className="flex-1 bg-orange-50 rounded-lg p-3 text-center">
                        <div className="text-orange-600 font-bold text-lg">99%</div>
                        <div className="text-gray-500 text-xs">Deliverability</div>
                      </div>
                      <div className="flex-1 bg-amber-50 rounded-lg p-3 text-center">
                        <div className="text-amber-600 font-bold text-lg">24/7</div>
                        <div className="text-gray-500 text-xs">Support</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Floating badges */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl shadow-gray-900/10 border border-gray-100 px-4 py-3 flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 text-sm font-bold">↑</span>
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-900">42% higher</div>
                <div className="text-xs text-gray-500">open rate</div>
              </div>
            </div>
            <div className="absolute -top-2 -right-2 bg-white rounded-xl shadow-xl shadow-gray-900/10 border border-gray-100 px-4 py-2">
              <span className="text-sm">⚡ Sent in 0.3s</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
