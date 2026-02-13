const integrations = [
  { name: 'Shopify', icon: '🛍️', desc: 'Sync products & customers' },
  { name: 'WordPress', icon: '📝', desc: 'Embed forms & popups' },
  { name: 'Stripe', icon: '💳', desc: 'Track purchase events' },
  { name: 'Zapier', icon: '⚡', desc: 'Connect 5,000+ apps' },
  { name: 'Slack', icon: '💬', desc: 'Get campaign alerts' },
  { name: 'HubSpot', icon: '🧲', desc: 'Sync CRM contacts' },
  { name: 'Salesforce', icon: '☁️', desc: 'Enterprise CRM sync' },
  { name: 'Google Analytics', icon: '📊', desc: 'Track conversions' },
]

export default function Integrations() {
  return (
    <section id="integrations" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            🔌 Integrations
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Works with your{' '}
            <span className="bg-gradient-to-r from-coral-500 to-orange-500 bg-clip-text text-transparent">
              favorite tools
            </span>
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            Connect MailCraft to 200+ tools you already use. Set up in minutes, not days.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {integrations.map((int, i) => (
            <div
              key={i}
              className="group bg-white rounded-2xl border border-gray-100 p-5 hover:border-coral-200 hover:shadow-lg hover:shadow-coral-500/5 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  {int.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{int.name}</h4>
                  <p className="text-xs text-gray-400">{int.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA bar */}
        <div className="mt-16 bg-gradient-to-r from-coral-500 to-orange-500 rounded-3xl p-10 lg:p-14 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
          <div className="relative">
            <h3 className="text-2xl lg:text-3xl font-extrabold text-white mb-3">
              Ready to craft emails that convert?
            </h3>
            <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
              Join 12,000+ marketers who trust MailCraft for their email campaigns.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="bg-white text-coral-600 font-semibold px-8 py-3.5 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-0.5">
                Start for Free
              </button>
              <button className="border-2 border-white/30 text-white font-semibold px-8 py-3.5 rounded-2xl hover:bg-white/10 transition-all">
                Book a Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
