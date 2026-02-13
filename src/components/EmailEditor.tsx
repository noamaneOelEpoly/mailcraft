import { useState, useRef, useCallback } from 'react'
import {
  X,
  Monitor,
  Smartphone,
  Copy,
  Check,
  Palette,
  Type,
  RotateCcw,
  Download,
  ChevronLeft,
} from 'lucide-react'

interface EmailEditorProps {
  onClose: () => void
}

// --- Email Template Definitions ---
interface EmailTemplate {
  id: string
  name: string
  category: string
  primaryColor: string
  headerTitle: string
  headerSubtitle: string
  heroEmoji: string
  bodyGreeting: string
  bodyText: string
  ctaText: string
  stats: { label: string; value: string }[]
  footerText: string
}

const TEMPLATES: EmailTemplate[] = [
  {
    id: 'welcome',
    name: 'Welcome Email',
    category: 'Onboarding',
    primaryColor: '#ff6b3d',
    headerTitle: 'Welcome to MailCraft! 🎉',
    headerSubtitle: 'Your journey to better emails starts now',
    heroEmoji: '✉️',
    bodyGreeting: 'Hi there! 👋',
    bodyText:
      "Thanks for signing up for MailCraft! We're excited to help you create beautiful, high-converting email campaigns.\n\nHere's what you can do next:\n• Browse 100+ professionally designed templates\n• Set up your brand kit with colors & logo\n• Create your first campaign in under 5 minutes",
    ctaText: 'Start Building →',
    stats: [
      { label: 'Templates', value: '100+' },
      { label: 'Deliverability', value: '99%' },
      { label: 'Support', value: '24/7' },
    ],
    footerText: "You're receiving this because you signed up for MailCraft.",
  },
  {
    id: 'promo',
    name: 'Flash Sale',
    category: 'Promotional',
    primaryColor: '#f97316',
    headerTitle: '🔥 48-Hour Flash Sale',
    headerSubtitle: 'Up to 60% off — This weekend only!',
    heroEmoji: '🛍️',
    bodyGreeting: 'Hey there!',
    bodyText:
      "Our biggest sale of the year is HERE! For the next 48 hours, enjoy massive discounts across our entire catalog.\n\nDon't wait — these deals won't last:\n• Premium Plan: 60% off (was $99, now $39)\n• Pro Plan: 40% off (was $49, now $29)\n• All templates: Buy 2, get 1 free",
    ctaText: 'Shop the Sale 🛒',
    stats: [
      { label: 'Discount', value: '60%' },
      { label: 'Hours Left', value: '48' },
      { label: 'Items', value: '200+' },
    ],
    footerText: 'Sale ends Sunday at midnight. Cannot be combined with other offers.',
  },
  {
    id: 'newsletter',
    name: 'Monthly Digest',
    category: 'Newsletter',
    primaryColor: '#8b5cf6',
    headerTitle: '📊 Your Monthly Digest',
    headerSubtitle: 'January 2024 — What you missed',
    heroEmoji: '📰',
    bodyGreeting: 'Good morning!',
    bodyText:
      "Here's your monthly roundup of everything that happened at MailCraft:\n\n📈 New Feature: AI Subject Line Generator\nOur AI now writes subject lines that get 35% higher open rates.\n\n🎨 50 New Templates Added\nFresh designs for Valentine's Day, product launches, and more.\n\n🏆 Customer Spotlight\nSee how Acme Corp boosted their email ROI by 200%.",
    ctaText: 'Read Full Report',
    stats: [
      { label: 'New Features', value: '12' },
      { label: 'Templates', value: '+50' },
      { label: 'Uptime', value: '99.9%' },
    ],
    footerText: 'Manage your digest preferences in account settings.',
  },
  {
    id: 'launch',
    name: 'Product Launch',
    category: 'Announcement',
    primaryColor: '#10b981',
    headerTitle: '✨ Introducing MailCraft 2.0',
    headerSubtitle: "Everything you loved, but even better",
    heroEmoji: '🚀',
    bodyGreeting: 'Big news! 🎉',
    bodyText:
      "After months of development, we're thrilled to announce MailCraft 2.0 — the biggest update we've ever shipped.\n\nWhat's new:\n• 🤖 AI-powered email writer\n• ⚡ 3x faster editor performance\n• 📱 Live mobile preview\n• 🔒 Enhanced security & SOC 2 compliance\n• 🎨 Brand Kit with auto-styling",
    ctaText: 'Explore 2.0 Features',
    stats: [
      { label: 'Faster', value: '3x' },
      { label: 'AI Models', value: '4' },
      { label: 'New APIs', value: '15+' },
    ],
    footerText: 'All existing users are automatically upgraded.',
  },
]

// --- Color Palette ---
const COLOR_PALETTE = [
  '#ff6b3d', '#f97316', '#f59e0b', '#ef4444',
  '#ec4899', '#8b5cf6', '#6366f1', '#3b82f6',
  '#06b6d4', '#10b981', '#22c55e', '#64748b',
  '#1e293b', '#0f172a',
]

// --- Helper: generate email HTML ---
function generateEmailHTML(template: EmailTemplate): string {
  const bodyLines = template.bodyText.split('\n').map((line) => {
    if (line.startsWith('•')) return `<li style="margin:4px 0;padding-left:4px;">${line.slice(1).trim()}</li>`
    if (line.trim() === '') return '<br/>'
    return `<p style="margin:8px 0;line-height:1.6;">${line}</p>`
  })

  const hasListItems = bodyLines.some((l) => l.startsWith('<li'))
  const bodyHTML = bodyLines
    .map((line) => {
      if (line.startsWith('<li')) return line
      return line
    })
    .join('')
    .replace(/(<li[^>]*>.*<\/li>)+/g, (match) => `<ul style="padding-left:20px;margin:8px 0;">${match}</ul>`)

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${template.headerTitle}</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;">
    <tr>
      <td align="center" style="padding:40px 20px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 6px rgba(0,0,0,0.05);">
          <!-- Header -->
          <tr>
            <td style="background:${template.primaryColor};padding:40px 32px;text-align:center;">
              <div style="width:48px;height:48px;background:rgba(255,255,255,0.2);border-radius:12px;margin:0 auto 12px;line-height:48px;font-size:24px;">${template.heroEmoji}</div>
              <h1 style="color:#ffffff;font-size:24px;margin:0 0 4px;font-weight:bold;">${template.headerTitle}</h1>
              <p style="color:rgba(255,255,255,0.8);font-size:14px;margin:0;">${template.headerSubtitle}</p>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:32px;">
              <p style="font-size:16px;font-weight:600;color:#1a1a2e;margin:0 0 16px;">${template.bodyGreeting}</p>
              <div style="color:#4a5568;font-size:14px;">${bodyHTML}</div>
              <!-- CTA Button -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0;">
                <tr>
                  <td align="center">
                    <a href="#" style="display:inline-block;background:${template.primaryColor};color:#ffffff;font-size:14px;font-weight:600;padding:14px 32px;border-radius:12px;text-decoration:none;">${template.ctaText}</a>
                  </td>
                </tr>
              </table>
              <!-- Stats -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  ${template.stats
                    .map(
                      (s) =>
                        `<td width="33%" align="center" style="padding:12px;background:#fafafa;border-radius:8px;"><div style="font-size:20px;font-weight:bold;color:${template.primaryColor};">${s.value}</div><div style="font-size:11px;color:#999;margin-top:2px;">${s.label}</div></td>`
                    )
                    .join('')}
                </tr>
              </table>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="padding:20px 32px;border-top:1px solid #eee;text-align:center;">
              <p style="color:#999;font-size:12px;margin:0;">${template.footerText}</p>
              <p style="color:#ccc;font-size:11px;margin:8px 0 0;">Sent with ❤️ by MailCraft</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

// --- Main Editor Component ---
export default function EmailEditor({ onClose }: EmailEditorProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null)
  const [editableTemplate, setEditableTemplate] = useState<EmailTemplate | null>(null)
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop')
  const [copied, setCopied] = useState(false)
  const [showColorPicker, setShowColorPicker] = useState(false)
  const previewRef = useRef<HTMLDivElement>(null)

  const selectTemplate = (t: EmailTemplate) => {
    setSelectedTemplate(t)
    setEditableTemplate({ ...t })
  }

  const updateField = useCallback(
    (field: keyof EmailTemplate, value: string) => {
      if (!editableTemplate) return
      setEditableTemplate({ ...editableTemplate, [field]: value })
    },
    [editableTemplate]
  )

  const resetTemplate = () => {
    if (selectedTemplate) setEditableTemplate({ ...selectedTemplate })
  }

  const copyToClipboard = async () => {
    if (!editableTemplate) return
    const html = generateEmailHTML(editableTemplate)
    await navigator.clipboard.writeText(html)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // --- Template Selection Screen ---
  if (!editableTemplate) {
    return (
      <div className="pt-24 pb-16 min-h-screen bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900">Choose a Template</h2>
              <p className="text-gray-500 mt-1">Pick a starting point, then customize everything</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-200 rounded-xl transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {TEMPLATES.map((t) => (
              <button
                key={t.id}
                onClick={() => selectTemplate(t)}
                className="group text-left bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl hover:border-coral-300 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="p-4 bg-gray-50">
                  <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
                    <div
                      className="px-5 py-6 text-center"
                      style={{ backgroundColor: t.primaryColor }}
                    >
                      <span className="text-2xl">{t.heroEmoji}</span>
                      <h4 className="text-white font-bold text-sm mt-2">{t.headerTitle}</h4>
                      <p className="text-white/70 text-xs mt-1">{t.headerSubtitle}</p>
                    </div>
                    <div className="px-5 py-3">
                      <p className="text-gray-500 text-xs line-clamp-2">{t.bodyText.slice(0, 100)}...</p>
                      <div
                        className="mt-2 text-white text-xs font-semibold py-2 rounded-lg text-center"
                        style={{ backgroundColor: t.primaryColor }}
                      >
                        {t.ctaText}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-5 py-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">{t.name}</h4>
                    <span className="text-xs text-gray-400">{t.category}</span>
                  </div>
                  <span className="text-xs font-medium text-coral-600 bg-coral-50 px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    Customize →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // --- Editor Screen ---
  return (
    <div className="pt-20 min-h-screen bg-gray-100">
      {/* Editor Toolbar */}
      <div className="sticky top-16 lg:top-20 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            {/* Left */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setEditableTemplate(null)
                  setSelectedTemplate(null)
                }}
                className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Templates
              </button>
              <div className="h-5 w-px bg-gray-200" />
              <span className="text-sm font-semibold text-gray-900">
                {editableTemplate.name}
              </span>
            </div>

            {/* Center - View toggle */}
            <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode('desktop')}
                className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${
                  viewMode === 'desktop'
                    ? 'bg-white shadow text-gray-900'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                Desktop
              </button>
              <button
                onClick={() => setViewMode('mobile')}
                className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${
                  viewMode === 'mobile'
                    ? 'bg-white shadow text-gray-900'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                Mobile
              </button>
            </div>

            {/* Right */}
            <div className="flex items-center gap-2">
              <button
                onClick={resetTemplate}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-400 hover:text-gray-600"
                title="Reset to original"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-1.5 text-sm font-semibold text-white bg-gradient-to-r from-coral-500 to-orange-500 px-4 py-2 rounded-xl hover:shadow-lg hover:shadow-coral-500/25 transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    Export HTML
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Editor content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-[320px_1fr] gap-6">
          {/* Left sidebar - Edit Panel */}
          <div className="bg-white rounded-2xl border border-gray-200 p-5 h-fit lg:sticky lg:top-[136px]">
            <h3 className="font-bold text-gray-900 text-sm mb-4 flex items-center gap-2">
              <Type className="w-4 h-4 text-coral-500" />
              Edit Content
            </h3>

            <div className="space-y-4">
              {/* Color */}
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1.5 flex items-center gap-2">
                  <Palette className="w-3.5 h-3.5" />
                  Brand Color
                </label>
                <div className="relative">
                  <button
                    onClick={() => setShowColorPicker(!showColorPicker)}
                    className="w-full flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 hover:border-coral-300 transition-colors"
                  >
                    <div
                      className="w-6 h-6 rounded-lg shadow-inner"
                      style={{ backgroundColor: editableTemplate.primaryColor }}
                    />
                    <span className="text-sm text-gray-600 font-mono">
                      {editableTemplate.primaryColor}
                    </span>
                  </button>
                  {showColorPicker && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl p-3 shadow-xl z-10">
                      <div className="grid grid-cols-7 gap-1.5">
                        {COLOR_PALETTE.map((color) => (
                          <button
                            key={color}
                            onClick={() => {
                              updateField('primaryColor', color)
                              setShowColorPicker(false)
                            }}
                            className={`w-8 h-8 rounded-lg transition-transform hover:scale-110 ${
                              editableTemplate.primaryColor === color
                                ? 'ring-2 ring-offset-2 ring-coral-500'
                                : ''
                            }`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Header Title */}
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1.5 block">Header Title</label>
                <input
                  type="text"
                  value={editableTemplate.headerTitle}
                  onChange={(e) => updateField('headerTitle', e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-coral-400 focus:ring-2 focus:ring-coral-100 transition-all"
                />
              </div>

              {/* Header Subtitle */}
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1.5 block">Subtitle</label>
                <input
                  type="text"
                  value={editableTemplate.headerSubtitle}
                  onChange={(e) => updateField('headerSubtitle', e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-coral-400 focus:ring-2 focus:ring-coral-100 transition-all"
                />
              </div>

              {/* Greeting */}
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1.5 block">Greeting</label>
                <input
                  type="text"
                  value={editableTemplate.bodyGreeting}
                  onChange={(e) => updateField('bodyGreeting', e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-coral-400 focus:ring-2 focus:ring-coral-100 transition-all"
                />
              </div>

              {/* Body Text */}
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1.5 block">Body Text</label>
                <textarea
                  value={editableTemplate.bodyText}
                  onChange={(e) => updateField('bodyText', e.target.value)}
                  rows={6}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-coral-400 focus:ring-2 focus:ring-coral-100 transition-all resize-none"
                />
              </div>

              {/* CTA Text */}
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1.5 block">Button Text</label>
                <input
                  type="text"
                  value={editableTemplate.ctaText}
                  onChange={(e) => updateField('ctaText', e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-coral-400 focus:ring-2 focus:ring-coral-100 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Right - Live Preview */}
          <div className="flex justify-center">
            <div
              className={`transition-all duration-500 ease-in-out ${
                viewMode === 'mobile' ? 'w-[375px]' : 'w-full max-w-[640px]'
              }`}
            >
              {/* Device frame */}
              <div
                className={`bg-white rounded-2xl shadow-2xl shadow-gray-900/10 overflow-hidden border ${
                  viewMode === 'mobile'
                    ? 'border-gray-300 rounded-[36px]'
                    : 'border-gray-200'
                }`}
              >
                {/* Top bar */}
                {viewMode === 'mobile' ? (
                  <div className="bg-gray-900 px-6 py-2 flex justify-center">
                    <div className="w-20 h-5 bg-gray-800 rounded-full" />
                  </div>
                ) : (
                  <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-100">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-amber-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <div className="flex-1 mx-4">
                      <div className="bg-white rounded-lg px-4 py-1.5 text-xs text-gray-400 border border-gray-200 text-center">
                        mail.mailcraft.io/preview
                      </div>
                    </div>
                  </div>
                )}

                {/* Email content */}
                <div
                  ref={previewRef}
                  className={`bg-gray-100 ${viewMode === 'mobile' ? 'p-3' : 'p-6'}`}
                >
                  <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
                    {/* Header */}
                    <div
                      className="px-6 py-8 text-center transition-colors duration-300"
                      style={{ backgroundColor: editableTemplate.primaryColor }}
                    >
                      <div className="w-12 h-12 bg-white/20 rounded-xl mx-auto mb-3 flex items-center justify-center">
                        <span className="text-2xl">{editableTemplate.heroEmoji}</span>
                      </div>
                      <h3
                        className="text-white text-xl font-bold"
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) =>
                          updateField('headerTitle', e.currentTarget.textContent || '')
                        }
                      >
                        {editableTemplate.headerTitle}
                      </h3>
                      <p
                        className="text-white/80 text-sm mt-1"
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) =>
                          updateField('headerSubtitle', e.currentTarget.textContent || '')
                        }
                      >
                        {editableTemplate.headerSubtitle}
                      </p>
                    </div>

                    {/* Body */}
                    <div className="px-6 py-6">
                      <p
                        className="font-semibold text-gray-900 mb-3"
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) =>
                          updateField('bodyGreeting', e.currentTarget.textContent || '')
                        }
                      >
                        {editableTemplate.bodyGreeting}
                      </p>
                      <div className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                        {editableTemplate.bodyText}
                      </div>

                      {/* CTA */}
                      <button
                        className="mt-5 w-full text-white font-semibold py-3 rounded-xl text-sm transition-colors duration-300"
                        style={{ backgroundColor: editableTemplate.primaryColor }}
                      >
                        {editableTemplate.ctaText}
                      </button>

                      {/* Stats */}
                      <div className="mt-4 flex gap-3">
                        {editableTemplate.stats.map((s, i) => (
                          <div
                            key={i}
                            className="flex-1 bg-gray-50 rounded-lg p-3 text-center"
                          >
                            <div
                              className="font-bold text-lg"
                              style={{ color: editableTemplate.primaryColor }}
                            >
                              {s.value}
                            </div>
                            <div className="text-gray-500 text-xs">{s.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="px-6 py-4 border-t border-gray-100 text-center">
                      <p className="text-gray-400 text-xs">{editableTemplate.footerText}</p>
                      <p className="text-gray-300 text-[11px] mt-1">
                        Sent with ❤️ by MailCraft
                      </p>
                    </div>
                  </div>
                </div>

                {/* Mobile bottom bar */}
                {viewMode === 'mobile' && (
                  <div className="bg-gray-900 px-6 py-2 flex justify-center">
                    <div className="w-32 h-1 bg-gray-600 rounded-full" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
