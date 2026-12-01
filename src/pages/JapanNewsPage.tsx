import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Newspaper,
  ChevronRight,
  Search,
  Clock,
  Calendar,
  TrendingUp,
  Building2,
  Compass,
  ShieldCheck,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  X,
  Tag,
  MapPin,
  Sparkles,
  BookOpen,
  Hotel,
  KeyRound,
  Briefcase,
} from 'lucide-react';

const HUB_CONTAINER = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';

export type NewsCategory =
  | 'All'
  | 'Market & Rents'
  | 'Kaishi Updates'
  | 'Policy & Living'
  | 'Commercial & Office'
  | 'Travel & Stays';

export interface JapanNewsArticle {
  id: string;
  title: string;
  japaneseTag: string;
  category: Exclude<NewsCategory, 'All'>;
  publishedAt: string;
  readTime: string;
  region: string;
  author: string;
  authorRole: string;
  featured?: boolean;
  isBreaking?: boolean;
  coverImage: string;
  excerpt: string;
  body: string[];
  keyTakeaways: string[];
  relatedLinkLabel: string;
  relatedLinkPath: string;
}

const NEWS_CATEGORIES: NewsCategory[] = [
  'All',
  'Market & Rents',
  'Kaishi Updates',
  'Policy & Living',
  'Commercial & Office',
  'Travel & Stays',
];

export const JAPAN_NEWS_ARTICLES: JapanNewsArticle[] = [
  {
    id: 'tokyo-23-wards-rent-outlook-2026',
    title: 'Tokyo 23 Wards Rental Market Report: 1DK & 1LDK Demand Hits Five-Year High',
    japaneseTag: '東京23区 賃貸市場レポート',
    category: 'Market & Rents',
    publishedAt: 'November 28, 2026',
    readTime: '5 min read',
    region: 'Tokyo Metropolis',
    author: 'Kenji Takahashi',
    authorRole: 'Chief Real Estate Analyst · Kaishi Research Desk',
    featured: true,
    isBreaking: true,
    coverImage: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1400&auto=format&fit=crop&q=80',
    excerpt:
      'Strong inflow of international professionals, hybrid-work demand for separated dining and work zones, and renovated mid-rise mansions are reshaping average monthly rents across central and western Tokyo.',
    body: [
      'Across Tokyo’s 23 special wards, demand for well-zoned 1DK, 1LDK, and 2LDK apartments has accelerated sharply through late 2026. Data compiled across Kaishi Seahome’s residential listings shows that renters increasingly prioritize separated workspaces and high-speed fiber readiness over ultra-compact 1R studios.',
      'While flagship central wards such as Minato, Shibuya, and Chiyoda continue to command premium rents averaging ¥155,000 to ¥230,000 for modern 1LDK residences, commuter-friendly hubs along the JR Chuo, Tokyu Toyoko, and Odakyu lines—including Nakano, Suginami, Setagaya, and Meguro—have emerged as the fastest-moving neighborhoods for bilingual tenants.',
      'Property owners are responding by modernizing 1990s and 2000s reinforced-concrete mansions with peninsula kitchens, separate bath-and-toilet (B/T Betsu) suites, and parcel delivery lockers. At the same time, zero-key-money (Reikin ¥0) campaigns are expanding in outer wards to attract long-term corporate and international residents.',
    ],
    keyTakeaways: [
      '1LDK and renovated 1DK layouts lead occupancy across Tokyo 23 wards due to hybrid remote work.',
      'Western Tokyo commuter corridors offer 18%–25% better floor-area value than central business wards.',
      'Verified bilingual support and transparent upfront cost breakdowns shorten lease approval times by up to 40%.',
    ],
    relatedLinkLabel: 'Browse Residential Rentals in Japan',
    relatedLinkPath: '/seahome-real-estates/rental',
  },
  {
    id: 'kaishi-seahome-housing-guide-launch',
    title: 'Kaishi Seahome Launches Interactive Floor Plan Blueprints for 1R through 3LDK+ Homes',
    japaneseTag: '海星シーホーム 新機能リリース',
    category: 'Kaishi Updates',
    publishedAt: 'November 26, 2026',
    readTime: '4 min read',
    region: 'Nationwide Japan',
    author: 'Mina Sato',
    authorRole: 'Product & Customer Experience Lead',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80',
    excerpt:
      'International movers can now compare architectural floor plans, decode Japanese room abbreviations (L, D, K, UB, WC, S), and estimate initial move-in budgets in JPY and USD before booking a viewing.',
    body: [
      'Understanding Japanese apartment codes—from compact 1R studios and 1K corridors to spacious 2LDK and 3LDK+ family residences—has long been one of the biggest hurdles for newcomers relocating to Japan. Today, Kaishi Seahome officially expands its Detail Knowledge Center with architectural blueprints across all seven primary room layouts.',
      'Every floor plan comes paired with a plain-English architectural legend explaining Genkan entryways, Unit Baths (UB), washlet toilets (WC), storage closets (S), and Tatami mat sizing (Jo). Prospective tenants can switch seamlessly between floor-plan schematics and furnished interior perspectives.',
      'Alongside layout decoding, the updated portal features an interactive Shikikin (deposit) and Reikin (key money) upfront cost estimator, giving renters and families full clarity on total move-in budgets before submitting an application.',
    ],
    keyTakeaways: [
      'Full interactive blueprint library covering 1R, 1K, 1DK, 1LDK, 2DK, 2LDK, and 3LDK+ layouts.',
      'Built-in JPY & USD initial move-in cost calculator detailing deposit, key money, guarantor, and insurance fees.',
      'Accessible directly from the top navigation Detail tab across desktop and mobile.',
    ],
    relatedLinkLabel: 'Open the Housing & Layout Detail Guide',
    relatedLinkPath: '/seahome-real-estates/details',
  },
  {
    id: 'spring-moving-season-international-renters',
    title: 'Preparing for Japan’s Peak Spring Moving Season: Timeline & Zero-Deposit Tips',
    japaneseTag: '春の引越しシーズン対策ガイド',
    category: 'Policy & Living',
    publishedAt: 'November 24, 2026',
    readTime: '6 min read',
    region: 'Tokyo · Osaka · Kyoto',
    author: 'S. Ito',
    authorRole: 'Licensed Real Estate Advisor (Takken-shi)',
    coverImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&auto=format&fit=crop&q=80',
    excerpt:
      'Between February and April, Japan’s academic and corporate fiscal calendars trigger the busiest rental turnover of the year. Here is how early preparation secures better units and lower upfront fees.',
    body: [
      'In Japan, the fiscal and academic year begins on April 1. As a result, February and March bring a dramatic surge in apartment listings—as well as fierce competition for newly vacated units within 10 minutes of major train stations.',
      'For international students, researchers, and newly relocated professionals, beginning the search 4 to 6 weeks prior to your intended move-in date provides the strongest balance of inventory and negotiation leverage. Preparing key documents early—including passport, Residence Card (Zairyu Card) or Certificate of Eligibility (COE), and proof of enrollment or employment—ensures fast guarantor screening.',
      'Through Kaishi Seahome’s bilingual advisor network, applicants can also filter specifically for No Key Money (Reikin ¥0) and foreigner-friendly guarantor companies, cutting initial move-in expenditure significantly during peak season.',
    ],
    keyTakeaways: [
      'Start shortlisting neighborhoods and station lines 4–6 weeks before your target move-in date.',
      'Have employment offers, COE/visa documentation, and emergency contact details ready for rapid screening.',
      'Use Kaishi Seahome’s route-map search to explore quieter stations just 2 stops outside major hubs.',
    ],
    relatedLinkLabel: 'Search Rentals by Train Line & Station',
    relatedLinkPath: '/seahome-real-estates/rental',
  },
  {
    id: 'kaishi-japan-travel-journal-hotels',
    title: 'Japan Inbound Travel Surges: New Curated Hotels, Onsen Ryokans & Editorial Guides',
    japaneseTag: '日本トラベル・ホテル＆旅館特集',
    category: 'Travel & Stays',
    publishedAt: 'November 21, 2026',
    readTime: '4 min read',
    region: 'Kyoto · Hakone · Hokkaido · Okinawa',
    author: 'Haruka Fujimoto',
    authorRole: 'Hospitality & Destination Editor',
    coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&auto=format&fit=crop&q=80',
    excerpt:
      'With record autumn foliage and winter ski bookings across Japan, Kaishi Seahome debuts its Japan Travel Journal alongside verified hotel, luxury villa, and traditional ryokan reservation channels.',
    body: [
      'Travelers visiting Japan in 2026 are looking beyond single-city itineraries, combining metropolitan stays in Tokyo and Osaka with serene hot-spring retreats in Hakone, powder-snow escapes in Hokkaido, and coastal sanctuaries in Okinawa.',
      'To help both short-term visitors and future relocators explore the country deeply, Kaishi Seahome has launched the Japan Travel Journal—an editorial showcase featuring 10 iconic destinations with curated photo carousels, seasonal timing calendars, local culinary highlights, and Shinkansen transit tips.',
      'Every destination article links directly into Kaishi Seahome’s verified accommodation ecosystem, making it effortless to transition from reading about Kyoto’s historic machiya alleys or Kanazawa’s gardens to reserving a boutique hotel, private villa, or authentic onsen ryokan.',
    ],
    keyTakeaways: [
      'Explore 10 major Japan regions inside the new Kaishi Japan Travel Journal.',
      'Direct booking pathways for City Hotels, Luxury Vacation Villas, and Traditional Onsen Ryokans.',
      'Seasonal tips help travelers plan around Sakura spring blossoms, golden autumn foliage, and winter onsen escapes.',
    ],
    relatedLinkLabel: 'Explore the Japan Travel Journal',
    relatedLinkPath: '/seahome-real-estates/travel',
  },
  {
    id: 'shinjuku-shibuya-commercial-office-trends',
    title: 'Tokyo Commercial & Retail Update: Flexible Offices and Street-Level Storefronts Gain Momentum',
    japaneseTag: '商業・オフィス賃貸マーケット動向',
    category: 'Commercial & Office',
    publishedAt: 'November 18, 2026',
    readTime: '5 min read',
    region: 'Shinjuku · Shibuya · Ginza',
    author: 'Daiki Watanabe',
    authorRole: 'Commercial Leasing Director',
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=80',
    excerpt:
      'Tech startups, specialty cafes, and international retail brands expanding into Japan are driving fresh demand for turnkey offices and high-footfall retail shops with zero-deposit lease options.',
    body: [
      'Commercial real estate across Tokyo’s core business districts is experiencing a notable shift toward agile, design-forward workspaces. In Shinjuku, Shibuya, and Minato, mid-sized Grade-A and boutique office floors offering pre-installed IT infrastructure and flexible partitioning are leasing out at their fastest pace since 2021.',
      'Simultaneously, Japan’s vibrant tourism and dining renaissance has revitalized street-level retail storefronts (Tenpo) across Harajuku, Shimokitazawa, Ginza, and Osaka’s Namba district. Entrepreneurs launching specialty coffee bars, boutique salons, and culinary concepts are actively seeking ready-to-operate "Inuki" (fully fitted) shop spaces to minimize upfront construction capital.',
      'Kaishi Seahome’s Commercial Portal streamlines discovery across Rental Offices, Retail Storefronts, Logistics Warehouses, Commercial Land, and Monthly Parking—complete with prefecture and station-level filters.',
    ],
    keyTakeaways: [
      'Pre-fitted "Inuki" retail shops reduce launch lead times and initial build-out costs for new brands.',
      'Zero-deposit (Shikikin & Reikin ¥0) office themes are increasingly available for growing startups.',
      'Logistics warehouse inquiries continue expanding around Greater Tokyo, Osaka Bay, and Fukuoka.',
    ],
    relatedLinkLabel: 'Explore Commercial Office Rentals',
    relatedLinkPath: '/seahome-real-estates/rental-office',
  },
  {
    id: 'osaka-fukuoka-rising-expat-hubs',
    title: 'Beyond Tokyo: Why Osaka, Fukuoka & Kanazawa Are Winning Over Remote Workers and Families',
    japaneseTag: '地方都市・移住＆リモートワーク注目エリア',
    category: 'Market & Rents',
    publishedAt: 'November 14, 2026',
    readTime: '5 min read',
    region: 'Osaka · Fukuoka · Ishikawa',
    author: 'Yuki Nakamura',
    authorRole: 'Regional Housing Correspondent',
    coverImage: 'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=1200&auto=format&fit=crop&q=80',
    excerpt:
      'Lower living costs, airport-to-city convenience, vibrant street food culture, and generous 2LDK/3LDK floor plans are drawing international families and startup founders to Japan’s regional hubs.',
    body: [
      'While Tokyo remains Japan’s undisputed economic epicenter, a growing share of international inquiries on Kaishi Seahome now target regional powerhouses—led by Osaka, Fukuoka, and Kanazawa.',
      'Fukuoka in particular stands out for its Startup Visa program, compact urban geography where the international airport sits just 10 minutes by subway from Hakata Station, and monthly rents for modern 2LDK apartments averaging 35% to 45% below central Tokyo equivalents.',
      'Osaka’s Umeda redevelopment and Kansai’s rail connectivity to Kyoto, Kobe, and Nara make it an unbeatable base for both corporate professionals and long-term travelers seeking spacious living without sacrificing cosmopolitan energy.',
    ],
    keyTakeaways: [
      'Fukuoka offers one of Japan’s highest quality-of-life-to-rent ratios for remote workers and founders.',
      'Osaka combines major international business infrastructure with easy access to Kyoto and Kobe.',
      '2LDK and 3LDK+ homes in regional cities provide substantially larger balconies and storage than Tokyo equivalents.',
    ],
    relatedLinkLabel: 'Discover Japan Hotels & City Stays',
    relatedLinkPath: '/seahome-real-estates/JapanHotelsPage',
  },
  {
    id: 'english-lease-transparency-takken-standards',
    title: 'How Digital Important Matters Explanations (IT-Jusetu) Make Renting in Japan Easier from Abroad',
    japaneseTag: 'IT重説・オンライン契約サポート',
    category: 'Policy & Living',
    publishedAt: 'November 10, 2026',
    readTime: '4 min read',
    region: 'Nationwide Japan',
    author: 'S. Ito',
    authorRole: 'Licensed Real Estate Advisor (Takken-shi)',
    coverImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&auto=format&fit=crop&q=80',
    excerpt:
      'Online video contract briefings by certified Takken-shi specialists allow international tenants to review lease clauses, fire insurance, and renewal terms securely before even landing in Japan.',
    body: [
      'Under Japan’s Real Estate Brokerage Act, every residential lease requires a formal "Explanation of Important Matters" (Juyo Jiko Setsumei) delivered by a licensed Takken-shi specialist. Historically, this meant attending an in-person appointment at a local agency office.',
      'Thanks to Japan’s digital real estate reforms, IT-Jusetu (online video explanations) and electronic contract execution are now widely adopted nationwide. International renters can inspect virtual walkthroughs, review bilingual clause summaries, and complete legally compliant briefings over video call from their home country.',
      'Kaishi Seahome’s Useful Tools and Real Estate Glossary pages complement this process by breaking down key Japanese contract vocabulary—such as Koshinryo (renewal fees), Genjo Kaifuku (restoration guidelines), and Kyoekihi (common area maintenance fees).',
    ],
    keyTakeaways: [
      'IT-Jusetu enables fully compliant remote lease briefings before arrival in Japan.',
      'Always verify renewal fees (Koshinryo), cancellation notice periods, and early-termination clauses.',
      'Use Kaishi Seahome’s Real Estate Glossary to understand every Japanese leasing term in plain English.',
    ],
    relatedLinkLabel: 'Read the Real Estate Glossary',
    relatedLinkPath: '/seahome-real-estates/glossary',
  },
  {
    id: 'kaishi-student-housing-fair-recap',
    title: 'Kaishi Seahome × University Housing Initiative: 2026 Bilingual Student Support Recap',
    japaneseTag: '学生向け賃貸・留学サポート報告',
    category: 'Kaishi Updates',
    publishedAt: 'November 5, 2026',
    readTime: '3 min read',
    region: 'Tokyo · Kyoto · Sapporo',
    author: 'Kaishi Editorial Team',
    authorRole: 'Kaishi Nihon Community Desk',
    coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop&q=80',
    excerpt:
      'Over 1,400 incoming international students connected with bilingual advisors, furnished 1K residences, and budget-friendly share houses near major Japanese university campuses.',
    body: [
      'Last month, Kaishi Seahome hosted its semi-annual Bilingual Student Housing Fair supporting incoming undergraduate, graduate, and language-school students arriving in Tokyo, Kyoto, Osaka, and Sapporo.',
      'Attendees explored curated shortlists of furnished 1R and 1K apartments with pre-installed Wi-Fi, bicycle parking, and zero guarantor barriers. Live workshops walked students through utility setup, municipal ward registration (Juminhyo), and waste-sorting calendars.',
      'Building on strong feedback from universities and parents abroad, Kaishi Seahome has expanded its year-round digital consultation desk and Useful Tools checklist for first-time movers to Japan.',
    ],
    keyTakeaways: [
      'Furnished 1K and 1DK units near major campuses cut initial furniture setup costs by over ¥150,000.',
      'Step-by-step moving checklists simplify ward office registration, utilities, and internet activation.',
      'Year-round bilingual consultations are available across residential rentals and affiliated stores.',
    ],
    relatedLinkLabel: 'Open Useful Moving Tools & Checklists',
    relatedLinkPath: '/seahome-real-estates/useful-tools',
  },
  {
    id: 'luxury-villas-ryokan-seasonal-bookings',
    title: 'Winter 2026–2027 Outlook: Private Onsen Ryokans & Alpine Villas See Early Sell-Outs',
    japaneseTag: '温泉旅館＆貸別荘 予約トレンド',
    category: 'Travel & Stays',
    publishedAt: 'November 1, 2026',
    readTime: '4 min read',
    region: 'Hokkaido · Nagano · Hakone',
    author: 'Haruka Fujimoto',
    authorRole: 'Hospitality & Destination Editor',
    coverImage: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=1200&auto=format&fit=crop&q=80',
    excerpt:
      'Families and small groups traveling to Japan this winter are booking private open-air rotenburo suites and multi-bedroom alpine villas up to four months ahead of peak snow season.',
    body: [
      'As winter approaches, bookings for private-onsen ryokans in Hakone, Kusatsu, and Kyoto—alongside luxury chalets and oceanfront villas in Niseko, Karuizawa, and Okinawa—are tracking well ahead of previous years.',
      'Travelers increasingly favor spacious multi-bedroom villas and traditional ryokans with private mineral baths (Kashikiri Onsen) and multi-course seasonal Kaiseki dinners, offering privacy and authentic Japanese hospitality in a single stay.',
      'Kaishi Seahome’s dedicated Hotels, Luxury Villas, and Ryokan & Onsen portals curate verified properties with clear room breakdowns, seasonal highlights, and direct inquiry support.',
    ],
    keyTakeaways: [
      'Reserve Hokkaido and Hakone winter stays early for peak December–February availability.',
      'Private-bath ryokan suites offer tattoo-friendly and family-private hot spring experiences.',
      'Multi-bedroom villas deliver superior comfort and per-person value for groups of 4 to 8 guests.',
    ],
    relatedLinkLabel: 'Browse Traditional Ryokans & Onsen',
    relatedLinkPath: '/seahome-real-estates/JapanRyokanOnsenPage',
  },
];

const MARKET_SNAPSHOTS = [
  { label: 'Tokyo 23W Avg. 1LDK', value: '¥148,000/mo', trend: '+3.2% YoY' },
  { label: 'Zero Key Money Share', value: '38.4%', trend: 'Rising in outer wards' },
  { label: 'Bilingual Listings', value: '47 Prefectures', trend: 'Nationwide coverage' },
  { label: 'News Desk Updates', value: 'Weekly', trend: 'Verified by Kaishi' },
];

export const JapanNewsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<JapanNewsArticle | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const featuredArticle = useMemo(
    () => JAPAN_NEWS_ARTICLES.find((a) => a.featured) ?? JAPAN_NEWS_ARTICLES[0],
    []
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return JAPAN_NEWS_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.region.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.japaneseTag.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const toggleSave = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-sky-500 selection:text-white">
      {/* 1. TOP BREADCRUMB STRIP */}
      <nav className="border-b border-sky-100 bg-white py-3 shadow-2xs" aria-label="Breadcrumb">
        <div className={`${HUB_CONTAINER} flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-700`}>
          <Link
            to="/seahome-real-estates"
            className="text-sky-700 hover:text-sky-900 hover:underline transition-colors font-bold"
          >
            Real Estate &amp; Housing Top
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="text-sky-950 font-black">Japan News &amp; Kaishi Seahome Updates</span>
        </div>
      </nav>

      {/* 2. CINEMATIC BLUE-THEME HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#04122d] via-[#092557] to-[#030d20] py-14 sm:py-20 text-white shadow-2xl">
        {/* Ambient Glow Orbs */}
        <div className="absolute top-[-12%] left-[-5%] w-[440px] h-[440px] rounded-full bg-sky-500/20 blur-3xl animate-pulse pointer-events-none" />
        <div className="absolute bottom-[-18%] right-[-5%] w-[500px] h-[500px] rounded-full bg-blue-600/20 blur-3xl animate-pulse pointer-events-none duration-1000" />
        <div className="absolute inset-0 opacity-15 bg-[url('https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1800&auto=format&fit=crop&q=80')] bg-cover bg-center pointer-events-none" />

        <div className={`relative z-10 ${HUB_CONTAINER} space-y-8`}>
          <div className="max-w-3xl space-y-5">
            {/* Animated Live Newsroom Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-sky-500/30 via-sky-400/20 to-blue-500/30 px-4 py-1.5 text-xs sm:text-sm font-black uppercase tracking-wider text-sky-200 border border-sky-300/40 backdrop-blur-md shadow-lg">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-300" />
              </span>
              <Newspaper className="h-4 w-4 text-sky-300" />
              <span>Kaishi Seahome Japan Newsroom</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.12] text-white drop-shadow-md">
              Japan Real Estate, Living &amp;{' '}
              <span className="bg-gradient-to-r from-sky-300 via-sky-100 to-white bg-clip-text text-transparent">
                Platform News
              </span>
            </h1>

            <p className="text-base sm:text-lg text-sky-100/95 font-medium leading-relaxed max-w-2xl">
              Stay informed with verified Tokyo &amp; nationwide rental market insights, Japanese housing regulations, commercial property trends, travel updates, and the latest announcements from Kaishi Seahome.
            </p>

            {/* Hero Search Bar */}
            <div className="pt-1 max-w-xl">
              <div className="relative flex items-center rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md p-1.5 shadow-xl focus-within:border-sky-300 focus-within:bg-white/15 transition-all">
                <Search className="h-5 w-5 text-sky-200 ml-3 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Japan news (e.g. Tokyo rent, 1LDK, Osaka, office, ryokan)..."
                  className="w-full bg-transparent px-3 py-2 text-sm sm:text-base text-white placeholder:text-sky-200/75 focus:outline-none font-medium"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="mr-1.5 rounded-xl bg-white/15 p-1.5 text-sky-100 hover:bg-white/25 transition"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Market Snapshot Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            {MARKET_SNAPSHOTS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md px-4 py-3.5 shadow-md"
              >
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-sky-200/90">
                  {stat.label}
                </p>
                <p className="mt-1 text-lg sm:text-xl font-black text-white">{stat.value}</p>
                <p className="mt-0.5 text-xs font-semibold text-sky-300">{stat.trend}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED LEAD STORY BANNER */}
      <section className={`${HUB_CONTAINER} -mt-8 relative z-20`}>
        <div
          onClick={() => setSelectedArticle(featuredArticle)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedArticle(featuredArticle);
            }
          }}
          className="group cursor-pointer overflow-hidden rounded-3xl border border-sky-200 bg-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative lg:col-span-6 min-h-[260px] lg:min-h-[360px] overflow-hidden bg-slate-900">
              <img
                src={featuredArticle.coverImage}
                alt={featuredArticle.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
              <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-600 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white shadow-md">
                  <Sparkles className="h-3.5 w-3.5" />
                  Featured Headline
                </span>
                <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-sky-950 shadow-sm">
                  {featuredArticle.category}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-bold text-sky-100">
                <span className="inline-flex items-center gap-1.5 bg-slate-950/70 backdrop-blur-xs px-3 py-1 rounded-full">
                  <MapPin className="h-3.5 w-3.5 text-sky-300" />
                  {featuredArticle.region}
                </span>
                <span className="bg-slate-950/70 backdrop-blur-xs px-3 py-1 rounded-full">
                  {featuredArticle.japaneseTag}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-500">
                  <span className="inline-flex items-center gap-1 text-sky-700">
                    <Calendar className="h-3.5 w-3.5" />
                    {featuredArticle.publishedAt}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-sky-600" />
                    {featuredArticle.readTime}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-slate-950 leading-tight group-hover:text-sky-700 transition-colors">
                  {featuredArticle.title}
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                  {featuredArticle.excerpt}
                </p>

                <ul className="space-y-1.5 pt-2">
                  {featuredArticle.keyTakeaways.slice(0, 2).map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
                <div>
                  <p className="text-sm font-extrabold text-slate-900">{featuredArticle.author}</p>
                  <p className="text-xs font-semibold text-slate-500">{featuredArticle.authorRole}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-sky-700 px-4 py-2.5 text-xs sm:text-sm font-black text-white shadow-md transition-all group-hover:bg-sky-800 group-hover:translate-x-0.5">
                  Read Full Report
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CATEGORY FILTER BAR & NEWS ARTICLE GRID */}
      <section className={`${HUB_CONTAINER} py-12 sm:py-16 space-y-8`}>
        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-sky-200/80 pb-5">
          <div className="flex flex-wrap items-center gap-2">
            {NEWS_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold transition-all ${
                    isActive
                      ? 'bg-sky-700 text-white shadow-md ring-2 ring-sky-300/70'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="text-xs sm:text-sm font-bold text-slate-600 shrink-0">
            Showing <span className="font-black text-sky-800">{filteredArticles.length}</span>{' '}
            {filteredArticles.length === 1 ? 'article' : 'articles'}
          </p>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="rounded-3xl border border-sky-200 bg-white p-12 text-center shadow-sm space-y-4">
            <Newspaper className="h-12 w-12 text-sky-400 mx-auto" />
            <h3 className="text-xl font-black text-slate-900">No matching news articles found</h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Try clearing your search keyword or switching to another news category to explore all Japan real estate and Kaishi Seahome updates.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-700 px-5 py-2.5 text-sm font-black text-white hover:bg-sky-800 transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => {
              const isSaved = savedIds.includes(article.id);
              return (
                <article
                  key={article.id}
                  onClick={() => setSelectedArticle(article)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-sky-100/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-300 hover:shadow-xl cursor-pointer"
                >
                  {/* Thumbnail */}
                  <div className="relative h-52 w-full overflow-hidden bg-slate-900">
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/20" />

                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="rounded-full bg-sky-700/95 backdrop-blur-xs px-3 py-1 text-[11px] font-black text-white shadow-sm">
                        {article.category}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => toggleSave(article.id, e)}
                      aria-label={isSaved ? 'Remove bookmark' : 'Bookmark article'}
                      className={`absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition ${
                        isSaved
                          ? 'bg-sky-600 text-white shadow-md'
                          : 'bg-white/90 text-slate-700 hover:bg-white hover:text-sky-700'
                      }`}
                    >
                      <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-bold text-white/95">
                      <span className="inline-flex items-center gap-1 bg-slate-950/65 px-2.5 py-0.5 rounded-full backdrop-blur-xs">
                        <MapPin className="h-3 w-3 text-sky-300" />
                        {article.region}
                      </span>
                      <span className="bg-slate-950/65 px-2.5 py-0.5 rounded-full backdrop-blur-xs">
                        {article.readTime}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                        <span className="inline-flex items-center gap-1 text-sky-700">
                          <Calendar className="h-3.5 w-3.5" />
                          {article.publishedAt}
                        </span>
                        <span className="text-[11px] text-slate-400 truncate max-w-[140px]">
                          {article.japaneseTag}
                        </span>
                      </div>

                      <h3 className="text-lg font-black text-slate-950 leading-snug group-hover:text-sky-700 transition-colors line-clamp-2">
                        {article.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 pt-3.5">
                      <span className="text-xs font-bold text-slate-700 truncate max-w-[160px]">
                        By {article.author}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-black text-sky-700 group-hover:text-sky-900">
                        Read Article
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* 5. EXPLORE RELATED KAISHI SEAHOME PORTALS */}
      <section className="border-y border-sky-100 bg-white py-14">
        <div className={`${HUB_CONTAINER} space-y-7`}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-sky-700">
                Connected Japan Services
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">
                Explore Kaishi Seahome Portals Mentioned in Our News
              </h2>
            </div>
            <Link
              to="/seahome-real-estates"
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-sky-700 hover:text-sky-900 hover:underline"
            >
              Back to Japan Real Estate Hub
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: 'Residential Rentals',
                desc: 'Search 1R–3LDK+ apartments & homes across all 47 prefectures.',
                path: '/seahome-real-estates/rental',
                icon: KeyRound,
              },
              {
                title: 'Housing & Layout Guide',
                desc: 'Visual blueprints, room codes, and upfront fee estimator.',
                path: '/seahome-real-estates/details',
                icon: BookOpen,
              },
              {
                title: 'Japan Travel Journal',
                desc: 'Editorial guides & photo carousels across 10 iconic regions.',
                path: '/seahome-real-estates/travel',
                icon: Compass,
              },
              {
                title: 'Hotels & Commercial',
                desc: 'Verified hotel bookings, offices, shops, and logistics spaces.',
                path: '/seahome-real-estates/JapanHotelsPage',
                icon: Hotel,
              },
            ].map(({ title, desc, path, icon: Icon }) => (
              <Link
                key={title}
                to={path}
                className="group rounded-2xl border border-sky-100 bg-sky-50/40 p-5 transition-all hover:-translate-y-1 hover:border-sky-300 hover:bg-white hover:shadow-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-600 to-blue-800 text-white shadow-sm transition-transform group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-black text-slate-950 group-hover:text-sky-700 transition-colors">
                  {title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BOTTOM EDITORIAL BANNER */}
      <section className="bg-gradient-to-r from-[#04122d] via-sky-900 to-blue-950 py-14 text-white">
        <div className={`${HUB_CONTAINER} flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left`}>
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-sky-300">
              <ShieldCheck className="h-4 w-4" />
              <span>Verified Japan Property Intelligence</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black">
              Looking for bilingual support on Japan rentals or investments?
            </h3>
            <p className="text-sm sm:text-base text-sky-100 font-medium">
              Explore our complete Japanese housing guide, compare monthly rentals by train line, or book verified accommodations across Japan.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/seahome-real-estates/rental"
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-black text-sky-950 shadow-lg hover:bg-sky-50 transition-all hover:scale-[1.02]"
            >
              <Building2 className="h-4 w-4 text-sky-700" />
              Search Japan Properties
            </Link>
            <Link
              to="/seahome-real-estates/rental-office"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-sky-900/60 hover:bg-sky-900 px-6 py-3.5 text-sm font-black text-white transition-all hover:scale-[1.02]"
            >
              <Briefcase className="h-4 w-4 text-sky-300" />
              Commercial &amp; Offices
            </Link>
          </div>
        </div>
      </section>

      {/* 7. IN-WINDOW EDITORIAL ARTICLE MODAL */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedArticle(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
        >
          <div
            className="relative my-auto w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-sky-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Hero Image */}
            <div className="relative h-60 sm:h-80 w-full overflow-hidden bg-slate-900">
              <img
                src={selectedArticle.coverImage}
                alt={selectedArticle.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/20" />

              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/75 text-white hover:bg-sky-700 transition backdrop-blur-md shadow-lg"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="absolute bottom-5 left-5 right-5 sm:left-8 sm:right-8 space-y-2 text-white">
                <div className="flex flex-wrap items-center gap-2 text-xs font-black">
                  <span className="rounded-full bg-sky-600 px-3 py-1">{selectedArticle.category}</span>
                  <span className="rounded-full bg-white/15 backdrop-blur-xs px-3 py-1">
                    {selectedArticle.japaneseTag}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 backdrop-blur-xs px-3 py-1">
                    <MapPin className="h-3.5 w-3.5 text-sky-300" />
                    {selectedArticle.region}
                  </span>
                </div>
                <h2
                  id="news-modal-title"
                  className="text-xl sm:text-3xl font-black leading-tight drop-shadow-md"
                >
                  {selectedArticle.title}
                </h2>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 lg:p-10 space-y-7">
              {/* Author & Meta Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-sm font-black text-slate-950">{selectedArticle.author}</p>
                  <p className="text-xs font-semibold text-slate-500">{selectedArticle.authorRole}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-sky-600" />
                    {selectedArticle.publishedAt}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-4 w-4 text-sky-600" />
                    {selectedArticle.readTime}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSave(selectedArticle.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-extrabold transition ${
                      savedIds.includes(selectedArticle.id)
                        ? 'border-sky-600 bg-sky-600 text-white'
                        : 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100'
                    }`}
                  >
                    <Bookmark
                      className={`h-3.5 w-3.5 ${
                        savedIds.includes(selectedArticle.id) ? 'fill-current' : ''
                      }`}
                    />
                    {savedIds.includes(selectedArticle.id) ? 'Saved' : 'Save Story'}
                  </button>
                </div>
              </div>

              {/* Editorial Lead & Paragraphs */}
              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                  {selectedArticle.excerpt}
                </p>
                {selectedArticle.body.map((paragraph, index) => (
                  <p key={index} className="font-normal">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Key Takeaways Box */}
              <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5 sm:p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-black uppercase tracking-wider text-sky-950">
                  <TrendingUp className="h-4 w-4 text-sky-700" />
                  <span>Key Takeaways from Kaishi News Desk</span>
                </div>
                <ul className="space-y-2">
                  {selectedArticle.keyTakeaways.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-slate-800"
                    >
                      <CheckCircle2 className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Related Action CTA */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#04122d] to-sky-900 p-5 text-white">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    <Tag className="h-5 w-5 text-sky-300" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                      Related Kaishi Seahome Portal
                    </p>
                    <p className="text-sm sm:text-base font-black text-white">
                      {selectedArticle.relatedLinkLabel}
                    </p>
                  </div>
                </div>
                <Link
                  to={selectedArticle.relatedLinkPath}
                  onClick={() => setSelectedArticle(null)}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs sm:text-sm font-black text-sky-950 hover:bg-sky-50 transition shadow-md shrink-0"
                >
                  Open Portal
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JapanNewsPage;
