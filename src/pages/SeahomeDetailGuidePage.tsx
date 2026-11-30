import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  Building2,
  Store,
  Warehouse,
  Car,
  MapPin,
  Hotel,
  ChevronRight,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  Calculator,
  Compass,
  Users,
  Layers,
  Maximize2,
  ChevronDown,
  ShieldCheck,
  Info,
  FileText,
  Image as ImageIcon,
} from 'lucide-react';

const HUB_CONTAINER = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';

// Japanese Layout Models & Explanations
interface LayoutDetail {
  code: string;
  name: string;
  tagline: string;
  japaneseName: string;
  sizeRange: string;
  tatamiRange: string;
  idealFor: string;
  kitchenType: string;
  averageRent: string;
  image: string; // Furnished interior photo
  floorPlanImage: string; // Floor plan blueprint diagram
  roomSummary: string; // Concise 1-line summary
  badge: string;
  summary: string;
  keyFeatures: string[];
  dimensions: {
    room: string;
    kitchenDining: string;
    bath: string;
  };
  pros: string[];
  cons: string[];
}

const APARTMENT_LAYOUTS: LayoutDetail[] = [
  {
    code: '1R',
    name: 'One Room (Studio)',
    tagline: 'All-in-one studio with integrated kitchenette',
    japaneseName: 'ワンルーム (One Room)',
    sizeRange: '13 – 20 m² (140 – 215 sq ft)',
    tatamiRange: '6 – 8 Tatami Mats (帖)',
    idealFor: 'Solo students, minimalist expats, budget-conscious singles',
    kitchenType: 'Open kitchenette within main living area (no partition wall)',
    averageRent: '¥55,000 – ¥85,000 / month',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&auto=format&fit=crop&q=80',
    floorPlanImage: '/1R.PNG',
    roomSummary: 'Single Open Studio Room (Kitchen inside main living space)',
    badge: 'Budget Friendly',
    summary:
      'In a 1R layout, there is no separating door or wall between the kitchen and the living/sleeping area. When you step in from the Genkan (entryway), the compact stove and sink are located directly inside your primary room.',
    keyFeatures: [
      'Single contiguous living & sleeping area with kitchenette included',
      'Typically features a prefabricated Unit Bath (UB: tub + shower + toilet)',
      'Lowest initial move-in costs and monthly utility fees in Japan',
      'Compact footprint ideal for central Tokyo commuter access',
    ],
    dimensions: {
      room: 'Main Room: 6 to 8 Jo (approx. 10 – 13 m²)',
      kitchenDining: 'Integrated into main room (no separate kitchen hallway)',
      bath: 'Compact Unit Bath (UB) or shower module',
    },
    pros: ['Most affordable rent in metropolitan Japan', 'Low electricity and heating costs', 'Easy to clean and maintain'],
    cons: ['Cooking aromas spread directly into sleeping space', 'Limited storage space for furniture and bulky clothes'],
  },
  {
    code: '1K',
    name: 'One Room + Separated Kitchen',
    tagline: 'Private bedroom with a dedicated kitchen hallway',
    japaneseName: '1K (ワンケー)',
    sizeRange: '18 – 28 m² (195 – 300 sq ft)',
    tatamiRange: '6 – 8 Mats Room + 2–4 Mats Kitchen',
    idealFor: 'Working professionals, university researchers, singles who cook regularly',
    kitchenType: 'Kitchen located in entrance hallway, partitioned by an interior door',
    averageRent: '¥75,000 – ¥115,000 / month',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=80',
    floorPlanImage: '/1K.PNG',
    roomSummary: '1 Bedroom + Separated Kitchen Hallway (Door partition)',
    badge: 'Most Popular for Singles',
    summary:
      'The "K" stands for Kitchen. In a 1K apartment, an interior door cleanly separates the kitchen hallway from the bedroom. This keeps cooking smells out of your clothes and bedding while providing a private sanctuary when delivery drivers or visitors arrive.',
    keyFeatures: [
      'Solid interior partition door separates cooking space from the bedroom',
      'Kitchen space usually under 4.5 tatami mats (typical corridor style)',
      'Often provides dedicated space for a full-size refrigerator and washing machine',
      'Better sound isolation and privacy than a 1R studio',
    ],
    dimensions: {
      room: 'Bedroom: 6 to 8.5 Jo (10 – 14 m²)',
      kitchenDining: 'Kitchen Corridor: 2 to 4 Jo (3 – 6.5 m²)',
      bath: 'Separate bathroom and toilet (B/T Betsu) in modern buildings',
    },
    pros: ['Cooking fumes and oil blocked by partition door', 'Private bedroom remains hidden when front door opens', 'Better acoustic insulation'],
    cons: ['Hallway kitchen space does not fit a dining table', 'Tight refrigerator niche in older structures'],
  },
  {
    code: '1DK',
    name: 'One Room + Dining Kitchen',
    tagline: 'Dedicated dining room with kitchen plus a separate private bedroom',
    japaneseName: '1DK (ワンディーケー)',
    sizeRange: '28 – 38 m² (300 – 410 sq ft)',
    tatamiRange: 'Bedroom 6+ Mats + Dining/Kitchen 4.5 – 8 Mats',
    idealFor: 'Singles who value dining & work space, couples on a budget',
    kitchenType: 'Spacious Dining-Kitchen area between 4.5 and 8 tatami mats',
    averageRent: '¥95,000 – ¥145,000 / month',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop&q=80',
    floorPlanImage: '/1DK.PNG',
    roomSummary: '1 Bedroom + Dining/Kitchen (4.5 to 8 Tatami Mats)',
    badge: 'Cook & Dine Comfort',
    summary:
      'The "DK" stands for Dining Kitchen. Japanese building codes specify that for a 1-bedroom apartment, a kitchen area measuring between 4.5 and 8 tatami mats qualifies as a "DK". It is large enough to fit a proper dining table, chairs, and kitchen cabinetry, while keeping your bedroom completely private.',
    keyFeatures: [
      'Dining Kitchen space (4.5 to 8 Jo) accommodates a 2–4 person dining set',
      '1 entirely private bedroom (typically 6 tatami mats or larger with closet)',
      'Clear zoning: cook and eat in the DK, relax and sleep in the bedroom',
      'Common layout in retro-modern Japanese renovations and mid-rise mansions',
    ],
    dimensions: {
      room: 'Private Bedroom: 6 to 8 Jo (10 – 13 m²)',
      kitchenDining: 'Dining Kitchen (DK): 4.5 to 8 Jo (7.5 – 13 m²)',
      bath: 'Separated bath and washlet toilet (B/T Betsu)',
    },
    pros: ['Fit a real dining table or remote work desk in the DK', 'Keep entertaining and dining away from your bed', 'Can comfortably accommodate a couple on a budget'],
    cons: ['Living room sofa area is limited compared to a 1LDK', 'Older 1DKs may have compact counter space'],
  },
  {
    code: '1LDK',
    name: 'One Bedroom + Living / Dining / Kitchen',
    tagline: 'Modern open-plan living and dining lounge with separate master bedroom',
    japaneseName: '1LDK (ワンエルディーケー)',
    sizeRange: '38 – 52 m² (410 – 560 sq ft)',
    tatamiRange: 'LDK 8–14 Mats + Bedroom 6–8 Mats',
    idealFor: 'Couples, remote-working professionals, expats desiring western comfort',
    kitchenType: 'Open-concept island/counter kitchen facing the living lounge (8+ tatami mats)',
    averageRent: '¥130,000 – ¥220,000 / month',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
    floorPlanImage: '/1LDK.PNG',
    roomSummary: '1 Bedroom + Living/Dining/Kitchen (8+ Tatami Mats)',
    badge: 'Premium Lifestyle Choice',
    summary:
      'The gold standard of urban Japanese apartment living. The "L" stands for Living room. By Japanese real estate regulations, a 1LDK must have a combined Living-Dining-Kitchen area of at least 8 tatami mats (frequently 10 to 14 mats). You get a full couch lounge, TV setup, dining area, and a private bedroom.',
    keyFeatures: [
      'Expansive Living-Dining-Kitchen (LDK) of 8 to 14 tatami mats',
      'Counter kitchen or peninsula island overlooking the sunlit living room',
      'Private master bedroom with built-in walk-in closet (WIC)',
      'Modern amenities: auto-reheating bath (Oidaki), video intercom & delivery lockers',
    ],
    dimensions: {
      room: 'Master Bedroom: 6 to 8 Jo (10 – 13 m²)',
      kitchenDining: 'LDK Hall: 8 to 14 Jo (13 – 23 m²)',
      bath: 'Full washroom with separate powder sink (Senmendai) and deep tub',
    },
    pros: ['Spacious entertaining and remote work environment', 'Couples can live comfortably without feeling cramped', 'Modern building construction with high energy efficiency'],
    cons: ['Higher monthly rent and initial deposit requirements', 'Competitive demand in prime central city wards'],
  },
  {
    code: '2DK',
    name: 'Two Bedrooms + Dining Kitchen',
    tagline: 'Two independent bedrooms sharing a central dining kitchen',
    japaneseName: '2DK (ツーディーケー)',
    sizeRange: '42 – 55 m² (450 – 590 sq ft)',
    tatamiRange: 'Two 6-Mat Bedrooms + 6–8 Mat Dining Kitchen',
    idealFor: 'Roommates, remote workers needing a home office, young couples with a child',
    kitchenType: 'Central dining kitchen space between 6 and 10 tatami mats',
    averageRent: '¥110,000 – ¥165,000 / month',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80',
    floorPlanImage: '/2DK.PNG',
    roomSummary: '2 Bedrooms + Dining/Kitchen (6 to 10 Tatami Mats)',
    badge: 'Cost-Effective Space',
    summary:
      'A 2DK features two independent private rooms plus a shared Dining Kitchen (6 to 10 mats). Developed heavily during Japan’s economic boom and now frequently renovated with sleek wooden flooring, 2DKs offer outstanding value per square meter for roommates or home workers.',
    keyFeatures: [
      'Two distinct private bedrooms for independent living or home office setup',
      'Dining kitchen space (6+ Jo) where roommates or partners dine together',
      'Frequently features one Western wooden floor room and one Japanese Tatami room',
      'Much more affordable per square meter than a 2LDK',
    ],
    dimensions: {
      room: 'Bedroom 1: 6 Jo (10 m²) • Bedroom 2: 6 Jo (10 m²)',
      kitchenDining: 'Dining Kitchen (DK): 6 to 9 Jo (10 – 15 m²)',
      bath: 'Separated bath and Japanese washlet toilet',
    },
    pros: ['Great budget alternative to 2LDK for two people', 'Convert the second bedroom into an inspiring home studio or office', 'Abundant built-in Oshiire closet storage'],
    cons: ['Older building stock (often 1980s–1990s retro structures)', 'Dining space is shared; no large separate couch lounge'],
  },
  {
    code: '2LDK',
    name: 'Two Bedrooms + Living / Dining / Kitchen',
    tagline: 'Expansive family residence with two private bedrooms and a grand living hall',
    japaneseName: '2LDK (ツーエルディーケー)',
    sizeRange: '55 – 75 m² (590 – 810 sq ft)',
    tatamiRange: 'Two 6–8 Mat Bedrooms + 10–18 Mat LDK',
    idealFor: 'Families, high-earning couples, executives seeking space and luxury',
    kitchenType: 'Full-size family kitchen (3-burner gas/IH stove, dishwasher, counter bar)',
    averageRent: '¥170,000 – ¥320,000 / month',
    image: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800&auto=format&fit=crop&q=80',
    floorPlanImage: '/2LDK.PNG',
    roomSummary: '2 Bedrooms + Living/Dining/Kitchen (10+ Tatami Mats)',
    badge: 'Modern Family Standard',
    summary:
      'For a 2-bedroom home in Japan, an LDK must be at least 10 tatami mats (often 12 to 18 mats). A 2LDK offers complete comfort: a master bedroom, child or guest bedroom, full dining table, sofa entertainment center, balcony, and premium security facilities.',
    keyFeatures: [
      'Large open-concept LDK (10 to 18 Jo) perfect for family gatherings',
      'Two full-size bedrooms with dedicated wardrobe closets',
      'Comprehensive bathroom: Japanese deep soaking tub, drying vent, washlet toilet',
      'Wide balcony, double-glazed windows, and high acoustic soundproofing',
    ],
    dimensions: {
      room: 'Master Bed: 7–8 Jo (11–13 m²) • Bedroom 2: 5.5–6.5 Jo (9–11 m²)',
      kitchenDining: 'Grand LDK: 10 to 18 Jo (16 – 30 m²)',
      bath: 'Full washroom suite with vanity counter and separate WC',
    },
    pros: ['Ultimate comfort for family living and work-from-home', 'High resale/sublet value in central urban corridors', 'Modern high-rise concrete construction (Tower Mansion)'],
    cons: ['Higher monthly rent and initial fees', 'Higher utility consumption for heating/cooling large spaces'],
  },
  {
    code: '3LDK+',
    name: 'Three or Four Bedrooms + LDK',
    tagline: 'Executive luxury residences, penthouses, and detached suburban family homes',
    japaneseName: '3LDK / 4LDK (スリーエルディーケー)',
    sizeRange: '75 – 130+ m² (810 – 1,400+ sq ft)',
    tatamiRange: '3+ Bedrooms + 12–25 Mat LDK',
    idealFor: 'Growing families with multiple children, expat executives, multi-generational homes',
    kitchenType: 'Gourmet kitchen with island, pantry, dishwasher & dual sinks',
    averageRent: '¥240,000 – ¥550,000+ / month',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=80',
    floorPlanImage: '/3DLK.PNG',
    roomSummary: '3 or 4 Bedrooms + Large Living/Dining/Kitchen',
    badge: 'Executive & Family',
    summary:
      '3LDK and 4LDK residences represent premier suburban detached houses (Kodate) or high-floor luxury mansions. With 3 or more private bedrooms, expansive living halls, storage rooms (S / Nando), and multi-car parking, they cater to complete long-term family settlement.',
    keyFeatures: [
      '3 to 4 independent bedrooms plus optional storage/service room (Nando / S)',
      'Large living and dining hall accommodating 6–8 person dining table and lounge',
      'Often includes private parking garage, terrace, or Japanese garden',
      'Multiple air conditioning units, floor heating (Yukadanbou) & pantry closets',
    ],
    dimensions: {
      room: '3 to 4 Bedrooms (6 to 10 Jo each)',
      kitchenDining: 'LDK Hall: 14 to 25+ Jo (23 – 40+ m²)',
      bath: 'Luxury family bathroom, powder room, and separate guest washlet',
    },
    pros: ['Maximum privacy and space for every family member', 'Dedicated guest rooms and home office suites', 'Prestigious residential addresses'],
    cons: ['Significant initial commitment (deposit, insurance, guarantor)', 'Higher cleaning and maintenance upkeep'],
  },
];

// Everything Available on Seahome Platform Data
interface PlatformSection {
  id: string;
  title: string;
  japaneseTitle: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  image: string;
  path: string;
  tagline: string;
  description: string;
  keyHighlights: string[];
}

const PLATFORM_SECTIONS: PlatformSection[] = [
  {
    id: 'rental-housing',
    title: 'Residential Rentals (Apartments & Houses)',
    japaneseTitle: '賃貸マンション・アパート・一戸建て',
    category: 'Housing',
    icon: Home,
    image: '/images/seahome/japan_modern_condo.png',
    path: '/seahome-real-estates/rental',
    tagline: 'Over 140,000+ verified apartments, designer condos, and single-family houses across all 47 prefectures.',
    description:
      'Find long-term rentals in Tokyo, Osaka, Kyoto, and beyond. Filter by railway line, walking distance to stations, pet permissions, zero key money, or layout codes (1R through 4LDK). Complete bilingual lease assistance provided.',
    keyHighlights: ['Direct station railway search', 'Foreigner-friendly verified landlords', 'Furnished and unfurnished choices'],
  },
  {
    id: 'rental-offices',
    title: 'Commercial Offices & Corporate Spaces',
    japaneseTitle: '賃貸オフィス・貸事務所',
    category: 'Commercial',
    icon: Building2,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&auto=format&fit=crop&q=80',
    path: '/seahome-real-estates/rental-office',
    tagline: '77,000+ corporate office floors, shared startup workspaces, and executive business towers.',
    description:
      'Search premium office space in commercial centers such as Marunouchi, Shinjuku, Shibuya, and Umeda. Filter by floor size (Tsubo/m²), ceiling height, OA raised flooring, 24-hour access, and earthquake-resistant structures.',
    keyHighlights: ['OA floor & optical fiber pre-wired', 'Earthquake code (Shin-Taishin) certified', 'Flexible lease terms for startups'],
  },
  {
    id: 'rental-shops',
    title: 'Retail Storefronts & Restaurants',
    japaneseTitle: '店舗賃貸・飲食店・物販',
    category: 'Commercial',
    icon: Store,
    image: '/images/seahome/japan_retail_storefront.png',
    path: '/seahome-real-estates/rental-shop',
    tagline: '72,000+ street-level stores, restaurant properties, boutique cafes, and shopping district lots.',
    description:
      'Launch your restaurant, cafe, apparel boutique, or medical clinic in Japan. Choose between Skeleton properties (empty concrete shell ready for custom interior build) or Zousaku / Inshoku (furnished kitchen equipment & exhaust ducting in place).',
    keyHighlights: ['High-pedestrian shopping street (Shotengai) spots', 'Turnkey restaurant equipment available', 'Late-night operating permissions'],
  },
  {
    id: 'warehouses',
    title: 'Logistics Warehouses & Storage Facilities',
    japaneseTitle: '賃貸倉庫・物流センター・工場',
    category: 'Industrial',
    icon: Warehouse,
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format&fit=crop&q=80',
    path: '/seahome-real-estates/warehouse',
    tagline: '7,600+ distribution centers, cargo bays, industrial workshops, and temperature-controlled storage.',
    description:
      'Industrial storage spaces featuring high ceiling clearance (5m–10m+), heavy floor load capacities (1.5t–5t/m²), loading docks for 10-ton trailers, overhead cranes, and direct highway interchange access.',
    keyHighlights: ['Container truck dock levelers', 'High ceiling & 3-phase industrial power', 'Quasi-industrial zoning approved'],
  },
  {
    id: 'monthly-parking',
    title: 'Monthly Parking Spaces (Tsukigime)',
    japaneseTitle: '月極駐車場 (平面・機械式タワー)',
    category: 'Automotive',
    icon: Car,
    image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=600&auto=format&fit=crop&q=80',
    path: '/seahome-real-estates/parking',
    tagline: '52,000+ reserved vehicle lots, automated mechanical puzzle towers, and underground car garages.',
    description:
      'Required to obtain your Japanese Police Garage Certificate (Shako Shoumeisho) when purchasing a car in Japan. Search spaces by vehicle dimensions (height, width, weight, and roof clearance for SUVs).',
    keyHighlights: ['Instant Garage Certificate eligibility', 'Roofed security towers & flat asphalt spaces', '24/7 keycard automated entry'],
  },
  {
    id: 'rental-land',
    title: 'Commercial Land & Ground Leases',
    japaneseTitle: '貸土地・事業用借地',
    category: 'Development',
    icon: MapPin,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&auto=format&fit=crop&q=80',
    path: '/seahome-real-estates/rental-land',
    tagline: '6,600+ commercial plots, materials storage yards, vehicle staging depots, and development ground.',
    description:
      'Long-term ground leases for logistics staging, outdoor container storage, construction equipment parking, solar generation, or commercial build-to-suit projects under Japanese Land Lease Act (Shakuchi-ho).',
    keyHighlights: ['Wide frontage road access', 'Materials and vehicle yard permissions', 'Flexible lease lengths (5–30 years)'],
  },
  {
    id: 'travel-stays',
    title: 'Travel Stays: Hotels, Villas & Ryokan',
    japaneseTitle: 'ホテル・高級ヴィラ・温泉旅館予約',
    category: 'Hospitality',
    icon: Hotel,
    image: '/images/seahome/japan_traditional_ryokan.png',
    path: '/seahome-real-estates/JapanHotelsPage',
    tagline: 'Curated boutique hotels, private oceanfront villas, and traditional mineral onsen hot spring inns.',
    description:
      'Experience the best of Japan hospitality. Book short-term urban luxury in Tokyo, mountain chalet villas in Hakuba/Niseko, or historic tatami ryokan with private open-air hot spring baths (Rotenburo) in Hakone and Kyoto.',
    keyHighlights: ['Direct instant booking', 'Private onsen and infinity pool villas', 'Bilingual travel concierge support'],
  },
  {
    id: 'specialized-agents',
    title: 'Bilingual Partner Agency Network',
    japaneseTitle: '専任エージェント・提携不動産店',
    category: 'Advisory',
    icon: Users,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80',
    path: '/seahome-real-estates/affiliated-stores',
    tagline: 'Over 850+ licensed real estate partners providing English & foreign national lease advisory.',
    description:
      'Directly connect with certified Japanese real estate transaction managers (Takken-shi). Get expert support for guarantor company screening, visa compliance, banking setup, and transparent move-in fee breakdowns.',
    keyHighlights: ['Certified Japanese Takken-shi specialists', 'Full English translation of lease covenants', 'Fast guarantor company approval'],
  },
];

export const SeahomeDetailGuidePage: React.FC = () => {
  const [selectedLayoutCode, setSelectedLayoutCode] = useState<string>('1DK');
  const [spotlightViewMode, setSpotlightViewMode] = useState<'blueprint' | 'interior'>('blueprint');
  const [filterCategory, setFilterCategory] = useState<'all' | 'single' | 'family'>('all');
  const [rentInput, setRentInput] = useState<number>(85000);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Filtered layouts
  const displayedLayouts = useMemo(() => {
    if (filterCategory === 'single') {
      return APARTMENT_LAYOUTS.filter((l) => ['1R', '1K', '1DK', '1LDK'].includes(l.code));
    }
    if (filterCategory === 'family') {
      return APARTMENT_LAYOUTS.filter((l) => ['2DK', '2LDK', '3LDK+'].includes(l.code));
    }
    return APARTMENT_LAYOUTS;
  }, [filterCategory]);

  const activeLayout = useMemo(() => {
    return APARTMENT_LAYOUTS.find((l) => l.code === selectedLayoutCode) ?? APARTMENT_LAYOUTS[2];
  }, [selectedLayoutCode]);

  // Cost calculator calculations
  const costBreakdown = useMemo(() => {
    const rent = Math.max(20000, rentInput || 0);
    const deposit = Math.round(rent * 1.0); // 1 month deposit
    const keyMoney = Math.round(rent * 1.0); // 1 month key money
    const brokerage = Math.round(rent * 1.1); // 1 month + 10% tax
    const guarantor = Math.round(rent * 0.5); // 50% guarantor fee
    const insurance = 20000; // Flat renters insurance
    const lockChange = 22000; // Flat lock change
    const firstMonthRent = rent;

    const totalEstimate = deposit + keyMoney + brokerage + guarantor + insurance + lockChange + firstMonthRent;
    const usdEstimate = Math.round(totalEstimate / 150);

    return {
      rent,
      deposit,
      keyMoney,
      brokerage,
      guarantor,
      insurance,
      lockChange,
      firstMonthRent,
      totalEstimate,
      usdEstimate,
    };
  }, [rentInput]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-sky-500 selection:text-white">
      {/* 1. TOP BREADCRUMB STRIP */}
      <nav className="border-b border-sky-100 bg-white py-3 shadow-2xs">
        <div className={`${HUB_CONTAINER} flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-700`}>
          <Link to="/seahome-real-estates" className="text-sky-700 hover:text-sky-900 hover:underline transition-colors font-bold">
            Real Estate & Housing Top
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="text-sky-950 font-black">Detailed Guide to Japanese Housing & Layouts (1DK, 2DK, 1LDK & Services)</span>
        </div>
      </nav>

      {/* 2. EYE-CATCHING ANIMATED HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#06183b] via-[#0b2b69] to-[#040f26] py-14 sm:py-20 text-white shadow-2xl">
        {/* Ambient Pulsing Glow Orbs (Animations) */}
        <div className="absolute top-[-10%] left-[-5%] w-96 h-96 rounded-full bg-sky-500/20 blur-3xl animate-pulse pointer-events-none" />
        <div className="absolute bottom-[-15%] right-[-5%] w-[450px] h-[450px] rounded-full bg-blue-600/20 blur-3xl animate-pulse pointer-events-none duration-1000" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-indigo-500/15 blur-2xl pointer-events-none" />
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center pointer-events-none" />

        <div className={`relative z-10 ${HUB_CONTAINER}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Heading & Value Proposition */}
            <div className="lg:col-span-7 space-y-6">
              {/* Animated Live Pill Badge */}
              <div className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-sky-500/25 via-sky-400/20 to-blue-500/25 px-4 py-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-sky-200 border border-sky-300/40 backdrop-blur-md shadow-lg shadow-sky-950/50">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-300" />
                </span>
                <span className="flex items-center gap-1.5 font-black text-white">

                  Kaishi Seahome Knowledge Center
                </span>
              </div>

              {/* Eye-Catching Main Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-black tracking-tight leading-[1.15] text-white drop-shadow-md">
                Mastering Japanese Housing:{' '}
                <span className="bg-gradient-to-r from-sky-300 via-sky-100 to-white bg-clip-text text-transparent">
                  1DK, 2DK Layouts, Contract Costs & All Services
                </span>
              </h1>

              {/* Subtitle with High-Legibility Typography */}
              <p className="text-base sm:text-lg text-sky-100/95 font-medium leading-relaxed max-w-2xl drop-shadow-xs">
                Your definitive guide to living, renting, and investing in Japan. Decoded floor plans, upfront fees (Shikikin & Reikin), tatami room dimensions, and full explanations of every property vertical available across Kaishi Seahome.
              </p>

              {/* Key Trust Signals */}
              <div className="flex flex-wrap gap-3 pt-1 text-xs sm:text-sm font-bold text-sky-100">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/15">
                  <CheckCircle2 className="h-4 w-4 text-sky-300" />
                  <span>100% Verified Layout Meanings</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/15">
                  <Calculator className="h-4 w-4 text-sky-300" />
                  <span>Live JPY & USD Cost Estimator</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/15">
                  <ShieldCheck className="h-4 w-4 text-sky-300" />
                  <span>Takken-shi Certified Guidance</span>
                </div>
              </div>

              {/* Quick Navigation Anchor Bar (Using Standard Blue-Theme Lucide Icons - No colorful emojis) */}
              <div className="pt-2 flex flex-wrap gap-2 text-xs sm:text-sm font-bold">
                <a
                  href="#layouts-decoded"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-950/70 hover:bg-sky-900 px-3.5 py-2 text-sky-100 border border-sky-400/30 transition-all hover:scale-[1.02] shadow-sm"
                >
                  <Layers className="h-4 w-4 text-sky-300 shrink-0" />
                  <span>1DK, 2DK & Floor Plans</span>
                </a>
                <a
                  href="#mansion-vs-apartment"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-950/70 hover:bg-sky-900 px-3.5 py-2 text-sky-100 border border-sky-400/30 transition-all hover:scale-[1.02] shadow-sm"
                >
                  <Building2 className="h-4 w-4 text-sky-300 shrink-0" />
                  <span>Mansion vs. Apartment</span>
                </a>
                <a
                  href="#upfront-fees"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-950/70 hover:bg-sky-900 px-3.5 py-2 text-sky-100 border border-sky-400/30 transition-all hover:scale-[1.02] shadow-sm"
                >
                  <Calculator className="h-4 w-4 text-sky-300 shrink-0" />
                  <span>Upfront Costs & Fees</span>
                </a>
                <a
                  href="#all-platform-services"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-950/70 hover:bg-sky-900 px-3.5 py-2 text-sky-100 border border-sky-400/30 transition-all hover:scale-[1.02] shadow-sm"
                >
                  <Compass className="h-4 w-4 text-sky-300 shrink-0" />
                  <span>All Website Services</span>
                </a>
                <a
                  href="#faq-section"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-950/70 hover:bg-sky-900 px-3.5 py-2 text-sky-100 border border-sky-400/30 transition-all hover:scale-[1.02] shadow-sm"
                >
                  <HelpCircle className="h-4 w-4 text-sky-300 shrink-0" />
                  <span>Common FAQs</span>
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Hero Glassmorphism Showcase Card with Given Images & User Legend */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-white/25 bg-white/10 p-5 sm:p-6 backdrop-blur-xl shadow-2xl space-y-4 overflow-hidden group hover:border-sky-300/40 transition-all duration-300">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
                    <h3 className="text-sm sm:text-base font-black text-white uppercase tracking-wider">
                      Interactive Layout Preview
                    </h3>
                  </div>
                  <span className="text-xs font-black bg-sky-500/30 text-sky-200 px-3 py-1 rounded-full border border-sky-400/40">
                    Floor Plan Blueprint
                  </span>
                </div>

                {/* Quick Multi-Layout Blueprint Switcher inside Hero */}
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 p-1 bg-black/35 rounded-xl border border-white/15 text-xs font-extrabold text-center">
                  {(['1R', '1K', '1DK', '1LDK', '2DK', '2LDK', '3LDK+'] as const).map((code) => {
                    const isSelected = selectedLayoutCode === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setSelectedLayoutCode(code)}
                        className={`py-2 rounded-lg transition-all ${isSelected
                          ? 'bg-sky-500 text-white shadow-md font-black ring-1 ring-white/30'
                          : 'text-sky-200 hover:text-white hover:bg-white/10'
                          }`}
                      >
                        {code}
                      </button>
                    );
                  })}
                </div>

                {/* Architectural Floor Plan Preview Card Using User-Provided Blueprint Images */}
                <div className="relative overflow-hidden rounded-2xl border border-sky-100/30 bg-[#fbfaf8] p-3 shadow-inner flex flex-col items-center justify-center">
                  <div className="w-full h-56 flex items-center justify-center overflow-hidden">
                    <img
                      src={activeLayout.floorPlanImage}
                      alt={`${activeLayout.code} architectural floor plan in Japan`}
                      className="max-h-52 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="w-full flex items-center justify-between pt-2 border-t border-slate-200 text-slate-800">
                    <span className="text-xs font-black text-sky-900 bg-sky-100 px-2.5 py-0.5 rounded">
                      {activeLayout.code} Architectural Plan
                    </span>
                    <span className="text-xs font-bold text-slate-600">
                      {activeLayout.sizeRange.split('(')[0]} ({activeLayout.tatamiRange.split('(')[0]})
                    </span>
                  </div>
                </div>

                {/* Quick Room-Code Summary (From User Specification) */}
                <div className="rounded-xl bg-sky-950/80 border border-sky-400/30 p-2.5 text-center">
                  <div className="text-xs sm:text-sm font-black text-sky-200">
                    <span className="text-white underline decoration-sky-400 underline-offset-2">{activeLayout.code}:</span> {activeLayout.roomSummary}
                  </div>
                  <div className="text-[11px] text-sky-300 font-semibold mt-0.5">
                    Standard Tokyo Rent: <strong className="text-white">{activeLayout.averageRent}</strong>
                  </div>
                </div>

                {/* Short Legend Copy Drop Right Below Preview Image (From User Specification) */}
                <div className="rounded-2xl bg-black/45 border border-white/15 p-3 space-y-2 text-left">
                  <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-sky-300">
                    <span className="flex items-center gap-1.5">
                      <Info className="h-3.5 w-3.5 text-sky-400" />
                      How to Read Floor Plan Blueprint (Legend):
                    </span>
                    <span className="text-[10px] text-sky-200 font-bold bg-white/10 px-2 py-0.5 rounded">
                      Architectural Guide
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs font-medium text-slate-200">
                    <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded">
                      <span className="font-black text-sky-300">L</span>
                      <span className="text-slate-400">–</span>
                      <span>Living Room</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded">
                      <span className="font-black text-sky-300">D</span>
                      <span className="text-slate-400">–</span>
                      <span>Dining Room</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded">
                      <span className="font-black text-sky-300">K</span>
                      <span className="text-slate-400">–</span>
                      <span>Kitchen</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded">
                      <span className="font-black text-sky-300">BR</span>
                      <span className="text-slate-400">–</span>
                      <span>Bedroom</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded">
                      <span className="font-black text-sky-300">S</span>
                      <span className="text-slate-400">–</span>
                      <span>Storage / Closet</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded">
                      <span className="font-black text-sky-300">UB</span>
                      <span className="text-slate-400">–</span>
                      <span>Unit Bath (Tub+Shower)</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded">
                      <span className="font-black text-sky-300">WC</span>
                      <span className="text-slate-400">–</span>
                      <span>Toilet / Restroom</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded">
                      <span className="font-black text-sky-300">Ent. / Foyer</span>
                      <span className="text-slate-400">–</span>
                      <span>Entranceway (Genkan)</span>
                    </div>
                  </div>
                </div>

                <a
                  href="#layouts-decoded"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-blue-500 py-3 text-xs sm:text-sm font-black text-slate-950 shadow-lg hover:from-sky-300 hover:to-blue-400 transition-all hover:scale-[1.01]"
                >
                  <span>Explore Full {activeLayout.code} Analysis & Specs Below</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION 1: JAPANESE LAYOUT CODES DECODED */}
      <section id="layouts-decoded" className={`${HUB_CONTAINER} pt-16 pb-20 space-y-10`}>
        {/* Section Header */}
        <div className="space-y-3 border-b border-sky-200 pb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-950 text-xs sm:text-sm font-black">
            <Layers className="h-4 w-4 text-sky-700" />
            <span>Floor Plan Architecture & Terminology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
            Japanese Apartment Layouts Explained: What Do 1R, 1K, 1DK, 2DK & 2LDK Mean?
          </h2>
          <p className="text-sm sm:text-base text-slate-700 max-w-4xl leading-relaxed font-medium">
            In Japan, apartment layouts are designated by a number followed by specific letter abbreviations. The number indicates the count of independent bedrooms, while the letters signify the functional common spaces.
          </p>

          {/* Compact Inline Version (for tight UI bars - from user requirement) */}
          <div className="rounded-xl bg-sky-50 border border-sky-200 px-4 py-2.5 text-xs sm:text-sm font-bold text-sky-950 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-black text-sky-900 uppercase tracking-wider">Legend:</span>
            <span><strong className="text-sky-700">L</strong> Living</span>
            <span className="text-slate-400">·</span>
            <span><strong className="text-sky-700">D</strong> Dining</span>
            <span className="text-slate-400">·</span>
            <span><strong className="text-sky-700">K</strong> Kitchen</span>
            <span className="text-slate-400">·</span>
            <span><strong className="text-sky-700">BR</strong> Bedroom</span>
            <span className="text-slate-400">·</span>
            <span><strong className="text-sky-700">S</strong> Storage</span>
            <span className="text-slate-400">·</span>
            <span><strong className="text-sky-700">UB</strong> Unit Bath</span>
            <span className="text-slate-400">·</span>
            <span><strong className="text-sky-700">WC</strong> Toilet</span>
            <span className="text-slate-400">·</span>
            <span><strong className="text-sky-700">Ent. / Foyer</strong> Entrance</span>
          </div>
        </div>

        {/* The Alphabet Meaning Quick Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-xs text-center space-y-1.5 hover:shadow-md transition">
            <span className="inline-block text-3xl font-black text-sky-700 bg-sky-50 w-12 h-12 rounded-xl leading-12 shadow-inner">R</span>
            <h4 className="text-sm sm:text-base font-black text-slate-900">Room</h4>
            <p className="text-xs text-slate-600 font-medium">Studio where kitchenette is inside the main room.</p>
          </div>
          <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-xs text-center space-y-1.5 hover:shadow-md transition">
            <span className="inline-block text-3xl font-black text-sky-700 bg-sky-50 w-12 h-12 rounded-xl leading-12 shadow-inner">K</span>
            <h4 className="text-sm sm:text-base font-black text-slate-900">Kitchen</h4>
            <p className="text-xs text-slate-600 font-medium">Separated hallway kitchen (&lt; 4.5 tatami mats).</p>
          </div>
          <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-xs text-center space-y-1.5 hover:shadow-md transition">
            <span className="inline-block text-3xl font-black text-sky-700 bg-sky-50 w-12 h-12 rounded-xl leading-12 shadow-inner">DK</span>
            <h4 className="text-sm sm:text-base font-black text-slate-900">Dining Kitchen</h4>
            <p className="text-xs text-slate-600 font-medium">Dedicated dining & kitchen area (4.5 to 8 mats).</p>
          </div>
          <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-xs text-center space-y-1.5 hover:shadow-md transition">
            <span className="inline-block text-3xl font-black text-sky-700 bg-sky-50 w-12 h-12 rounded-xl leading-12 shadow-inner">LDK</span>
            <h4 className="text-sm sm:text-base font-black text-slate-900">Living Dining</h4>
            <p className="text-xs text-slate-600 font-medium">Expansive living lounge + dining (8–18+ mats).</p>
          </div>
          <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-xs text-center space-y-1.5 hover:shadow-md transition">
            <span className="inline-block text-3xl font-black text-sky-700 bg-sky-50 w-12 h-12 rounded-xl leading-12 shadow-inner">S</span>
            <h4 className="text-sm sm:text-base font-black text-slate-900">Service Room</h4>
            <p className="text-xs text-slate-600 font-medium">Free room / storage lacking legal window ratio.</p>
          </div>
          <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-xs text-center space-y-1.5 hover:shadow-md transition">
            <span className="inline-block text-3xl font-black text-sky-700 bg-sky-50 w-12 h-12 rounded-xl leading-12 shadow-inner">UB</span>
            <h4 className="text-sm sm:text-base font-black text-slate-900">Unit Bath</h4>
            <p className="text-xs text-slate-600 font-medium">Prefabricated waterproof bathroom module.</p>
          </div>
        </div>

        {/* Layout Category Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-200/90 text-xs sm:text-sm font-bold shadow-inner">
            <button
              type="button"
              onClick={() => setFilterCategory('all')}
              className={`px-4 py-2 rounded-xl transition-all ${filterCategory === 'all'
                ? 'bg-white text-sky-950 shadow-sm font-black'
                : 'text-slate-700 hover:text-slate-950'
                }`}
            >
              All Layouts (1R to 3LDK)
            </button>
            <button
              type="button"
              onClick={() => setFilterCategory('single')}
              className={`px-4 py-2 rounded-xl transition-all ${filterCategory === 'single'
                ? 'bg-white text-sky-950 shadow-sm font-black'
                : 'text-slate-700 hover:text-slate-950'
                }`}
            >
              Solo & Couples (1R, 1K, 1DK, 1LDK)
            </button>
            <button
              type="button"
              onClick={() => setFilterCategory('family')}
              className={`px-4 py-2 rounded-xl transition-all ${filterCategory === 'family'
                ? 'bg-white text-sky-950 shadow-sm font-black'
                : 'text-slate-700 hover:text-slate-950'
                }`}
            >
              Multi-Room & Family (2DK, 2LDK, 3LDK+)
            </button>
          </div>

          <span className="text-sm text-slate-700 font-bold">
            Showing <span className="text-sky-700 font-black">{displayedLayouts.length}</span> layout types. Click any code to inspect full specifications below.
          </span>
        </div>

        {/* Interactive Layout Selection Tabs with Blueprint Visuals */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {displayedLayouts.map((layout) => {
            const isSelected = selectedLayoutCode === layout.code;
            return (
              <button
                key={layout.code}
                type="button"
                onClick={() => setSelectedLayoutCode(layout.code)}
                className={`group flex flex-col justify-between p-3 rounded-2xl border text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${isSelected
                  ? 'border-sky-600 bg-gradient-to-b from-sky-50 to-white shadow-md ring-2 ring-sky-500/80'
                  : 'border-slate-300 bg-white hover:border-sky-400 hover:bg-slate-50 shadow-2xs'
                  }`}
              >
                {/* Header row: Code & Badge */}
                <div className="w-full flex items-center justify-between pb-1.5 border-b border-slate-100">
                  <span className={`text-base sm:text-lg font-black tracking-tight ${isSelected ? 'text-sky-700' : 'text-slate-950'}`}>
                    {layout.code}
                  </span>
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${isSelected ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                    {layout.code === '3LDK+' ? '3DLK+' : layout.code === '2LDK' ? '2DLK' : layout.code}
                  </span>
                </div>

                {/* Blueprint Image Preview Thumbnail */}
                <div className="my-2.5 h-24 w-full flex items-center justify-center bg-[#fbfaf8] rounded-xl border border-slate-200/90 p-1.5 overflow-hidden group-hover:border-sky-300 transition-colors">
                  <img
                    src={layout.floorPlanImage}
                    alt={`${layout.code} architectural floor plan`}
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Footer specs */}
                <div className="w-full pt-1 space-y-1">
                  <span className="text-xs font-bold text-slate-900 truncate block">
                    {layout.name.split('(')[0]}
                  </span>
                  <div className="flex items-center justify-between text-[11px] text-slate-600 font-semibold">
                    <span className="truncate">{layout.sizeRange.split('(')[0]}</span>
                    <span className="text-sky-700 font-black shrink-0">Plan</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* ACTIVE LAYOUT DEEP-DIVE SPOTLIGHT CARD (WITH DUAL BLUEPRINT & INTERIOR TOGGLE) */}
        <div className="rounded-3xl border-2 border-sky-300 bg-white p-6 sm:p-10 shadow-xl space-y-8">
          <div className="flex flex-col lg:flex-row gap-10 items-start">
            {/* Left Image & Specifications Badge with Diagram / Photo Toggle */}
            <div className="w-full lg:w-1/2 space-y-5">
              {/* Dual View Toggle */}
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-black uppercase text-sky-900 tracking-wider">
                  Visual Blueprint & Living Space
                </span>
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setSpotlightViewMode('blueprint')}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-all ${spotlightViewMode === 'blueprint'
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                      }`}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>Floor Plan</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSpotlightViewMode('interior')}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-all ${spotlightViewMode === 'interior'
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                      }`}
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>Furnished Room</span>
                  </button>
                </div>
              </div>

              {/* Display Container */}
              <div className="relative overflow-hidden rounded-2xl border border-sky-200 shadow-md aspect-video sm:aspect-4/3 group bg-[#fbfaf8] flex items-center justify-center p-3">
                <img
                  src={spotlightViewMode === 'blueprint' ? activeLayout.floorPlanImage : activeLayout.image}
                  alt={`${activeLayout.code} apartment layout in Japan`}
                  className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="rounded-xl bg-sky-900/95 backdrop-blur-md px-3.5 py-1.5 text-sm font-black text-white shadow-md">
                    {activeLayout.code}
                  </span>
                  <span className="rounded-xl bg-white/95 px-3 py-1.5 text-xs font-black text-sky-950 shadow-md">
                    {spotlightViewMode === 'blueprint' ? 'Architectural Blueprint' : activeLayout.badge}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 rounded-xl bg-slate-950/85 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-xs">
                  {activeLayout.japaneseName}
                </div>
              </div>

              {/* Dimension Specs Box */}
              <div className="rounded-2xl bg-sky-50/80 border border-sky-200 p-5 space-y-3">
                <h4 className="text-xs sm:text-sm font-black uppercase tracking-wider text-sky-950">
                  Room Dimensions & Standard Metrics
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="bg-white p-3 rounded-xl border border-sky-100 shadow-2xs">
                    <span className="text-xs text-slate-500 block font-bold">Floor Area</span>
                    <span className="font-black text-slate-900 text-sm sm:text-base">{activeLayout.sizeRange}</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-sky-100 shadow-2xs">
                    <span className="text-xs text-slate-500 block font-bold">Tatami Area (帖)</span>
                    <span className="font-black text-slate-900 text-sm sm:text-base">{activeLayout.tatamiRange}</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-sky-100 shadow-2xs">
                    <span className="text-xs text-slate-500 block font-bold">Typical Tokyo Rent</span>
                    <span className="font-black text-sky-800 text-sm sm:text-base">{activeLayout.averageRent}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Detailed Description & Comparison */}
            <div className="w-full lg:w-1/2 space-y-6">
              <div>
                <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-sky-700">
                  Layout Profile & Analysis
                </span>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight mt-1">
                  {activeLayout.code}: {activeLayout.name}
                </h3>
                <p className="text-sm sm:text-base font-bold text-sky-900 mt-1.5 italic">
                  &ldquo;{activeLayout.tagline}&rdquo;
                </p>
                <div className="mt-2 text-xs sm:text-sm font-extrabold text-sky-800 bg-sky-50 px-3 py-1 rounded-lg border border-sky-200 inline-block">
                  Summary: {activeLayout.roomSummary}
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                {activeLayout.summary}
              </p>

              {/* Key Features Bullet List */}
              <div className="space-y-2.5">
                <h4 className="text-xs sm:text-sm font-black text-slate-950 uppercase tracking-wider">
                  Key Layout Characteristics:
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-800 font-medium">
                  {activeLayout.keyFeatures.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-5 w-5 text-sky-600 shrink-0 mt-0.5" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pros vs Cons Table */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                  <span className="text-xs sm:text-sm font-black text-emerald-950 flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Key Advantages
                  </span>
                  <ul className="text-xs sm:text-sm text-emerald-900 space-y-1.5 font-medium">
                    {activeLayout.pros.map((p, i) => (
                      <li key={i}>• {p}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
                  <span className="text-xs sm:text-sm font-black text-amber-950 flex items-center gap-2 mb-2">
                    <HelpCircle className="h-4 w-4 text-amber-600" />
                    Important Considerations
                  </span>
                  <ul className="text-xs sm:text-sm text-amber-900 space-y-1.5 font-medium">
                    {activeLayout.cons.map((c, i) => (
                      <li key={i}>• {c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Direct Search CTA */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/seahome-real-estates/rental"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-700 hover:bg-sky-800 px-5 py-3 text-sm font-black text-white shadow-md transition-all duration-200 hover:scale-[1.02]"
                >
                  <span>Search {activeLayout.code} Listings in Japan</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <span className="text-xs sm:text-sm text-slate-700 font-semibold">
                  Ideal Match: <span className="font-black text-slate-950">{activeLayout.idealFor}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECTION 2: MANSION (マンション) VS APARTMENT (アパート) */}
      <section id="mansion-vs-apartment" className="bg-white border-y border-sky-100 py-16 sm:py-20">
        <div className={`${HUB_CONTAINER} space-y-10`}>
          <div className="space-y-3 border-b border-sky-200 pb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-950 text-xs sm:text-sm font-black">
              <Building2 className="h-4 w-4 text-sky-700" />
              <span>Building Classification in Japan</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
              Mansion (マンション) vs. Apartment (アパート): What Is the Real Difference?
            </h2>
            <p className="text-sm sm:text-base text-slate-700 max-w-4xl leading-relaxed font-medium">
              In western countries, &ldquo;mansion&rdquo; refers to a giant luxury estate. In Japan, however, &ldquo;Mansion&rdquo; and &ldquo;Apartment&rdquo; are precise legal classifications based strictly on building structural materials, fire resistance, and number of floors.
            </p>
          </div>

          {/* Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mansion Card */}
            <div className="rounded-3xl border-2 border-sky-300 bg-sky-50/50 p-6 sm:p-9 space-y-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs sm:text-sm font-black uppercase text-sky-700 tracking-wider">
                    High-Rise & Mid-Rise Concrete
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-950">Mansion (マンション)</h3>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-md">
                  <Building2 className="h-7 w-7" />
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                Constructed with <strong>Reinforced Concrete (RC)</strong> or <strong>Steel Reinforced Concrete (SRC)</strong>. Typically 3 to 50+ stories tall. Excellent acoustic soundproofing between walls, earthquake damping systems, elevators, and automated security doors.
              </p>

              <div className="space-y-2.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between border-b border-sky-200/80 py-2">
                  <span className="font-bold text-slate-700">Primary Material</span>
                  <span className="font-black text-slate-950">Reinforced Concrete (RC / SRC)</span>
                </div>
                <div className="flex items-center justify-between border-b border-sky-200/80 py-2">
                  <span className="font-bold text-slate-700">Sound Insulation</span>
                  <span className="font-black text-emerald-800">High (Thick concrete subfloors)</span>
                </div>
                <div className="flex items-center justify-between border-b border-sky-200/80 py-2">
                  <span className="font-bold text-slate-700">Security & Entry</span>
                  <span className="font-black text-slate-950">Auto-lock, cameras, video intercom</span>
                </div>
                <div className="flex items-center justify-between border-b border-sky-200/80 py-2">
                  <span className="font-bold text-slate-700">Trash Collection</span>
                  <span className="font-black text-slate-950">24/7 internal garbage disposal room</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="font-bold text-slate-700">Typical Pricing</span>
                  <span className="font-black text-sky-800">Higher rent + common management fee</span>
                </div>
              </div>
            </div>

            {/* Apartment Card */}
            <div className="rounded-3xl border border-slate-300 bg-white p-6 sm:p-9 space-y-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs sm:text-sm font-black uppercase text-slate-600 tracking-wider">
                    Low-Rise Wooden / Light Steel
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-950">Apartment (アパート)</h3>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-800 border border-slate-200">
                  <Home className="h-7 w-7" />
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                Constructed with <strong>Wood (Mokuzou)</strong> or <strong>Light-gauge Steel (Keiryou Tekkotsu)</strong>. Usually 2 to 3 stories tall with external outdoor staircases. Significantly lower monthly rent and initial fees, popular with students and budget renters.
              </p>

              <div className="space-y-2.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between border-b border-slate-100 py-2">
                  <span className="font-bold text-slate-700">Primary Material</span>
                  <span className="font-black text-slate-950">Wood (W) or Light Steel Frame (S)</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 py-2">
                  <span className="font-bold text-slate-700">Sound Insulation</span>
                  <span className="font-black text-amber-800">Moderate (Shared walls audible)</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 py-2">
                  <span className="font-bold text-slate-700">Security & Entry</span>
                  <span className="font-black text-slate-950">Direct individual outdoor doorway</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 py-2">
                  <span className="font-bold text-slate-700">Trash Collection</span>
                  <span className="font-black text-slate-950">Designated outdoor curb days</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="font-bold text-slate-700">Typical Pricing</span>
                  <span className="font-black text-emerald-800">15%–30% more affordable</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SECTION 3: JAPANESE MEASUREMENT SYSTEM (TATAMI / JO & TSUBO) */}
      <section className={`${HUB_CONTAINER} py-16 sm:py-20 space-y-10`}>
        <div className="space-y-3 border-b border-sky-200 pb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-950 text-xs sm:text-sm font-black">
            <Maximize2 className="h-4 w-4 text-sky-700" />
            <span>Traditional & Modern Surface Units</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
            How Japanese Rooms Are Measured: Jo (畳 / 帖), Tsubo (坪) and Square Meters (m²)
          </h2>
          <p className="text-sm sm:text-base text-slate-700 max-w-4xl leading-relaxed font-medium">
            Even western-style wooden-floor apartments in Tokyo express bedroom and living sizes in &ldquo;Jo&rdquo; (Tatami Mat counts). Understanding these units prevents confusion when reviewing floor plans.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Tatami / Jo card */}
          <div className="rounded-3xl border border-sky-100 bg-white p-7 shadow-xs space-y-4 hover:shadow-md transition">
            <div className="flex items-center gap-2 text-sky-800 font-black text-lg sm:text-xl">
              <span>1 Jo (畳 / 帖)</span>
              <span className="text-xs bg-sky-100 text-sky-900 px-2.5 py-1 rounded-full font-bold">Standard Mat</span>
            </div>
            <p className="text-2xl sm:text-3xl font-black text-slate-950">≈ 1.62 m² (17.4 sq ft)</p>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Based on the standard Edo-ma (Tokyo) mat size of 91cm × 182cm. A classic single bedroom is <strong>6 Jo (approx. 9.7 m²)</strong>, allowing room for a bed, desk, and small wardrobe.
            </p>
            <div className="rounded-xl bg-slate-50 p-3 text-xs sm:text-sm text-slate-800 font-semibold space-y-1 border border-slate-100">
              <div>• 4.5 Jo: Compact room (7.3 m²)</div>
              <div>• 6.0 Jo: Standard bedroom (9.7 m²)</div>
              <div>• 8.0 Jo: Spacious master room (13.0 m²)</div>
            </div>
          </div>

          {/* Tsubo card */}
          <div className="rounded-3xl border border-sky-100 bg-white p-7 shadow-xs space-y-4 hover:shadow-md transition">
            <div className="flex items-center gap-2 text-sky-800 font-black text-lg sm:text-xl">
              <span>1 Tsubo (坪)</span>
              <span className="text-xs bg-sky-100 text-sky-900 px-2.5 py-1 rounded-full font-bold">Land & Office</span>
            </div>
            <p className="text-2xl sm:text-3xl font-black text-slate-950">≈ 3.305 m² (35.6 sq ft)</p>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Exactly equal to 2 Tatami mats (1.818m × 1.818m). Tsubo is universally used in Japan when discussing commercial office rental rates, warehouse floor plates, and residential land plots.
            </p>
            <div className="rounded-xl bg-slate-50 p-3 text-xs sm:text-sm text-slate-800 font-semibold space-y-1 border border-slate-100">
              <div>• 10 Tsubo: Small boutique / office (33 m²)</div>
              <div>• 30 Tsubo: Standard house plot (100 m²)</div>
              <div>• 100 Tsubo: Floor plate office (330 m²)</div>
            </div>
          </div>

          {/* Square Meters to Sq Ft */}
          <div className="rounded-3xl border border-sky-100 bg-white p-7 shadow-xs space-y-4 hover:shadow-md transition">
            <div className="flex items-center gap-2 text-sky-800 font-black text-lg sm:text-xl">
              <span>Square Meters (m²)</span>
              <span className="text-xs bg-sky-100 text-sky-900 px-2.5 py-1 rounded-full font-bold">Legal Standard</span>
            </div>
            <p className="text-2xl sm:text-3xl font-black text-slate-950">1 m² ≈ 10.76 sq ft</p>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              All official real estate advertisements (Chintai Kokoku) list exclusive net interior area in square meters (Senyū Menseki), measured from the wall centerline (Hekishin).
            </p>
            <div className="rounded-xl bg-slate-50 p-3 text-xs sm:text-sm text-slate-800 font-semibold space-y-1 border border-slate-100">
              <div>• 25 m²: Typical 1K apartment (269 sq ft)</div>
              <div>• 45 m²: Typical 1LDK apartment (484 sq ft)</div>
              <div>• 70 m²: Typical 3LDK family home (753 sq ft)</div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECTION 4: JAPANESE UPFRONT RENTAL FEES & INTERACTIVE ESTIMATOR */}
      <section id="upfront-fees" className="bg-gradient-to-b from-sky-50/70 to-white border-y border-sky-100 py-16 sm:py-20">
        <div className={`${HUB_CONTAINER} space-y-10`}>
          <div className="space-y-3 border-b border-sky-200 pb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-950 text-xs sm:text-sm font-black">
              <Calculator className="h-4 w-4 text-sky-700" />
              <span>Contract Transparency</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
              Japanese Upfront Rental Costs Explained: Shikikin, Reikin & Move-In Budget
            </h2>
            <p className="text-sm sm:text-base text-slate-700 max-w-4xl leading-relaxed font-medium">
              Renting an apartment in Japan requires paying multiple traditional fees upfront, typically totaling <strong>3.5 to 5.5 times one month’s rent</strong>. Here is the exact breakdown of every cost item.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Fee Definitions (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl border border-sky-100 bg-white p-5 space-y-1.5 shadow-2xs hover:shadow-xs transition">
                <div className="flex items-center justify-between">
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    1. Shikikin (敷金) - Security Deposit
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-sky-800 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-200">
                    1 – 2 Months (Refundable)
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  Held by the landlord to cover potential unpaid rent or tenant-caused damages. Upon moving out, mandatory cleaning fees are deducted, and the remaining balance is refunded to your bank account.
                </p>
              </div>

              <div className="rounded-2xl border border-sky-100 bg-white p-5 space-y-1.5 shadow-2xs hover:shadow-xs transition">
                <div className="flex items-center justify-between">
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    2. Reikin (礼金) - Key Money / Gratuity
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                    0 – 1 Month (Non-refundable)
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  A traditional post-WWII &ldquo;gift&rdquo; paid to the property owner thanking them for letting you rent. Many modern apartments on Kaishi Seahome now feature <strong>Zero Key Money (Reikin Zero)</strong> to attract international residents.
                </p>
              </div>

              <div className="rounded-2xl border border-sky-100 bg-white p-5 space-y-1.5 shadow-2xs hover:shadow-xs transition">
                <div className="flex items-center justify-between">
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    3. Chukai Tesuryo (仲介手数料) - Brokerage Fee
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                    0.5 – 1 Month + 10% Tax
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  Commission legally paid to the licensed real estate agency (Takken-gyosha) for organizing property viewings, contract drafting, and translation support.
                </p>
              </div>

              <div className="rounded-2xl border border-sky-100 bg-white p-5 space-y-1.5 shadow-2xs hover:shadow-xs transition">
                <div className="flex items-center justify-between">
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    4. Hoshonin-gaisha (保証会社) - Guarantor Fee
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-sky-800 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-200">
                    40% – 100% of 1 Month Rent
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  Foreign residents without a Japanese national relative use an accredited Guarantor Company (Hoshogaisha) to underwrite the lease. An annual renewal fee of approx. ¥10,000 applies.
                </p>
              </div>

              <div className="rounded-2xl border border-sky-100 bg-white p-5 space-y-1.5 shadow-2xs hover:shadow-xs transition">
                <div className="flex items-center justify-between">
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    5. Insurance & Lock Replacement (火災保険・鍵交換)
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                    ¥35,000 – ¥50,000 (One-time)
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  Mandatory renter’s fire and water damage insurance (¥15,000–¥25,000 for 2 years) plus dimple-key cylinder replacement for physical move-in security (¥15,000–¥25,000).
                </p>
              </div>
            </div>

            {/* Interactive Calculator (5 cols) */}
            <div className="lg:col-span-5 rounded-3xl border-2 border-sky-300 bg-white p-6 sm:p-8 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-sky-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <Calculator className="h-6 w-6 text-sky-700" />
                  <h3 className="text-lg font-black text-slate-950">
                    Move-In Cost Calculator
                  </h3>
                </div>
                <span className="text-xs font-black text-sky-800 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
                  Live Estimator
                </span>
              </div>

              {/* Slider Input */}
              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="rent-slider" className="font-extrabold text-slate-800">
                    Monthly Rent (Yen):
                  </label>
                  <span className="text-lg font-black text-sky-700">
                    ¥{costBreakdown.rent.toLocaleString()} / mo
                  </span>
                </div>
                <input
                  id="rent-slider"
                  type="range"
                  min="40000"
                  max="350000"
                  step="5000"
                  value={rentInput}
                  onChange={(e) => setRentInput(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer h-2"
                />
                <div className="flex justify-between text-xs text-slate-500 font-bold">
                  <span>¥40,000 (Studio)</span>
                  <span>¥120,000 (1LDK)</span>
                  <span>¥350,000 (Luxury)</span>
                </div>
              </div>

              {/* Itemized Calculation Summary */}
              <div className="space-y-2 text-xs sm:text-sm border-y border-slate-100 py-4 font-medium">
                <div className="flex justify-between text-slate-700">
                  <span>First Month's Advance Rent:</span>
                  <span className="font-black text-slate-950">¥{costBreakdown.firstMonthRent.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Security Deposit (Shikikin - 1 mo):</span>
                  <span className="font-black text-slate-950">¥{costBreakdown.deposit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Key Money (Reikin - 1 mo):</span>
                  <span className="font-black text-slate-950">¥{costBreakdown.keyMoney.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Brokerage Commission (1 mo + tax):</span>
                  <span className="font-black text-slate-950">¥{costBreakdown.brokerage.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Guarantor Company (50%):</span>
                  <span className="font-black text-slate-950">¥{costBreakdown.guarantor.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Fire Insurance & Lock Replacement:</span>
                  <span className="font-black text-slate-950">¥{(costBreakdown.insurance + costBreakdown.lockChange).toLocaleString()}</span>
                </div>
              </div>

              {/* Total Estimated Cost Box */}
              <div className="rounded-2xl bg-sky-900 text-white p-5 text-center space-y-1.5 shadow-md">
                <span className="text-xs sm:text-sm font-bold text-sky-200 uppercase tracking-wider block">
                  Estimated Total Move-in Cash Required
                </span>
                <p className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                  ¥{costBreakdown.totalEstimate.toLocaleString()}
                </p>
                <p className="text-xs sm:text-sm text-sky-300 font-bold">
                  Approx. ${costBreakdown.usdEstimate.toLocaleString()} USD (at ¥150 / USD)
                </p>
              </div>

              <p className="text-xs text-slate-600 text-center leading-normal font-medium">
                *Exact amounts vary by building. Properties marked with <strong>Zero Key Money</strong> or <strong>Free Rent 1 Month</strong> reduce this initial expense significantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SECTION 5: EVERYTHING AVAILABLE ON SEAHOME PLATFORM */}
      <section id="all-platform-services" className={`${HUB_CONTAINER} py-16 sm:py-20 space-y-10`}>
        <div className="space-y-3 border-b border-sky-200 pb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-950 text-xs sm:text-sm font-black">
            <Compass className="h-4 w-4 text-sky-700" />
            <span>Platform Directory & Property Verticals</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
            Explore All Property Types & Services Available on Kaishi Seahome
          </h2>
          <p className="text-sm sm:text-base text-slate-700 max-w-4xl leading-relaxed font-medium">
            Kaishi Seahome connects international customers and Japanese property providers across residential, commercial, industrial, automotive, and travel sectors. Here is what is available across our ecosystem:
          </p>
        </div>

        {/* 8 Card Grid of All Platform Offerings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {PLATFORM_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            return (
              <div
                key={sec.id}
                className="group flex flex-col justify-between rounded-3xl border border-sky-100 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Card Thumbnail */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={sec.image}
                      alt={sec.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="rounded-full bg-sky-900/90 text-white text-xs font-black px-3 py-1 backdrop-blur-md">
                        {sec.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-sky-700">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="text-xs font-bold text-slate-500 truncate">
                        {sec.japaneseTitle}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-black text-slate-950 group-hover:text-sky-700 transition-colors leading-snug">
                      {sec.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                      {sec.description}
                    </p>

                    <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-800 font-semibold">
                      {sec.keyHighlights.map((hl, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-sky-600 shrink-0" />
                          <span className="truncate">{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Button Footer */}
                <div className="p-6 pt-0">
                  <Link
                    to={sec.path}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-50 py-3 text-xs sm:text-sm font-bold text-sky-800 transition hover:bg-sky-700 hover:text-white"
                  >
                    <span>Browse Section</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. SECTION 6: FREQUENTLY ASKED QUESTIONS (FAQ) */}
      <section id="faq-section" className="bg-slate-100/70 border-t border-sky-100 py-16 sm:py-20">
        <div className={`${HUB_CONTAINER} space-y-10`}>
          <div className="space-y-3 border-b border-slate-200 pb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-950 text-xs sm:text-sm font-black">
              <HelpCircle className="h-4 w-4 text-sky-700" />
              <span>Customer Help & Clarifications</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
              Frequently Asked Questions for International Customers
            </h2>
            <p className="text-sm sm:text-base text-slate-700 max-w-4xl leading-relaxed font-medium">
              Common questions expats, foreign professionals, students, and businesses ask when renting properties or booking stays in Japan.
            </p>
          </div>

          <div className="space-y-4 max-w-4xl">
            {[
              {
                q: 'Can foreigners rent apartments in Japan without speaking Japanese?',
                a: 'Yes! Kaishi Seahome collaborates directly with multilingual partner agencies and landlords who accept international tenants. Our agents handle the initial communication, Japanese lease contract explanation (Jūsetsu), and setup of utility services in English.',
              },
              {
                q: 'Do I need a Japanese national to act as my guarantor (Hoshonin)?',
                a: 'In modern Japan, over 95% of foreign-friendly apartments utilize institutional Guarantor Companies (Hoshonin-gaisha) instead of an individual guarantor. You simply pay a standard initial fee (typically 40% to 100% of 1 month’s rent) and provide an emergency contact.',
              },
              {
                q: 'What official documents are required to apply for an apartment?',
                a: 'Typically you will need: (1) Valid Passport and Residence Card (Zairyu Card), (2) Certificate of Employment or Offer Letter showing income, (3) Recent Japanese tax slips (Gensen Choshuhyo) or 3 months bank statements, and (4) Japanese mobile phone number.',
              },
              {
                q: 'How long does the tenant screening (Shinsa) and move-in process take?',
                a: 'From property application submission to receiving keys typically takes 7 to 14 days. Screening by the landlord and guarantor company takes 2 to 4 business days, followed by contract drafting and initial invoice wire transfer.',
              },
              {
                q: 'What is Koushinryo (Renewal Fee) and when does it apply?',
                a: 'Standard Japanese residential leases run for 2 years (Futsu Shakuya). When renewing your lease for another 2-year term, landlords typically charge a renewal fee of 1 month’s rent, plus a small administrative fee.',
              },
              {
                q: 'What is the difference between Skeleton and Furnished (Zousaku) commercial shops?',
                a: 'A Skeleton shop is an empty bare concrete shell without plaster, flooring, or ducting—ideal for large brands building custom interiors. A Zousaku shop includes kitchen hoods, grease traps, restrooms, and counters from the previous tenant, saving millions of yen in startup capital.',
              },
            ].map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between p-5 text-left font-bold text-slate-950 hover:text-sky-700 transition"
                  >
                    <span className="text-base sm:text-lg flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-800 text-xs font-black">
                        Q
                      </span>
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-sky-600' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-6 pb-6 pt-4 text-sm sm:text-base text-slate-700 leading-relaxed bg-slate-50/50 font-normal">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. BOTTOM ACTION BANNER */}
      <section className="bg-gradient-to-r from-[#072152] via-sky-900 to-blue-950 py-16 text-white shadow-xl">
        <div className={`${HUB_CONTAINER} flex flex-col md:flex-row items-center justify-between gap-8`}>
          <div className="space-y-2.5 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-black">
              Ready to find your ideal home or business property in Japan?
            </h3>
            <p className="text-sm sm:text-base text-sky-100 font-medium">
              Browse thousands of listings or speak directly with our bilingual customer advisory team.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/seahome-real-estates/rental"
              className="rounded-2xl bg-white px-6 py-4 text-sm sm:text-base font-black text-sky-950 shadow-lg hover:bg-sky-50 transition-all hover:scale-[1.02]"
            >
              Browse Residential Rentals
            </Link>
            <Link
              to="/seahome-real-estates/affiliated-stores"
              className="rounded-2xl border border-white/30 bg-sky-900/60 hover:bg-sky-900 px-6 py-4 text-sm sm:text-base font-black text-white transition-all hover:scale-[1.02]"
            >
              Contact Bilingual Advisor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SeahomeDetailGuidePage;
