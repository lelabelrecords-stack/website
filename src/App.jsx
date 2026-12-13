import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Logo from './components/ui/Logo.jsx'
import Home from './pages/Home.jsx'
import Catalogue from './pages/Catalogue.jsx'
import Agenda from './pages/Agenda.jsx'
import Radio from './pages/Radio.jsx'
import LeLabel from './pages/LeLabel.jsx'
import Presse from './pages/Presse.jsx'
import NotFound from './pages/NotFound.jsx'
import MentionsLegales from './pages/MentionsLegales.jsx'
import DesignSystem from './pages/DesignSystem.jsx'
import { config } from './data.js'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    }
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Aller au contenu</a>
      <ScrollToTop />
      <Header />
      <div id="main-container" className="flex-container is-flex-wrap-nowrap is-break-tablet">
        <aside id="main-side" aria-label="Le Label Records">
          <p className="side-mention is-writing-mode-vertical is-writing-mode-break-tablet">
            {config.baseline}
          </p>
          <Logo />
        </aside>
        <main id="main" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/agenda" element={<Agenda />} />
            <Route path="/radio" element={<Radio />} />
            <Route path="/le-label" element={<LeLabel />} />
            <Route path="/presse" element={<Presse />} />
            {/* Redirections : ancienne arborescence -> 4 piliers */}
            <Route path="/artistes" element={<Navigate to="/catalogue" replace />} />
            <Route path="/sorties" element={<Navigate to="/catalogue" replace />} />
            <Route path="/evenements" element={<Navigate to="/agenda" replace />} />
            <Route path="/news" element={<Navigate to="/agenda" replace />} />
            <Route path="/a-propos" element={<Navigate to="/le-label" replace />} />
            <Route path="/contact" element={<Navigate to="/le-label" replace />} />
            {import.meta.env.DEV && <Route path="/design-system" element={<DesignSystem />} />}
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </>
  )
}
