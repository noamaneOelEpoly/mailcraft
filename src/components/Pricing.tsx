import { Check, Minus } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: '0',
    period: 'forever free',
    desc: 'Perfect for trying out MailCraft',
    cta: 'Start Free',
    featured: false,
    features: [
      { text: 'Up to 500 subscribers', included: true },
      { text: '5 email templates', included: true },
      { text: '1,000 emails/month', included: true },
      { text: 'Basic analytics', included: true },
      { text: 'A/B testing', included: false },
      { text: 'Custom branding', included: false },
      { text: 'Priority support', included: false },
      { text: 'API access', included: false },
    ],
  },
  {
    name: 'Pro',
    price: '29',
    period: '/month',
    desc: 'For growing businesses',
    cta: 'Start Free Trial',
    featured: true,
    features: [
      { text: 'Up to 10,000 subscribers', included: true },
      { text: 'All 100+ templates', included: true },
      { text: '50,000 emails/month', included: true },
      { text: 'Advanced analytics', included: true },
      { text: 'A/B testing', included: true },
      { text: 'Custom branding', included: true },
      { text: 'Priority support', included: false },
      { text: 'API access', included: false },
    ],
  },
  {
    name: 'Enterprise',
    price: '99',
    period: '/month',
    desc: 'For large teams & agencies',
    cta: 'Contact Sales',
    featured: false,
    features: [
      { text: 'Unlimited subscribers', included: true },
      { text: 'All 100+ templates', included: true },
      { text: 'Unlimited emails', included: true },
      { text: 'Advanced analytics', included: true },
      { text: 'A/B testing', included: true },
      { text: 'Custom branding', included: true },
      { text: 'Priority support', included: true },
      { text: 'API access', included: true },
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-32 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-coral-50 text-coral-600 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            💰 Simple Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Plans that{' '}
            <span className="bg-gradient-to-r from-coral-500 to-orange-500 bg-clip-text text-transparent">
              scale with you
            </span>
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            Start free, upgrade when you're ready. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                plan.featured
                  ? 'bg-gradient-to-br from-coral-500 to-orange-500 text-white shadow-2xl shadow-coral-500/25 scale-105'
                  : 'bg-white border border-gray-200 hover:shadow-xl hover:border-coral-200'
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-coral-600 text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                  MOST POPULAR
                </div>
              )}
              <h3 className={`text-lg font-bold ${plan.featured ? 'text-white' : 'text-gray-900'}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mt-1 ${plan.featured ? 'text-white/70' : 'text-gray-500'}`}>
                {plan.desc}
              </p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className={`text-4xl font-extrabold ${plan.featured ? 'text-white' : 'text-gray-900'}`}>
                  ${plan.price}
                </span>
                <span className={`text-sm ${plan.featured ? 'text-white/70' : 'text-gray-400'}`}>
                  {plan.period}
                </span>
              </div>
              <button
                className={`mt-6 w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                  plan.featured
                    ? 'bg-white text-coral-600 hover:shadow-lg'
                    : 'bg-gradient-to-r from-coral-500 to-orange-500 text-white hover:shadow-lg hover:shadow-coral-500/25'
                }`}
              >
                {plan.cta}
              </button>
              <div className="mt-8 space-y-3">
                {plan.features.map((f, j) => (
                  <div key={j} className="flex items-center gap-3">
                    {f.included ? (
                      <Check className={`w-4 h-4 flex-shrink-0 ${plan.featured ? 'text-white' : 'text-coral-500'}`} />
                    ) : (
                      <Minus className={`w-4 h-4 flex-shrink-0 ${plan.featured ? 'text-white/30' : 'text-gray-300'}`} />
                    )}
                    <span className={`text-sm ${
                      f.included
                        ? plan.featured ? 'text-white' : 'text-gray-700'
                        : plan.featured ? 'text-white/40' : 'text-gray-400'
                    }`}>
                      {f.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
