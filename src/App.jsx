import React, { useState, useEffect } from 'react'
import { translations } from './data/translations'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ProcessStrip from './components/ProcessStrip'
import DestinationsSection from './components/DestinationsSection'
import DuplexSection from './components/DuplexSection'
import NirvanaCampSection from './components/NirvanaCampSection'
import ServicesSection from './components/ServicesSection'
import BlogGuidesSection from './components/BlogGuidesSection'
import CtaBanner from './components/CtaBanner'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import DahabAccommodationPage from './pages/DahabAccommodationPage'
import LongTermRentalPage from './pages/LongTermRentalPage'
import RoomDetailPage from './pages/RoomDetailPage'
import ExcursionsPage from './pages/ExcursionsPage'
import TransportationPage from './pages/TransportationPage'
import BlogPage from './pages/BlogPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import PaymentResultPage from './pages/PaymentResultPage'
import { useScrollReveal } from './hooks/useScrollReveal'
import { DEFAULT_APARTMENTS } from './lib/supabase'

const VALID_PAGES = [
  'home',
  'dahab-accommodation',
  'long-term-rental',
  'room-detail',
  'excursions',
  'transportation',
  'blog',
  'admin',
  'payment-result'
]

function getApartmentFromUrl() {
  const path = (window.location.pathname || '').toLowerCase()
  const hash = (window.location.hash || '').toLowerCase()
  const search = (window.location.search || '').toLowerCase()

  if (path.includes('eel-garden-swing') || hash.includes('eel-garden-swing') || search.includes('eel-garden-swing')) {
    return DEFAULT_APARTMENTS.find(a => a.code === 'eel-garden-swing' || a.id === 'eel-garden-swing') || DEFAULT_APARTMENTS[9]
  }
  if (path.includes('eel-garden-views') || hash.includes('eel-garden-views') || search.includes('eel-garden-views')) {
    return DEFAULT_APARTMENTS.find(a => a.code === 'eel-garden-views' || a.id === 'eel-garden-views') || DEFAULT_APARTMENTS[10]
  }
  if (path.includes('masterpiece') || hash.includes('masterpiece') || search.includes('masterpiece') || path.includes('eel-garden') || hash.includes('eel-garden') || search.includes('eel-garden')) {
    return DEFAULT_APARTMENTS.find(a => a.code === 'masterpiece-eel-garden' || a.id === 'masterpiece-eel-garden') || DEFAULT_APARTMENTS[8]
  }
  if (path.includes('fanar-long-term') || hash.includes('fanar-long-term') || search.includes('fanar-long-term') || path.includes('fanar') || hash.includes('fanar') || search.includes('fanar')) {
    return DEFAULT_APARTMENTS.find(a => a.code === 'fanar-long-term' || a.id === 'fanar-long-term') || DEFAULT_APARTMENTS[7]
  }
  if (path.includes('chalet-mashraba-honeymoon') || hash.includes('chalet-mashraba-honeymoon') || search.includes('chalet-mashraba-honeymoon') || path.includes('honeymoon') || hash.includes('honeymoon') || search.includes('honeymoon') || path.includes('room7') || hash.includes('room7') || search.includes('room7')) {
    return DEFAULT_APARTMENTS.find(a => a.code === 'chalet-mashraba-honeymoon' || a.id === 'chalet-mashraba-honeymoon') || DEFAULT_APARTMENTS[6]
  }
  if (path.includes('chalet-mashraba-2br') || hash.includes('chalet-mashraba-2br') || search.includes('chalet-mashraba-2br') || path.includes('room6') || hash.includes('room6') || search.includes('room6') || path.includes('2br-chalet')) {
    return DEFAULT_APARTMENTS.find(a => a.code === 'chalet-mashraba-2br' || a.id === 'chalet-mashraba-2br') || DEFAULT_APARTMENTS[5]
  }
  if (path.includes('chalet') || hash.includes('chalet') || search.includes('chalet') || path.includes('room5') || hash.includes('room5') || search.includes('room5')) {
    return DEFAULT_APARTMENTS.find(a => a.code === 'chalet-mashraba' || a.id === 'chalet-mashraba') || DEFAULT_APARTMENTS[4]
  }
  if (path.includes('villa') || hash.includes('villa') || search.includes('villa') || path.includes('room3') || hash.includes('room3') || search.includes('room3') || path.includes('mashraba-villa')) {
    return DEFAULT_APARTMENTS.find(a => a.code === 'villa-mashraba' || a.id === 'villa-mashraba') || DEFAULT_APARTMENTS[2]
  }
  if (path.includes('studio-mashraba') || hash.includes('studio-mashraba') || search.includes('studio-mashraba') || path.includes('room4') || hash.includes('room4') || search.includes('room4') || path.includes('studio-4') || hash.includes('studio-4')) {
    return DEFAULT_APARTMENTS.find(a => a.code === 'studio-mashraba' || a.id === 'studio-mashraba') || DEFAULT_APARTMENTS[3]
  }
  if (path.includes('studio-2') || hash.includes('studio-2') || search.includes('studio-2')) {
    return DEFAULT_APARTMENTS.find(a => a.code === 'studio-2' || a.id === 'studio-2') || DEFAULT_APARTMENTS[1]
  }
  if (path.includes('studio-1') || hash.includes('studio-1') || search.includes('studio-1')) {
    return DEFAULT_APARTMENTS.find(a => a.code === 'studio-1' || a.id === 'studio-1') || DEFAULT_APARTMENTS[0]
  }
  return null
}

function getPageFromUrl() {
  const path = (window.location.pathname || '').replace(/^\//, '').split('?')[0].split('#')[0]
  const hash = (window.location.hash || '').replace(/^#\/?/, '').split('?')[0].split('/')[0]

  if (path.startsWith('room/') || path.startsWith('rooms/') || path.startsWith('room') || path.startsWith('rooms')) {
    return 'room-detail'
  }
  if (hash.startsWith('room/') || hash.startsWith('rooms/')) {
    return 'room-detail'
  }
  if (VALID_PAGES.includes(path)) {
    return path
  }
  if (VALID_PAGES.includes(hash)) {
    return hash
  }
  const search = window.location.search || ''
  if (search.includes('tranRef') || search.includes('payment-result') || search.includes('respStatus')) {
    return 'payment-result'
  }
  return 'home'
}

export default function App() {
  const [lang, setLang] = useState('en')
  const [currentPage, setCurrentPage] = useState(() => getPageFromUrl())
  const [selectedApartment, setSelectedApartment] = useState(() => {
    const fromUrl = getApartmentFromUrl()
    if (fromUrl) return fromUrl
    try {
      const saved = sessionStorage.getItem('sinai_selected_apt')
      return saved ? JSON.parse(saved) : DEFAULT_APARTMENTS[0]
    } catch {
      return DEFAULT_APARTMENTS[0]
    }
  })
  const t = translations[lang]

  // Activate scroll reveal animation on page navigation
  useScrollReveal(currentPage)

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
  }, [lang])

  // Save selected apartment in session storage to persist across page reloads
  useEffect(() => {
    if (selectedApartment) {
      try {
        sessionStorage.setItem('sinai_selected_apt', JSON.stringify(selectedApartment))
      } catch (e) {
        console.error(e)
      }
    }
  }, [selectedApartment])

  // Synchronize state with browser URL (handles refresh, back/forward buttons, direct links)
  useEffect(() => {
    const handleUrlChange = () => {
      const page = getPageFromUrl()
      setCurrentPage(page)
      const aptFromUrl = getApartmentFromUrl()
      if (aptFromUrl) {
        setSelectedApartment(aptFromUrl)
      }
    }

    // Run on initial mount
    handleUrlChange()

    window.addEventListener('hashchange', handleUrlChange)
    window.addEventListener('popstate', handleUrlChange)
    return () => {
      window.removeEventListener('hashchange', handleUrlChange)
      window.removeEventListener('popstate', handleUrlChange)
    }
  }, [])

  const navigate = (page, sectionHash, extraApt) => {
    setCurrentPage(page)

    // Update URL path cleanly for each section and room
    if (page === 'room-detail') {
      const apt = extraApt || selectedApartment || DEFAULT_APARTMENTS[0]
      const aptCode = apt.code || apt.id || 'studio-1'
      window.history.pushState(null, '', `/room/${aptCode}`)
      window.location.hash = ''
    } else if (page === 'home') {
      if (sectionHash) {
        window.location.hash = sectionHash
      } else {
        window.history.pushState(null, '', '/')
        window.location.hash = ''
      }
    } else {
      window.history.pushState(null, '', `/${page}`)
      window.location.hash = ''
    }

    window.scrollTo({ top: 0, behavior: 'smooth' })

    if (sectionHash) {
      setTimeout(() => {
        const el = document.getElementById(sectionHash)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }

  // Full-screen Admin Dashboard Portal
  if (currentPage === 'admin') {
    return (
      <div className={`min-h-screen bg-[#0E1715] text-[#F3EFE6] selection:bg-[#C45437] selection:text-white ${lang === 'ar' ? 'font-sans' : ''}`}>
        <AdminDashboardPage
          lang={lang}
          onNavigateHome={() => navigate('home')}
        />
      </div>
    )
  }

  return (
    <div className={`min-h-screen flex flex-col bg-[#122432] text-[#22211F] selection:bg-[#C45437] selection:text-white ${lang === 'ar' ? 'font-sans' : ''}`}>
      {/* Navbar with brand, links, language toggle, and active state */}
      <Navbar
        lang={lang}
        setLang={setLang}
        t={t}
        currentPage={currentPage}
        onNavigate={navigate}
      />

      <main className="flex-1 bg-[#FAF6EF]">
        {currentPage === 'payment-result' ? (
          /* PayTabs Payment Result & Confirmation Page */
          <PaymentResultPage
            lang={lang}
            onNavigateHome={() => navigate('home')}
          />
        ) : currentPage === 'blog' ? (
          /* Dedicated Field Notes & Blog Inner Page */
          <BlogPage
            t={t}
            lang={lang}
            onNavigateHome={() => navigate('home')}
          />
        ) : currentPage === 'transportation' ? (
          /* Dedicated Transportation & Transfers Inner Page */
          <TransportationPage
            t={t}
            lang={lang}
            onNavigateHome={() => navigate('home')}
          />
        ) : currentPage === 'excursions' ? (
          /* Dedicated Excursions & Desert Safaris Inner Page */
          <ExcursionsPage
            t={t}
            lang={lang}
            onNavigateHome={() => navigate('home')}
          />
        ) : currentPage === 'room-detail' ? (
          /* Dedicated Apartment / Room Details & Booking Page */
          <RoomDetailPage
            t={t}
            lang={lang}
            selectedApartment={selectedApartment}
            onNavigateBack={() => navigate('dahab-accommodation')}
            onNavigateHome={() => navigate('home')}
          />
        ) : currentPage === 'long-term-rental' ? (
          /* Dedicated Long-Term Rental Page */
          <LongTermRentalPage
            t={t}
            lang={lang}
            onNavigateHome={() => navigate('home')}
            onSelectApartment={(apt) => {
              setSelectedApartment(apt)
              navigate('room-detail', null, apt)
            }}
          />
        ) : currentPage === 'dahab-accommodation' ? (
          /* Dahab Accommodation Showcase Page */
          <DahabAccommodationPage
            t={t}
            lang={lang}
            onNavigateHome={() => navigate('home')}
            onSelectApartment={(apt) => {
              setSelectedApartment(apt)
              navigate('room-detail', null, apt)
            }}
          />
        ) : (
          /* Homepage */
          <>
            {/* 1. Hero Section with Search for the Vibe */}
            <HeroSection t={t} lang={lang} />

            {/* 2. Process / Step Bar */}
            <ProcessStrip t={t} />

            {/* 3. Destinations: Dahab & Taba Nuweiba */}
            <DestinationsSection t={t} onNavigate={navigate} />

            {/* 4. Featured Stay: Mashraba Duplex */}
            <DuplexSection t={t} lang={lang} onNavigate={navigate} />

            {/* 5. Dark Section: Sleep Closer to the Stars (Nirvana Camp) */}
            <NirvanaCampSection t={t} lang={lang} />

            {/* 6. Services & Help */}
            <ServicesSection t={t} lang={lang} onNavigate={navigate} />

            {/* 7. Notes From The Road (Guides & Blog) */}
            <BlogGuidesSection t={t} lang={lang} onNavigate={navigate} />

            {/* 8. Call to Action Banner */}
            <CtaBanner t={t} lang={lang} />
          </>
        )}
      </main>

      {/* 9. Footer */}
      <Footer
        t={t}
        lang={lang}
        currentPage={currentPage}
        onNavigate={navigate}
      />

      {/* Floating WhatsApp Action Widget (Available across entire website) */}
      <FloatingWhatsApp lang={lang} />
    </div>
  )
}
