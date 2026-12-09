import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const distDir = path.resolve(__dirname, '../dist')

if (!fs.existsSync(distDir)) {
  console.error('Error: dist directory does not exist. Run vite build first.')
  process.exit(1)
}

const baseHtmlPath = path.join(distDir, 'index.html')
const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8')

const routes = [
  {
    path: 'room/villa-mashraba',
    title: '3BR Luxury Villa with Private Pool (Mashraba) — Sinai Booking | فيلا المشربة بحمام سباحة دهب',
    description: 'Exclusive 3-bedroom luxury villa in Mashraba, Dahab with private swimming pool, 3 AC bedrooms, 2 bathrooms, shaded pergola lounge. $120 / 6,000 EGP per night. تسع حتى 6 أفراد دهب.',
    image: 'https://sinaibooking.com/images/og-villa-mashraba.jpg',
    url: 'https://sinaibooking.com/room/villa-mashraba'
  },
  {
    path: 'rooms/villa-mashraba',
    title: '3BR Luxury Villa with Private Pool (Mashraba) — Sinai Booking | فيلا المشربة بحمام سباحة دهب',
    description: 'Exclusive 3-bedroom luxury villa in Mashraba, Dahab with private swimming pool, 3 AC bedrooms, 2 bathrooms, shaded pergola lounge. $120 / 6,000 EGP per night. تسع حتى 6 أفراد دهب.',
    image: 'https://sinaibooking.com/images/og-villa-mashraba.jpg',
    url: 'https://sinaibooking.com/rooms/villa-mashraba'
  },
  {
    path: 'room/room3',
    title: '3BR Luxury Villa with Private Pool (Mashraba) — Sinai Booking | فيلا المشربة بحمام سباحة دهب',
    description: 'Exclusive 3-bedroom luxury villa in Mashraba, Dahab with private swimming pool, 3 AC bedrooms, 2 bathrooms, shaded pergola lounge. $120 / 6,000 EGP per night. تسع حتى 6 أفراد دهب.',
    image: 'https://sinaibooking.com/images/og-villa-mashraba.jpg',
    url: 'https://sinaibooking.com/room/room3'
  },
  {
    path: 'rooms/room3',
    title: '3BR Luxury Villa with Private Pool (Mashraba) — Sinai Booking | فيلا المشربة بحمام سباحة دهب',
    description: 'Exclusive 3-bedroom luxury villa in Mashraba, Dahab with private swimming pool, 3 AC bedrooms, 2 bathrooms, shaded pergola lounge. $120 / 6,000 EGP per night. تسع حتى 6 أفراد دهب.',
    image: 'https://sinaibooking.com/images/og-villa-mashraba.jpg',
    url: 'https://sinaibooking.com/rooms/room3'
  },
  {
    path: 'room/studio-mashraba',
    title: 'Mashraba Family Studio (Up to 3 Guests) — Sinai Booking | ستوديو المشربة العائلي دهب',
    description: 'Cozy family studio in prime Mashraba, Dahab · 2 Beds + American Sofa, Split A/C, Private Bathroom with Water Heater, Kitchenette, Wi-Fi · $50 / 2,500 EGP per night. يسع حتى 3 أفراد دهب.',
    image: 'https://sinaibooking.com/images/og-studio-mashraba.jpg',
    url: 'https://sinaibooking.com/room/studio-mashraba'
  },
  {
    path: 'rooms/studio-mashraba',
    title: 'Mashraba Family Studio (Up to 3 Guests) — Sinai Booking | ستوديو المشربة العائلي دهب',
    description: 'Cozy family studio in prime Mashraba, Dahab · 2 Beds + American Sofa, Split A/C, Private Bathroom with Water Heater, Kitchenette, Wi-Fi · $50 / 2,500 EGP per night. يسع حتى 3 أفراد دهب.',
    image: 'https://sinaibooking.com/images/og-studio-mashraba.jpg',
    url: 'https://sinaibooking.com/rooms/studio-mashraba'
  },
  {
    path: 'room/room4',
    title: 'Mashraba Family Studio (Up to 3 Guests) — Sinai Booking | ستوديو المشربة العائلي دهب',
    description: 'Cozy family studio in prime Mashraba, Dahab · 2 Beds + American Sofa, Split A/C, Private Bathroom with Water Heater, Kitchenette, Wi-Fi · $50 / 2,500 EGP per night. يسع حتى 3 أفراد دهب.',
    image: 'https://sinaibooking.com/images/og-studio-mashraba.jpg',
    url: 'https://sinaibooking.com/room/room4'
  },
  {
    path: 'rooms/room4',
    title: 'Mashraba Family Studio (Up to 3 Guests) — Sinai Booking | ستوديو المشربة العائلي دهب',
    description: 'Cozy family studio in prime Mashraba, Dahab · 2 Beds + American Sofa, Split A/C, Private Bathroom with Water Heater, Kitchenette, Wi-Fi · $50 / 2,500 EGP per night. يسع حتى 3 أفراد دهب.',
    image: 'https://sinaibooking.com/images/og-studio-mashraba.jpg',
    url: 'https://sinaibooking.com/rooms/room4'
  },
  {
    path: 'room/studio-4',
    title: 'Mashraba Family Studio (Up to 3 Guests) — Sinai Booking | ستوديو المشربة العائلي دهب',
    description: 'Cozy family studio in prime Mashraba, Dahab · 2 Beds + American Sofa, Split A/C, Private Bathroom with Water Heater, Kitchenette, Wi-Fi · $50 / 2,500 EGP per night. يسع حتى 3 أفراد دهب.',
    image: 'https://sinaibooking.com/images/og-studio-mashraba.jpg',
    url: 'https://sinaibooking.com/room/studio-4'
  },
  {
    path: 'rooms/studio-4',
    title: 'Mashraba Family Studio (Up to 3 Guests) — Sinai Booking | ستوديو المشربة العائلي دهب',
    description: 'Cozy family studio in prime Mashraba, Dahab · 2 Beds + American Sofa, Split A/C, Private Bathroom with Water Heater, Kitchenette, Wi-Fi · $50 / 2,500 EGP per night. يسع حتى 3 أفراد دهب.',
    image: 'https://sinaibooking.com/images/og-studio-mashraba.jpg',
    url: 'https://sinaibooking.com/rooms/studio-4'
  },
  {
    path: 'room/studio-1',
    title: 'Mashraba duplex (Studio 1) — Sinai Booking | دوبلكس المشربة دهب',
    description: 'Comfortable duplex loft, sea view, AC and private bathroom · Dahab, South Sinai. $40 / 2,000 EGP per night. استوديو دوبلكس المشربة دهب.',
    image: 'https://sinaibooking.com/images/og-studio-1.jpg',
    url: 'https://sinaibooking.com/room/studio-1'
  },
  {
    path: 'rooms/studio-1',
    title: 'Mashraba duplex (Studio 1) — Sinai Booking | دوبلكس المشربة دهب',
    description: 'Comfortable duplex loft, sea view, AC and private bathroom · Dahab, South Sinai. $40 / 2,000 EGP per night. استوديو دوبلكس المشربة دهب.',
    image: 'https://sinaibooking.com/images/og-studio-1.jpg',
    url: 'https://sinaibooking.com/rooms/studio-1'
  },
  {
    path: 'room/chalet-mashraba',
    title: 'Mashraba Chalet with Pool (1–4 Guests) — Sinai Booking | شاليه مشربه بحمام سباحة دهب',
    description: 'Poolside chalet in Mashraba, Dahab · A/C, Private Bathroom/Shower/Heater, LCD TV, Refrigerator & Swimming Pool · 1–2 guests: 2,000 EGP | 3 guests: 2,500 EGP | 4 guests: 3,000 EGP.',
    image: 'https://sinaibooking.com/images/og-chalet-mashraba.jpg',
    url: 'https://sinaibooking.com/room/chalet-mashraba'
  },
  {
    path: 'rooms/chalet-mashraba',
    title: 'Mashraba Chalet with Pool (1–4 Guests) — Sinai Booking | شاليه مشربه بحمام سباحة دهب',
    description: 'Poolside chalet in Mashraba, Dahab · A/C, Private Bathroom/Shower/Heater, LCD TV, Refrigerator & Swimming Pool · 1–2 guests: 2,000 EGP | 3 guests: 2,500 EGP | 4 guests: 3,000 EGP.',
    image: 'https://sinaibooking.com/images/og-chalet-mashraba.jpg',
    url: 'https://sinaibooking.com/rooms/chalet-mashraba'
  },
  {
    path: 'room/chalet',
    title: 'Mashraba Chalet with Pool (1–4 Guests) — Sinai Booking | شاليه مشربه بحمام سباحة دهب',
    description: 'Poolside chalet in Mashraba, Dahab · A/C, Private Bathroom/Shower/Heater, LCD TV, Refrigerator & Swimming Pool · 1–2 guests: 2,000 EGP | 3 guests: 2,500 EGP | 4 guests: 3,000 EGP.',
    image: 'https://sinaibooking.com/images/og-chalet-mashraba.jpg',
    url: 'https://sinaibooking.com/room/chalet'
  },
  {
    path: 'rooms/chalet',
    title: 'Mashraba Chalet with Pool (1–4 Guests) — Sinai Booking | شاليه مشربه بحمام سباحة دهب',
    description: 'Poolside chalet in Mashraba, Dahab · A/C, Private Bathroom/Shower/Heater, LCD TV, Refrigerator & Swimming Pool · 1–2 guests: 2,000 EGP | 3 guests: 2,500 EGP | 4 guests: 3,000 EGP.',
    image: 'https://sinaibooking.com/images/og-chalet-mashraba.jpg',
    url: 'https://sinaibooking.com/rooms/chalet'
  },
  {
    path: 'room/room5',
    title: 'Mashraba Chalet with Pool (1–4 Guests) — Sinai Booking | شاليه مشربه بحمام سباحة دهب',
    description: 'Poolside chalet in Mashraba, Dahab · A/C, Private Bathroom/Shower/Heater, LCD TV, Refrigerator & Swimming Pool · 1–2 guests: 2,000 EGP | 3 guests: 2,500 EGP | 4 guests: 3,000 EGP.',
    image: 'https://sinaibooking.com/images/og-chalet-mashraba.jpg',
    url: 'https://sinaibooking.com/room/room5'
  },
  {
    path: 'rooms/room5',
    title: 'Mashraba Chalet with Pool (1–4 Guests) — Sinai Booking | شاليه مشربه بحمام سباحة دهب',
    description: 'Poolside chalet in Mashraba, Dahab · A/C, Private Bathroom/Shower/Heater, LCD TV, Refrigerator & Swimming Pool · 1–2 guests: 2,000 EGP | 3 guests: 2,500 EGP | 4 guests: 3,000 EGP.',
    image: 'https://sinaibooking.com/images/og-chalet-mashraba.jpg',
    url: 'https://sinaibooking.com/rooms/room5'
  },
  {
    path: 'room/chalet-mashraba-2br',
    title: 'Mashraba 1–2BR Chalet (1–4 Guests) — Sinai Booking | شاليه مشربه غرفة أو غرفتين دهب',
    description: 'Warm boho chalet in Mashraba, Dahab · 1BR (1–2 guests: 2,000 EGP) or 2 Separate BR (3–4 guests: 3,000 EGP) · A/C, Bath/Shower/Heater, LCD TV, Kitchen & Wi-Fi.',
    image: 'https://sinaibooking.com/images/og-chalet-mashraba-2br.jpg',
    url: 'https://sinaibooking.com/room/chalet-mashraba-2br'
  },
  {
    path: 'rooms/chalet-mashraba-2br',
    title: 'Mashraba 1–2BR Chalet (1–4 Guests) — Sinai Booking | شاليه مشربه غرفة أو غرفتين دهب',
    description: 'Warm boho chalet in Mashraba, Dahab · 1BR (1–2 guests: 2,000 EGP) or 2 Separate BR (3–4 guests: 3,000 EGP) · A/C, Bath/Shower/Heater, LCD TV, Kitchen & Wi-Fi.',
    image: 'https://sinaibooking.com/images/og-chalet-mashraba-2br.jpg',
    url: 'https://sinaibooking.com/rooms/chalet-mashraba-2br'
  },
  {
    path: 'room/room6',
    title: 'Mashraba 1–2BR Chalet (1–4 Guests) — Sinai Booking | شاليه مشربه غرفة أو غرفتين دهب',
    description: 'Warm boho chalet in Mashraba, Dahab · 1BR (1–2 guests: 2,000 EGP) or 2 Separate BR (3–4 guests: 3,000 EGP) · A/C, Bath/Shower/Heater, LCD TV, Kitchen & Wi-Fi.',
    image: 'https://sinaibooking.com/images/og-chalet-mashraba-2br.jpg',
    url: 'https://sinaibooking.com/room/room6'
  },
  {
    path: 'rooms/room6',
    title: 'Mashraba 1–2BR Chalet (1–4 Guests) — Sinai Booking | شاليه مشربه غرفة أو غرفتين دهب',
    description: 'Warm boho chalet in Mashraba, Dahab · 1BR (1–2 guests: 2,000 EGP) or 2 Separate BR (3–4 guests: 3,000 EGP) · A/C, Bath/Shower/Heater, LCD TV, Kitchen & Wi-Fi.',
    image: 'https://sinaibooking.com/images/og-chalet-mashraba-2br.jpg',
    url: 'https://sinaibooking.com/rooms/room6'
  },
  {
    path: 'room/chalet-mashraba-honeymoon',
    title: 'Mashraba Honeymoon & Family Chalet (Long-Term Rental) — Sinai Booking | شاليه مشربة إيجار شهري',
    description: 'Long-term rental in Mashraba, Dahab · King & Medium beds, Cozy living room, Kitchen, Large Fridge, Washer, A/C & Wi-Fi · 20,000 EGP ($400) / month.',
    image: 'https://sinaibooking.com/images/og-chalet-honeymoon.jpg',
    url: 'https://sinaibooking.com/room/chalet-mashraba-honeymoon'
  },
  {
    path: 'rooms/chalet-mashraba-honeymoon',
    title: 'Mashraba Honeymoon & Family Chalet (Long-Term Rental) — Sinai Booking | شاليه مشربة إيجار شهري',
    description: 'Long-term rental in Mashraba, Dahab · King & Medium beds, Cozy living room, Kitchen, Large Fridge, Washer, A/C & Wi-Fi · 20,000 EGP ($400) / month.',
    image: 'https://sinaibooking.com/images/og-chalet-honeymoon.jpg',
    url: 'https://sinaibooking.com/rooms/chalet-mashraba-honeymoon'
  },
  {
    path: 'room/honeymoon',
    title: 'Mashraba Honeymoon & Family Chalet (Long-Term Rental) — Sinai Booking | شاليه مشربة إيجار شهري',
    description: 'Long-term rental in Mashraba, Dahab · King & Medium beds, Cozy living room, Kitchen, Large Fridge, Washer, A/C & Wi-Fi · 20,000 EGP ($400) / month.',
    image: 'https://sinaibooking.com/images/og-chalet-honeymoon.jpg',
    url: 'https://sinaibooking.com/room/honeymoon'
  },
  {
    path: 'rooms/honeymoon',
    title: 'Mashraba Honeymoon & Family Chalet (Long-Term Rental) — Sinai Booking | شاليه مشربة إيجار شهري',
    description: 'Long-term rental in Mashraba, Dahab · King & Medium beds, Cozy living room, Kitchen, Large Fridge, Washer, A/C & Wi-Fi · 20,000 EGP ($400) / month.',
    image: 'https://sinaibooking.com/images/og-chalet-honeymoon.jpg',
    url: 'https://sinaibooking.com/rooms/honeymoon'
  },
  {
    path: 'room/room7',
    title: 'Mashraba Honeymoon & Family Chalet (Long-Term Rental) — Sinai Booking | شاليه مشربة إيجار شهري',
    description: 'Long-term rental in Mashraba, Dahab · King & Medium beds, Cozy living room, Kitchen, Large Fridge, Washer, A/C & Wi-Fi · 20,000 EGP ($400) / month.',
    image: 'https://sinaibooking.com/images/og-chalet-honeymoon.jpg',
    url: 'https://sinaibooking.com/room/room7'
  },
  {
    path: 'rooms/room7',
    title: 'Mashraba Honeymoon & Family Chalet (Long-Term Rental) — Sinai Booking | شاليه مشربة إيجار شهري',
    description: 'Long-term rental in Mashraba, Dahab · King & Medium beds, Cozy living room, Kitchen, Large Fridge, Washer, A/C & Wi-Fi · 20,000 EGP ($400) / month.',
    image: 'https://sinaibooking.com/images/og-chalet-honeymoon.jpg',
    url: 'https://sinaibooking.com/rooms/room7'
  },
  {
    path: 'room/studio-2',
    title: '2BR Boho Stone House & Private Roof — Sinai Booking | بيت واستوديو بوهو دهب',
    description: 'Authentic 2BR boho stone house & private roof between Lighthouse & Assala · 2 AC Bedrooms, Garden & Fire Pit, Mountain Roof · $60 / 3,000 EGP. حتى 5 أفراد دهب.',
    image: 'https://sinaibooking.com/images/og-studio-2.jpg',
    url: 'https://sinaibooking.com/room/studio-2'
  },
  {
    path: 'rooms/studio-2',
    title: '2BR Boho Stone House & Private Roof — Sinai Booking | بيت واستوديو بوهو دهب',
    description: 'Authentic 2BR boho stone house & private roof between Lighthouse & Assala · 2 AC Bedrooms, Garden & Fire Pit, Mountain Roof · $60 / 3,000 EGP. حتى 5 أفراد دهب.',
    image: 'https://sinaibooking.com/images/og-studio-2.jpg',
    url: 'https://sinaibooking.com/rooms/studio-2'
  },
  {
    path: 'dahab-accommodation',
    title: 'Dahab Stays & Retreats — Sinai Booking | إقامة دهب',
    description: 'Explore boutique duplex lofts, private stone houses and rooftop retreats in Dahab, South Sinai. أماكن إقامة مميزة ومريحة لروقانك في دهب.',
    image: 'https://sinaibooking.com/images/og-dahab-accommodation.jpg',
    url: 'https://sinaibooking.com/dahab-accommodation'
  },
  {
    path: 'long-term-rental',
    title: 'Long-Term Rental in Dahab — Sinai Booking | إيجار شهري في دهب',
    description: 'Long-term monthly apartments in Dahab (Fanar — 3 min walk to beach, near Eel Garden). 1BR fully equipped with A/C, Kitchen, Fridge, Washer, Wi-Fi · 20,000 EGP/month.',
    image: 'https://sinaibooking.com/images/og-long-term-rental.jpg',
    url: 'https://sinaibooking.com/long-term-rental'
  },
  {
    path: 'room/fanar-long-term',
    title: 'Long-Term Rental in Dahab – Fanar (1BR) — Sinai Booking | إيجار شهري دهب الفنار',
    description: 'Fanar – Dahab · 3 min walk to beach, close to Eel Garden · 1BR, A/C, Bathroom/Shower, Hot Water, Wi-Fi, LCD TV, Fridge, Kitchen, Washing Machine · 20,000 EGP / month.',
    image: 'https://sinaibooking.com/images/og-long-term-rental.jpg',
    url: 'https://sinaibooking.com/room/fanar-long-term'
  },
  {
    path: 'rooms/fanar-long-term',
    title: 'Long-Term Rental in Dahab – Fanar (1BR) — Sinai Booking | إيجار شهري دهب الفنار',
    description: 'Fanar – Dahab · 3 min walk to beach, close to Eel Garden · 1BR, A/C, Bathroom/Shower, Hot Water, Wi-Fi, LCD TV, Fridge, Kitchen, Washing Machine · 20,000 EGP / month.',
    image: 'https://sinaibooking.com/images/og-long-term-rental.jpg',
    url: 'https://sinaibooking.com/rooms/fanar-long-term'
  },
  {
    path: 'room/masterpiece-eel-garden',
    title: 'The Masterpiece | Eel Garden, Dahab (2BR Sea & Mountain View) — Sinai Booking',
    description: 'Panoramic sea & mountain escape in Eel Garden, Dahab · 2BR (King + 2 Medium beds), up to 5 guests, 2 terraces, A/C, Kitchen, Mini Bar, Wi-Fi · $58 / 3,150 EGP per night.',
    image: 'https://sinaibooking.com/images/og-masterpiece.jpg',
    url: 'https://sinaibooking.com/room/masterpiece-eel-garden'
  },
  {
    path: 'rooms/masterpiece-eel-garden',
    title: 'The Masterpiece | Eel Garden, Dahab (2BR Sea & Mountain View) — Sinai Booking',
    description: 'Panoramic sea & mountain escape in Eel Garden, Dahab · 2BR (King + 2 Medium beds), up to 5 guests, 2 terraces, A/C, Kitchen, Mini Bar, Wi-Fi · $58 / 3,150 EGP per night.',
    image: 'https://sinaibooking.com/images/og-masterpiece.jpg',
    url: 'https://sinaibooking.com/rooms/masterpiece-eel-garden'
  },
  {
    path: 'room/masterpiece',
    title: 'The Masterpiece | Eel Garden, Dahab (2BR Sea & Mountain View) — Sinai Booking',
    description: 'Panoramic sea & mountain escape in Eel Garden, Dahab · 2BR (King + 2 Medium beds), up to 5 guests, 2 terraces, A/C, Kitchen, Mini Bar, Wi-Fi · $58 / 3,150 EGP per night.',
    image: 'https://sinaibooking.com/images/og-masterpiece.jpg',
    url: 'https://sinaibooking.com/room/masterpiece'
  },
  {
    path: 'rooms/masterpiece',
    title: 'The Masterpiece | Eel Garden, Dahab (2BR Sea & Mountain View) — Sinai Booking',
    description: 'Panoramic sea & mountain escape in Eel Garden, Dahab · 2BR (King + 2 Medium beds), up to 5 guests, 2 terraces, A/C, Kitchen, Mini Bar, Wi-Fi · $58 / 3,150 EGP per night.',
    image: 'https://sinaibooking.com/images/og-masterpiece.jpg',
    url: 'https://sinaibooking.com/rooms/masterpiece'
  },
  {
    path: 'room/eel-garden-swing',
    title: 'Eel Garden Sea View Studio with Swing – Dahab (2BR) — Sinai Booking',
    description: 'Sea-view studio in Eel Garden, Dahab with hanging swing · 2BR (King + 2 Medium beds), up to 5 guests, A/C, Heated Shower, Kitchen & Mini Bar · $50 / 2,700 EGP per night.',
    image: 'https://sinaibooking.com/images/og-eel-garden-swing.jpg',
    url: 'https://sinaibooking.com/room/eel-garden-swing'
  },
  {
    path: 'rooms/eel-garden-swing',
    title: 'Eel Garden Sea View Studio with Swing – Dahab (2BR) — Sinai Booking',
    description: 'Sea-view studio in Eel Garden, Dahab with hanging swing · 2BR (King + 2 Medium beds), up to 5 guests, A/C, Heated Shower, Kitchen & Mini Bar · $50 / 2,700 EGP per night.',
    image: 'https://sinaibooking.com/images/og-eel-garden-swing.jpg',
    url: 'https://sinaibooking.com/rooms/eel-garden-swing'
  },
  {
    path: 'room/eel-garden-views',
    title: 'Eel Garden Sea & Mountain View Studio – Dahab (2BR) — Sinai Booking',
    description: 'Stylish 2BR studio in Eel Garden, Dahab with sea & mountain views · King + 2 Medium beds, up to 5 guests, A/C, Heated Shower, Kitchen & Mini Bar · $50 / 2,700 EGP per night.',
    image: 'https://sinaibooking.com/images/og-eel-garden-views.jpg',
    url: 'https://sinaibooking.com/room/eel-garden-views'
  },
  {
    path: 'rooms/eel-garden-views',
    title: 'Eel Garden Sea & Mountain View Studio – Dahab (2BR) — Sinai Booking',
    description: 'Stylish 2BR studio in Eel Garden, Dahab with sea & mountain views · King + 2 Medium beds, up to 5 guests, A/C, Heated Shower, Kitchen & Mini Bar · $50 / 2,700 EGP per night.',
    image: 'https://sinaibooking.com/images/og-eel-garden-views.jpg',
    url: 'https://sinaibooking.com/rooms/eel-garden-views'
  },
  {
    path: 'excursions',
    title: 'Desert Jeep Safaris & Hikes from Dahab — Sinai Booking | رحلات سفاري سينا',
    description: 'Ancient rock carvings, canyon hikes, Nawamis tombs, Dragonhead Mountain and Hedoda sand dunes. رحلات جيب سفاري وهايكنج ومبيت تحت نجوم سينا.',
    image: 'https://sinaibooking.com/images/og-excursions.jpg',
    url: 'https://sinaibooking.com/excursions'
  },
  {
    path: 'transportation',
    title: 'Sinai Private Transfers & Group Travel — Sinai Booking | مواصلات وتوصيلات سينا',
    description: 'Comfortable private car transfers and Hiace group travel across Dahab, Sharm, Nuweiba, Taba and St. Catherine. توصيلات خاصة ومجموعات في جنوب سينا.',
    image: 'https://sinaibooking.com/images/og-transportation.jpg',
    url: 'https://sinaibooking.com/transportation'
  }
]

routes.forEach((route) => {
  let html = baseHtml

  // Replace Title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${route.title}</title>`)
  html = html.replace(/<meta property="og:title" content=".*?" \/>/i, `<meta property="og:title" content="${route.title}" />`)
  html = html.replace(/<meta name="twitter:title" content=".*?" \/>/i, `<meta name="twitter:title" content="${route.title}" />`)

  // Replace Description
  html = html.replace(/<meta name="description" content=".*?" \/>/i, `<meta name="description" content="${route.description}" />`)
  html = html.replace(/<meta property="og:description" content=".*?" \/>/i, `<meta property="og:description" content="${route.description}" />`)
  html = html.replace(/<meta name="twitter:description" content=".*?" \/>/i, `<meta name="twitter:description" content="${route.description}" />`)

  // Replace Image
  html = html.replace(/<meta property="og:image" content=".*?" \/>/i, `<meta property="og:image" content="${route.image}" />`)
  html = html.replace(/<meta property="og:image:secure_url" content=".*?" \/>/i, `<meta property="og:image:secure_url" content="${route.image}" />`)
  html = html.replace(/<link rel="image_src" href=".*?" \/>/i, `<link rel="image_src" href="${route.image}" />`)
  html = html.replace(/<meta name="twitter:image" content=".*?" \/>/i, `<meta name="twitter:image" content="${route.image}" />`)

  // Replace URL
  html = html.replace(/<meta property="og:url" content=".*?" \/>/i, `<meta property="og:url" content="${route.url}" />`)

  const targetDir = path.join(distDir, route.path)
  fs.mkdirSync(targetDir, { recursive: true })
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8')
  console.log(`✅ Generated route preview HTML for: ${route.path} -> ${route.image}`)
})

console.log('🎉 All social preview routes generated successfully!')
