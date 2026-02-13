import { Eye } from 'lucide-react'

interface TemplateGalleryProps {
  onTryDemo: () => void
}

const templates = [
  {
    name: 'Welcome Series',
    category: 'Onboarding',
    color: 'from-coral-500 to-rose-500',
    preview: {
      header: 'Welcome aboard! 🎉',
      body: "We're so glad you joined us. Here's everything you need to get started.",
      cta: 'Explore Now',
    },
  },
  {
    name: 'Flash Sale',
    category: 'Promotional',
    color: 'from-orange-500 to-amber-500',
    preview: {
      header: '🔥 48-Hour Flash Sale',
      body: 'Up to 60% off everything. This weekend only. Don\'t miss out!',
      cta: 'Shop Now',
    },
  },
  {
    name: 'Monthly Digest',
    category: 'Newsletter',
    color: 'from-violet-500 to-indigo-500',
    preview: {
      header: 'Your Monthly Recap 📊',
      body: 'See what\'s new, trending stories, and exclusive insights from this month.',
      cta: 'Read More',
    },
  },
  {
    name: 'Product Launch',
    category: 'Announcement',
    color: 'from-emerald-500 to-teal-500',
    preview: {
      header: 'Introducing Something New ✨',
      body: 'We\'ve been working on something special. Be the first to experience it.',
      cta: 'Learn More',
    },
  },
  {
    name: 'Re-engagement',
    category: 'Win-back',
    color: 'from-pink-500 to-rose-500',
    preview: {
      header: 'We Miss You! 💌',
      body: 'It\'s been a while. Come back and enjoy 20% off your next order.',
      cta: 'Come Back',
    },
  },
  {
    name: 'Event Invite',
    category: 'Events',
    color: 'from-cyan-500 to-blue-500',
    preview: {
      header: 'You\'re Invited! 🎪',
      body: 'Join us for an exclusive virtual event with industry leaders.',
      cta: 'RSVP Now',
    },
  },
]

export default function TemplateGallery({ onTryDemo }: TemplateGalleryProps) {
  return (
    <section id="templates" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            🎨 Template Gallery
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Start with{' '}
            <span className="bg-gradient-to-r from-coral-500 to-orange-500 bg-clip-text text-transparent">
              beautiful templates
            </span>
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            Choose from 100+ professionally designed templates. Customize everything to match your brand.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((t, i) => (
            <div
              key={i}
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-900/5 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Email preview card */}
              <div className="p-4 bg-gray-50">
                <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
                  <div className={`bg-gradient-to-r ${t.color} px-5 py-6 text-center`}>
                    <h4 className="text-white font-bold text-sm">{t.preview.header}</h4>
                  </div>
                  <div className="px-5 py-4">
                    <p className="text-gray-500 text-xs leading-relaxed">{t.preview.body}</p>
                    <div className={`mt-3 bg-gradient-to-r ${t.color} text-white text-xs font-semibold py-2 rounded-lg text-center`}>
                      {t.preview.cta}
                    </div>
                  </div>
                </div>
              </div>
              {/* Card footer */}
              <div className="px-5 py-4 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{t.name}</h4>
                  <span className="text-xs text-gray-400">{t.category}</span>
                </div>
                <button
                  onClick={onTryDemo}
                  className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 text-xs font-medium text-coral-600 bg-coral-50 px-3 py-1.5 rounded-lg hover:bg-coral-100"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Preview
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={onTryDemo}
            className="inline-flex items-center gap-2 text-coral-600 font-semibold hover:text-coral-700 transition-colors"
          >
            Try the live editor →
          </button>
        </div>
      </div>
    </section>
  )
}
