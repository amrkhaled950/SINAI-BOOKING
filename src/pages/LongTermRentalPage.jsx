import React, { useState, useEffect } from 'react'
import { MapPin, Sparkles, Share2, Check, MessageCircle, Waves, BedDouble } from 'lucide-react'
import { fetchApartments, DEFAULT_APARTMENTS } from '../lib/supabase'

export default function LongTermRentalPage({ t, lang, onNavigateHome, onSelectApartment }) {
  const isAr = lang === 'ar'
  const [apartments, setApartments] = useState(() =>
    DEFAULT_APARTMENTS.filter(a => a.badge === 'LONG-TERM RENTAL' || a.code === 'fanar-long-term')
  )
  const [selectedPhotoMap, setSelectedPhotoMap] = useState({})
  const [copiedAptId, setCopiedAptId] = useState(null)

  const handleShareApartment = async (apt) => {
    const code = apt.code || apt.id || 'fanar-long-term'
    const shareUrl = `https://sinaibooking.com/room/${code}`
    const title = isAr ? (apt.title_ar || apt.title) : apt.title

    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: isAr ? `إيجار شهري في دهب — ${title}:` : `Long-Term Rental in Dahab — ${title}:`,
          url: shareUrl,
        })
        return
      } catch (err) {}
    }

    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopiedAptId(code)
      setTimeout(() => setCopiedAptId(null), 3000)
    } catch (err) {}
  }

  useEffect(() => {
    let isMounted = true
    async function load() {
      const res = await fetchApartments()
      if (isMounted && res.data && res.data.length > 0) {
        const longTerm = res.data.filter(
          a => a.badge === 'LONG-TERM RENTAL' || a.code === 'fanar-long-term' || a.id === 'fanar-long-term'
        )
        if (longTerm.length > 0) {
          setApartments(longTerm)
        }
      }
    }
    load()
    return () => { isMounted = false }
  }, [])

  const primaryApartment = apartments[0] || DEFAULT_APARTMENTS.find(a => a.code === 'fanar-long-term')

  const handleOpenApartment = (apt = primaryApartment) => {
    if (onSelectApartment) {
      onSelectApartment(apt)
    }
  }

  return (
    <div className="bg-[#FAF6EF] text-[#22211F] animate-in fade-in duration-300">

      {/* 1. Breadcrumb Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <nav className="flex items-center gap-2 text-xs font-medium text-[#8C867C]">
          <button
            onClick={onNavigateHome}
            className="hover:text-[#C8553D] transition-colors cursor-pointer"
          >
            {isAr ? 'الرئيسية' : 'Home'}
          </button>
          <span>/</span>
          <span className="text-[#22211F] font-semibold">LONG-TERM RENTAL</span>
        </nav>
      </div>

      {/* 2. Hero Section */}
      <section className="pt-6 pb-16 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

            {/* Left: Copy & Highlights */}
            <div className="lg:col-span-6 space-y-6 animate-fade-in-up">
              <div>
                <span className="inline-block px-3.5 py-1 bg-[#E2ECE5] text-[#2A6543] text-xs font-semibold tracking-wider rounded-full uppercase">
                  {isAr ? 'إيجار شهري طويل المدة · دهب' : 'LONG-TERM RENTAL IN DAHAB'}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-serif font-normal text-[#22211F] tracking-tight leading-[1.12]">
                {isAr ? 'عيش تجربة الإقامة الشهرية في دهب.' : 'Find your place. Live the experience.'}
              </h1>

              <p className="text-base sm:text-lg text-[#6C6963] font-normal leading-relaxed max-w-lg">
                {isAr
                  ? 'شقق مجهزة بالكامل للإيجار الشهري في أرقى مناطق دهب، تجمع بين الراحة والهدوء والقرب من البحر.'
                  : 'Enjoy comfortable long-term living in one of Dahab’s best locations, combining full home comforts with easy beach access.'}
              </p>

              {/* Feature Highlights */}
              <div className="pt-2 flex flex-wrap items-center gap-2 sm:gap-2.5 text-xs text-[#5A554E]">
                <span className="px-3.5 py-1.5 bg-[#F0ECE1] rounded-full font-medium inline-flex items-center gap-1.5">
                  <MapPin size={13} className="text-[#BA4B33]" />
                  {isAr ? 'الفنار – دهب' : 'Fanar – Dahab'}
                </span>
                <span className="px-3.5 py-1.5 bg-[#F0ECE1] rounded-full font-medium inline-flex items-center gap-1.5">
                  <Waves size={13} className="text-[#1F7A8C]" />
                  {isAr ? '3 دقائق مشي للشاطئ' : '3 min walk to beach'}
                </span>
                <span className="px-3.5 py-1.5 bg-[#F0ECE1] rounded-full font-medium">
                  {isAr ? 'بالقرب من Eel Garden' : 'Close to Eel Garden'}
                </span>
                <span className="px-3.5 py-1.5 bg-[#F0ECE1] rounded-full font-medium inline-flex items-center gap-1.5">
                  <BedDouble size={13} className="text-[#2A6543]" />
                  {isAr ? 'غرفة نوم واحدة' : '1 Bedroom'}
                </span>
              </div>
            </div>

            {/* Right: Featured Photo */}
            {primaryApartment && (
              <div className="lg:col-span-6 relative flex justify-center lg:justify-end animate-fade-in-up stagger-2">
                <div
                  onClick={() => handleOpenApartment(primaryApartment)}
                  className="relative w-full max-w-[540px] aspect-[4/3] sm:aspect-[16/11] rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-xl border-4 border-white/80 group cursor-pointer active:scale-98 transition-transform"
                >
                  <img
                    src={primaryApartment.images?.[0] || '/images/fanar-longterm-8.jpg'}
                    alt={primaryApartment.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  <div className="absolute bottom-4 sm:bottom-5 right-4 sm:right-5 rtl:right-auto rtl:left-4 sm:rtl:left-5">
                    <div className="bg-white/95 backdrop-blur-md rounded-2xl px-4 sm:px-5 py-2.5 sm:py-3 shadow-lg border border-black/5">
                      <p className="text-xs sm:text-sm font-bold text-[#22211F]">
                        {isAr ? '20,000 جم / شهر' : '20,000 EGP / month'}
                      </p>
                      <p className="text-[11px] sm:text-xs text-[#8C867C] font-normal">
                        {isAr ? primaryApartment.location_ar : primaryApartment.location}
                      </p>
                    </div>
                  </div>

                  <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4">
                    <span className="px-3.5 py-1.5 bg-[#BA4B33] text-white text-xs font-bold rounded-full shadow-md uppercase tracking-wider">
                      LONG-TERM RENTAL
                    </span>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* 3. Long-Term Units Showcase */}
      <section className="py-16 lg:py-20 border-t border-[#EAE3D5]/60 bg-[#FAF6EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {apartments.map((apt, index) => {
            const currentPhoto = selectedPhotoMap[apt.id || apt.code] || apt.images?.[0] || '/images/fanar-longterm-8.jpg'
            const previewThumbnails = (apt.images || []).slice(0, 6)
            const monthlyEgp = apt.monthly_egp || apt.price_egp || 20000
            const monthlyUsd = apt.monthly_usd || apt.price_usd || 400

            return (
              <div
                key={apt.id || apt.code || index}
                id={`showcase-${apt.code || apt.id}`}
                className="pt-10 first:pt-0 border-t first:border-t-0 border-[#EAE3D5]/80 space-y-8"
              >
                {/* Header */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#C8553D] uppercase block">
                      {isAr
                        ? `إيجار شهري · ${apt.location_ar || 'دهب'}`
                        : `LONG-TERM RENTAL · ${(apt.location || 'Dahab').toUpperCase()}`}
                    </span>
                    <span className="px-2.5 py-0.5 bg-[#E8A94C] text-[#22211F] text-[11px] font-bold rounded-full">
                      {apt.code === 'fanar-long-term'
                        ? (isAr ? '3 دقائق للشاطئ · قرب Eel Garden' : '3 min to Beach · Near Eel Garden')
                        : (isAr ? `حتى ${apt.max_guests || 4} أفراد · المشربة` : `Up to ${apt.max_guests || 4} guests · Mashraba`)}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-normal text-[#22211F] tracking-tight">
                    {isAr ? (apt.title_ar || apt.title) : apt.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#6C6963] font-normal leading-relaxed max-w-2xl">
                    {isAr ? (apt.description_ar || apt.description) : apt.description}
                  </p>
                </div>

                {/* 2-Column Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

                  {/* Left: Large Photo + Thumbnails */}
                  <div className="lg:col-span-7 space-y-4">
                    <div
                      onClick={() => handleOpenApartment(apt)}
                      className="relative aspect-[4/3] sm:aspect-[16/11] rounded-[28px] overflow-hidden shadow-md border border-[#EAE3D5] bg-[#F2EDE4] group cursor-pointer"
                    >
                      <img
                        src={currentPhoto}
                        alt={apt.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />

                      <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4">
                        <span className="px-3.5 py-1 bg-black/60 backdrop-blur-md text-white text-xs font-semibold rounded-full">
                          {isAr ? (apt.location_ar || 'الفنار – دهب') : (apt.location || 'Fanar – Dahab')}
                        </span>
                      </div>

                      <div className="absolute bottom-4 right-4 rtl:right-auto rtl:left-4">
                        <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md text-[#22211F] text-xs font-bold rounded-full shadow-sm flex items-center gap-1.5">
                          <Sparkles size={14} className="text-[#C8553D]" />
                          <span>{isAr ? `${apt.images?.length || 11} صورة` : `${apt.images?.length || 11} photos`}</span>
                        </span>
                      </div>
                    </div>

                    {previewThumbnails.length > 1 && (
                      <div className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto pb-1 pt-1 no-scrollbar">
                        {previewThumbnails.map((thumbUrl, tIdx) => {
                          const isActive = currentPhoto === thumbUrl
                          return (
                            <button
                              key={tIdx}
                              type="button"
                              onClick={() => setSelectedPhotoMap(prev => ({ ...prev, [apt.id || apt.code]: thumbUrl }))}
                              className={`relative flex-shrink-0 w-20 h-14 sm:w-24 sm:h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                                isActive ? 'border-[#BA4B33] scale-102 shadow-md' : 'border-[#EAE1D1] hover:border-[#8C867C] opacity-80 hover:opacity-100'
                              }`}
                            >
                              <img src={thumbUrl} alt="" className="w-full h-full object-cover" />
                            </button>
                          )
                        })}
                        <button
                          type="button"
                          onClick={() => handleOpenApartment(apt)}
                          className="flex-shrink-0 h-14 sm:h-16 px-3 rounded-xl bg-[#F0ECE1] hover:bg-[#E4DDCF] border border-[#EAE1D1] text-[11px] font-bold text-[#6C6963] hover:text-[#22211F] transition-colors flex items-center justify-center cursor-pointer"
                        >
                          {isAr ? 'عرض الكل' : 'View all'}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Right: Details & Monthly Rate Card */}
                  <div className="lg:col-span-5">
                    <div className="bg-[#F8F3EA] rounded-[28px] p-7 sm:p-9 border border-[#EAE1D1] space-y-6 shadow-sm">
                      <div className="space-y-3">
                        <span className="inline-block px-3 py-1 bg-[#E2ECE5] text-[#2A6543] text-xs font-semibold rounded-full uppercase tracking-wider">
                          {isAr ? (apt.badge_ar || 'إيجار شهري') : (apt.badge || 'LONG-TERM RENTAL')}
                        </span>

                        {/* Facilities Grid */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {(isAr ? apt.amenities_ar : apt.amenities)?.map((item, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-2xl sm:text-3xl font-serif font-normal text-[#22211F]">
                          {isAr ? (apt.title_ar || apt.title) : apt.title}
                        </h3>
                        <p className="text-sm text-[#6C6963] leading-relaxed">
                          {isAr ? (apt.description_ar || apt.description) : apt.description}
                        </p>
                      </div>

                      {/* Monthly Price */}
                      <div className="border-t border-[#EAE1D1] pt-6 space-y-1.5">
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl sm:text-4xl font-bold text-[#22211F]">
                            {Number(monthlyEgp).toLocaleString()} EGP
                          </span>
                          <span className="text-sm text-[#8C867C]">
                            / {isAr ? 'شهر' : 'month'}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-[#1F7A8C]">
                          ≈ ${monthlyUsd} / {isAr ? 'شهر' : 'month'}
                        </p>
                      </div>

                      {/* CTA Buttons */}
                      <div className="pt-2 space-y-2.5">
                        {copiedAptId === (apt.code || apt.id) && (
                          <div className="text-center">
                            <span className="inline-block text-[11px] font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 animate-in fade-in">
                              {isAr ? '✅ تم نسخ الرابط! ستظهر صورة الشقة في الواتساب' : '✅ Link copied! Photo preview will show on WhatsApp'}
                            </span>
                          </div>
                        )}

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleOpenApartment(apt)}
                            className="flex-1 inline-flex items-center justify-center py-4 px-6 bg-[#BA4B33] hover:bg-[#A33E28] text-white text-base font-semibold rounded-full shadow hover:shadow-md transition-all active:scale-95 cursor-pointer"
                          >
                            {isAr ? 'عرض الصور والتفاصيل والحجز' : 'View Photos & Book'}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleShareApartment(apt)}
                            className="p-3.5 sm:p-4 bg-white hover:bg-[#FAF3E8] border border-[#EAE1D1] hover:border-[#BA4B33] text-[#22211F] rounded-full shadow-xs hover:shadow transition-all active:scale-90 cursor-pointer flex-shrink-0"
                            title={isAr ? 'مشاركة رابط الشقة' : 'Share apartment link'}
                          >
                            {copiedAptId === (apt.code || apt.id) ? (
                              <Check size={20} className="text-emerald-600" />
                            ) : (
                              <Share2 size={20} />
                            )}
                          </button>
                        </div>

                        <a
                          href={`https://wa.me/201116664591?text=${encodeURIComponent(
                            isAr
                              ? `مساء الخير، حابب استفسر عن شقة الإيجار الشهري في الفنار – دهب (20,000 جم / شهر): ${apt.title_ar}`
                              : `Hello! I would like to inquire about the Long-Term Rental in Dahab – Fanar (20,000 EGP/month): ${apt.title}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 bg-[#25D366] hover:bg-[#20BA5A] text-white text-sm font-semibold rounded-full shadow-sm transition-all active:scale-95"
                        >
                          <MessageCircle size={18} className="fill-white" />
                          <span>{isAr ? 'استفسر عبر واتساب' : 'Inquire via WhatsApp'}</span>
                        </a>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
