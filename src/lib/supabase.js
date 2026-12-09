import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabaseServiceKey = import.meta.env.VITE_SUPABASE_SERVICE_ROLE_KEY

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  (supabaseAnonKey || supabaseServiceKey) &&
  supabaseUrl !== 'https://your-project.supabase.co' &&
  !supabaseUrl.includes('your-project')
)

// Use service role key if provided to ensure full unrestricted admin & booking access, fallback to anon
const activeKey = supabaseServiceKey || supabaseAnonKey

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, activeKey)
  : null

// Default Studio 1 & 2 fallback rooms
export const DEFAULT_APARTMENTS = [
  {
    id: 'studio-1',
    title: 'Mashraba duplex (Studio 1)',
    title_ar: 'استوديو دوبلكس مشربه (Studio 1)',
    code: 'studio-1',
    location: 'Dahab - Mashraba',
    location_ar: 'دهب - المشربة',
    badge: 'DUPLEX APARTMENT',
    badge_ar: 'استوديو دوبلكس',
    price_usd: 40,
    price_egp: 2000,
    monthly_usd: 1200,
    monthly_egp: 60000,
    max_guests: 2,
    description: 'Comfortable duplex loft, sea view, AC and private bathroom with cozy living area and wooden staircase.',
    description_ar: 'غرفة دوبلكس مريحة، إطلالة بحرية، تكييف وحمام خاص، مع ركن معيشة فندقي مودرن ودرج خشبي للدور العلوي.',
    images: [
      '/images/duplex-hero-loft.jpg',
      '/images/duplex-full-structure.jpg',
      '/images/duplex-lower-lounge.jpg',
      '/images/duplex-living-room.jpg',
      '/images/duplex-living-tv.jpg',
      '/images/duplex-living-wide.jpg',
      '/images/duplex-lounge-outward.jpg',
      '/images/duplex-coffee-corner.jpg'
    ],
    amenities: ['Air Conditioning', 'High-Speed Wi-Fi', 'Private Bathroom', 'Smart TV', 'Kitchenette', 'Sea/Garden View'],
    amenities_ar: ['تكييف هواء سبليت', 'واي فاي سريع', 'حمام خاص متكامل', 'تلفزيون ذكي سمارت', 'مطبخ تحضيري', 'إطلالة هادئة'],
    is_available: true,
  },
  {
    id: 'studio-2',
    title: '2BR Boho Stone House & Private Roof (Lighthouse & Assala)',
    title_ar: 'بيت واستوديو بوهو غرفتين وروف خاص (بين اللايت هاوس والعصلة)',
    code: 'studio-2',
    location: 'Dahab - Between Lighthouse & Assala',
    location_ar: 'دهب - بين اللايت هاوس والعصلة',
    badge: '2BR HOUSE & PRIVATE ROOF',
    badge_ar: 'بيت غرفتين وروف وحديقة خاصة',
    price_usd: 60,
    price_egp: 3000,
    monthly_usd: 1300,
    monthly_egp: 65000,
    max_guests: 5,
    description: 'Authentic 2BR boho stone house & private roof between Lighthouse and Assala. Accommodates up to 5 guests with 2 AC bedrooms (one featuring an architecturally stunning vaulted brick dome ceiling with skylight), private garden & summer house, fire pit & BBQ lounge, spiral staircase to private rooftop terrace with mountain views, full kitchen, modern bathroom, and fast Wi-Fi.',
    description_ar: 'بيت واستوديو بوهو حجري مميز بين اللايت هاوس والعصلة يسع حتى 5 أفراد. يضم غرفتين نوم مكيفتين (غرفة بسقف قبة طوب حراري مميز مع فتحة سماوية وغرفة بأسرة خشبية مريحة)، حديقة خاصة وسلاية سمر هاوس، كانون شواء وفاير بيت (BBQ & Fire Pit)، سلم حلزوني لروف وتراس خاص بإطلالة جبلية، مطبخ متكامل وحمام مودرن وواي فاي سريع.',
    images: [
      '/images/studio-assala-courtyard-day.jpg',
      '/images/studio-assala-dome-bedroom.jpg',
      '/images/studio-assala-dome-skylight-wide.jpg',
      '/images/studio-assala-dome-bedroom-full.jpg',
      '/images/studio-assala-dome-bedroom-center.jpg',
      '/images/studio-assala-dome-bed-front.jpg',
      '/images/studio-assala-dome-desk.jpg',
      '/images/studio-assala-dome-arch-view.jpg',
      '/images/studio-assala-dome-warm-light.jpg',
      '/images/studio-assala-bedroom.jpg',
      '/images/studio-assala-bedroom-wood-mashrabiya.jpg',
      '/images/studio-assala-bedroom-wood-bed.jpg',
      '/images/studio-assala-bed-detail.jpg',
      '/images/studio-assala-rooftop-majlis.jpg',
      '/images/studio-assala-rooftop-pergola.jpg',
      '/images/studio-assala-rooftop-view.jpg',
      '/images/studio-assala-patio-aerial-day.jpg',
      '/images/studio-assala-patio.jpg',
      '/images/studio-assala-facade-night.jpg',
      '/images/studio-assala-patio-night.jpg',
      '/images/studio-assala-courtyard-night-aerial.jpg',
      '/images/studio-assala-firepit.jpg',
      '/images/studio-assala-majlis-night.jpg',
      '/images/studio-assala-kitchen-full.jpg',
      '/images/studio-assala-kitchen.jpg',
      '/images/studio-assala-fruit-basket.jpg',
      '/images/studio-assala-corridor.jpg',
      '/images/studio-assala-stairs.jpg',
      '/images/studio-assala-bougainvillea-stairs.jpg',
      '/images/studio-assala-spiral-stairs-night.jpg',
      '/images/studio-assala-aerial-patio.jpg',
      '/images/studio-assala-entrance.jpg',
      '/images/studio-assala-bathroom-1.jpg',
      '/images/studio-assala-bathroom-2.jpg',
      '/images/studio-assala-bathroom-wide.jpg'
    ],
    amenities: [
      'Up to 5 Guests',
      '2 AC Bedrooms (Vaulted Dome & Wood Ceiling)',
      'Private Garden & Summer House',
      'Private Rooftop Terrace with Mountain View',
      'Campfire / Fire Pit & BBQ Lounge',
      'Equipped Kitchen & Refrigerator',
      'Modern Bathroom & Heated Shower',
      'High-Speed Wi-Fi',
      'Rustic Boho Stone Architecture'
    ],
    amenities_ar: [
      'يسع حتى 5 أفراد',
      'غرفتين نوم مكيفتين (منهم غرفة بقبة طوب حراري وسقف مقوس)',
      'حديقة خاصة وسلاية سمر هاوس (Summer House)',
      'روف وتراس خاص بإطلالة بانورامية على الجبال',
      'كانون نار وفاير بيت ومنطقة شواء (BBQ & Fire Pit)',
      'مطبخ متكامل بثلاجة وبوتاجاز وميكروويف وأواني طهي',
      'حمام خاص مودرن وسخان مياه',
      'واي فاي سريع ومجاني',
      'طراز معماري بوهيمي حجري فاخر'
    ],
    is_available: true,
  },
  {
    id: 'villa-mashraba',
    title: '3BR Luxury Villa with Private Pool (Mashraba)',
    title_ar: 'فيلا المشربة الفاخرة بحمام سباحة خاص (3 غرف مكيّفة)',
    code: 'villa-mashraba',
    location: 'Dahab - Mashraba',
    location_ar: 'دهب - المشربة',
    badge: 'LUXURY VILLA & PRIVATE POOL',
    badge_ar: 'فيلا خاصة بحمام سباحة',
    price_usd: 120,
    price_egp: 6000,
    monthly_usd: 2800,
    monthly_egp: 140000,
    max_guests: 6,
    description: 'Exclusive 3-bedroom luxury villa in Dahab - Mashraba. Accommodates up to 6 guests with private crystal swimming pool, outdoor shaded pergola lounge with swing chair, 3 air-conditioned bedrooms, grand living salon with smart TV, 2 full bathrooms (with bathtub), and fully equipped modern kitchen with dining island & washing machine.',
    description_ar: 'فيلا فاخرة راقية في قلب المشربة بدهب تسع حتى 6 أفراد. تضم حمام سباحة خاص بمياه نقية، جلسة خارجية مظللة ببرجولة ومرجيحة استرخاء، 3 غرف نوم مكيّفة بالكامل، صالون معيشة واسع وشاشة ذكية، 2 حمام متكاملين (منهم حمام ببانيو)، ومطبخ حديث مجهز بالكامل بجزيرة طعام وغسالة ملابس.',
    images: [
      '/images/villa-mashraba-pool.jpg',
      '/images/villa-mashraba-patio-gazebo.jpg',
      '/images/villa-mashraba-living-main.jpg',
      '/images/villa-mashraba-living-grand.jpg',
      '/images/villa-mashraba-living-red-sofas.jpg',
      '/images/villa-mashraba-master-bedroom.jpg',
      '/images/villa-mashraba-bedroom-2.jpg',
      '/images/villa-mashraba-bedroom-3.jpg',
      '/images/villa-mashraba-bedroom-wardrobe.jpg',
      '/images/villa-mashraba-kitchen-full.jpg',
      '/images/villa-mashraba-kitchen-counter.jpg',
      '/images/villa-mashraba-kitchen-angle.jpg',
      '/images/villa-mashraba-staircase.jpg',
      '/images/villa-mashraba-staircase-view.jpg',
      '/images/villa-mashraba-bathroom-1.jpg',
      '/images/villa-mashraba-bathroom-1-bathtub.jpg',
      '/images/villa-mashraba-bathroom-1-wide.jpg',
      '/images/villa-mashraba-bathroom-2.jpg',
      '/images/villa-mashraba-bathroom-2-shower.jpg'
    ],
    amenities: [
      'Private Swimming Pool',
      'Up to 6 Guests',
      '3 Air-Conditioned Bedrooms',
      '2 Full Bathrooms with Bathtub',
      'Outdoor Shaded Pergola Lounge & Swing Chair',
      'Grand Living Salon with Smart TV',
      'Fully Equipped Kitchen & Dining Island',
      'Washing Machine & Microwave',
      'High-Speed Wi-Fi',
      'Prime Mashraba Location'
    ],
    amenities_ar: [
      'حمام سباحة خاص',
      'تسع حتى 6 أفراد',
      '3 غرف نوم مكيّفة بالكامل',
      '2 حمام متكامل (مع بانيو وشاور)',
      'جلسة خارجية مظللة ببرجولة ومرجيحة استرخاء',
      'صالون معيشة واسع وشاشة سمارت',
      'مطبخ متكامل حديث مع جزيرة طعام',
      'غسالة ملابس وميكروويف وبوتاجاز فرن',
      'واي فاي سريع ومجاني',
      'موقع هادئ ومميز في قلب المشربة'
    ],
    is_available: true,
  },
  {
    id: 'studio-mashraba',
    title: 'Mashraba Family Studio (Up to 3 Guests)',
    title_ar: 'ستوديو المشربة العائلي (يسع حتى 3 أفراد)',
    code: 'studio-mashraba',
    location: 'Dahab - Mashraba',
    location_ar: 'دهب - المشربة',
    badge: 'COZY FAMILY STUDIO',
    badge_ar: 'ستوديو عائلي',
    price_usd: 50,
    price_egp: 2500,
    monthly_usd: 1100,
    monthly_egp: 55000,
    max_guests: 3,
    description: 'Cozy family studio in prime Mashraba, Dahab. Accommodates up to 3 guests with 2 comfortable beds plus an American sofa bed, air conditioning, private bathroom with water heater, fully equipped kitchenette, and high-speed Wi-Fi.',
    description_ar: 'ستوديو عائلي هادئ ومريح في قلب المشربة بدهب يسع حتى 3 أفراد. يضم 2 سرير مريح بالإضافة لكنبة أمريكي، تكييف هواء سبليت، حمام خاص بسخان مياه، مطبخ مجهز متكامل، وإنترنت واي فاي سريع.',
    images: [
      '/images/studio-mashraba-1.jpg',
      '/images/studio-mashraba-2.jpg',
      '/images/studio-mashraba-3.jpg',
      '/images/studio-mashraba-4.jpg',
      '/images/studio-mashraba-5.jpg',
      '/images/studio-mashraba-6.jpg',
      '/images/studio-mashraba-7.jpg',
      '/images/studio-mashraba-8.jpg',
      '/images/studio-mashraba-9.jpg',
      '/images/studio-mashraba-10.jpg',
      '/images/studio-mashraba-11.jpg',
      '/images/studio-mashraba-12.jpg',
      '/images/studio-mashraba-13.jpg',
      '/images/studio-mashraba-14.jpg',
      '/images/studio-mashraba-15.jpg',
      '/images/studio-mashraba-16.jpg',
      '/images/studio-mashraba-17.jpg',
      '/images/studio-mashraba-18.jpg',
      '/images/studio-mashraba-19.jpg',
      '/images/studio-mashraba-20.jpg',
      '/images/studio-mashraba-21.jpg',
      '/images/studio-mashraba-22.jpg',
      '/images/studio-mashraba-23.jpg',
      '/images/studio-mashraba-24.jpg',
      '/images/studio-mashraba-25.jpg',
      '/images/studio-mashraba-26.jpg',
      '/images/studio-mashraba-27.jpg',
      '/images/studio-mashraba-28.jpg',
      '/images/studio-mashraba-29.jpg',
      '/images/studio-mashraba-30.jpg',
      '/images/studio-mashraba-31.jpg',
      '/images/studio-mashraba-32.jpg',
      '/images/studio-mashraba-33.jpg'
    ],
    amenities: [
      'Up to 3 Guests',
      '2 Beds + American Sofa Bed',
      'Air Conditioning',
      'Private Bathroom & Water Heater',
      'Equipped Kitchenette',
      'High-Speed Wi-Fi',
      'Prime Mashraba Location'
    ],
    amenities_ar: [
      'يسع حتى 3 أفراد',
      '2 سرير مريح + كنبة أمريكي',
      'تكييف هواء سبليت',
      'حمام خاص وسخان مياه',
      'مطبخ مجهز متكامل',
      'إنترنت واي فاي سريع ومجاني',
      'موقع مميز في قلب المشربة'
    ],
    is_available: true,
  },
  {
    id: 'chalet-mashraba',
    title: 'Mashraba Chalet with Pool (1–4 Guests)',
    title_ar: 'شاليه مشربه بحمام سباحة (من 1 إلى 4 أفراد)',
    code: 'chalet-mashraba',
    location: 'Dahab - Mashraba',
    location_ar: 'دهب - المشربة',
    badge: 'CHALET & SWIMMING POOL',
    badge_ar: 'شاليه بحمام سباحة',
    price_usd: 40,
    price_egp: 2000,
    monthly_usd: 1200,
    monthly_egp: 60000,
    max_guests: 4,
    description: 'Poolside chalet in prime Mashraba, Dahab for 1 to 4 guests. Features air conditioning, private bathroom with shower & water heater, LCD TV, refrigerator, and direct swimming pool access. Rates: 1–2 guests: 2,000 EGP | 3 guests: 2,500 EGP | 4 guests: 3,000 EGP per night.',
    description_ar: 'شاليه مميز في المشربة بدهب بإطلالة مباشرة على حمام السباحة (يسع من فرد حتى 4 أفراد). مجهز بتكييف هواء، حمام خاص بشاور وسخان مياه، شاشة LCD، تلاجة، وحمام سباحة. الأسعار: فرد–فردين 2,000 جم | 3 أفراد 2,500 جم | 4 أفراد 3,000 جم / ليلة.',
    images: [
      '/images/chalet-mashraba-4.jpg',
      '/images/chalet-mashraba-10.jpg',
      '/images/chalet-mashraba-1.jpg',
      '/images/chalet-mashraba-2.jpg',
      '/images/chalet-mashraba-3.jpg',
      '/images/chalet-mashraba-5.jpg',
      '/images/chalet-mashraba-6.jpg',
      '/images/chalet-mashraba-7.jpg',
      '/images/chalet-mashraba-8.jpg',
      '/images/chalet-mashraba-9.jpg',
      '/images/chalet-mashraba-11.jpg',
      '/images/chalet-mashraba-12.jpg',
      '/images/chalet-mashraba-13.jpg',
      '/images/chalet-mashraba-14.jpg'
    ],
    amenities: [
      'Swimming Pool Access',
      'Up to 4 Guests',
      'Air Conditioning',
      'Private Bathroom / Shower / Water Heater',
      'LCD TV',
      'Refrigerator',
      'Prime Mashraba Location'
    ],
    amenities_ar: [
      'حمام سباحة',
      'يسع من فرد حتى 4 أفراد',
      'تكييف هواء',
      'حمام خاص / شاور / سخان',
      'شاشة LCD',
      'تلاجة',
      'موقع مميز في المشربة'
    ],
    is_available: true,
  },
  {
    id: 'chalet-mashraba-2br',
    title: 'Mashraba 1–2BR Chalet (1–4 Guests)',
    title_ar: 'شاليه مشربه — غرفة أو غرفتين منفصلتين (1–4 أفراد)',
    code: 'chalet-mashraba-2br',
    location: 'Dahab - Mashraba',
    location_ar: 'دهب - المشربة',
    badge: '1–2 BEDROOM CHALET',
    badge_ar: 'شاليه غرفة / غرفتين',
    price_usd: 40,
    price_egp: 2000,
    monthly_usd: 1200,
    monthly_egp: 60000,
    max_guests: 4,
    description: 'Warm boho-styled chalet in Mashraba, Dahab available as 1 Bedroom (1–2 guests: 2,000 EGP) or 2 Separate Bedrooms (3–4 guests: 3,000 EGP). New Year rates (27/12–1/1): 1BR 2,500 EGP | 2BR 3,500 EGP. Equipped with A/C, bathroom/shower/water heater, LCD TV, full kitchen & Wi-Fi.',
    description_ar: 'شاليه دافئ بتصميم بوهيمي أنيق في المشربة بدهب متاح بنظام غرفة واحدة (فرد أو اثنين: 2,000 جم) أو غرفتين منفصلتين (3 أو 4 أفراد: 3,000 جم). أسعار رأس السنة (27/12 – 1/1): غرفة 2,500 جم | غرفتين 3,500 جم. مجهز بتكييف، حمام/شاور/سخان، LCD، مطبخ وواي فاي.',
    images: [
      '/images/chalet-mashraba-2br-1.jpg',
      '/images/chalet-mashraba-2br-2.jpg',
      '/images/chalet-mashraba-2br-8.jpg',
      '/images/chalet-mashraba-2br-3.jpg',
      '/images/chalet-mashraba-2br-4.jpg',
      '/images/chalet-mashraba-2br-5.jpg',
      '/images/chalet-mashraba-2br-6.jpg',
      '/images/chalet-mashraba-2br-7.jpg'
    ],
    amenities: [
      '1 or 2 Separate Bedrooms',
      'Up to 4 Guests',
      'Air Conditioning',
      'Private Bathroom / Shower / Water Heater',
      'LCD TV',
      'Equipped Kitchen',
      'High-Speed Wi-Fi',
      'Prime Mashraba Location'
    ],
    amenities_ar: [
      'غرفة أو غرفتين منفصلتين',
      'يسع من فرد حتى 4 أفراد',
      'تكييف هواء',
      'حمام / شاور / سخان',
      'شاشة LCD',
      'مطبخ مجهز',
      'واي فاي سريع',
      'موقع مميز في المشربة'
    ],
    is_available: true,
  },
  {
    id: 'chalet-mashraba-honeymoon',
    title: 'Mashraba Honeymoon & Family Chalet (1–4 Guests)',
    title_ar: 'شاليه مشربة لشهر العسل والعائلات (من 1 إلى 4 أفراد)',
    code: 'chalet-mashraba-honeymoon',
    location: 'Dahab - Mashraba',
    location_ar: 'دهب - المشربة',
    badge: 'LONG-TERM RENTAL',
    badge_ar: 'إيجار شهري',
    price_usd: 400,
    price_egp: 20000,
    monthly_usd: 400,
    monthly_egp: 20000,
    max_guests: 4,
    description: 'Your perfect long-term Dahab escape in Mashraba for honeymoon couples or family stays. Features an elegant bedroom with two comfortable beds (King & Medium), cozy living room with stylish sofa, fully equipped kitchen, large refrigerator, washing machine, private bathroom with shower & heated water, A/C, and Wi-Fi. 20,000 EGP ($400) / month.',
    description_ar: 'شاليه مميز للإيجار الشهري لشهر العسل والعائلات في قلب مشربة – دهب. يضم غرفة نوم مميزة بسريرين (سرير كينج وسرير متوسط)، صالة واسعة بكنبة مريحة، ديكور أنيق، مطبخ مجهز، تلاجة كبيرة، غسالة ملابس، حمام خاص وشاور وسخان، تكييف وواي فاي. 20,000 جم ($400) / شهر.',
    images: [
      '/images/chalet-honeymoon-3.jpg',
      '/images/chalet-honeymoon-6.jpg',
      '/images/chalet-honeymoon-1.jpg',
      '/images/chalet-honeymoon-2.jpg',
      '/images/chalet-honeymoon-4.jpg',
      '/images/chalet-honeymoon-5.jpg',
      '/images/chalet-honeymoon-7.jpg',
      '/images/chalet-honeymoon-8.jpg',
      '/images/chalet-honeymoon-9.jpg',
      '/images/chalet-honeymoon-10.jpg',
      '/images/chalet-honeymoon-11.jpg',
      '/images/chalet-honeymoon-12.jpg',
      '/images/chalet-honeymoon-13.jpg'
    ],
    amenities: [
      'King & Medium Size Beds',
      'Cozy Living Room with Stylish Sofa',
      'Fully Equipped Kitchen & Large Refrigerator',
      'Washing Machine',
      'Private Bathroom, Shower & Heated Water',
      'Air Conditioning',
      'Wi-Fi Connection',
      'Prime Mashraba Location'
    ],
    amenities_ar: [
      'غرفة نوم بسريرين (كينج + متوسط)',
      'صالة واسعة بكنبة مريحة وديكور أنيق',
      'مطبخ مجهز وتلاجة كبيرة',
      'غسالة ملابس',
      'حمام خاص وشاور وسخان',
      'تكييف هواء',
      'واي فاي سريع',
      'موقع مميز في قلب مشربة – دهب'
    ],
    is_available: true,
  },
  {
    id: 'fanar-long-term',
    title: 'Long-Term Rental in Dahab – Fanar (1BR)',
    title_ar: 'شقة إيجار شهري في دهب – الفنار (غرفة نوم واحدة)',
    code: 'fanar-long-term',
    location: 'Fanar – Dahab',
    location_ar: 'الفنار – دهب',
    badge: 'LONG-TERM RENTAL',
    badge_ar: 'إيجار شهري',
    price_usd: 400,
    price_egp: 20000,
    monthly_usd: 400,
    monthly_egp: 20000,
    max_guests: 2,
    description: 'Enjoy comfortable living in one of Dahab’s best locations in Fanar – Dahab. Only 3 minutes walking distance to the beach, close to Eel Garden, 1 Bedroom with Air Conditioning, Bathroom & Shower, Hot Water, Wi-Fi, LCD TV, Refrigerator, Kitchen, and Washing Machine. 20,000 EGP / month.',
    description_ar: 'استمتع بإقامة مريحة في واحدة من أفضل مناطق دهب في الفنار – دهب. على بُعد 3 دقائق مشياً من الشاطئ وبالقرب من إيل جاردن (Eel Garden). تضم غرفة نوم واحدة، تكييف هواء، حمام وشاور وسخان مياه، واي فاي، شاشة LCD، تلاجة، مطبخ، وغسالة ملابس. 20,000 جم / شهر.',
    images: [
      '/images/fanar-longterm-8.jpg',
      '/images/fanar-longterm-1.jpg',
      '/images/fanar-longterm-5.jpg',
      '/images/fanar-longterm-2.jpg',
      '/images/fanar-longterm-3.jpg',
      '/images/fanar-longterm-4.jpg',
      '/images/fanar-longterm-6.jpg',
      '/images/fanar-longterm-7.jpg',
      '/images/fanar-longterm-9.jpg',
      '/images/fanar-longterm-10.jpg',
      '/images/fanar-longterm-11.jpg'
    ],
    amenities: [
      '3 Minutes Walk to Beach',
      'Close to Eel Garden',
      '1 Bedroom',
      'Air Conditioning',
      'Bathroom & Shower',
      'Hot Water',
      'Wi-Fi',
      'LCD TV',
      'Refrigerator',
      'Kitchen',
      'Washing Machine'
    ],
    amenities_ar: [
      '3 دقائق مشياً للشاطئ',
      'بالقرب من إيل جاردن (Eel Garden)',
      'غرفة نوم واحدة',
      'تكييف هواء',
      'حمام وشاور',
      'سخان مياه',
      'واي فاي',
      'شاشة LCD',
      'تلاجة',
      'مطبخ',
      'غسالة ملابس'
    ],
    is_available: true,
  },
  {
    id: 'masterpiece-eel-garden',
    title: 'The Masterpiece | Eel Garden, Dahab (2BR Sea & Mountain View)',
    title_ar: 'تحفتنا في دهب | Eel Garden (غرفتين نوم وإطلالة بانورامية على البحر والجبال)',
    code: 'masterpiece-eel-garden',
    location: 'Dahab - Eel Garden',
    location_ar: 'دهب - إيل جاردن (Eel Garden)',
    badge: '2BR SEA & MOUNTAIN VIEW',
    badge_ar: 'غرفتين بإطلالة بحر وجبل',
    price_usd: 58,
    price_egp: 3150,
    monthly_usd: 1300,
    monthly_egp: 65000,
    max_guests: 5,
    description: 'A panoramic Red Sea & mountain escape in Eel Garden, Dahab. Accommodates up to 5 guests across 2 comfortable bedrooms (1 King-size bed + 2 medium-size beds) with 2 private terraces overlooking the sea and mountains, A/C, fans, private bathroom with heated water, hair dryer, equipped kitchen, mini bar, comfortable sofa, LCD TV, and Wi-Fi.',
    description_ar: 'إقامة استثنائية بإطلالة بانورامية على البحر الأحمر والجبال في إيل جاردن (Eel Garden) بدهب. تستوعب حتى 5 أفراد في غرفتين نوم (سرير King Size + 2 سرير متوسط)، مع 2 تراس خاص بإطلالة ساحرة، تكييف هواء، مراوح، حمام خاص بمياه ساخنة ومجفف شعر، مطبخ مجهز بالكامل، ميني بار، كنبة مريحة، شاشة LCD وإنترنت Wi-Fi.',
    images: [
      '/images/masterpiece-7.jpg',
      '/images/masterpiece-2.jpg',
      '/images/masterpiece-8.jpg',
      '/images/masterpiece-11.jpg',
      '/images/masterpiece-1.jpg',
      '/images/masterpiece-3.jpg',
      '/images/masterpiece-4.jpg',
      '/images/masterpiece-5.jpg',
      '/images/masterpiece-6.jpg',
      '/images/masterpiece-9.jpg',
      '/images/masterpiece-10.jpg',
      '/images/masterpiece-12.jpg',
      '/images/masterpiece-13.jpg',
      '/images/masterpiece-14.jpg',
      '/images/masterpiece-15.jpg',
      '/images/masterpiece-16.jpg',
      '/images/masterpiece-17.jpg'
    ],
    amenities: [
      'Up to 5 Guests',
      '2 Bedrooms (1 King + 2 Medium Beds)',
      '2 Private Terraces (Sea & Mountain Views)',
      'Air Conditioning & Fans',
      'Private Bathroom with Heated Water & Hair Dryer',
      'Equipped Kitchen & Mini Bar',
      'Comfortable Sofa & LCD TV',
      'Wi-Fi Internet',
      'Prime Eel Garden Location'
    ],
    amenities_ar: [
      'تستوعب حتى 5 أفراد',
      'غرفتين نوم (سرير King + 2 سرير متوسط)',
      '2 تراس بإطلالة بانورامية على البحر والجبال',
      'تكييف هواء ومراوح',
      'حمام خاص بمياه ساخنة ومجفف شعر',
      'مطبخ مجهز بالكامل وميني بار',
      'كنبة مريحة وشاشة LCD',
      'إنترنت Wi-Fi',
      'موقع مميز في Eel Garden، دهب'
    ],
    is_available: true,
  },
  {
    id: 'eel-garden-swing',
    title: 'Eel Garden Sea View Studio with Swing – Dahab (2BR)',
    title_ar: 'استوديو إيل جاردن بإطلالة بحرية ومرجيحة – دهب (غرفتين نوم)',
    code: 'eel-garden-swing',
    location: 'Dahab - Eel Garden',
    location_ar: 'دهب - إيل جاردن (Eel Garden)',
    badge: '2BR SEA VIEW & SWING',
    badge_ar: 'غرفتين بإطلالة بحر ومرجيحة',
    price_usd: 50,
    price_egp: 2700,
    monthly_usd: 1100,
    monthly_egp: 55000,
    max_guests: 5,
    description: 'Special sea-view studio in Eel Garden, Dahab featuring its own hanging swing! Accommodates up to 5 guests across 2 bedrooms (1 King-size bed + 2 medium-sized beds), A/C, private bathroom with shower & heated water, comfortable sofa, Wi-Fi, English-style dining table, and equipped kitchen with mini bar.',
    description_ar: 'استوديو مميز في إيل جاردن بدهب قريب من البحر مع مرجيحة معلّقة للاسترخاء! يستوعب حتى 5 أفراد في غرفتين نوم (سرير كبير King Size + سريرين متوسطين)، تكييف، حمام خاص بدش ومياه ساخنة، كنبة مريحة، واي فاي، ترابيزة سفرة، ومطبخ مجهز وميني بار.',
    images: [
      '/images/eel-garden-swing-1.jpg',
      '/images/eel-garden-swing-5.jpg',
      '/images/eel-garden-swing-2.jpg',
      '/images/eel-garden-swing-3.jpg',
      '/images/eel-garden-swing-4.jpg',
      '/images/eel-garden-swing-6.jpg',
      '/images/eel-garden-swing-7.jpg',
      '/images/eel-garden-swing-8.jpg',
      '/images/eel-garden-swing-9.jpg',
      '/images/eel-garden-swing-10.jpg',
      '/images/eel-garden-swing-11.jpg',
      '/images/eel-garden-swing-12.jpg',
      '/images/eel-garden-swing-13.jpg',
      '/images/eel-garden-swing-14.jpg',
      '/images/eel-garden-swing-15.jpg'
    ],
    amenities: [
      'Sea View & Hanging Swing',
      'Up to 5 Guests',
      '2 Bedrooms (1 King + 2 Medium Beds)',
      'Air Conditioning',
      'Private Bathroom with Shower & Heated Water',
      'Comfortable Sofa & Swing',
      'English-Style Dining Table',
      'Equipped Kitchen & Mini Bar',
      'Wi-Fi Internet'
    ],
    amenities_ar: [
      'إطلالة بحرية ومرجيحة معلّقة',
      'يستوعب حتى 5 أفراد',
      'غرفتين نوم (سرير King + سريرين متوسطين)',
      'تكييف هواء',
      'حمام خاص بدش ومياه ساخنة',
      'كنبة مريحة ومرجيحة للاسترخاء',
      'ترابيزة سفرة بتصميم أنيق',
      'مطبخ مجهز وميني بار',
      'إنترنت واي فاي'
    ],
    is_available: true,
  },
  {
    id: 'eel-garden-views',
    title: 'Eel Garden Sea & Mountain View Studio – Dahab (2BR)',
    title_ar: 'استوديو إيل جاردن بإطلالة بحر وجبل – دهب (غرفتين نوم)',
    code: 'eel-garden-views',
    location: 'Dahab - Eel Garden',
    location_ar: 'دهب - إيل جاردن (Eel Garden)',
    badge: '2BR SEA & MOUNTAIN VIEWS',
    badge_ar: 'غرفتين بإطلالة بحر وجبل',
    price_usd: 50,
    price_egp: 2700,
    monthly_usd: 1100,
    monthly_egp: 55000,
    max_guests: 5,
    description: 'Stylish and comfortable 2-bedroom studio in Eel Garden, Dahab featuring fabulous sea and mountain views from its windows! Accommodates up to 5 guests (1 King-size bed + 2 medium-sized beds), A/C, private bathroom with shower & heated water, comfortable sofa, Wi-Fi, English-style dining table, and equipped kitchen with mini bar.',
    description_ar: 'استوديو أنيق ومريح في إيل جاردن بدهب بإطلالة رائعة على البحر والجبال من الشبابيك! يستوعب حتى 5 أفراد في غرفتين نوم (سرير كبير King Size + سريرين متوسطين)، تكييف، حمام خاص بدش ومياه ساخنة، كنبة مريحة، واي فاي، ترابيزة سفرة بتصميم إنجليزي، ومطبخ مجهز وميني بار.',
    images: [
      '/images/eel-garden-views-6.jpg',
      '/images/eel-garden-views-1.jpg',
      '/images/eel-garden-views-2.jpg',
      '/images/eel-garden-views-3.jpg',
      '/images/eel-garden-views-4.jpg',
      '/images/eel-garden-views-5.jpg',
      '/images/eel-garden-views-7.jpg',
      '/images/eel-garden-views-8.jpg',
      '/images/eel-garden-views-9.jpg',
      '/images/eel-garden-views-10.jpg',
      '/images/eel-garden-views-11.jpg',
      '/images/eel-garden-views-12.jpg',
      '/images/eel-garden-views-13.jpg',
      '/images/eel-garden-views-14.jpg',
      '/images/eel-garden-views-15.jpg',
      '/images/eel-garden-views-16.jpg'
    ],
    amenities: [
      'Sea & Mountain Window Views',
      'Up to 5 Guests',
      '2 Bedrooms (1 King + 2 Medium Beds)',
      'Air Conditioning',
      'Private Bathroom with Shower & Heated Water',
      'Comfortable Sofa',
      'English-Style Kitchen Dining Table',
      'Equipped Kitchen & Mini Bar',
      'Wi-Fi Internet'
    ],
    amenities_ar: [
      'إطلالة رائعة على البحر والجبال',
      'يستوعب حتى 5 أفراد',
      'غرفتين نوم (سرير King + سريرين متوسطين)',
      'تكييف هواء',
      'حمام خاص بدش ومياه ساخنة',
      'كنبة مريحة',
      'ترابيزة سفرة بتصميم إنجليزي',
      'مطبخ مجهز وميني بار',
      'إنترنت واي فاي'
    ],
    is_available: true,
  }
]

/* ==========================================================
   1. Client Public Insert Methods
   ========================================================== */

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const OPTIONAL_PAYMENT_COLUMNS = ['paytabs_tran_ref', 'payment_status', 'paid_amount', 'paid_currency']

async function insertBookingWithColumnFallback(table, payload) {
  const { data, error } = await supabase.from(table).insert([payload]).select().single()
  if (!error) return { data: data || true, error: null }

  // If live DB hasn't migrated the optional PayTabs columns yet, retry without them so the booking is never lost
  const msg = String(error.message || error.details || '').toLowerCase()
  if (error.code === 'PGRST204' || msg.includes('column') || msg.includes('schema cache')) {
    const fallbackPayload = { ...payload }
    for (const col of OPTIONAL_PAYMENT_COLUMNS) {
      delete fallbackPayload[col]
    }
    const retry = await supabase.from(table).insert([fallbackPayload]).select().single()
    return { data: retry.data || !retry.error, error: retry.error }
  }

  return { data: null, error }
}

export async function saveApartmentBooking(b) {
  if (!supabase) return { data: null, error: null }
  try {
    const payload = {
      apartment_name: b.apartment_name || b.item_title || 'Mashraba duplex (Studio 1)',
      apartment_code: b.apartment_code || 'Studio 1',
      customer_name: b.customer_name || null,
      customer_phone: b.customer_phone || null,
      customer_email: b.customer_email || null,
      nationality: b.nationality || 'egyptian',
      check_in_date: b.check_in_date || null,
      check_out_date: b.check_out_date || null,
      nights_count: b.nights_count || 1,
      guests_count: b.guests_count || 2,
      children_count: b.children_count || 0,
      stay_type: b.stay_type || 'daily',
      transportation_station: b.transportation_station || null,
      payment_method: b.payment_method || 'wallet',
      paytabs_tran_ref: b.paytabs_tran_ref || null,
      payment_status: b.payment_status || 'unpaid',
      paid_amount: b.paid_amount || null,
      paid_currency: b.paid_currency || null,
      estimated_total_usd: b.estimated_total_usd || null,
      estimated_total_egp: b.estimated_total_egp || null,
      status: b.status || 'pending',
      notes: b.notes || null,
    }
    return await insertBookingWithColumnFallback('apartment_bookings', payload)
  } catch (err) {
    return { data: null, error: err }
  }
}

export async function saveSafariBooking(s) {
  if (!supabase) return { data: null, error: null }
  try {
    const payload = {
      tour_name: s.tour_name || s.item_title || 'Desert Safari',
      tour_id: s.tour_id || s.item_id || 'safari',
      preferred_camp: s.preferred_camp || null,
      customer_name: s.customer_name || null,
      customer_phone: s.customer_phone || null,
      customer_email: s.customer_email || null,
      nationality: s.nationality || 'egyptian',
      tour_date: s.tour_date || s.check_in_date || null,
      travelers_count: s.travelers_count || s.guests_count || 2,
      children_count: s.children_count || 0,
      transportation_station: s.transportation_station || null,
      payment_method: s.payment_method || 'wallet',
      paytabs_tran_ref: s.paytabs_tran_ref || null,
      payment_status: s.payment_status || 'unpaid',
      paid_amount: s.paid_amount || null,
      paid_currency: s.paid_currency || null,
      duration: s.duration || null,
      estimated_price_usd: s.estimated_price_usd || s.estimated_total_usd || null,
      estimated_price_egp: s.estimated_price_egp || s.estimated_total_egp || null,
      status: s.status || 'pending',
      notes: s.notes || null,
    }
    return await insertBookingWithColumnFallback('safari_bookings', payload)
  } catch (err) {
    return { data: null, error: err }
  }
}

export async function saveTransferBooking(t) {
  if (!supabase) return { data: null, error: null }
  try {
    const payload = {
      service_type: t.service_type || (t.vehicle_type === 'private' ? 'private_car' : 'hiace_bus'),
      pickup_location: t.pickup_location,
      dropoff_location: t.dropoff_location,
      cairo_station: t.cairo_station || t.transportation_station || null,
      travel_date: t.travel_date || null,
      passengers_count: t.passengers_count || t.guests_count || 1,
      children_count: t.children_count || 0,
      nationality: t.nationality || 'egyptian',
      customer_name: t.customer_name || null,
      customer_phone: t.customer_phone || null,
      payment_method: t.payment_method || 'wallet',
      paytabs_tran_ref: t.paytabs_tran_ref || null,
      payment_status: t.payment_status || 'unpaid',
      paid_amount: t.paid_amount || null,
      paid_currency: t.paid_currency || null,
      status: t.status || 'pending',
      notes: t.notes || null,
    }
    return await insertBookingWithColumnFallback('transfer_bookings', payload)
  } catch (err) {
    return { data: null, error: err }
  }
}

export async function updateBookingPaymentStatus(type, id, updateData = {}) {
  if (!supabase || !id || !UUID_REGEX.test(id)) return { data: null, error: null }
  const tableMap = {
    apartment: 'apartment_bookings',
    safari: 'safari_bookings',
    transfer: 'transfer_bookings'
  }
  const table = tableMap[type] || 'apartment_bookings'
  try {
    const { data, error } = await supabase
      .from(table)
      .update(updateData)
      .eq('id', id)
      .select()
      .single()
    if (!error) return { data, error: null }

    const msg = String(error.message || error.details || '').toLowerCase()
    if (error.code === 'PGRST204' || msg.includes('column') || msg.includes('schema cache')) {
      const refNote = updateData.paytabs_tran_ref
        ? `PayTabs Paid (${updateData.paid_amount || ''} ${updateData.paid_currency || 'EGP'}) - Ref: ${updateData.paytabs_tran_ref}`
        : null
      const fallbackUpdate = {
        status: updateData.status || 'confirmed',
        payment_method: 'card',
        ...(refNote ? { notes: refNote } : {})
      }
      const retry = await supabase
        .from(table)
        .update(fallbackUpdate)
        .eq('id', id)
        .select()
        .single()
      return { data: retry.data, error: retry.error }
    }
    return { data: null, error }
  } catch (err) {
    return { data: null, error: err }
  }
}

export async function getBookingById(type, id) {
  if (!supabase || !id || !UUID_REGEX.test(id)) return { data: null, error: null }
  const tableMap = {
    apartment: 'apartment_bookings',
    safari: 'safari_bookings',
    transfer: 'transfer_bookings'
  }
  const table = tableMap[type] || 'apartment_bookings'
  try {
    const { data, error } = await supabase
      .from(table)
      .select('*')
      .eq('id', id)
      .single()
    return { data, error }
  } catch (err) {
    return { data: null, error: err }
  }
}

export async function saveNewsletterSubscriber(email, source = 'footer') {
  if (!supabase) return { data: null, error: null }
  try {
    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert([{ email: email.toLowerCase().trim(), source }])
    return { data: !error, error }
  } catch (err) {
    return { data: null, error: err }
  }
}

/* ==========================================================
   2. Admin Fetching & Management Methods
   ========================================================== */

export async function fetchApartmentBookings() {
  if (!supabase) return { data: [], error: null }
  try {
    const { data, error } = await supabase
      .from('apartment_bookings')
      .select('*')
      .order('created_at', { ascending: false })
    return { data: data || [], error }
  } catch (err) {
    return { data: [], error: err }
  }
}

export async function fetchConfirmedApartmentBookings(apartmentCode) {
  if (!supabase) return { data: [], error: null }
  try {
    const { data, error } = await supabase
      .from('apartment_bookings')
      .select('id, apartment_name, apartment_code, check_in_date, check_out_date, status, customer_name')
      .eq('status', 'confirmed')

    if (error) return { data: [], error }
    let list = data || []
    if (apartmentCode) {
      const norm = (s) => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '')
      const target = norm(apartmentCode)
      list = list.filter(b => {
        const c = norm(b.apartment_code)
        const n = norm(b.apartment_name)
        return !target || c.includes(target) || target.includes(c) || n.includes(target)
      })
    }
    return { data: list, error: null }
  } catch (err) {
    return { data: [], error: err }
  }
}

export async function fetchSafariBookings() {
  if (!supabase) return { data: [], error: null }
  try {
    const { data, error } = await supabase
      .from('safari_bookings')
      .select('*')
      .order('created_at', { ascending: false })
    return { data: data || [], error }
  } catch (err) {
    return { data: [], error: err }
  }
}

export async function fetchTransferBookings() {
  if (!supabase) return { data: [], error: null }
  try {
    const { data, error } = await supabase
      .from('transfer_bookings')
      .select('*')
      .order('created_at', { ascending: false })
    return { data: data || [], error }
  } catch (err) {
    return { data: [], error: err }
  }
}

export async function fetchNewsletterSubscribers() {
  if (!supabase) return { data: [], error: null }
  try {
    const { data, error } = await supabase
      .from('newsletter_subscribers')
      .select('*')
      .order('created_at', { ascending: false })
    return { data: data || [], error }
  } catch (err) {
    return { data: [], error: err }
  }
}

export async function updateBookingStatus(tableName, id, newStatus) {
  if (!supabase) return { data: null, error: null }
  try {
    const { data, error } = await supabase
      .from(tableName)
      .update({ status: newStatus })
      .eq('id', id)
    return { data, error }
  } catch (err) {
    return { data: null, error: err }
  }
}

export async function deleteBookingRecord(tableName, id) {
  if (!supabase) return { data: null, error: null }
  try {
    const { error } = await supabase
      .from(tableName)
      .delete()
      .eq('id', id)
    return { data: !error, error }
  } catch (err) {
    return { data: null, error: err }
  }
}

/* ==========================================================
   3. Apartments & Rooms CMS Methods
   ========================================================== */

export async function fetchApartments() {
  if (!supabase) return { data: DEFAULT_APARTMENTS, error: null }
  try {
    const { data, error } = await supabase
      .from('apartments')
      .select('*')
      .order('created_at', { ascending: true })

    if (error || !data || data.length === 0) {
      return { data: DEFAULT_APARTMENTS, error: null }
    }

    // Merge: ensure all DEFAULT_APARTMENTS exist, giving precedence to DB rows
    const existingCodes = new Set(data.map(d => d.code || d.id))
    const missingDefaults = DEFAULT_APARTMENTS.filter(def => !existingCodes.has(def.code) && !existingCodes.has(def.id))
    const merged = [...data, ...missingDefaults]

    return { data: merged, error: null }
  } catch (err) {
    return { data: DEFAULT_APARTMENTS, error: null }
  }
}

export async function createApartment(apt) {
  if (!supabase) return { data: null, error: 'Database not connected' }
  try {
    const { data, error } = await supabase
      .from('apartments')
      .insert([apt])
      .select()
    return { data: data?.[0] || null, error }
  } catch (err) {
    return { data: null, error: err }
  }
}

export async function updateApartment(id, updates) {
  if (!supabase) return { data: null, error: 'Database not connected' }
  try {
    const { data, error } = await supabase
      .from('apartments')
      .update(updates)
      .eq('id', id)
      .select()
    return { data: data?.[0] || null, error }
  } catch (err) {
    return { data: null, error: err }
  }
}

export async function deleteApartment(id) {
  if (!supabase) return { data: null, error: 'Database not connected' }
  try {
    const { error } = await supabase
      .from('apartments')
      .delete()
      .eq('id', id)
    return { data: !error, error }
  } catch (err) {
    return { data: null, error: err }
  }
}

export async function uploadRoomImage(file) {
  if (!supabase) return { url: null, error: 'Database not connected' }
  try {
    const fileExt = file.name.split('.').pop()
    const cleanName = file.name.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase()
    const filePath = `room_${Date.now()}_${cleanName}.${fileExt}`

    const { data, error } = await supabase.storage
      .from('rooms')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: true
      })

    if (error) {
      console.error('Storage upload error:', error)
      return { url: null, error }
    }

    const { data: pubData } = supabase.storage
      .from('rooms')
      .getPublicUrl(filePath)

    return { url: pubData.publicUrl, error: null }
  } catch (err) {
    return { url: null, error: err }
  }
}

// Backwards compatibility adapters
export async function saveBooking(bookingData) {
  if (bookingData.booking_type === 'apartment') {
    return saveApartmentBooking(bookingData)
  }
  return saveSafariBooking(bookingData)
}

export async function saveTransferRequest(transferData) {
  return saveTransferBooking(transferData)
}
