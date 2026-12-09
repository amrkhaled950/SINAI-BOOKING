-- ==========================================================
-- Sinai Booking (سيناء بوكينج) - Full Database & Admin Schema
-- Run this script in your Supabase SQL Editor (SQL Editor -> New Query)
-- ==========================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================================
-- 1. جدول الشقق والغرف (Apartments & Rooms CMS)
-- ==========================================================
CREATE TABLE IF NOT EXISTS public.apartments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    title_ar VARCHAR(255) NOT NULL,
    code VARCHAR(100) UNIQUE NOT NULL,               -- e.g. 'studio-1', 'studio-2'
    location VARCHAR(100) DEFAULT 'Dahab - Mashraba',
    location_ar VARCHAR(100) DEFAULT 'دهب - المشربة',
    badge VARCHAR(100) DEFAULT 'DUPLEX APARTMENT',
    badge_ar VARCHAR(100) DEFAULT 'استوديو دوبلكس',
    price_usd NUMERIC(10, 2) NOT NULL DEFAULT 40,
    price_egp NUMERIC(10, 2) NOT NULL DEFAULT 2000,
    monthly_usd NUMERIC(10, 2) DEFAULT 1200,
    monthly_egp NUMERIC(10, 2) DEFAULT 60000,
    max_guests INT DEFAULT 3,
    description TEXT,
    description_ar TEXT,
    images TEXT[] NOT NULL DEFAULT '{}',
    amenities TEXT[] DEFAULT '{}',
    amenities_ar TEXT[] DEFAULT '{}',
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Seed initial Mashraba Duplex (Studio 1) if not exists
INSERT INTO public.apartments (
    title, title_ar, code, location, location_ar, badge, badge_ar,
    price_usd, price_egp, monthly_usd, monthly_egp, max_guests,
    description, description_ar, images, amenities, amenities_ar, is_available
) VALUES (
    'Mashraba duplex (Studio 1)',
    'استوديو دوبلكس مشربه (Studio 1)',
    'studio-1',
    'Dahab - Mashraba',
    'دهب - المشربة',
    'DUPLEX APARTMENT',
    'استوديو دوبلكس',
    40, 2000, 1200, 60000, 2,
    'Comfortable duplex loft, sea view, AC and private bathroom with cozy living area and wooden staircase.',
    'غرفة دوبلكس مريحة، إطلالة بحرية، تكييف وحمام خاص، مع ركن معيشة فندقي مودرن ودرج خشبي للدور العلوي.',
    ARRAY[
        '/images/duplex-hero-loft.jpg',
        '/images/duplex-full-structure.jpg',
        '/images/duplex-lower-lounge.jpg',
        '/images/duplex-living-room.jpg',
        '/images/duplex-living-tv.jpg',
        '/images/duplex-living-wide.jpg',
        '/images/duplex-lounge-outward.jpg',
        '/images/duplex-coffee-corner.jpg'
    ],
    ARRAY['Air Conditioning', 'High-Speed Wi-Fi', 'Private Bathroom', 'Smart TV', 'Kitchenette', 'Sea/Garden View'],
    ARRAY['تكييف هواء سبليت', 'واي فاي سريع', 'حمام خاص متكامل', 'تلفزيون ذكي سمارت', 'مطبخ تحضيري', 'إطلالة هادئة'],
) ON CONFLICT (code) DO NOTHING;

-- Seed Boho Stone Studio (Studio 2)
INSERT INTO public.apartments (
    title, title_ar, code, location, location_ar, badge, badge_ar,
    price_usd, price_egp, monthly_usd, monthly_egp, max_guests,
    description, description_ar, images, amenities, amenities_ar, is_available
) VALUES (
    '2BR Boho Stone House & Private Roof (Lighthouse & Assala)',
    'بيت واستوديو بوهو غرفتين وروف خاص (بين اللايت هاوس والعصلة)',
    'studio-2',
    'Dahab - Between Lighthouse & Assala',
    'دهب - بين اللايت هاوس والعصلة',
    '2BR HOUSE & PRIVATE ROOF',
    'بيت غرفتين وروف وحديقة خاصة',
    60, 3000, 1300, 65000, 5,
    'Authentic 2BR boho stone house & private roof between Lighthouse and Assala. Accommodates up to 5 guests with 2 AC bedrooms (one featuring an architecturally stunning vaulted brick dome ceiling with skylight), private garden & summer house, fire pit & BBQ lounge, spiral staircase to private rooftop terrace with mountain views, full kitchen, modern bathroom, and fast Wi-Fi.',
    'بيت واستوديو بوهو حجري مميز بين اللايت هاوس والعصلة يسع حتى 5 أفراد. يضم غرفتين نوم مكيفتين (غرفة بسقف قبة طوب حراري مميز مع فتحة سماوية وغرفة بأسرة خشبية مريحة)، حديقة خاصة وسلاية سمر هاوس، كانون شواء وفاير بيت (BBQ & Fire Pit)، سلم حلزوني لروف وتراس خاص بإطلالة جبلية، مطبخ متكامل وحمام مودرن وواي فاي سريع.',
    ARRAY[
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
    ARRAY['Up to 5 Guests', '2 AC Bedrooms (Vaulted Dome & Wood Ceiling)', 'Private Garden & Summer House', 'Private Rooftop Terrace with Mountain View', 'Campfire / Fire Pit & BBQ Lounge', 'Equipped Kitchen & Refrigerator', 'Modern Bathroom & Heated Shower', 'High-Speed Wi-Fi', 'Rustic Boho Stone Architecture'],
    ARRAY['يسع حتى 5 أفراد', 'غرفتين نوم مكيفتين (منهم غرفة بقبة طوب حراري وسقف مقوس)', 'حديقة خاصة وسلاية سمر هاوس (Summer House)', 'روف وتراس خاص بإطلالة بانورامية على الجبال', 'كانون نار وفاير بيت ومنطقة شواء (BBQ & Fire Pit)', 'مطبخ متكامل بثلاجة وبوتاجاز وميكروويف وأواني طهي', 'حمام خاص مودرن وسخان مياه', 'واي فاي سريع ومجاني', 'طراز معماري بوهيمي حجري فاخر'],
    TRUE
) ON CONFLICT (code) DO NOTHING;

-- Seed Mashraba Villa with Pool (villa-mashraba)
INSERT INTO public.apartments (
    title, title_ar, code, location, location_ar, badge, badge_ar,
    price_usd, price_egp, monthly_usd, monthly_egp, max_guests,
    description, description_ar, images, amenities, amenities_ar, is_available
) VALUES (
    '3BR Luxury Villa with Private Pool (Mashraba)',
    'فيلا المشربة الفاخرة بحمام سباحة خاص (3 غرف مكيّفة)',
    'villa-mashraba',
    'Dahab - Mashraba',
    'دهب - المشربة',
    'LUXURY VILLA & PRIVATE POOL',
    'فيلا خاصة بحمام سباحة',
    120, 6000, 2800, 140000, 6,
    'Exclusive 3-bedroom luxury villa in Dahab - Mashraba. Accommodates up to 6 guests with private crystal swimming pool, outdoor shaded pergola lounge with swing chair, 3 air-conditioned bedrooms, grand living salon with smart TV, 2 full bathrooms (with bathtub), and fully equipped modern kitchen with dining island & washing machine.',
    'فيلا فاخرة راقية في قلب المشربة بدهب تسع حتى 6 أفراد. تضم حمام سباحة خاص بمياه نقية، جلسة خارجية مظللة ببرجولة ومرجيحة استرخاء، 3 غرف نوم مكيّفة بالكامل، صالون معيشة واسع وشاشة ذكية، 2 حمام متكاملين (منهم حمام ببانيو)، ومطبخ حديث مجهز بالكامل بجزيرة طعام وغسالة ملابس.',
    ARRAY[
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
    ARRAY['Private Swimming Pool', 'Up to 6 Guests', '3 Air-Conditioned Bedrooms', '2 Full Bathrooms with Bathtub', 'Outdoor Shaded Pergola Lounge & Swing Chair', 'Grand Living Salon with Smart TV', 'Fully Equipped Kitchen & Dining Island', 'Washing Machine & Microwave', 'High-Speed Wi-Fi', 'Prime Mashraba Location'],
    ARRAY['حمام سباحة خاص', 'تسع حتى 6 أفراد', '3 غرف نوم مكيّفة بالكامل', '2 حمام متكامل (مع بانيو وشاور)', 'جلسة خارجية مظللة ببرجولة ومرجيحة استرخاء', 'صالون معيشة واسع وشاشة سمارت', 'مطبخ متكامل حديث مع جزيرة طعام', 'غسالة ملابس وميكروويف وبوتاجاز فرن', 'واي فاي سريع ومجاني', 'موقع هادئ ومميز في قلب المشربة'],
    TRUE
) ON CONFLICT (code) DO NOTHING;

-- Seed Mashraba Family Studio (studio-mashraba)
INSERT INTO public.apartments (
    title, title_ar, code, location, location_ar, badge, badge_ar,
    price_usd, price_egp, monthly_usd, monthly_egp, max_guests,
    description, description_ar, images, amenities, amenities_ar, is_available
) VALUES (
    'Mashraba Family Studio (Up to 3 Guests)',
    'ستوديو المشربة العائلي (يسع حتى 3 أفراد)',
    'studio-mashraba',
    'Dahab - Mashraba',
    'دهب - المشربة',
    'COZY FAMILY STUDIO',
    'ستوديو عائلي',
    50, 2500, 1100, 55000, 3,
    'Cozy family studio in prime Mashraba, Dahab. Accommodates up to 3 guests with 2 comfortable beds plus an American sofa bed, air conditioning, private bathroom with water heater, fully equipped kitchenette, and high-speed Wi-Fi.',
    'ستوديو عائلي هادئ ومريح في قلب المشربة بدهب يسع حتى 3 أفراد. يضم 2 سرير مريح بالإضافة لكنبة أمريكي، تكييف هواء سبليت، حمام خاص بسخان مياه، مطبخ مجهز متكامل، وإنترنت واي فاي سريع.',
    ARRAY[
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
    ARRAY['Up to 3 Guests', '2 Beds + American Sofa Bed', 'Air Conditioning', 'Private Bathroom & Water Heater', 'Equipped Kitchenette', 'High-Speed Wi-Fi', 'Prime Mashraba Location'],
    ARRAY['يسع حتى 3 أفراد', '2 سرير مريح + كنبة أمريكي', 'تكييف هواء سبليت', 'حمام خاص وسخان مياه', 'مطبخ مجهز متكامل', 'إنترنت واي فاي سريع ومجاني', 'موقع مميز في قلب المشربة'],
    TRUE
) ON CONFLICT (code) DO NOTHING;

-- Seed Mashraba Chalet with Pool (chalet-mashraba)
INSERT INTO public.apartments (
    title, title_ar, code, location, location_ar, badge, badge_ar,
    price_usd, price_egp, monthly_usd, monthly_egp, max_guests,
    description, description_ar, images, amenities, amenities_ar, is_available
) VALUES (
    'Mashraba Chalet with Pool (1–4 Guests)',
    'شاليه مشربه بحمام سباحة (من 1 إلى 4 أفراد)',
    'chalet-mashraba',
    'Dahab - Mashraba',
    'دهب - المشربة',
    'CHALET & SWIMMING POOL',
    'شاليه بحمام سباحة',
    40, 2000, 1200, 60000, 4,
    'Poolside chalet in prime Mashraba, Dahab for 1 to 4 guests. Features air conditioning, private bathroom with shower & water heater, LCD TV, refrigerator, and direct swimming pool access. Rates: 1–2 guests: 2,000 EGP | 3 guests: 2,500 EGP | 4 guests: 3,000 EGP per night.',
    'شاليه مميز في المشربة بدهب بإطلالة مباشرة على حمام السباحة (يسع من فرد حتى 4 أفراد). مجهز بتكييف هواء، حمام خاص بشاور وسخان مياه، شاشة LCD، تلاجة، وحمام سباحة. الأسعار: فرد–فردين 2,000 جم | 3 أفراد 2,500 جم | 4 أفراد 3,000 جم / ليلة.',
    ARRAY[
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
    ARRAY['Swimming Pool Access', 'Up to 4 Guests', 'Air Conditioning', 'Private Bathroom / Shower / Water Heater', 'LCD TV', 'Refrigerator', 'Prime Mashraba Location'],
    ARRAY['حمام سباحة', 'يسع من فرد حتى 4 أفراد', 'تكييف هواء', 'حمام خاص / شاور / سخان', 'شاشة LCD', 'تلاجة', 'موقع مميز في المشربة'],
    TRUE
) ON CONFLICT (code) DO NOTHING;

-- Seed Mashraba 1-2BR Chalet (chalet-mashraba-2br)
INSERT INTO public.apartments (
    title, title_ar, code, location, location_ar, badge, badge_ar,
    price_usd, price_egp, monthly_usd, monthly_egp, max_guests,
    description, description_ar, images, amenities, amenities_ar, is_available
) VALUES (
    'Mashraba 1–2BR Chalet (1–4 Guests)',
    'شاليه مشربه — غرفة أو غرفتين منفصلتين (1–4 أفراد)',
    'chalet-mashraba-2br',
    'Dahab - Mashraba',
    'دهب - المشربة',
    '1–2 BEDROOM CHALET',
    'شاليه غرفة / غرفتين',
    40, 2000, 1200, 60000, 4,
    'Warm boho-styled chalet in Mashraba, Dahab available as 1 Bedroom (1–2 guests: 2,000 EGP) or 2 Separate Bedrooms (3–4 guests: 3,000 EGP). New Year rates (27/12–1/1): 1BR 2,500 EGP | 2BR 3,500 EGP. Equipped with A/C, bathroom/shower/water heater, LCD TV, full kitchen & Wi-Fi.',
    'شاليه دافئ بتصميم بوهيمي أنيق في المشربة بدهب متاح بنظام غرفة واحدة (فرد أو اثنين: 2,000 جم) أو غرفتين منفصلتين (3 أو 4 أفراد: 3,000 جم). أسعار رأس السنة (27/12 – 1/1): غرفة 2,500 جم | غرفتين 3,500 جم. مجهز بتكييف، حمام/شاور/سخان، LCD، مطبخ وواي فاي.',
    ARRAY[
        '/images/chalet-mashraba-2br-1.jpg',
        '/images/chalet-mashraba-2br-2.jpg',
        '/images/chalet-mashraba-2br-8.jpg',
        '/images/chalet-mashraba-2br-3.jpg',
        '/images/chalet-mashraba-2br-4.jpg',
        '/images/chalet-mashraba-2br-5.jpg',
        '/images/chalet-mashraba-2br-6.jpg',
        '/images/chalet-mashraba-2br-7.jpg'
    ],
    ARRAY['1 or 2 Separate Bedrooms', 'Up to 4 Guests', 'Air Conditioning', 'Private Bathroom / Shower / Water Heater', 'LCD TV', 'Equipped Kitchen', 'High-Speed Wi-Fi', 'Prime Mashraba Location'],
    ARRAY['غرفة أو غرفتين منفصلتين', 'يسع من فرد حتى 4 أفراد', 'تكييف هواء', 'حمام / شاور / سخان', 'شاشة LCD', 'مطبخ مجهز', 'واي فاي سريع', 'موقع مميز في المشربة'],
    TRUE
) ON CONFLICT (code) DO NOTHING;

-- Seed Mashraba Honeymoon & Family Chalet (chalet-mashraba-honeymoon)
INSERT INTO public.apartments (
    title, title_ar, code, location, location_ar, badge, badge_ar,
    price_usd, price_egp, monthly_usd, monthly_egp, max_guests,
    description, description_ar, images, amenities, amenities_ar, is_available
) VALUES (
    'Mashraba Honeymoon & Family Chalet (1–4 Guests)',
    'شاليه مشربة لشهر العسل والعائلات (من 1 إلى 4 أفراد)',
    'chalet-mashraba-honeymoon',
    'Dahab - Mashraba',
    'دهب - المشربة',
    'LONG-TERM RENTAL',
    'إيجار شهري',
    400, 20000, 400, 20000, 4,
    'Your perfect long-term Dahab escape in Mashraba for honeymoon couples or family stays. Features an elegant bedroom with two comfortable beds (King & Medium), cozy living room with stylish sofa, fully equipped kitchen, large refrigerator, washing machine, private bathroom with shower & heated water, A/C, and Wi-Fi. 20,000 EGP ($400) / month.',
    'شاليه مميز للإيجار الشهري لشهر العسل والعائلات في قلب مشربة – دهب. يضم غرفة نوم مميزة بسريرين (سرير كينج وسرير متوسط)، صالة واسعة بكنبة مريحة، ديكور أنيق، مطبخ مجهز، تلاجة كبيرة، غسالة ملابس، حمام خاص وشاور وسخان، تكييف وواي فاي. 20,000 جم ($400) / شهر.',
    ARRAY[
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
    ARRAY['King & Medium Size Beds', 'Cozy Living Room with Stylish Sofa', 'Fully Equipped Kitchen & Large Refrigerator', 'Washing Machine', 'Private Bathroom, Shower & Heated Water', 'Air Conditioning', 'Wi-Fi Connection', 'Prime Mashraba Location'],
    ARRAY['غرفة نوم بسريرين (كينج + متوسط)', 'صالة واسعة بكنبة مريحة وديكور أنيق', 'مطبخ مجهز وتلاجة كبيرة', 'غسالة ملابس', 'حمام خاص وشاور وسخان', 'تكييف هواء', 'واي فاي سريع', 'موقع مميز في قلب مشربة – دهب'],
    TRUE
) ON CONFLICT (code) DO NOTHING;

-- Seed Fanar Long-Term Rental (fanar-long-term)
INSERT INTO public.apartments (
    title, title_ar, code, location, location_ar, badge, badge_ar,
    price_usd, price_egp, monthly_usd, monthly_egp, max_guests,
    description, description_ar, images, amenities, amenities_ar, is_available
) VALUES (
    'Long-Term Rental in Dahab – Fanar (1BR)',
    'شقة إيجار شهري في دهب – الفنار (غرفة نوم واحدة)',
    'fanar-long-term',
    'Fanar – Dahab',
    'الفنار – دهب',
    'LONG-TERM RENTAL',
    'إيجار شهري',
    400, 20000, 400, 20000, 2,
    'Enjoy comfortable living in one of Dahab’s best locations in Fanar – Dahab. Only 3 minutes walking distance to the beach, close to Eel Garden, 1 Bedroom with Air Conditioning, Bathroom & Shower, Hot Water, Wi-Fi, LCD TV, Refrigerator, Kitchen, and Washing Machine. 20,000 EGP / month.',
    'استمتع بإقامة مريحة في واحدة من أفضل مناطق دهب في الفنار – دهب. على بُعد 3 دقائق مشياً من الشاطئ وبالقرب من إيل جاردن (Eel Garden). تضم غرفة نوم واحدة، تكييف هواء، حمام وشاور وسخان مياه، واي فاي، شاشة LCD، تلاجة، مطبخ، وغسالة ملابس. 20,000 جم / شهر.',
    ARRAY[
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
    ARRAY['3 Minutes Walk to Beach', 'Close to Eel Garden', '1 Bedroom', 'Air Conditioning', 'Bathroom & Shower', 'Hot Water', 'Wi-Fi', 'LCD TV', 'Refrigerator', 'Kitchen', 'Washing Machine'],
    ARRAY['3 دقائق مشياً للشاطئ', 'بالقرب من إيل جاردن (Eel Garden)', 'غرفة نوم واحدة', 'تكييف هواء', 'حمام وشاور', 'سخان مياه', 'واي فاي', 'شاشة LCD', 'تلاجة', 'مطبخ', 'غسالة ملابس'],
    TRUE
) ON CONFLICT (code) DO NOTHING;

-- Seed The Masterpiece | Eel Garden, Dahab (masterpiece-eel-garden)
INSERT INTO public.apartments (
    title, title_ar, code, location, location_ar, badge, badge_ar,
    price_usd, price_egp, monthly_usd, monthly_egp, max_guests,
    description, description_ar, images, amenities, amenities_ar, is_available
) VALUES (
    'The Masterpiece | Eel Garden, Dahab (2BR Sea & Mountain View)',
    'تحفتنا في دهب | Eel Garden (غرفتين نوم وإطلالة بانورامية على البحر والجبال)',
    'masterpiece-eel-garden',
    'Dahab - Eel Garden',
    'دهب - إيل جاردن (Eel Garden)',
    '2BR SEA & MOUNTAIN VIEW',
    'غرفتين بإطلالة بحر وجبل',
    58, 3150, 1300, 65000, 5,
    'A panoramic Red Sea & mountain escape in Eel Garden, Dahab. Accommodates up to 5 guests across 2 comfortable bedrooms (1 King-size bed + 2 medium-size beds) with 2 private terraces overlooking the sea and mountains, A/C, fans, private bathroom with heated water, hair dryer, equipped kitchen, mini bar, comfortable sofa, LCD TV, and Wi-Fi.',
    'إقامة استثنائية بإطلالة بانورامية على البحر الأحمر والجبال في إيل جاردن (Eel Garden) بدهب. تستوعب حتى 5 أفراد في غرفتين نوم (سرير King Size + 2 سرير متوسط)، مع 2 تراس خاص بإطلالة ساحرة، تكييف هواء، مراوح، حمام خاص بمياه ساخنة ومجفف شعر، مطبخ مجهز بالكامل، ميني بار، كنبة مريحة، شاشة LCD وإنترنت Wi-Fi.',
    ARRAY[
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
    ARRAY['Up to 5 Guests', '2 Bedrooms (1 King + 2 Medium Beds)', '2 Private Terraces (Sea & Mountain Views)', 'Air Conditioning & Fans', 'Private Bathroom with Heated Water & Hair Dryer', 'Equipped Kitchen & Mini Bar', 'Comfortable Sofa & LCD TV', 'Wi-Fi Internet', 'Prime Eel Garden Location'],
    ARRAY['تستوعب حتى 5 أفراد', 'غرفتين نوم (سرير King + 2 سرير متوسط)', '2 تراس بإطلالة بانورامية على البحر والجبال', 'تكييف هواء ومراوح', 'حمام خاص بمياه ساخنة ومجفف شعر', 'مطبخ مجهز بالكامل وميني بار', 'كنبة مريحة وشاشة LCD', 'إنترنت Wi-Fi', 'موقع مميز في Eel Garden، دهب'],
    TRUE
) ON CONFLICT (code) DO NOTHING;

-- Seed Eel Garden Sea View Studio with Swing (eel-garden-swing)
INSERT INTO public.apartments (
    title, title_ar, code, location, location_ar, badge, badge_ar,
    price_usd, price_egp, monthly_usd, monthly_egp, max_guests,
    description, description_ar, images, amenities, amenities_ar, is_available
) VALUES (
    'Eel Garden Sea View Studio with Swing – Dahab (2BR)',
    'استوديو إيل جاردن بإطلالة بحرية ومرجيحة – دهب (غرفتين نوم)',
    'eel-garden-swing',
    'Dahab - Eel Garden',
    'دهب - إيل جاردن (Eel Garden)',
    '2BR SEA VIEW & SWING',
    'غرفتين بإطلالة بحر ومرجيحة',
    50, 2700, 1100, 55000, 5,
    'Special sea-view studio in Eel Garden, Dahab featuring its own hanging swing! Accommodates up to 5 guests across 2 bedrooms (1 King-size bed + 2 medium-sized beds), A/C, private bathroom with shower & heated water, comfortable sofa, Wi-Fi, English-style dining table, and equipped kitchen with mini bar.',
    'استوديو مميز في إيل جاردن بدهب قريب من البحر مع مرجيحة معلّقة للاسترخاء! يستوعب حتى 5 أفراد في غرفتين نوم (سرير كبير King Size + سريرين متوسطين)، تكييف، حمام خاص بدش ومياه ساخنة، كنبة مريحة، واي فاي، ترابيزة سفرة، ومطبخ مجهز وميني بار.',
    ARRAY[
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
    ARRAY['Sea View & Hanging Swing', 'Up to 5 Guests', '2 Bedrooms (1 King + 2 Medium Beds)', 'Air Conditioning', 'Private Bathroom with Shower & Heated Water', 'Comfortable Sofa & Swing', 'English-Style Dining Table', 'Equipped Kitchen & Mini Bar', 'Wi-Fi Internet'],
    ARRAY['إطلالة بحرية ومرجيحة معلّقة', 'يستوعب حتى 5 أفراد', 'غرفتين نوم (سرير King + سريرين متوسطين)', 'تكييف هواء', 'حمام خاص بدش ومياه ساخنة', 'كنبة مريحة ومرجيحة للاسترخاء', 'ترابيزة سفرة بتصميم أنيق', 'مطبخ مجهز وميني بار', 'إنترنت واي فاي'],
    TRUE
) ON CONFLICT (code) DO NOTHING;

-- Seed Eel Garden Sea & Mountain View Studio (eel-garden-views)
INSERT INTO public.apartments (
    title, title_ar, code, location, location_ar, badge, badge_ar,
    price_usd, price_egp, monthly_usd, monthly_egp, max_guests,
    description, description_ar, images, amenities, amenities_ar, is_available
) VALUES (
    'Eel Garden Sea & Mountain View Studio – Dahab (2BR)',
    'استوديو إيل جاردن بإطلالة بحر وجبل – دهب (غرفتين نوم)',
    'eel-garden-views',
    'Dahab - Eel Garden',
    'دهب - إيل جاردن (Eel Garden)',
    '2BR SEA & MOUNTAIN VIEWS',
    'غرفتين بإطلالة بحر وجبل',
    50, 2700, 1100, 55000, 5,
    'Stylish and comfortable 2-bedroom studio in Eel Garden, Dahab featuring fabulous sea and mountain views from its windows! Accommodates up to 5 guests (1 King-size bed + 2 medium-sized beds), A/C, private bathroom with shower & heated water, comfortable sofa, Wi-Fi, English-style dining table, and equipped kitchen with mini bar.',
    'استوديو أنيق ومريح في إيل جاردن بدهب بإطلالة رائعة على البحر والجبال من الشبابيك! يستوعب حتى 5 أفراد في غرفتين نوم (سرير كبير King Size + سريرين متوسطين)، تكييف، حمام خاص بدش ومياه ساخنة، كنبة مريحة، واي فاي، ترابيزة سفرة بتصميم إنجليزي، ومطبخ مجهز وميني بار.',
    ARRAY[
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
    ARRAY['Sea & Mountain Window Views', 'Up to 5 Guests', '2 Bedrooms (1 King + 2 Medium Beds)', 'Air Conditioning', 'Private Bathroom with Shower & Heated Water', 'Comfortable Sofa', 'English-Style Kitchen Dining Table', 'Equipped Kitchen & Mini Bar', 'Wi-Fi Internet'],
    ARRAY['إطلالة رائعة على البحر والجبال', 'يستوعب حتى 5 أفراد', 'غرفتين نوم (سرير King + سريرين متوسطين)', 'تكييف هواء', 'حمام خاص بدش ومياه ساخنة', 'كنبة مريحة', 'ترابيزة سفرة بتصميم إنجليزي', 'مطبخ مجهز وميني بار', 'إنترنت واي فاي'],
    TRUE
) ON CONFLICT (code) DO NOTHING;

-- ==========================================================
-- 2. جدول حجوزات الشقق والإقامة (Apartment Bookings)
-- ==========================================================
CREATE TABLE IF NOT EXISTS public.apartment_bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    apartment_name VARCHAR(255) NOT NULL,
    apartment_code VARCHAR(100) DEFAULT 'Studio 1',
    customer_name VARCHAR(255),
    customer_phone VARCHAR(50),
    customer_email VARCHAR(255),
    nationality VARCHAR(50) DEFAULT 'egyptian',        -- 'egyptian' | 'foreign'
    check_in_date DATE,
    check_out_date DATE,
    nights_count INT DEFAULT 1,
    guests_count INT DEFAULT 2,
    children_count INT DEFAULT 0,
    stay_type VARCHAR(20) DEFAULT 'daily',             -- 'daily' | 'monthly'
    transportation_station VARCHAR(255),               -- 'Abdel Moneim Riad' | 'UAE Embassy' | 'Rehab' | 'Madinaty' | 'none'
    payment_method VARCHAR(50) DEFAULT 'wallet',       -- 'wallet' | 'instapay' | 'card'
    estimated_total_usd NUMERIC(10, 2),
    estimated_total_egp NUMERIC(10, 2),
    status VARCHAR(50) DEFAULT 'pending',              -- 'pending' | 'confirmed' | 'cancelled'
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.apartment_bookings ADD COLUMN IF NOT EXISTS nationality VARCHAR(50) DEFAULT 'egyptian';
ALTER TABLE public.apartment_bookings ADD COLUMN IF NOT EXISTS children_count INT DEFAULT 0;
ALTER TABLE public.apartment_bookings ADD COLUMN IF NOT EXISTS transportation_station VARCHAR(255);
ALTER TABLE public.apartment_bookings ADD COLUMN IF NOT EXISTS payment_method VARCHAR(50) DEFAULT 'wallet';
ALTER TABLE public.apartment_bookings ADD COLUMN IF NOT EXISTS paytabs_tran_ref VARCHAR(100);
ALTER TABLE public.apartment_bookings ADD COLUMN IF NOT EXISTS payment_status VARCHAR(50) DEFAULT 'unpaid';
ALTER TABLE public.apartment_bookings ADD COLUMN IF NOT EXISTS paid_amount NUMERIC(10, 2);
ALTER TABLE public.apartment_bookings ADD COLUMN IF NOT EXISTS paid_currency VARCHAR(10);

-- ==========================================================
-- 3. جدول حجوزات رحلات السفاري والديزرت (Safari Bookings)
-- ==========================================================
CREATE TABLE IF NOT EXISTS public.safari_bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tour_name VARCHAR(255) NOT NULL,
    tour_id VARCHAR(100) NOT NULL,
    preferred_camp VARCHAR(100),
    customer_name VARCHAR(255),
    customer_phone VARCHAR(50),
    customer_email VARCHAR(255),
    nationality VARCHAR(50) DEFAULT 'egyptian',
    tour_date DATE,
    travelers_count INT DEFAULT 2,
    children_count INT DEFAULT 0,
    transportation_station VARCHAR(255),
    payment_method VARCHAR(50) DEFAULT 'wallet',
    duration VARCHAR(50),
    estimated_price_usd NUMERIC(10, 2),
    estimated_price_egp NUMERIC(10, 2),
    status VARCHAR(50) DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.safari_bookings ADD COLUMN IF NOT EXISTS nationality VARCHAR(50) DEFAULT 'egyptian';
ALTER TABLE public.safari_bookings ADD COLUMN IF NOT EXISTS children_count INT DEFAULT 0;
ALTER TABLE public.safari_bookings ADD COLUMN IF NOT EXISTS transportation_station VARCHAR(255);
ALTER TABLE public.safari_bookings ADD COLUMN IF NOT EXISTS payment_method VARCHAR(50) DEFAULT 'wallet';
ALTER TABLE public.safari_bookings ADD COLUMN IF NOT EXISTS paytabs_tran_ref VARCHAR(100);
ALTER TABLE public.safari_bookings ADD COLUMN IF NOT EXISTS payment_status VARCHAR(50) DEFAULT 'unpaid';
ALTER TABLE public.safari_bookings ADD COLUMN IF NOT EXISTS paid_amount NUMERIC(10, 2);
ALTER TABLE public.safari_bookings ADD COLUMN IF NOT EXISTS paid_currency VARCHAR(10);

-- ==========================================================
-- 4. جدول حجوزات الباصات والانتقالات (Transfer Bookings)
-- ==========================================================
CREATE TABLE IF NOT EXISTS public.transfer_bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    service_type VARCHAR(50) DEFAULT 'hiace_bus',
    pickup_location VARCHAR(255) NOT NULL,
    dropoff_location VARCHAR(255) NOT NULL,
    cairo_station VARCHAR(255),
    travel_date DATE,
    passengers_count INT DEFAULT 1,
    children_count INT DEFAULT 0,
    nationality VARCHAR(50) DEFAULT 'egyptian',
    customer_name VARCHAR(255),
    customer_phone VARCHAR(50),
    payment_method VARCHAR(50) DEFAULT 'wallet',
    status VARCHAR(50) DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.transfer_bookings ADD COLUMN IF NOT EXISTS cairo_station VARCHAR(255);
ALTER TABLE public.transfer_bookings ADD COLUMN IF NOT EXISTS children_count INT DEFAULT 0;
ALTER TABLE public.transfer_bookings ADD COLUMN IF NOT EXISTS nationality VARCHAR(50) DEFAULT 'egyptian';
ALTER TABLE public.transfer_bookings ADD COLUMN IF NOT EXISTS payment_method VARCHAR(50) DEFAULT 'wallet';
ALTER TABLE public.transfer_bookings ADD COLUMN IF NOT EXISTS paytabs_tran_ref VARCHAR(100);
ALTER TABLE public.transfer_bookings ADD COLUMN IF NOT EXISTS payment_status VARCHAR(50) DEFAULT 'unpaid';
ALTER TABLE public.transfer_bookings ADD COLUMN IF NOT EXISTS paid_amount NUMERIC(10, 2);
ALTER TABLE public.transfer_bookings ADD COLUMN IF NOT EXISTS paid_currency VARCHAR(10);

-- ==========================================================
-- 5. جدول المشتركين في النشرة البريدية (Newsletter Subscribers)
-- ==========================================================
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    source VARCHAR(50) DEFAULT 'website_footer',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==========================================================
-- 6. الصلاحيات الكاملة وضمان ظهور الحجوزات في لوحة التحكم
-- ==========================================================
-- الحل المباشر والموصى به: إلغاء RLS لمنع أي تعليق للحجوزات والسماح للوحة التحكم بالقراءة والتعديل الفوري
ALTER TABLE public.apartments DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.apartment_bookings DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.safari_bookings DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.transfer_bookings DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers DISABLE ROW LEVEL SECURITY;

