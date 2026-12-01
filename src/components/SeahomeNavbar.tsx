import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Building2,
  CalendarCheck,
  Users,
  ChevronDown,
  Menu,
  X,
  BookOpen,
  Compass,
  type LucideIcon,
} from 'lucide-react';
import SeahomeNavbarSearch from './seahome/SeahomeNavbarSearch';

type MenuItem = { label: string; path: string };

type NavMenu = {
  id: string;
  label: string;
  icon: LucideIcon;
  items: MenuItem[];
};

const NAV_MENUS: NavMenu[] = [
  {
    id: 'properties',
    label: 'Properties',
    icon: Building2,
    items: [
      { label: 'Residential rentals', path: '/seahome-real-estates/rental' },
      { label: 'Apartments & houses for sale', path: '/seahome-real-estates' },
      { label: 'Share apartments', path: '/seahome-real-estates' },
      { label: 'Commercial properties', path: '/seahome-real-estates' },
    ],
  },
  // {
  //   id: 'furniture',
  //   label: 'Furniture',
  //   icon: Sofa,
  //   items: [
  //     { label: 'Browse furniture catalog', path: '/seahome-real-estates' },
  //     { label: 'Home staging packages', path: '/seahome-real-estates' },
  //     { label: 'Appliances & essentials', path: '/seahome-real-estates' },
  //     { label: 'Moving & delivery support', path: '/seahome-real-estates' },
  //   ],
  // },
  {
    id: 'bookings',
    label: 'Bookings',
    icon: CalendarCheck,
    items: [
      { label: 'Hotel Bookings', path: '/seahome-real-estates/JapanHotelsPage' },
      { label: 'Short-term & monthly stays', path: '/seahome-real-estates/rental' },
      { label: 'Rental application support', path: '/seahome-real-estates/rental' },
      { label: 'Purchase consultation', path: '/seahome-real-estates' },
    ],
  },
  {
    id: 'agents',
    label: 'Find Specialized Agents',
    icon: Users,
    items: [
      { label: 'All specialized agents', path: '/seahome-real-estates' },
      { label: 'Student housing specialists', path: '/seahome-real-estates' },
      { label: 'Commercial property agents', path: '/seahome-real-estates' },
      { label: 'English-speaking agents', path: '/seahome-real-estates' },
    ],
  },
];

const SeahomeNavbar: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenId(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleGo = (path: string) => {
    setOpenId(null);
    setMobileOpen(false);
    navigate(path);
  };

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md shadow-xs">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Left Section: Get Started Button & Brand Logo */}
        <div className="flex items-center gap-4 sm:gap-6">

          {/* Seahome Real Estates Logo & Title */}
          <Link
            to="/seahome-real-estates"
            className="flex items-center gap-3 group"
          >
            <img
              src="/Sora.png"
              alt="Sora - Seahome Japan Rentals"
              className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-105"
            />
            <div className="min-w-0 leading-tight">
              <h1 className="truncate text-base font-extrabold bg-gradient-to-r from-sky-700 via-sky-800 to-blue-950 bg-clip-text text-transparent sm:text-lg tracking-tight">
                Seahome Japan Rentals
              </h1>
              <p className="hidden truncate text-xs font-semibold text-gray-500 sm:block">
                Properties.Buy.Sell.Lend.Bookings with Kaishi
              </p>
            </div>
          </Link>
        </div>

        {/* Right Section: Navigation Menu Items (Desktop) */}
        <div ref={navRef} className="hidden items-center gap-2 lg:flex">
          {/* Popular Search Input - placed directly to the left of Properties */}
          <SeahomeNavbarSearch onNavigate={() => setOpenId(null)} />

          {/* Detail Tab - Navigates directly to the comprehensive Japanese Housing & Layout Guide */}
          <Link
            to="/seahome-real-estates/details"
            onClick={() => setOpenId(null)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200/90 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-950 transition hover:border-sky-300 hover:bg-sky-100 sm:text-sm"
          >
            <BookOpen className="h-4 w-4 shrink-0 text-sky-700" />
            <span className="whitespace-nowrap">Detail</span>
          </Link>

          {/* Travel Tab - Japan Travel Journal & Destinations */}
          <Link
            to="/seahome-real-estates/travel"
            onClick={() => setOpenId(null)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200/90 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-950 transition hover:border-sky-300 hover:bg-sky-100 sm:text-sm"
          >
            <Compass className="h-4 w-4 shrink-0 text-sky-700" />
            <span className="whitespace-nowrap">Travel</span>
          </Link>

          {NAV_MENUS.map((menu) => {
            const Icon = menu.icon;
            const isOpen = openId === menu.id;
            return (
              <div key={menu.id} className="relative">
                <button
                  type="button"
                  onClick={() => toggle(menu.id)}
                  aria-expanded={isOpen}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200/90 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-950 transition hover:border-sky-300 hover:bg-sky-100 sm:text-sm"
                >
                  <Icon className="h-4 w-4 shrink-0 text-sky-700" />
                  <span className="whitespace-nowrap">{menu.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 shrink-0 text-sky-700 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                      }`}
                  />
                </button>

                {/* Dropdown Menu */}
                {isOpen && (
                  <div className="absolute right-0 top-full z-50 mt-1.5 w-60 overflow-hidden rounded-xl border border-gray-200 bg-white py-1 shadow-xl ring-1 ring-black/5 animate-in fade-in slide-in-from-top-2 duration-150">
                    {menu.items.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleGo(item.path)}
                        className="block w-full px-4 py-2.5 text-left text-xs font-medium text-gray-700 hover:bg-sky-50 hover:text-sky-900 transition-colors sm:text-sm"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 lg:hidden"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <div className="border-t border-gray-200 bg-white px-4 pt-3 pb-4 space-y-3 lg:hidden">
          {/* Mobile Popular Search Input */}
          <div className="pb-1">
            <SeahomeNavbarSearch onNavigate={() => setMobileOpen(false)} isMobile />
          </div>

          {/* Mobile Detail Guide Tab */}
          <Link
            to="/seahome-real-estates/details"
            onClick={() => setMobileOpen(false)}
            className="flex w-full items-center justify-between rounded-lg border border-sky-200 bg-sky-50 px-4 py-2.5 text-sm font-semibold text-sky-950 transition hover:bg-sky-100"
          >
            <span className="inline-flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-sky-700" />
              Detail (1DK, 2DK & Housing Guide)
            </span>
            <span className="text-xs font-extrabold text-sky-700 bg-white px-2 py-0.5 rounded-md border border-sky-200">
              Guide
            </span>
          </Link>

          {/* Mobile Travel Journal Tab */}
          <Link
            to="/seahome-real-estates/travel"
            onClick={() => setMobileOpen(false)}
            className="flex w-full items-center justify-between rounded-lg border border-sky-200 bg-sky-50 px-4 py-2.5 text-sm font-semibold text-sky-950 transition hover:bg-sky-100"
          >
            <span className="inline-flex items-center gap-2">
              <Compass className="h-4 w-4 text-sky-700" />
              Travel in Japan (Journal & Destinations)
            </span>
            <span className="text-xs font-extrabold text-sky-700 bg-white px-2 py-0.5 rounded-md border border-sky-200">
              Explore
            </span>
          </Link>

          {NAV_MENUS.map((menu) => {
            const Icon = menu.icon;
            const isOpen = openId === menu.id;
            return (
              <div key={menu.id} className="rounded-lg border border-gray-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggle(menu.id)}
                  className="flex w-full items-center justify-between bg-sky-50 px-4 py-2.5 text-sm font-semibold text-sky-950"
                >
                  <span className="inline-flex items-center gap-2">
                    <Icon className="h-4 w-4 text-sky-700" />
                    {menu.label}
                  </span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOpen && (
                  <div className="border-t border-gray-100 bg-white divide-y divide-gray-50">
                    {menu.items.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleGo(item.path)}
                        className="block w-full px-4 py-2 text-left text-xs font-medium text-gray-700 hover:bg-sky-50"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </header>
  );
};

export default SeahomeNavbar;
