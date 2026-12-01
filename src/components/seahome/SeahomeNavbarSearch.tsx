import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  Flame,
  Building2,
  Home,
  Store,
  Warehouse,
  Car,
  Hotel,
  Palmtree,
  Sparkles,
  MapPin,
  SlidersHorizontal,
  ArrowRight,
  TrendingUp,
  BookOpen,
  Compass,
  Newspaper,
  type LucideIcon,
} from 'lucide-react';

export interface SearchItem {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Travel' | 'Location' | 'Feature' | 'Guide';
  path: string;
  keywords: string[];
  subtitle: string;
  icon: LucideIcon;
  badge?: string;
}

export const SEARCHABLE_ITEMS: SearchItem[] = [
  // Comprehensive Housing & Layout Details Guide
  {
    id: 'housing-details-guide',
    title: '1DK, 2DK & Housing Layout Guide (Details)',
    category: 'Guide',
    path: '/seahome-real-estates/details',
    keywords: [
      'detail',
      'details',
      '1dk',
      '2dk',
      '1r',
      '1k',
      '1ldk',
      '2ldk',
      '2dlk',
      '3ldk',
      '3dlk',
      'layout',
      'layouts',
      'floor plan',
      'meanings',
      'explanation',
      'tatami',
      'tsubo',
      'mansion vs apartment',
      'shikikin',
      'reikin',
      'guide',
    ],
    subtitle: 'Detailed explanations of 1DK, 2DK layouts, move-in fees & Japanese housing rules',
    icon: BookOpen,
    badge: 'Guide',
  },
  // Residential Properties
  {
    id: 'apartments',
    title: 'Apartments & Condos for Rent',
    category: 'Residential',
    path: '/seahome-real-estates/rental',
    keywords: ['apartment', 'apartments', 'condo', 'condominium', 'mansion', 'flat', '1k', '1dk', '1ldk', '2ldk', 'studio', 'rent', 'rental', 'housing', 'chintai'],
    subtitle: 'Studio, 1LDK, 2LDK & luxury family units across Japan',
    icon: Home,
    badge: 'Popular',
  },
  {
    id: 'houses',
    title: 'Detached Houses & Townhomes',
    category: 'Residential',
    path: '/seahome-real-estates/rental',
    keywords: ['house', 'houses', 'home', 'homes', 'detached', 'single family', 'townhouse', 'yard', 'garden', 'residential'],
    subtitle: 'Spacious family houses with private parking & gardens',
    icon: Home,
  },
  // Commercial Properties
  {
    id: 'offices',
    title: 'Rental Offices & Workspaces',
    category: 'Commercial',
    path: '/seahome-real-estates/rental-office',
    keywords: ['office', 'offices', 'workspace', 'coworking', 'commercial', 'corporate', 'headquarters', 'business', 'building'],
    subtitle: '77,000+ office suites, corporate floors & coworking hubs',
    icon: Building2,
    badge: 'Commercial',
  },
  {
    id: 'shops',
    title: 'Storefronts & Retail Shops',
    category: 'Commercial',
    path: '/seahome-real-estates/rental-shop',
    keywords: ['shop', 'shops', 'store', 'stores', 'storefront', 'retail', 'restaurant', 'cafe', 'bar', 'salon', 'boutique', 'dining'],
    subtitle: 'Street-level retail spaces, dining venues & shopping streets',
    icon: Store,
    badge: 'Commercial',
  },
  {
    id: 'warehouses',
    title: 'Logistics Warehouses & Storage',
    category: 'Commercial',
    path: '/seahome-real-estates/warehouse',
    keywords: ['warehouse', 'warehouses', 'storage', 'logistics', 'industrial', 'depot', 'distribution', 'factory', 'souko'],
    subtitle: 'High-ceiling cargo warehouses & logistics depots',
    icon: Warehouse,
  },
  {
    id: 'parking',
    title: 'Monthly Parking Spaces',
    category: 'Commercial',
    path: '/seahome-real-estates/parking',
    keywords: ['parking', 'car park', 'garage', 'space', 'vehicle', 'monthly parking', 'covered parking'],
    subtitle: '52,000+ reserved vehicle lots & covered bays',
    icon: Car,
  },
  {
    id: 'land',
    title: 'Commercial Land & Plots for Rent',
    category: 'Commercial',
    path: '/seahome-real-estates/rental-land',
    keywords: ['land', 'plot', 'plots', 'lot', 'lots', 'commercial land', 'development', 'yard'],
    subtitle: 'Long-term ground leases for logistics & development',
    icon: MapPin,
  },
  // Travel & Stay Bookings
  {
    id: 'hotels',
    title: 'Hotels & City Stays',
    category: 'Travel',
    path: '/seahome-real-estates/JapanHotelsPage',
    keywords: ['hotel', 'hotels', 'stay', 'stays', 'booking', 'room', 'accommodation', 'tokyo hotel', 'business hotel'],
    subtitle: 'Hand-picked hotels in Tokyo, Osaka, Kyoto & nationwide',
    icon: Hotel,
    badge: 'Bookings',
  },
  {
    id: 'villas',
    title: 'Luxury Vacation Villas',
    category: 'Travel',
    path: '/seahome-real-estates/JapanVillasPage',
    keywords: ['villa', 'villas', 'vacation', 'resort', 'holiday home', 'luxury villa', 'private pool', 'oceanfront', 'sanctuary'],
    subtitle: 'Oceanfront villas & mountain sanctuaries with private amenities',
    icon: Palmtree,
    badge: 'Luxury',
  },
  {
    id: 'ryokan',
    title: 'Traditional Ryokan & Onsen',
    category: 'Travel',
    path: '/seahome-real-estates/JapanRyokanOnsenPage',
    keywords: ['ryokan', 'onsen', 'hot spring', 'hot springs', 'japanese inn', 'tatami', 'bath', 'kaiseki', 'spa'],
    subtitle: 'Authentic Japanese onsen mineral baths & historic retreats',
    icon: Sparkles,
    badge: 'Traditional',
  },
  {
    id: 'travel-journal',
    title: 'Japan Travel Journal & Iconic Destinations',
    category: 'Travel',
    path: '/seahome-real-estates/travel',
    keywords: [
      'travel',
      'journal',
      'destinations',
      'trip',
      'tour',
      'tourism',
      'sightseeing',
      'tokyo',
      'kyoto',
      'osaka',
      'fuji',
      'hakone',
      'hokkaido',
      'okinawa',
      'nara',
      'hiroshima',
      'kanazawa',
      'fukuoka',
      'places',
      'attractions',
    ],
    subtitle: 'Editorial travel guides, photo carousels & destination overviews across Japan',
    icon: Compass,
    badge: 'Journal',
  },
  // Locations
  {
    id: 'loc-tokyo',
    title: 'Tokyo Metropolis Properties',
    category: 'Location',
    path: '/seahome-real-estates/rental',
    keywords: ['tokyo', 'shinjuku', 'shibuya', 'minato', 'chiyoda', 'roppongi', 'ginza', 'meguro', 'setagaya'],
    subtitle: 'Top urban listings in Shibuya, Shinjuku, Minato & Central Tokyo',
    icon: MapPin,
    badge: 'Location',
  },
  {
    id: 'loc-osaka',
    title: 'Osaka City & Kansai Region',
    category: 'Location',
    path: '/seahome-real-estates/rental',
    keywords: ['osaka', 'umeda', 'namba', 'kansai', 'shinsaibashi', 'tennoji'],
    subtitle: 'Apartments, commercial hubs & culinary districts in Umeda & Namba',
    icon: MapPin,
    badge: 'Location',
  },
  {
    id: 'loc-kyoto',
    title: 'Kyoto Historic & Serene Living',
    category: 'Location',
    path: '/seahome-real-estates/JapanRyokanOnsenPage',
    keywords: ['kyoto', 'gion', 'arashiyama', 'higashiyama', 'kamogawa'],
    subtitle: 'Heritage machiya townhouses, ryokan & peaceful districts',
    icon: MapPin,
    badge: 'Location',
  },
  // Features & Customer Needs
  {
    id: 'feat-pet',
    title: 'Pet-Friendly Apartments',
    category: 'Feature',
    path: '/seahome-real-estates/rental',
    keywords: ['pet', 'pets', 'pet-friendly', 'dog', 'dogs', 'cat', 'cats', 'animal'],
    subtitle: 'Verified rental homes welcoming dogs and cats',
    icon: Sparkles,
  },
  {
    id: 'feat-nokey',
    title: 'No Key Money / Zero Deposit Rentals',
    category: 'Feature',
    path: '/seahome-real-estates/rental',
    keywords: ['no key money', 'zero deposit', 'low initial cost', 'cheap deposit', 'shikikin', 'reikin', 'budget'],
    subtitle: 'Affordable moves with zero key money required',
    icon: Sparkles,
  },
  {
    id: 'feat-furnished',
    title: 'Furnished Apartments & Appliances',
    category: 'Feature',
    path: '/seahome-real-estates/rental',
    keywords: ['furnished', 'furniture', 'appliances', 'move-in ready', 'ready to move', 'equipped'],
    subtitle: 'Equipped with beds, refrigerator, washer & high-speed Wi-Fi',
    icon: Home,
  },
  {
    id: 'feat-tools',
    title: 'Useful Tools & Cost Calculator',
    category: 'Guide',
    path: '/seahome-real-estates/useful-tools',
    keywords: ['tools', 'calculator', 'moving', 'checklist', 'costs', 'guide', 'mortgage'],
    subtitle: 'Interactive leasing guides & initial cost calculator',
    icon: SlidersHorizontal,
  },
  {
    id: 'japan-news',
    title: 'Japan News & Kaishi Seahome Updates',
    category: 'Guide',
    path: '/seahome-real-estates/news',
    keywords: [
      'news',
      'japan news',
      'updates',
      'articles',
      'market report',
      'rent trends',
      'announcements',
      'kaishi news',
      'seahome news',
      'press',
    ],
    subtitle: 'Latest Japan real estate reports, rental insights & Kaishi Seahome news',
    icon: Newspaper,
    badge: 'News',
  },
];

export const POPULAR_TAGS = [
  { label: 'Travel in Japan', query: 'travel' },
  { label: '1DK & 2DK Guide', query: '1dk' },
  { label: 'Apartments in Tokyo', query: 'apartments' },
  { label: 'Offices in Shinjuku', query: 'office' },
  { label: 'Shops & Cafes', query: 'shops' },
  { label: 'Hotels in Japan', query: 'hotels' },
  { label: 'Luxury Villas', query: 'villas' },
  { label: 'Ryokan & Onsen', query: 'ryokan' },
  { label: 'Warehouses', query: 'warehouses' },
  { label: 'Pet-Friendly', query: 'pet' },
];

interface SeahomeNavbarSearchProps {
  onNavigate?: () => void;
  isMobile?: boolean;
}

export const SeahomeNavbarSearch: React.FC<SeahomeNavbarSearchProps> = ({
  onNavigate,
  isMobile = false,
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // Filter items matching query
  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];

    return SEARCHABLE_ITEMS.filter((item) => {
      if (item.title.toLowerCase().includes(trimmed)) return true;
      if (item.subtitle.toLowerCase().includes(trimmed)) return true;
      if (item.category.toLowerCase().includes(trimmed)) return true;
      return item.keywords.some((k) => k.toLowerCase().includes(trimmed));
    }).slice(0, 7);
  }, [query]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setSelectedIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard shortcut (Slash '/' or Ctrl+K to focus search on desktop)
  useEffect(() => {
    if (isMobile) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobile]);

  const handleSelect = (item: SearchItem) => {
    setIsOpen(false);
    setSelectedIndex(-1);
    setQuery('');
    onNavigate?.();
    navigate(item.path);
  };

  const handleTagClick = (tagQuery: string) => {
    setQuery(tagQuery);
    setIsOpen(true);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
      setSelectedIndex(-1);
      inputRef.current?.blur();
      return;
    }

    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'Enter') {
        setIsOpen(true);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < filteredItems.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredItems.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < filteredItems.length) {
        handleSelect(filteredItems[selectedIndex]);
      } else if (filteredItems.length > 0) {
        handleSelect(filteredItems[0]);
      } else if (query.trim()) {
        // Fallback search to rental portal
        setIsOpen(false);
        setSelectedIndex(-1);
        onNavigate?.();
        navigate(`/seahome-real-estates/rental`);
      }
    }
  };

  const handleClear = () => {
    setQuery('');
    setSelectedIndex(-1);
    inputRef.current?.focus();
  };

  return (
    <div
      ref={containerRef}
      className={`relative ${isMobile ? 'w-full' : 'w-40 lg:w-44 xl:w-64 2xl:w-72'}`}
    >
      {/* Search Input Bar */}
      <div
        className={`relative flex items-center rounded-full border transition-all duration-200 ${
          isOpen
            ? 'border-sky-500 bg-white shadow-md ring-2 ring-sky-100'
            : 'border-sky-200/90 bg-sky-50/70 hover:border-sky-300 hover:bg-sky-50'
        } ${isMobile ? 'h-11 px-3.5' : 'h-9 px-3'}`}
      >
        <Search
          className={`shrink-0 text-sky-700 transition-colors ${
            isMobile ? 'h-4 w-4' : 'h-3.5 w-3.5'
          }`}
        />

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setSelectedIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search apartments, Tokyo, offices..."
          className="w-full bg-transparent px-2 text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden"
          aria-label="Popular search and suggestions"
          aria-expanded={isOpen}
          autoComplete="off"
        />

        {query ? (
          <button
            type="button"
            onClick={handleClear}
            className="rounded-full p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors"
            aria-label="Clear search"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : (
          !isMobile && (
            <kbd className="hidden xl:inline-flex items-center rounded-md border border-sky-200 bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold text-sky-700 shadow-2xs select-none">
              /
            </kbd>
          )
        )}
      </div>

      {/* Dropdown Menu (Below Section) */}
      {isOpen && (
        <div
          className={`absolute top-full z-50 mt-2 overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-2xl ring-1 ring-black/5 animate-in fade-in slide-in-from-top-2 duration-150 ${
            isMobile
              ? 'left-0 right-0 w-full'
              : 'left-0 w-[380px] sm:w-[440px] max-w-[90vw]'
          }`}
        >
          {query.trim().length > 0 ? (
            /* WHILE TYPING: SUGGESTED SEARCHES SECTION */
            <div className="p-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2 px-1 mb-2">
                <span className="flex items-center gap-1.5 text-xs font-bold text-sky-900 uppercase tracking-wider">
                  <TrendingUp className="h-3.5 w-3.5 text-sky-600" />
                  Suggested Searches :
                </span>
                <span className="text-[11px] font-medium text-slate-400">
                  {filteredItems.length} {filteredItems.length === 1 ? 'match' : 'matches'}
                </span>
              </div>

              {filteredItems.length > 0 ? (
                <div className="space-y-1 max-h-[340px] overflow-y-auto pr-1">
                  {filteredItems.map((item, idx) => {
                    const Icon = item.icon;
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelect(item)}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`group flex w-full items-start gap-3 rounded-xl p-2.5 text-left transition-all ${
                          isSelected
                            ? 'bg-sky-50 text-sky-950 shadow-2xs'
                            : 'hover:bg-slate-50 text-slate-800'
                        }`}
                      >
                        <div
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                            isSelected
                              ? 'border-sky-300 bg-white text-sky-700 shadow-xs'
                              : 'border-slate-200 bg-slate-100 text-slate-600 group-hover:border-sky-200 group-hover:bg-sky-50 group-hover:text-sky-600'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-xs sm:text-sm font-semibold text-slate-900 group-hover:text-sky-700">
                              {item.title}
                            </span>
                            <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 group-hover:bg-sky-100 group-hover:text-sky-800">
                              {item.category}
                            </span>
                          </div>
                          <p className="line-clamp-1 text-[11px] text-slate-500 mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>

                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-sky-600 mt-2 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    );
                  })}
                </div>
              ) : (
                /* No Direct Matches Fallback */
                <div className="py-4 px-2 text-center">
                  <p className="text-xs font-semibold text-slate-700">
                    No direct matches for &ldquo;{query}&rdquo;
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Try searching for <span className="font-semibold text-sky-700">apartments</span>, <span className="font-semibold text-sky-700">offices</span>, <span className="font-semibold text-sky-700">Tokyo</span>, or <span className="font-semibold text-sky-700">villas</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onNavigate?.();
                      navigate('/seahome-real-estates/rental');
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-sky-700 transition"
                  >
                    <span>Browse all rental listings</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* WHILE IDLE / FOCUSED: POPULAR SEARCHES SECTION */
            <div className="p-3.5 space-y-3.5">
              {/* Popular Searches Header & Tags */}
              <div>
                <div className="flex items-center gap-1.5 pb-2 text-xs font-bold text-sky-950 uppercase tracking-wider">
                  <Flame className="h-4 w-4 text-amber-500 fill-amber-500" />
                  Popular Searches
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {POPULAR_TAGS.map((tag) => (
                    <button
                      key={tag.label}
                      type="button"
                      onClick={() => handleTagClick(tag.query)}
                      className="inline-flex items-center gap-1 rounded-full border border-sky-200/90 bg-sky-50/70 px-2.5 py-1 text-xs font-semibold text-sky-950 transition hover:border-sky-300 hover:bg-sky-100 hover:text-sky-900"
                    >
                      <span>{tag.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Categories Bar */}
              <div className="border-t border-slate-100 pt-3">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2 px-0.5">
                  Top Categories
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {SEARCHABLE_ITEMS.slice(0, 6).map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelect(item)}
                        className="flex items-center gap-2 rounded-xl p-2 text-left hover:bg-sky-50 transition-colors group"
                      >
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-100/70 text-sky-700 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                          <Icon className="h-3.5 w-3.5" />
                        </div>
                        <span className="truncate text-xs font-semibold text-slate-700 group-hover:text-sky-900">
                          {item.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Footer Hint */}
              <div className="border-t border-slate-100 pt-2 flex items-center justify-between text-[11px] text-slate-400 px-1">
                <span>Start typing for instant suggestions</span>
                <span className="font-semibold text-sky-600">Press Enter ↵</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SeahomeNavbarSearch;
