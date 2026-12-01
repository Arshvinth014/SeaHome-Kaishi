import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  Bed,
  BookOpen,
  Building2,
  Calculator,
  Calendar,
  Car,
  CheckCircle2,
  ChevronRight,
  Factory,
  FileText,
  Heart,
  Home,
  Landmark,
  MapPin,
  Maximize2,
  Newspaper,
  Hotel,
  Palmtree,
  Search,
  Store,
  Tent,
  User,
  Users,
  Warehouse,
  Wifi,
} from 'lucide-react';
import { resolveSeahomeEmbedUrl } from '../config/seahomeEmbed';
import { navigateSeahomeEmbed, SEAHOME_NAVIGATE_EVENT } from '../utils/seahomeEmbedBridge';
import SeahomeFeaturedPickup from '../components/seahome/SeahomeFeaturedPickup';
import SeahomeFeatureLineup from '../components/seahome/SeahomeFeatureLineup';
import SeahomeHouseFeatures from '../components/seahome/SeahomeHouseFeatures';
import SeahomeLandAndCommercial from '../components/seahome/SeahomeLandAndCommercial';
import SeahomeSearchAndTools from '../components/seahome/SeahomeSearchAndTools';
import SeahomeNewsAndSocial from '../components/seahome/SeahomeNewsAndSocial';
import SeahomeAdPlacement from '../components/seahome/SeahomeAdPlacements';

function embedUrlWithKaishiFlag(base: string): string {
  const sep = base.includes('?') ? '&' : '?';
  return `${base}${sep}kaishi_embed=1`;
}

type HubCard = {
  label: string;
  sub?: string;
  icon: React.ReactNode;
  path: string;
};

/** Shared horizontal inset + max width for all hub sections */
const HUB_CONTAINER = 'mx-auto w-full max-w-6xl px-5 sm:px-8 md:max-w-7xl md:px-10 lg:px-12';

const iconWrap = (children: React.ReactNode) => (
  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-50 to-sky-100/90 text-sky-600 ring-1 ring-sky-200/70 shadow-xs transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-sky-600 group-hover:to-sky-800 group-hover:text-white group-hover:ring-sky-400 sm:h-11 sm:w-11">
    {children}
  </span>
);

const HubCardButton: React.FC<{
  card: HubCard;
  onNavigate: (path: string) => void;
  className?: string;
  large?: boolean;
}> = ({ card, onNavigate, className = '', large }) => (
  <button
    type="button"
    onClick={() => onNavigate(card.path)}
    className={`group relative flex h-full w-full flex-col items-center justify-center gap-1.5 rounded-xl border border-sky-100/90 bg-white/95 px-2.5 py-3.5 text-center shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:border-sky-300 hover:bg-gradient-to-b hover:from-white hover:to-sky-50/70 hover:shadow-md active:scale-95 tv-focusable shimmer-overlay sm:gap-2 sm:px-3.5 sm:py-4 ${className}`}
  >
    {card.icon}
    <span
      className={`line-clamp-2 font-bold leading-snug text-sky-950 transition-colors duration-200 group-hover:text-sky-700 ${large ? 'text-sm sm:text-base' : 'text-[11px] sm:text-xs'
        }`}
    >
      {card.label}
    </span>
    {card.sub ? (
      <span className="line-clamp-1 text-[10px] font-medium text-gray-500 transition-colors group-hover:text-sky-800/80 sm:text-xs">{card.sub}</span>
    ) : null}
  </button>
);

function ColumnHeadingBlock({ title, letter }: { title: string; letter: string }) {
  const gradient = letter === 'R'
    ? 'from-sky-600 via-sky-700 to-indigo-900 shadow-sky-600/25 ring-1 ring-sky-400/30'
    : letter === 'B'
      ? 'from-amber-500 via-amber-600 to-amber-800 shadow-amber-500/25 ring-1 ring-amber-400/30'
      : 'from-emerald-500 via-teal-600 to-sky-800 shadow-emerald-500/25 ring-1 ring-teal-400/30';

  return (
    <div className="mb-4 flex items-center justify-center gap-3 border-b border-sky-100/80 pb-4">
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-sm font-extrabold text-white shadow-md transition-transform duration-300 hover:scale-105 sm:h-12 sm:w-12 sm:text-base`}>
        {letter}
      </div>
      <h2 className="text-lg font-extrabold tracking-tight text-sky-950 sm:text-xl">{title}</h2>
    </div>
  );
}

type CuratedApartment = {
  id: string;
  badge: string;
  badgeColor: string;
  location: string;
  title: string;
  beds: string;
  baths: string;
  area: string;
  usdPrice: string;
  jpyPrice: string;
  image: string;
  path: string;
};

const CURATED_JAPAN_APARTMENTS: CuratedApartment[] = [
  {
    id: 'jp-apt-1',
    badge: 'OCEANFRONT',
    badgeColor: 'bg-[#0B3B7B]',
    location: 'Minato-ku, Roppongi, Tokyo',
    title: 'Modern 2-Bedroom Panorama',
    beds: '2 Beds',
    baths: '2 Baths',
    area: '980 sq.ft',
    usdPrice: '$1,850',
    jpyPrice: '¥280,000',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&auto=format&fit=crop&q=80',
    path: '/seahome-real-estates/rental',
  },
  {
    id: 'jp-apt-2',
    badge: 'HILL COUNTRY',
    badgeColor: 'bg-[#2E7D32]',
    location: 'Higashiyama, Kyoto Hills',
    title: 'Colonial 3-Bedroom Veranda Villa',
    beds: '3 Beds',
    baths: '2 Baths',
    area: '1,600 sq.ft',
    usdPrice: '$1,450',
    jpyPrice: '¥220,000',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&auto=format&fit=crop&q=80',
    path: '/seahome-real-estates/JapanVillasPage',
  },
  {
    id: 'jp-apt-3',
    badge: 'SEA BREEZE',
    badgeColor: 'bg-[#0288D1]',
    location: 'Minatomirai, Yokohama Bay',
    title: 'Sea View 2-Bed Luxury Condo',
    beds: '2 Beds',
    baths: '2 Baths',
    area: '1,000 sq.ft',
    usdPrice: '$1,950',
    jpyPrice: '¥295,000',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&auto=format&fit=crop&q=80',
    path: '/seahome-real-estates/rental',
  },
  {
    id: 'jp-apt-4',
    badge: 'PRIVATE POOL',
    badgeColor: 'bg-[#E65100]',
    location: 'Kamakura, Shonan Coastal Strip',
    title: 'Modern 3-Bedroom Beach Villa',
    beds: '3 Beds',
    baths: '3 Baths',
    area: '1,400 sq.ft',
    usdPrice: '$2,100',
    jpyPrice: '¥320,000',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop&q=80',
    path: '/seahome-real-estates/JapanVillasPage',
  },
];

type PrimeRegion = {
  id: string;
  name: string;
  avgPrice?: string;
  bullets: string;
  image: string;
  path: string;
};

const PRIME_JAPAN_REGIONS_ROW1: PrimeRegion[] = [
  {
    id: 'region-tokyo',
    name: 'Tokyo Metropolis',
    avgPrice: 'Avg $1,250/mo',
    bullets: '850 Homes • International Schools • High-Speed Fiber',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&auto=format&fit=crop&q=80',
    path: '/seahome-real-estates/rental',
  },
  {
    id: 'region-shonan',
    name: 'Shonan & Southern Coast',
    avgPrice: 'Avg $1,100/mo',
    bullets: '420 Homes • Expat Cafes • Historic Temples',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
    path: '/seahome-real-estates/JapanVillasPage',
  },
];

const PRIME_JAPAN_REGIONS_ROW2: PrimeRegion[] = [
  {
    id: 'region-kyoto',
    name: 'Kyoto Cultural Capital',
    bullets: '380 Homes • UNESCO Heritage & Dining',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&auto=format&fit=crop&q=80',
    path: '/seahome-real-estates/JapanVillasPage',
  },
  {
    id: 'region-fuji',
    name: 'Hakone & Fuji Springs',
    bullets: '210 Homes • Onsen Hot Springs • Mountain Vistas',
    image: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=800&auto=format&fit=crop&q=80',
    path: '/seahome-real-estates/JapanRyokanOnsenPage',
  },
  {
    id: 'region-okinawa',
    name: 'Okinawa Tropical Islands',
    bullets: '185 Homes • Coral Beaches • 25 Min from Airport',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80',
    path: '/seahome-real-estates/JapanHotelsPage',
  },
];

const SeahomeRealEstates: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const embedUrl = useMemo(() => embedUrlWithKaishiFlag(resolveSeahomeEmbedUrl()), []);
  const [mode, setMode] = useState<'hub' | 'embed'>('hub');
  const [heroTab, setHeroTab] = useState<'rent' | 'buy' | 'nomad'>('rent');
  const [destination, setDestination] = useState('Tokyo, Osaka or Kyoto');
  const [propertyType, setPropertyType] = useState('Modern City Apartment');
  const [budget, setBudget] = useState('¥150,000 - ¥280,000 / mo');
  const [favoriteListings, setFavoriteListings] = useState<Set<string>>(new Set());

  const toggleListingFavorite = (id: string) => {
    setFavoriteListings((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  useEffect(() => {
    if ((location.state as { seahomeHub?: boolean } | null)?.seahomeHub) {
      setMode('hub');
    }
  }, [location.state, location.key]);
  const [embedPath, setEmbedPath] = useState('/properties');
  const openEmbed = useCallback((path: string) => {
    setEmbedPath(path.startsWith('/') ? path : `/${path}`);
    setMode('embed');
  }, []);

  useEffect(() => {
    if (mode !== 'embed') return;
    const t = window.setTimeout(() => navigateSeahomeEmbed(embedPath), 300);
    return () => window.clearTimeout(t);
  }, [mode, embedPath]);

  useEffect(() => {
    const onNav = (e: Event) => {
      const path = (e as CustomEvent<{ path: string }>).detail?.path;
      if (path) openEmbed(path);
    };
    window.addEventListener(SEAHOME_NAVIGATE_EVENT, onNav);
    return () => window.removeEventListener(SEAHOME_NAVIGATE_EVENT, onNav);
  }, [openEmbed]);

  const go = useCallback(
    (path: string) => {
      if (path.startsWith('/seahome-real-estates/')) {
        navigate(path);
        return;
      }
      openEmbed(path);
    },
    [navigate, openEmbed]
  );

  const handleHeroSearch = useCallback(() => {
    if (heroTab === 'buy') {
      go('/buy-properties');
    } else if (heroTab === 'nomad') {
      navigate('/seahome-real-estates/JapanHotelsPage');
    } else {
      navigate('/seahome-real-estates/rental');
    }
  }, [heroTab, go, navigate]);

  if (mode === 'embed') {
    return (
      <div className="flex w-full flex-col bg-slate-100" style={{ height: 'calc(100vh - 4rem)' }}>
        <div className={`flex shrink-0 flex-wrap items-center gap-2 border-b border-sky-100 bg-white py-2.5 sm:gap-3 ${HUB_CONTAINER}`}>
          <button
            type="button"
            onClick={() => setMode('hub')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-sm font-semibold text-sky-900 transition hover:bg-sky-100"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to services
          </button>
          <span className="text-sm text-gray-600">Browsing Seahome property listings</span>
          <Link
            to="/"
            className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-sky-700 px-3 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:from-purple-700 hover:to-sky-800"
          >
            <Home className="h-4 w-4 shrink-0" aria-hidden />
            Kaishi Nihon Home
          </Link>
        </div>
        <iframe
          title="Seahome Real Estates"
          src={embedUrl}
          className="block min-h-0 flex-1 w-full border-0"
          allow="geolocation; clipboard-write; fullscreen; payment"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    );
  }

  const RENT_PRIMARY: HubCard = {
    label: 'Residential Rentals',
    sub: 'Apartments & houses',
    icon: iconWrap(<Home className="h-6 w-6" strokeWidth={1.75} />),
    path: '/seahome-real-estates/rental',
  };

  const rentGrid: HubCard[] = [
    { label: 'Rental Shop', icon: iconWrap(<Store className="h-5 w-5" />), path: '/seahome-real-estates/rental-shop' },
    { label: 'Rental Office', icon: iconWrap(<Building2 className="h-5 w-5" />), path: '/seahome-real-estates/rental-office' },
    { label: 'Rental Land', icon: iconWrap(<MapPin className="h-5 w-5" />), path: '/seahome-real-estates/rental-land' },
    { label: 'Parking', icon: iconWrap(<Car className="h-5 w-5" />), path: '/seahome-real-estates/parking' },
    { label: 'Warehouse', icon: iconWrap(<Warehouse className="h-5 w-5" />), path: '/seahome-real-estates/warehouse' },
    { label: 'Building / Other', icon: iconWrap(<Factory className="h-5 w-5" />), path: '/seahome-real-estates/rental-building-other' },
  ];

  const buyResidential: HubCard[] = [
    { label: 'Apartments & Condos', icon: iconWrap(<Building2 className="h-5 w-5" />), path: '/buy-properties' },
    { label: 'Detached Houses', icon: iconWrap(<Home className="h-5 w-5" />), path: '/buy-properties' },
    { label: 'Land for Sale', icon: iconWrap(<MapPin className="h-5 w-5" />), path: '/buy-properties' },
    { label: 'Custom-Built Homes', icon: iconWrap(<Home className="h-5 w-5" />), path: '/buy-properties' },
  ];

  const buyCommercial: HubCard[] = [
    { label: 'Shops', icon: iconWrap(<Store className="h-5 w-5" />), path: '/commercial-properties' },
    { label: 'Offices', icon: iconWrap(<Landmark className="h-5 w-5" />), path: '/commercial-properties' },
    { label: 'Buildings', icon: iconWrap(<Factory className="h-5 w-5" />), path: '/commercial-properties' },
  ];

  const BOOKINGS_PRIMARY: HubCard = {
    label: 'Hotels',
    sub: 'Business, city & resort stays',
    icon: iconWrap(<Hotel className="h-6 w-6" strokeWidth={1.75} />),
    path: '/seahome-real-estates/JapanHotelsPage',
  };

  const bookingsGrid: HubCard[] = [
    { label: 'Villas', sub: 'Private homes & resorts', icon: iconWrap(<Palmtree className="h-5 w-5" />), path: '/seahome-real-estates/JapanVillasPage' },
    { label: 'Ryokan & onsen', sub: 'Traditional inns', icon: iconWrap(<Tent className="h-5 w-5" />), path: '/seahome-real-estates/JapanRyokanOnsenPage' },
    { label: 'Guesthouses', sub: 'Hostels & budget stays', icon: iconWrap(<Users className="h-5 w-5" />), path: '/properties' },
    { label: 'Minpaku', sub: 'Short-term rentals', icon: iconWrap(<Home className="h-5 w-5" />), path: '/properties' },
    { label: 'Monthly stays', sub: 'Serviced apartments', icon: iconWrap(<Building2 className="h-5 w-5" />), path: '/properties' },
    { label: 'Tours & activities', sub: 'Experiences in Japan', icon: iconWrap(<MapPin className="h-5 w-5" />), path: '/properties' },
  ];

  return (
    <div className="w-full bg-slate-50/90 text-gray-900 pb-8 animate-fade-in-up">
      {/* Sub-header utilities */}
      <div className="border-b border-sky-100/80 bg-white/95 backdrop-blur-md sticky top-0 z-30 shadow-xs">
        <div className={`flex flex-wrap items-center justify-between gap-3 py-3 ${HUB_CONTAINER}`}>
          <p className="text-xs font-semibold text-sky-950 sm:text-sm flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="font-extrabold text-sky-800">12,400+</span> listings nationwide · Updated daily · Operated by{' '}
            <span className="font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-200/60">Kaishi Nihon × Seahome</span>
          </p>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button type="button" className="rounded-lg p-2 text-sky-800 transition-colors hover:bg-sky-100/80 active:scale-90 tv-focusable" aria-label="Favorites">
              <Heart className="h-5 w-5" />
            </button>
            <button type="button" className="rounded-lg p-2 text-sky-800 transition-colors hover:bg-sky-100/80 active:scale-90 tv-focusable" aria-label="My page">
              <User className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-width Hero Section matching reference design with Japan content */}
      <section className="relative w-full overflow-hidden min-h-[580px] lg:min-h-[640px] flex items-center justify-center py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
        {/* Full-width background image */}
        <img
          src="/JapanHomePageHeroSection.jpg"
          alt="Find Your Sanctuary in Japan"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />

        {/* Cinematic gradient overlay for contrast and legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/10 to-black/30 pointer-events-none" />

        {/* Centered Content Stack */}
        <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center gap-5 sm:gap-6">
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-slate-800 text-[11px] sm:text-xs font-black tracking-wide shadow-md border border-white/80">
            <span className="w-2 h-2 rounded-full bg-[#0066FF] animate-pulse" />
            <span>JAPAN'S #1 EXPAT &amp; FOREIGNER VERIFIED REAL ESTATE</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-[#0066FF]" />
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-black text-white tracking-tight leading-[1.12] drop-shadow-md">
            Find Your Sanctuary <br className="hidden sm:inline" />
            In Vibrant Japan
          </h1>

          {/* Frosted Glass Subtitle Box */}
          <div className="bg-white/20 backdrop-blur-md border border-white/35 rounded-2xl sm:rounded-full px-6 sm:px-10 py-3 sm:py-3.5 max-w-3xl text-center shadow-lg">
            <p className="text-white text-xs sm:text-sm font-medium leading-relaxed drop-shadow-xs">
              Premium villas, oceanfront condos, and tranquil traditional machiya with 100% legal title diligence, escrow safety, and dedicated bilingual advisors.
            </p>
          </div>

          {/* Three Feature Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-slate-800 text-xs font-bold shadow-md">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0066FF]" />
              <span>100% Verified Deeds</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-slate-800 text-xs font-bold shadow-md">
              <FileText className="w-3.5 h-3.5 text-[#0066FF]" />
              <span>Bilingual Leases (EN/JA)</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-slate-800 text-xs font-bold shadow-md">
              <Wifi className="w-3.5 h-3.5 text-[#0066FF]" />
              <span>Fiber Optic 300Mbps Ready</span>
            </span>
          </div>

          {/* Floating Search Card */}
          <div className="w-full max-w-4xl bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-2xl shadow-black/40 border border-white/80 mt-2">
            {/* Tabs */}
            <div className="flex items-center gap-1.5 sm:gap-2 mb-3.5 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => setHeroTab('rent')}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${heroTab === 'rent'
                  ? 'bg-[#0B3B7B] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
              >
                Rent Property
              </button>
              <button
                type="button"
                onClick={() => setHeroTab('buy')}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${heroTab === 'buy'
                  ? 'bg-[#0B3B7B] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
              >
                Buy Property
              </button>
              <button
                type="button"
                onClick={() => setHeroTab('nomad')}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${heroTab === 'nomad'
                  ? 'bg-[#0B3B7B] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
              >
                Short Nomad Stay
              </button>
            </div>

            {/* Input Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 sm:gap-3">
              {/* Destination Field */}
              <div className="lg:col-span-4 bg-slate-50/90 hover:bg-slate-50 border border-slate-200/90 rounded-xl sm:rounded-2xl p-2.5 px-3.5 text-left flex flex-col justify-center focus-within:ring-2 focus-within:ring-[#0066FF]/30 focus-within:border-[#0066FF] transition-all">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">DESTINATION</span>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Tokyo, Osaka or Kyoto"
                  className="w-full bg-transparent text-xs sm:text-sm font-bold text-slate-800 placeholder-slate-400 focus:outline-none"
                />
              </div>

              {/* Property Type Field */}
              <div className="lg:col-span-3 bg-slate-50/90 hover:bg-slate-50 border border-slate-200/90 rounded-xl sm:rounded-2xl p-2.5 px-3.5 text-left flex flex-col justify-center focus-within:ring-2 focus-within:ring-[#0066FF]/30 focus-within:border-[#0066FF] transition-all">
                <div className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  <Building2 className="w-3 h-3 text-[#0066FF]" />
                  <span>PROPERTY TYPE</span>
                </div>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-bold text-slate-800 focus:outline-none cursor-pointer"
                >
                  <option value="Modern City Apartment">Modern City Apartment</option>
                  <option value="Luxury Beach Villa">Luxury Beach Villa</option>
                  <option value="Traditional Machiya">Traditional Machiya</option>
                  <option value="Detached House">Detached House</option>
                  <option value="Commercial &amp; Office">Commercial &amp; Office</option>
                </select>
              </div>

              {/* Monthly Budget Field */}
              <div className="lg:col-span-3 bg-slate-50/90 hover:bg-slate-50 border border-slate-200/90 rounded-xl sm:rounded-2xl p-2.5 px-3.5 text-left flex flex-col justify-center focus-within:ring-2 focus-within:ring-[#0066FF]/30 focus-within:border-[#0066FF] transition-all">
                <div className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  <Calendar className="w-3 h-3 text-[#0066FF]" />
                  <span>MONTHLY BUDGET</span>
                </div>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-bold text-slate-800 focus:outline-none cursor-pointer"
                >
                  <option value="¥80,000 - ¥150,000 / mo">¥80,000 - ¥150,000 / mo</option>
                  <option value="¥150,000 - ¥280,000 / mo">¥150,000 - ¥280,000 / mo</option>
                  <option value="¥280,000 - ¥500,000 / mo">¥280,000 - ¥500,000 / mo</option>
                  <option value="¥500,000+ / mo">¥500,000+ / mo</option>
                </select>
              </div>

              {/* Search Button */}
              <div className="lg:col-span-2 flex items-stretch">
                <button
                  type="button"
                  onClick={handleHeroSearch}
                  className="w-full bg-[#0B3B7B] hover:bg-[#07254d] active:scale-95 text-white font-extrabold text-sm rounded-xl sm:rounded-2xl py-3 sm:py-0 flex items-center justify-center gap-2 shadow-lg shadow-sky-950/20 transition-all duration-200 cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>Search</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={`py-8 sm:py-10 ${HUB_CONTAINER}`}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-5 xl:gap-6">
          {/* Rent */}
          <div className="flex flex-col rounded-2xl border border-sky-100 bg-white/95 p-4.5 shadow-sm transition-all duration-300 hover:border-sky-300 hover:shadow-xl sm:p-5">
            <ColumnHeadingBlock title="Rent" letter="R" />
            <div className="flex flex-1 flex-col gap-3">
              <HubCardButton card={RENT_PRIMARY} onNavigate={go} large className="min-h-[120px]" />
              <p className="text-center text-[10px] font-extrabold uppercase tracking-wider text-amber-800 bg-amber-50/80 py-1 rounded-md border border-amber-200/60 sm:text-xs">
                Trusted by international students
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5">
                {rentGrid.map((card) => (
                  <HubCardButton key={card.label} card={card} onNavigate={go} className="min-h-[92px]" />
                ))}
              </div>
            </div>
          </div>

          {/* Buy */}
          <div className="flex flex-col rounded-2xl border border-amber-100 bg-white/95 p-4.5 shadow-sm transition-all duration-300 hover:border-amber-300 hover:shadow-xl sm:p-5">
            <ColumnHeadingBlock title="Buy" letter="B" />
            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              {buyResidential.map((card) => (
                <HubCardButton key={card.label} card={card} onNavigate={go} className="min-h-[100px]" />
              ))}
            </div>
            <p className="my-3 text-center text-[11px] font-extrabold uppercase tracking-wider text-gray-500 bg-gray-100/70 py-1 rounded-md">
              Commercial
            </p>
            <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
              {buyCommercial.map((card) => (
                <HubCardButton key={card.label} card={card} onNavigate={go} className="min-h-[88px]" />
              ))}
            </div>
          </div>

          {/* Bookings */}
          <div className="flex flex-col rounded-2xl border border-teal-100 bg-white/95 p-4.5 shadow-sm transition-all duration-300 hover:border-teal-300 hover:shadow-xl sm:p-5">
            <ColumnHeadingBlock title="Bookings" letter="K" />
            <div className="flex flex-1 flex-col gap-3">
              <HubCardButton card={BOOKINGS_PRIMARY} onNavigate={go} large className="min-h-[120px]" />
              <p className="text-center text-[10px] font-extrabold uppercase tracking-wider text-teal-800 bg-teal-50/80 py-1 rounded-md border border-teal-200/60 sm:text-xs">
                Stays & experiences across Japan
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5">
                {bookingsGrid.map((card) => (
                  <HubCardButton key={card.label} card={card} onNavigate={go} className="min-h-[92px]" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SeahomeAdPlacement placement="afterHub" containerClass={HUB_CONTAINER} />

      {/* Curated Selection: Featured Apartments in Japan */}
      <section className={`py-6 sm:py-8 ${HUB_CONTAINER}`}>
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0066FF]">
              <span>CURATED SELECTION</span>
              <span>•</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0A2540] tracking-tight mt-1">
              Featured Apartments in Japan
            </h2>
          </div>
          <button
            type="button"
            onClick={() => go('/seahome-real-estates/rental')}
            className="group inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#0066FF] hover:text-blue-800 transition-colors cursor-pointer"
          >
            <span>Explore all 1,420+ listings</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {CURATED_JAPAN_APARTMENTS.map((item) => (
            <div
              key={item.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl"
            >
              {/* Image Container */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Badge */}
                <span
                  className={`absolute top-3 left-3 rounded-md px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm ${item.badgeColor}`}
                >
                  {item.badge}
                </span>
                {/* Heart Favorite */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleListingFavorite(item.id);
                  }}
                  className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-md backdrop-blur-xs transition-transform hover:scale-110 hover:text-rose-500 active:scale-95"
                  aria-label="Add to favorites"
                >
                  <Heart
                    className={`h-4 w-4 transition-colors ${favoriteListings.has(item.id)
                        ? 'fill-rose-500 text-rose-500'
                        : 'text-slate-600'
                      }`}
                  />
                </button>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-4 bg-gradient-to-b from-white to-sky-50/20">
                <div className="space-y-1.5">
                  {/* Location with Pin */}
                  <div className="flex items-center gap-1 text-[11px] font-bold text-sky-600 line-clamp-1">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-500" />
                    <span>{item.location}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm font-extrabold text-slate-900 line-clamp-1 group-hover:text-sky-600 transition-colors">
                    {item.title}
                  </h3>

                  {/* Specs */}
                  <div className="flex items-center gap-3 pt-1 text-[11px] font-medium text-slate-400">
                    <span className="flex items-center gap-1">
                      <Bed className="h-3.5 w-3.5 text-slate-400" /> {item.beds}
                    </span>
                    <span className="flex items-center gap-1">
                      <Bath className="h-3.5 w-3.5 text-slate-400" /> {item.baths}
                    </span>
                    <span className="flex items-center gap-1">
                      <Maximize2 className="h-3.5 w-3.5 text-slate-400" /> {item.area}
                    </span>
                  </div>
                </div>

                {/* Footer Price & Details */}
                <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-3">
                  <div className="leading-tight">
                    <div className="text-base font-black text-[#0B3B7B]">
                      {item.usdPrice}{' '}
                      <span className="text-[11px] font-semibold text-slate-500">/ mo</span>
                    </div>
                    <div className="text-[10px] font-bold text-slate-400">
                      {item.jpyPrice}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => go(item.path)}
                    className="inline-flex items-center gap-0.5 text-xs font-bold text-[#0066FF] hover:text-blue-800 transition-colors cursor-pointer"
                  >
                    <span>Details</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SeahomeFeaturedPickup onNavigate={go} containerClass={HUB_CONTAINER} />

      <SeahomeAdPlacement placement="midFeatured" containerClass={HUB_CONTAINER} />

      {/* Destinations: Explore Prime Japanese Regions */}
      <section className={`py-6 sm:py-10 ${HUB_CONTAINER}`}>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <span className="text-xs font-black uppercase tracking-wider text-[#0066FF] block">
            DESTINATIONS
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-[#0A2540] tracking-tight mt-1.5">
            Explore Prime Japanese Regions
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-2 leading-relaxed">
            Whether seeking metropolitan convenience, UNESCO heritage cultural living, or tranquil onsen mountain sanctuaries.
          </p>
        </div>

        {/* Row 1: 2 Large Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {PRIME_JAPAN_REGIONS_ROW1.map((region) => (
            <div
              key={region.id}
              onClick={() => go(region.path)}
              className="group relative h-[240px] sm:h-[280px] w-full overflow-hidden rounded-3xl shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl cursor-pointer"
            >
              {/* Background Image */}
              <img
                src={region.image}
                alt={region.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15 group-hover:from-black/90 transition-colors" />

              {/* Price Badge */}
              {region.avgPrice && (
                <div className="absolute top-4 right-4 rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-black text-slate-800 shadow-md backdrop-blur-md border border-white/70">
                  {region.avgPrice}
                </div>
              )}

              {/* Bottom Content */}
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <h3 className="text-xl sm:text-2xl font-black tracking-tight drop-shadow-sm group-hover:text-sky-300 transition-colors">
                  {region.name}
                </h3>
                <p className="mt-1 text-xs sm:text-[13px] font-medium text-slate-200/90 drop-shadow-xs">
                  {region.bullets}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2: 3 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-5 sm:mt-6">
          {PRIME_JAPAN_REGIONS_ROW2.map((region) => (
            <div
              key={region.id}
              onClick={() => go(region.path)}
              className="group relative h-[210px] sm:h-[230px] w-full overflow-hidden rounded-3xl shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl cursor-pointer"
            >
              {/* Background Image */}
              <img
                src={region.image}
                alt={region.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 group-hover:from-black/90 transition-colors" />

              {/* Bottom Content */}
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <h3 className="text-lg sm:text-xl font-black tracking-tight drop-shadow-sm group-hover:text-sky-300 transition-colors">
                  {region.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-200/90 drop-shadow-xs">
                  {region.bullets}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SeahomeFeatureLineup onNavigate={go} containerClass={HUB_CONTAINER} />

      <SeahomeAdPlacement placement="midLineup" containerClass={HUB_CONTAINER} />

      <SeahomeHouseFeatures onNavigate={go} containerClass={HUB_CONTAINER} />

      <SeahomeLandAndCommercial onNavigate={go} containerClass={HUB_CONTAINER} />

      <SeahomeAdPlacement placement="beforeTools" containerClass={HUB_CONTAINER} />

      <SeahomeSearchAndTools onNavigate={go} containerClass={HUB_CONTAINER} />

      <SeahomeNewsAndSocial onNavigate={go} containerClass={HUB_CONTAINER} />

      <SeahomeAdPlacement placement="footerBand" containerClass={HUB_CONTAINER} />

      {/* Quick links */}
      <nav className="w-full border-b border-gray-100 bg-white/90 py-4 shadow-2xs" aria-label="Resources">
        <ul className={`flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-bold text-sky-900 ${HUB_CONTAINER}`}>
          {[
            { label: 'Property Library', path: '/properties', icon: BookOpen },
            { label: 'Area Guides', path: '/blog', icon: BookOpen },
            { label: 'Mortgage Calculator', path: '/properties', icon: Calculator },
            { label: 'Japan News', path: '/seahome-real-estates/news', icon: Newspaper },
          ].map(({ label, path, icon: Icon }) => (
            <li key={label}>
              <button
                type="button"
                onClick={() => go(path)}
                className="inline-flex items-center gap-1.5 transition-all duration-200 hover:text-sky-600 hover:scale-105 active:scale-95 tv-focusable"
              >
                <Icon className="h-4 w-4 text-sky-500" aria-hidden />
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer with Prominent News Tab & Centered Powered By Line */}
      <footer className="w-full border-t border-sky-100 bg-gradient-to-b from-white to-sky-50/70 py-8 text-center">
        <div className={`${HUB_CONTAINER} flex flex-col items-center gap-5`}>
          {/* Visible Footer News Tab CTA */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/seahome-real-estates/news"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-sky-600 via-sky-700 to-blue-800 px-5 py-2.5 text-sm font-extrabold text-white shadow-md shadow-sky-900/15 ring-1 ring-sky-400/40 transition-all duration-200 hover:-translate-y-0.5 hover:from-sky-500 hover:to-blue-700 hover:shadow-lg"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-200 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
              <Newspaper className="h-4 w-4 text-sky-100" aria-hidden />
              <span>News</span>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-bold tracking-wide text-sky-50">
                Japan Updates
              </span>
              <ArrowRight className="h-4 w-4 text-sky-200 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>

          <div className="h-px w-full max-w-md bg-gradient-to-r from-transparent via-sky-200 to-transparent" />

          {/* Centered Last Line */}
          <p className="text-xs font-semibold text-slate-500">
            Powered By{' '}
            <Link
              to="/"
              className="font-bold text-slate-700 hover:text-sky-600 transition-colors"
            >
              Kaishi Nihon
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default SeahomeRealEstates;
