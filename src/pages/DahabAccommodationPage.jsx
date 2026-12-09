import React, { useState, useEffect } from 'react'
import { ArrowUpRight, Bed, Users, Sparkles, Check, MapPin, Flame, Share2 } from 'lucide-react'
import { fetchApartments, DEFAULT_APARTMENTS } from '../lib/supabase'

export default function DahabAccommodationPage({ t, lang, onNavigateHome, onSelectApartment }) {
  const page = t.accommodationPage
  const isAr = lang === 'ar'
  const [apartments, setApartments] = useState(DEFAULT_APARTMENTS)
  const [loading, setLoading] = useState(false)
  const [selectedPhotoMap, setSelectedPhotoMap] = useState({})
  const [copiedAptId, setCopiedAptId] = useState(null)

  const handleShareApartment = async (apt) => {
    const code = apt.code || apt.id || 'studio-1'
    const shareUrl = `https://sinaibooking.com/room/${code}`
    const title = isAr ? (apt.title_ar || apt.title) : apt.title

    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: isAr ? `حجز وتفاصيل ${title} في دهب:` : `Book ${title} in Dahab:`,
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
      setLoading(true)
      const res = await fetchApartments()
      if (isMounted && res.data && res.data.length > 0) {
        setApartments(res.data)
      }
      if (isMounted) setLoading(false)
    }
    load()
    return () => { isMounted = false }
  }, [])

  // Order apartments: Studio 1 (1), The Masterpiece (2), Eel Garden Swing (3), Eel Garden Views (4), Poolside Chalet (5), 1-2BR Chalet (6), Mashraba Family Studio (7), 3BR Luxury Villa (8), 2BR Boho Stone House (9)
  // Exclude long-term rental units (shown in dedicated LONG-TERM RENTAL tab)
  const sortedApartments = [...apartments]
    .filter(a => a.badge !== 'LONG-TERM RENTAL' && a.code !== 'fanar-long-term' && a.id !== 'fanar-long-term' && a.code !== 'chalet-mashraba-honeymoon' && a.id !== 'chalet-mashraba-honeymoon')
    .sort((a, b) => {
      const order = {
        'studio-1': 1,
        'masterpiece-eel-garden': 2,
        'eel-garden-swing': 3,
        'eel-garden-views': 4,
        'chalet-mashraba': 5,
        'chalet-mashraba-2br': 6,
        'studio-mashraba': 7,
        'villa-mashraba': 8,
        'studio-2': 9
      }
      const orderA = order[a.code] || order[a.id] || 99
      const orderB = order[b.code] || order[b.id] || 99
      return orderA - orderB
    })

  const primaryApartment = sortedApartments[0] || DEFAULT_APARTMENTS[0]

  const handleOpenApartment = (apt = primaryApartment) => {
    if (onSelectApartment) {
      onSelectApartment(apt)
    }
  }

  const scrollToUnit = (unitId) => {
    const el = document.getElementById(unitId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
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
            {page.breadcrumbHome}
          </button>
          <span>/</span>
          <span className="text-[#22211F] font-semibold">{page.breadcrumbCurrent}</span>
        </nav>
      </div>

      {/* 2. Hero Section: "A little more room to feel at home." */}
      <section className="pt-6 pb-16 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left: Copy & Tags */}
            <div className="lg:col-span-6 space-y-6 animate-fade-in-up">
              <div>
                <span className="inline-block px-3.5 py-1 bg-[#E2ECE5] text-[#2A6543] text-xs font-semibold tracking-wider rounded-full uppercase animate-fade-in-down">
                  {page.hero.badge}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-serif font-normal text-[#22211F] tracking-tight leading-[1.12]">
                {page.hero.title}
              </h1>

              <p className="text-base sm:text-lg text-[#6C6963] font-normal leading-relaxed max-w-lg">
                {isAr
                  ? 'فيلات خاصة بحمام سباحة، استوديوهات بوهو بروف خاص، وشقق دوبلكس مريحة في قلب المشربة والعصلة، متجهزة لكل تفاصيل روقانك في دهب.'
                  : page.hero.subtitle}
              </p>

              {/* Quick Jump Buttons to Available Stays */}
              <div className="pt-1 flex flex-wrap items-center gap-2.5 sm:gap-3">
                {sortedApartments.map((apt) => (
                  <button
                    key={apt.id || apt.code}
                    type="button"
                    onClick={() => scrollToUnit(`showcase-${apt.code || apt.id}`)}
                    className="px-4 py-2 bg-white hover:bg-[#FAF3E8] rounded-full text-xs font-bold tracking-wide text-[#22211F] border border-[#E3DBD0] shadow-xs hover:border-[#BA4B33] transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#BA4B33]"></span>
                    <span>
                      {isAr
                        ? (apt.code === 'masterpiece-eel-garden'
                            ? 'تحفتنا في دهب (Eel Garden)'
                            : apt.code === 'eel-garden-swing'
                            ? 'استوديو Eel Garden بمرجيحة'
                            : apt.code === 'eel-garden-views'
                            ? 'استوديو Eel Garden بحر وجبل'
                            : apt.code === 'chalet-mashraba'
                            ? 'شاليه مشربه بحمام سباحة'
                            : apt.code === 'chalet-mashraba-2br'
                            ? 'شاليه مشربه (غرفة / غرفتين)'
                            : apt.code === 'villa-mashraba'
                            ? 'فيلا المشربة بحمام سباحة'
                            : apt.code === 'studio-2'
                            ? 'بيت بوهو وروف (العصلة)'
                            : apt.code === 'studio-mashraba'
                            ? 'ستوديو المشربة العائلي'
                            : 'دوبلكس المشربة')
                        : (apt.code === 'masterpiece-eel-garden'
                            ? 'The Masterpiece (Eel Garden)'
                            : apt.code === 'eel-garden-swing'
                            ? 'Eel Garden Studio & Swing'
                            : apt.code === 'eel-garden-views'
                            ? 'Eel Garden Sea & Mountain'
                            : apt.code === 'chalet-mashraba'
                            ? 'Mashraba Chalet & Pool'
                            : apt.code === 'chalet-mashraba-2br'
                            ? 'Mashraba 1–2BR Chalet'
                            : apt.code === 'villa-mashraba'
                            ? '3BR Villa & Pool'
                            : apt.code === 'studio-2'
                            ? '2BR Boho Stone House'
                            : apt.code === 'studio-mashraba'
                            ? 'Mashraba Family Studio'
                            : 'Mashraba Duplex')}
                    </span>
                    <span className="text-[#8C867C] font-normal">
                      ${apt.price_usd} / {isAr ? 'ليلة' : 'nt'}
                    </span>
                  </button>
                ))}
              </div>

              {/* Feature Highlights */}
              <div className="pt-2 flex flex-wrap items-center gap-2 sm:gap-2.5 text-xs text-[#5A554E]">
                <span className="px-3.5 py-1.5 bg-[#F0ECE1] rounded-full font-medium">
                  {isAr ? 'حتى 6 أفراد' : 'Up to 6 guests'}
                </span>
                <span className="px-3.5 py-1.5 bg-[#F0ECE1] rounded-full font-medium">
                  {isAr ? 'حمام سباحة خاص' : 'Private Swimming Pool'}
                </span>
                <span className="px-3.5 py-1.5 bg-[#F0ECE1] rounded-full font-medium">
                  {isAr ? 'واي فاي وتكييف' : 'Wi-Fi & AC'}
                </span>
                <span className="px-3.5 py-1.5 bg-[#F0ECE1] rounded-full font-medium">
                  {isAr ? 'برجولة وروف وحديقة' : 'Pergola, Roof & Garden'}
                </span>
              </div>
            </div>

            {/* Right: Featured Villa/House Preview Photo with Overlay Badge */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end animate-fade-in-up stagger-2">
              <div
                onClick={() => handleOpenApartment(primaryApartment)}
                className="relative w-full max-w-[540px] aspect-[4/3] sm:aspect-[16/11] rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-xl border-4 border-white/80 group cursor-pointer active:scale-98 transition-transform"
              >
                <img
                  src={primaryApartment.images?.[0] || '/images/villa-mashraba-pool.jpg'}
                  alt={primaryApartment.title || 'Luxury Villa with Private Pool in Dahab'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Bottom Overlay Card */}
                <div className="absolute bottom-4 sm:bottom-5 right-4 sm:right-5 rtl:right-auto rtl:left-4 sm:rtl:left-5">
                  <div className="bg-white/95 backdrop-blur-md rounded-2xl px-4 sm:px-5 py-2.5 sm:py-3 shadow-lg border border-black/5">
                    <p className="text-xs sm:text-sm font-bold text-[#22211F]">
                      {isAr ? (primaryApartment.badge_ar || 'فيلا خاصة بحمام سباحة') : (primaryApartment.badge || 'Luxury Villa & Pool')}
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#8C867C] font-normal">
                      {isAr ? (primaryApartment.location_ar || 'دهب - المشربة') : (primaryApartment.location || 'Dahab - Mashraba')}
                    </p>
                  </div>
                </div>

                <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4">
                  <span className="px-3.5 py-1.5 bg-[#BA4B33] text-white text-xs font-bold rounded-full shadow-md uppercase tracking-wider">
                    {isAr ? 'جديد ومتاح للحجز' : 'Featured Stay'}
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. The Places Section: Luxury 2-Column Showcases */}
      <section className="py-16 lg:py-20 border-t border-[#EAE3D5]/60 bg-[#FAF6EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-24">
          
          {/* Main Section Heading */}
          <div className="space-y-3">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#C8553D] uppercase block">
              {page.place.tag}
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#22211F] tracking-tight">
              {isAr ? 'تعال نكتشف أماكن الإقامة في دهب' : 'Meet Our Dahab Stays'}
            </h2>
            <p className="text-base text-[#6C6963] font-normal max-w-2xl leading-relaxed">
              {isAr
                ? 'استوديوهات وبيوت هادية ومريحة في المشربة وبين اللايت هاوس والعصلة، متجهزة بكل اللي تحتاجه بين مغامراتك اليومية.'
                : 'Curated retreats with thoughtful essentials, crafted for peaceful mornings and starry nights in South Sinai.'}
            </p>
          </div>

          {/* Render Each Apartment in the Luxury 2-Column Figma Layout */}
          {sortedApartments.map((apt, index) => {
            const isMasterpiece = apt.code === 'masterpiece-eel-garden' || apt.id === 'masterpiece-eel-garden'
            const isEelSwing = apt.code === 'eel-garden-swing' || apt.id === 'eel-garden-swing'
            const isEelViews = apt.code === 'eel-garden-views' || apt.id === 'eel-garden-views'
            const isHoneymoonChalet = apt.code === 'chalet-mashraba-honeymoon' || apt.id === 'chalet-mashraba-honeymoon'
            const isChalet = apt.code === 'chalet-mashraba' || apt.id === 'chalet-mashraba'
            const isChalet2BR = apt.code === 'chalet-mashraba-2br' || apt.id === 'chalet-mashraba-2br'
            const isVilla = apt.code === 'villa-mashraba' || apt.id === 'villa-mashraba'
            const isStudio2 = apt.code === 'studio-2' || apt.id === 'studio-2'
            const isStudioMashraba = apt.code === 'studio-mashraba' || apt.id === 'studio-mashraba'
            const currentPhoto = selectedPhotoMap[apt.id || apt.code] || apt.images?.[0] || '/images/villa-mashraba-pool.jpg'
            const previewThumbnails = (apt.images || []).slice(0, 6)

            // Section titles customized for each stay
            const sectionTag = isMasterpiece
              ? (isAr ? 'المكان · تحفتنا في دهب (Eel Garden)' : 'THE PLACE · THE MASTERPIECE EEL GARDEN')
              : isEelSwing
              ? (isAr ? 'المكان · استوديو EEL GARDEN بمرجيحة معلّقة' : 'THE PLACE · EEL GARDEN SEA VIEW & SWING')
              : isEelViews
              ? (isAr ? 'المكان · استوديو EEL GARDEN بحر وجبل' : 'THE PLACE · EEL GARDEN SEA & MOUNTAIN VIEWS')
              : isHoneymoonChalet
              ? (isAr ? 'المكان · شاليه مشربة لشهر العسل والعائلات' : 'THE PLACE · HONEYMOON & FAMILY CHALET')
              : isChalet
              ? (isAr ? 'المكان · شاليه مشربه بحمام سباحة' : 'THE PLACE · MASHRABA CHALET & POOL')
              : isChalet2BR
              ? (isAr ? 'المكان · شاليه مشربه (غرفة أو غرفتين منفصلتين)' : 'THE PLACE · MASHRABA 1–2BR CHALET')
              : isVilla
              ? (isAr ? 'المكان · فيلا المشربة الفاخرة بحمام سباحة' : 'THE PLACE · 3BR LUXURY VILLA & POOL')
              : isStudio2
              ? (isAr ? 'المكان · بيت بوهو حجري وروف خاص' : 'THE PLACE · 2BR BOHO STONE HOUSE')
              : isStudioMashraba
              ? (isAr ? 'المكان · ستوديو المشربة العائلي' : 'THE PLACE · MASHRABA FAMILY STUDIO')
              : (isAr ? 'المكان · دوبلكس المشربة' : 'THE PLACE · MASHRABA DUPLEX')

            const sectionTitle = isMasterpiece
              ? (isAr ? 'تحفتنا في دهب | Eel Garden (غرفتين نوم وإطلالة بانورامية)' : 'The Masterpiece | Eel Garden, Dahab')
              : isEelSwing
              ? (isAr ? 'استوديو Eel Garden بإطلالة بحرية ومرجيحة – دهب' : 'Eel Garden Sea View Studio with Swing')
              : isEelViews
              ? (isAr ? 'استوديو Eel Garden بإطلالة بحر وجبل – دهب' : 'Eel Garden Sea & Mountain View Studio')
              : isHoneymoonChalet
              ? (isAr ? 'شاليه مشربة لشهر العسل والعائلات (1–4 أفراد)' : 'Meet the Mashraba Honeymoon & Family Chalet')
              : isChalet
              ? (isAr ? 'شاليه مشربه بحمام سباحة (من 1 إلى 4 أفراد)' : 'Meet the Mashraba Chalet with Pool')
              : isChalet2BR
              ? (isAr ? 'شاليه مشربه — غرفة أو غرفتين منفصلتين (1–4 أفراد)' : 'Meet the Mashraba 1–2BR Chalet')
              : isVilla
              ? (isAr ? (apt.title_ar || 'فيلا المشربة الفاخرة بحمام سباحة خاص') : (apt.title || 'Meet the 3BR Luxury Villa with Private Pool'))
              : isStudio2
              ? (isAr ? 'بيت واستوديو بوهو غرفتين وروف خاص' : 'Meet the 2BR Boho Stone House & Private Roof')
              : isStudioMashraba
              ? (isAr ? 'ستوديو المشربة العائلي (يسع حتى 3 أفراد)' : 'Meet the Mashraba Family Studio')
              : (isAr ? (apt.title_ar || page.place.title) : (apt.title || page.place.title))

            const sectionSubtitle = isMasterpiece
              ? (isAr ? 'Eel Garden · غرفتين نوم (سرير King + 2 سرير متوسط)، 2 تراس بإطلالة بانورامية على البحر والجبال، تكييف، مراوح، حمام بمياه ساخنة ومجفف شعر، مطبخ وميني بار.' : 'Eel Garden · 2 Bedrooms (1 King + 2 Medium Beds), 2 Private Terraces with Sea & Mountain Views, A/C, Fans, Heated Bathroom, Hair Dryer, Kitchen, Mini Bar & Wi-Fi.')
              : isEelSwing
              ? (isAr ? 'Eel Garden · قريب من البحر ومرجيحة معلّقة، غرفتين نوم (King + 2 متوسط)، تكييف، حمام بدش ومياه ساخنة، ترابيزة سفرة، مطبخ وميني بار وواي فاي.' : 'Eel Garden · Sea view with hanging swing, 2 Bedrooms (1 King + 2 Medium), A/C, Heated Shower, English Dining Table, Equipped Kitchen, Mini Bar & Wi-Fi.')
              : isEelViews
              ? (isAr ? 'Eel Garden · إطلالة رائعة على البحر والجبال من الشبابيك، غرفتين نوم (King + 2 متوسط)، تكييف، حمام بدش ومياه ساخنة، ترابيزة سفرة، مطبخ وميني بار وواي فاي.' : 'Eel Garden · Sea & mountain window views, 2 Bedrooms (1 King + 2 Medium), A/C, Heated Shower, English Dining Table, Equipped Kitchen, Mini Bar & Wi-Fi.')
              : isHoneymoonChalet
              ? (isAr ? 'المشربة · سرير كينج وسرير متوسط، صالة واسعة، مطبخ مجهز، تلاجة كبيرة، غسالة ملابس، تكييف وواي فاي · سنجل/دبل 2,000 جم | ثلاثي 2,500 جم | رباعي 3,000 جم.' : 'Mashraba · King & Medium Beds, Cozy Living Room, Kitchen, Large Fridge, Washer, A/C & Wi-Fi · Single–Double: 2,000 EGP | Triple: 2,500 EGP | Quad: 3,000 EGP.')
              : isChalet
              ? (isAr ? 'المشربة · حمام سباحة، تكييف، حمام خاص بشاور وسخان، شاشة LCD وتلاجة · فرد–فردين 2,000 جم | 3 أفراد 2,500 جم | 4 أفراد 3,000 جم.' : 'Mashraba · Swimming Pool, A/C, Bathroom/Shower/Heater, LCD TV & Fridge · 1–2 guests: 2,000 EGP | 3 guests: 2,500 EGP | 4 guests: 3,000 EGP.')
              : isChalet2BR
              ? (isAr ? 'المشربة · غرفة (1–2 فرد) 2,000 جم أو غرفتين منفصلتين (3–4 أفراد) 3,000 جم · رأس السنة (27/12–1/1): غرفة 2,500 جم | غرفتين 3,500 جم.' : 'Mashraba · 1BR (1–2 guests): 2,000 EGP or 2 Separate BR (3–4 guests): 3,000 EGP · 27/12–1/1: 1BR 2,500 EGP | 2BR 3,500 EGP.')
              : isVilla
              ? (isAr ? 'المشربة · حمام سباحة خاص، جلسة برجولة مظللة بمرجيحة استرخاء، 3 غرف نوم مكيّفة، صالون معيشة واسع ومطبخ كامل بجزيرة طعام.' : 'Mashraba · Private Swimming Pool, Shaded Pergola Lounge with Swing Chair, 3 AC Bedrooms, Grand Salon & Fully Equipped Kitchen.')
              : isStudio2
              ? (isAr ? 'بين اللايت هاوس والعصلة · غرفتين نوم مكيفتين، حديقة خاصة، كانون نار وروف ببرجولة خشبية وإطلالة جبلية.' : 'Between Lighthouse & Assala · 2 AC Bedrooms, Private Garden & Rooftop Mountain Views.')
              : isStudioMashraba
              ? (isAr ? 'المشربة · 2 سرير مريح وكنبة أمريكي، تكييف سبليت، حمام خاص بسخان مياه، مطبخ مجهز متكامل وإنترنت واي فاي سريع.' : 'Mashraba · Up to 3 guests, 2 Beds + American Sofa Bed, Split A/C, Private Bathroom with Water Heater, Kitchenette & Wi-Fi.')
              : (isAr ? page.place.subtitle : 'Thoughtful essentials, with room to settle in.')

            return (
              <div
                key={apt.id || apt.code || index}
                id={`showcase-${apt.code || apt.id}`}
                className="pt-10 first:pt-0 border-t first:border-t-0 border-[#EAE3D5]/80 space-y-8 scroll-mt-24"
              >
                {/* Stay Header */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#C8553D] uppercase block">
                      {sectionTag}
                    </span>
                    {apt.max_guests && (
                      <span className="px-2.5 py-0.5 bg-[#E8A94C] text-[#22211F] text-[11px] font-bold rounded-full">
                        {isAr ? `حتى ${apt.max_guests} أفراد` : `Up to ${apt.max_guests} guests`}
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-normal text-[#22211F] tracking-tight">
                    {sectionTitle}
                  </h3>
                  <p className="text-sm sm:text-base text-[#6C6963] font-normal leading-relaxed max-w-2xl">
                    {sectionSubtitle}
                  </p>
                </div>

                {/* 2-Column Grid: Image & Thumbnails on Left, Details Card on Right */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                  
                  {/* Left: Large Photo + Interactive Thumbnail Gallery */}
                  <div className="lg:col-span-7 space-y-4">
                    <div
                      onClick={() => handleOpenApartment(apt)}
                      className="relative aspect-[4/3] sm:aspect-[16/11] rounded-[28px] overflow-hidden shadow-md border border-[#EAE3D5] bg-[#F2EDE4] group cursor-pointer"
                      title={isAr ? 'اضغط لعرض كافة الصور والتفاصيل' : 'Click to view full gallery and details'}
                    >
                      <img
                        src={currentPhoto}
                        alt={apt.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />

                      {/* Top Overlay Tag */}
                      <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 flex items-center gap-2">
                        <span className="px-3.5 py-1 bg-black/60 backdrop-blur-md text-white text-xs font-semibold rounded-full">
                          {isAr ? (apt.location_ar || 'دهب') : (apt.location || 'Dahab')}
                        </span>
                      </div>

                      {/* Bottom Overlay Hint */}
                      <div className="absolute bottom-4 right-4 rtl:right-auto rtl:left-4">
                        <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md text-[#22211F] text-xs font-bold rounded-full shadow-sm flex items-center gap-1.5">
                          <Sparkles size={14} className="text-[#C8553D]" />
                          <span>{isAr ? `${apt.images?.length || 19} صورة حصرية` : `${apt.images?.length || 19} photos`}</span>
                        </span>
                      </div>
                    </div>

                    {/* Interactive Thumbnail Gallery Strip */}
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

                    <p className="text-xs text-[#8C867C] pt-1">
                      {page.place.note}
                    </p>
                  </div>

                  {/* Right: Exactly as Figma Card */}
                  <div className="lg:col-span-5">
                    <div className="bg-[#F8F3EA] rounded-[28px] p-7 sm:p-9 border border-[#EAE1D1] space-y-6 shadow-sm">
                      
                      {/* Tag Badge & Specs Pills */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="inline-block px-3 py-1 bg-[#E2ECE5] text-[#2A6543] text-xs font-semibold rounded-full uppercase tracking-wider">
                            {isAr ? (apt.badge_ar || apt.badge) : apt.badge}
                          </span>
                          {apt.max_guests && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FAF3E8] border border-[#E4DDCF] text-[#6C6963] text-xs font-semibold rounded-full">
                              <Users size={13} className="text-[#BA4B33]" />
                              <span>{isAr ? `حتى ${apt.max_guests} أفراد` : `Up to ${apt.max_guests} guests`}</span>
                            </span>
                          )}
                        </div>

                        {/* Feature Badges for Masterpiece, Chalet, Villa, Studio 2, Studio Mashraba or Studio 1 */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {isMasterpiece ? (
                            <>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'غرفتين نوم (King + 2 متوسط)' : '2BR (King + 2 Medium)'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? '2 تراس بحر وجبل' : '2 Sea & Mountain Terraces'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'مطبخ وميني بار' : 'Kitchen & Mini Bar'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'تكييف وواي فاي' : 'A/C & Wi-Fi'}
                              </span>
                            </>
                          ) : isEelSwing ? (
                            <>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'مرجيحة معلّقة وإطلالة بحرية' : 'Sea View & Swing'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'غرفتين (King + 2 متوسط)' : '2BR (King + 2 Medium)'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'مطبخ وميني بار' : 'Kitchen & Mini Bar'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'تكييف وواي فاي' : 'A/C & Wi-Fi'}
                              </span>
                            </>
                          ) : isEelViews ? (
                            <>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'إطلالة بحر وجبل' : 'Sea & Mountain Views'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'غرفتين (King + 2 متوسط)' : '2BR (King + 2 Medium)'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'مطبخ وميني بار' : 'Kitchen & Mini Bar'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'تكييف وواي فاي' : 'A/C & Wi-Fi'}
                              </span>
                            </>
                          ) : isHoneymoonChalet ? (
                            <>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'سرير كينج + متوسط' : 'King & Medium Beds'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'مطبخ وتلاجة كبيرة' : 'Kitchen & Large Fridge'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'غسالة ملابس' : 'Washing Machine'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'تكييف وواي فاي' : 'A/C & Wi-Fi'}
                              </span>
                            </>
                          ) : isChalet ? (
                            <>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'حمام سباحة' : 'Swimming Pool'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'تكييف وشاشة LCD' : 'A/C & LCD TV'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'حمام / شاور / سخان' : 'Bath / Shower / Heater'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'تلاجة' : 'Refrigerator'}
                              </span>
                            </>
                          ) : isChalet2BR ? (
                            <>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'غرفة أو غرفتين منفصلتين' : '1 or 2 Separate BR'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'تكييف وشاشة LCD' : 'A/C & LCD TV'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'حمام / شاور / سخان' : 'Bath / Shower / Heater'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'مطبخ وواي فاي' : 'Kitchen & Wi-Fi'}
                              </span>
                            </>
                          ) : isVilla ? (
                            <>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'حمام سباحة خاص' : 'Private Pool'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? '3 غرف نوم مكيّفة' : '3 AC Bedrooms'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? '2 حمام متكامل' : '2 Full Bathrooms'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'برجولة ومرجيحة' : 'Pergola & Swing'}
                              </span>
                            </>
                          ) : isStudio2 ? (
                            <>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'غرفتين نوم مكيفتين' : '2 AC Bedrooms'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'روف خاص بإطلالة جبلية' : 'Private Mountain Roof'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'حديقة وكانون نار' : 'Garden & Fire Pit'}
                              </span>
                            </>
                          ) : isStudioMashraba ? (
                            <>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? '2 سرير + كنبة أمريكي' : '2 Beds + Sofa Bed'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'تكييف وسخان مياه' : 'A/C & Water Heater'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'واي فاي سريع' : 'Fast Wi-Fi'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'مطبخ تحضيري' : 'Kitchenette'}
                              </span>
                            </>
                          ) : (
                            <>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'غرفة علوية دوبلكس' : 'Duplex Loft'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'تكييف وواي فاي' : 'A/C & Fast Wi-Fi'}
                              </span>
                              <span className="px-2.5 py-1 bg-white text-[#5A554E] text-[11px] font-medium rounded-lg border border-[#EAE1D1]">
                                {isAr ? 'مطبخ تحضيري' : 'Kitchenette'}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Title & Desc */}
                      <div className="space-y-2.5">
                        <h4 className="text-2xl sm:text-3xl font-serif font-normal text-[#22211F]">
                          {isAr ? (apt.title_ar || apt.title) : apt.title}
                        </h4>
                        <p className="text-sm text-[#6C6963] leading-relaxed">
                          {isAr ? (apt.description_ar || apt.description) : apt.description}
                        </p>
                      </div>

                      {/* Price Display */}
                      <div className="border-t border-[#EAE1D1] pt-6 space-y-1.5">
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl sm:text-4xl font-bold text-[#22211F]">
                            ${apt.price_usd}
                          </span>
                          <span className="text-sm text-[#8C867C]">
                            {page.place.priceUsdSuffix}
                          </span>
                        </div>
                        <p className="text-base font-bold text-[#1F7A8C]">
                          {(apt.price_egp)?.toLocaleString()} EGP / {isAr ? 'ليلة' : 'night'}
                        </p>
                      </div>

                      {/* CTA Button: Ask about your dates & Share */}
                      <div className="pt-2 space-y-2">
                        {copiedAptId === (apt.code || apt.id) && (
                          <div className="text-center">
                            <span className="inline-block text-[11px] font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 animate-in fade-in">
                              {isAr ? '✅ تم نسخ الرابط! عند إرساله في واتساب ستظهر صورة وتفاصيل الشقة' : '✅ Link copied! Photo preview will show on WhatsApp'}
                            </span>
                          </div>
                        )}

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleOpenApartment(apt)}
                            className="flex-1 inline-flex items-center justify-center py-4 px-6 bg-[#BA4B33] hover:bg-[#A33E28] text-white text-base font-semibold rounded-full shadow hover:shadow-md transition-all active:scale-95 cursor-pointer"
                          >
                            {page.place.button}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleShareApartment(apt)}
                            className="p-3.5 sm:p-4 bg-white hover:bg-[#FAF3E8] border border-[#EAE1D1] hover:border-[#BA4B33] text-[#22211F] rounded-full shadow-xs hover:shadow transition-all active:scale-90 cursor-pointer flex-shrink-0"
                            title={isAr ? 'مشاركة رابط هذه الشقة بالصور على واتساب' : 'Share this apartment on WhatsApp'}
                          >
                            <Share2 size={18} className="text-[#BA4B33]" />
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>

              </div>
            )
          })}

        </div>
      </section>

      {/* 4. The Everyday Details Section: "Everything you need to settle in" */}
      <section className="py-20 lg:py-24 bg-[#EFF4EC] border-t border-[#E4ECE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Section Heading */}
          <div className="space-y-3">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#C8553D] uppercase block">
              {page.details.tag}
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#22211F] tracking-tight">
              {page.details.title}
            </h2>
            <p className="text-base text-[#6C6963] font-normal">
              {page.details.subtitle}
            </p>
          </div>

          {/* 6 Feature Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {page.details.items.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 sm:p-7 shadow-sm border border-[#DEE7DB] flex items-start gap-4 hover:shadow-md transition-all duration-300"
              >
                <span className="text-xs font-bold text-[#C8553D] flex-shrink-0 pt-0.5">
                  {item.num}
                </span>
                <div className="space-y-1">
                  <h4 className="text-base font-semibold text-[#22211F]">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-[13px] text-[#6C6963] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Dark Intermezzo Banner: "Make Dahab your own." */}
      <section className="py-20 lg:py-24 bg-[#132724] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Make Dahab your own */}
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-semibold tracking-wider text-[#D46246] uppercase block">
                {page.ctaBanner.tag}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-serif font-normal text-white tracking-tight leading-tight">
                {page.ctaBanner.title}
              </h2>
              <p className="text-sm sm:text-base text-[#B0C0BC] font-normal leading-relaxed max-w-lg">
                {page.ctaBanner.subtitle}
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={handleOpenApartment}
                  className="inline-flex items-center justify-center px-8 py-3.5 bg-[#E8A94C] hover:bg-[#D99B3E] text-[#22211F] font-semibold text-sm rounded-full shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
                >
                  {page.ctaBanner.button}
                </button>
              </div>
            </div>

            {/* Right Column: Also exploring Taba nuweiba? */}
            <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-white/10 lg:pl-12 rtl:lg:border-l-0 rtl:lg:border-r rtl:lg:border-white/10 rtl:lg:pl-0 rtl:lg:pr-12">
              <h3 className="text-2xl font-serif font-normal text-white">
                {page.ctaBanner.secondaryTitle}
              </h3>
              <p className="text-sm text-[#B0C0BC] leading-relaxed">
                {page.ctaBanner.secondaryDesc}
              </p>
              <div className="pt-1">
                <a
                  href="https://www.nirvana-camp.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#E8A94C] hover:text-[#F3BA62] font-semibold text-sm transition-colors group cursor-pointer"
                >
                  <span>{page.ctaBanner.secondaryLink}</span>
                  <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  )
}
