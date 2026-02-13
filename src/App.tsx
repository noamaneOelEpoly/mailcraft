import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import TemplateGallery from './components/TemplateGallery'
import EmailEditor from './components/EmailEditor'
import Integrations from './components/Integrations'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

function App() {
  const [showEditor, setShowEditor] = useState(false)

  return (
    <div className="min-h-screen bg-white">
      <Navbar onTryDemo={() => setShowEditor(true)} />
      {showEditor ? (
        <EmailEditor onClose={() => setShowEditor(false)} />
      ) : (
        <>
          <Hero onTryDemo={() => setShowEditor(true)} />
          <Features />
          <TemplateGallery onTryDemo={() => setShowEditor(true)} />
          <Pricing />
          <Integrations />
        </>
      )}
      <Footer />
    </div>
  )
}

export default App
