import { 
  MousePointerClick, 
  LayoutTemplate, 
  FlaskConical, 
  BarChart3,
  Palette,
  Smartphone,
  Zap,
  Shield
} from 'lucide-react'

const features = [
  {
    icon: MousePointerClick,
    title: 'Drag & Drop Editor',
    desc: 'Build emails visually with our intuitive editor. Move blocks, resize images, and style everything — no code needed.',
    color: 'coral',
  },
  {
    icon: LayoutTemplate,
    title: '100+ Templates',
    desc: 'Start with professionally designed templates for every occasion — welcome emails, promos, newsletters, and more.',
    color: 'orange',
  },
  {
    icon: FlaskConical,
    title: 'A/B Testing',
    desc: 'Test subject lines, designs, and send times. Find what works and optimize for maximum engagement.',
    color: 'amber',
  },
  {
    icon: BarChart3,
    title: 'Real-time Analytics',
    desc: 'Track opens, clicks, conversions, and revenue. Beautiful dashboards with actionable insights.',
    color: 'coral',
  },
  {
    icon: Palette,
    title: 'Brand Kit',
    desc: 'Set your brand colors, fonts, and logo once. Every email stays perfectly on-brand automatically.',
    color: 'orange',
  },
  {
    icon: Smartphone,
    title: 'Mobile Responsive',
    desc: 'Every template looks stunning on any device. Preview instantly on desktop, tablet, and mobile.',
    color: 'amber',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    desc: 'Optimized delivery infrastructure ensures your emails land in the inbox — not the spam folder.',
    color: 'coral',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    desc: 'SOC 2 compliant, GDPR ready. Your data is encrypted at rest and in transit, always.',
    color: 'orange',
  },
]

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  coral: { bg: 'bg-coral-50', text: 'text-coral-600', border: 'border-coral-100' },
  orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-100' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-100' },
}

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-coral-50 text-coral-600 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            ✨ Powerful Features
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Everything you need to{' '}
            <span className="bg-gradient-to-r from-coral-500 to-orange-500 bg-clip-text text-transparent">
              crush email marketing
            </span>
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            From design to delivery, MailCraft gives you all the tools to create campaigns that convert.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => {
            const c = colorMap[f.color]
            return (
              <div
                key={i}
                className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-coral-200 hover:shadow-xl hover:shadow-coral-500/5 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 ${c.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <f.icon className={`w-6 h-6 ${c.text}`} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
