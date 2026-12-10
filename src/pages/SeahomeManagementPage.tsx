import React, { useMemo, useState } from 'react';
import {
  Building2,
  Search,
  Plus,
  LayoutGrid,
  List,
  MapPin,
  Train,
  Eye,
  Edit3,
  Trash2,
  CheckCircle2,
  Clock,
  AlertCircle,
  X,
  Download,
  SlidersHorizontal,
  ArrowUpDown,
  ExternalLink,
  Layers,
  MessageSquare,
  Globe,
  EyeOff,
  Lock,
  Sparkles,
  FileText,
  Home,
  Check,
  RotateCcw,
} from 'lucide-react';

export type ApartmentStatus = 'Available' | 'Occupied' | 'Under Review' | 'Draft';
export type LayoutCode = '1R' | '1K' | '1DK' | '1LDK' | '2DK' | '2LDK' | '3LDK+';

export interface ManagedApartment {
  id: string;
  name: string;
  roomNumber: string;
  buildingType: 'RC Mansion' | 'Tower Mansion' | 'Designer Apartment' | 'Modern Residence';
  prefecture: string;
  cityWard: string;
  stationAccess: string;
  layout: LayoutCode;
  areaSqm: number;
  floor: string;
  builtYear: number;
  rentYen: number;
  managementFeeYen: number;
  depositMonths: number;
  keyMoneyMonths: number;
  status: ApartmentStatus;
  published: boolean;
  inquiriesCount: number;
  viewsCount: number;
  updatedAt: string;
  managerName: string;
  imageUrl: string;
  features: string[];
}

const LAYOUT_BLUEPRINTS: Record<LayoutCode, string> = {
  '1R': '/1R.PNG',
  '1K': '/1K.PNG',
  '1DK': '/1DK.PNG',
  '1LDK': '/1LDK.PNG',
  '2DK': '/2DK.PNG',
  '2LDK': '/2LDK.PNG',
  '3LDK+': '/3DLK.PNG',
};

const LAYOUT_OPTIONS: LayoutCode[] = ['1R', '1K', '1DK', '1LDK', '2DK', '2LDK', '3LDK+'];
const STATUS_OPTIONS: ApartmentStatus[] = ['Available', 'Occupied', 'Under Review', 'Draft'];

const INITIAL_APARTMENTS: ManagedApartment[] = [
  {
    id: 'SH-APT-1001',
    name: 'Kaishi Parkview Shibuya',
    roomNumber: '804',
    buildingType: 'Tower Mansion',
    prefecture: 'Tokyo',
    cityWard: 'Shibuya-ku',
    stationAccess: 'Shibuya Station · 6 min walk',
    layout: '1LDK',
    areaSqm: 44.5,
    floor: '8F / 18F',
    builtYear: 2022,
    rentYen: 168000,
    managementFeeYen: 12000,
    depositMonths: 1,
    keyMoneyMonths: 0,
    status: 'Available',
    published: true,
    inquiriesCount: 19,
    viewsCount: 642,
    updatedAt: '2026-12-09',
    managerName: 'Shohei Hosokawa',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&auto=format&fit=crop&q=80',
    features: ['Zero Key Money', 'Auto-Lock', 'Fiber Wi-Fi', 'Separate Bath/WC', 'Delivery Box'],
  },
  {
    id: 'SH-APT-1002',
    name: 'Sora Residence Nakano',
    roomNumber: '402',
    buildingType: 'RC Mansion',
    prefecture: 'Tokyo',
    cityWard: 'Nakano-ku',
    stationAccess: 'Nakano Station · 5 min walk',
    layout: '1DK',
    areaSqm: 31.2,
    floor: '4F / 9F',
    builtYear: 2020,
    rentYen: 112000,
    managementFeeYen: 8000,
    depositMonths: 1,
    keyMoneyMonths: 0,
    status: 'Available',
    published: true,
    inquiriesCount: 14,
    viewsCount: 485,
    updatedAt: '2026-12-08',
    managerName: 'Mina Sato',
    imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&auto=format&fit=crop&q=80',
    features: ['Zero Key Money', 'South Facing', 'Fiber Wi-Fi', 'Bicycle Parking'],
  },
  {
    id: 'SH-APT-1003',
    name: 'Minato Bayfront Terrace',
    roomNumber: '1501',
    buildingType: 'Tower Mansion',
    prefecture: 'Tokyo',
    cityWard: 'Minato-ku',
    stationAccess: 'Tamachi Station · 7 min walk',
    layout: '2LDK',
    areaSqm: 66.8,
    floor: '15F / 24F',
    builtYear: 2024,
    rentYen: 265000,
    managementFeeYen: 18000,
    depositMonths: 1,
    keyMoneyMonths: 1,
    status: 'Under Review',
    published: true,
    inquiriesCount: 27,
    viewsCount: 910,
    updatedAt: '2026-12-10',
    managerName: 'Kenji Takahashi',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&auto=format&fit=crop&q=80',
    features: ['24h Concierge', 'Pet Friendly', 'Floor Heating', 'Dishwasher', 'Ocean View'],
  },
  {
    id: 'SH-APT-1004',
    name: 'Grand Horizon Umeda',
    roomNumber: '607',
    buildingType: 'RC Mansion',
    prefecture: 'Osaka',
    cityWard: 'Kita-ku',
    stationAccess: 'Osaka-Umeda Station · 5 min walk',
    layout: '1K',
    areaSqm: 26.4,
    floor: '6F / 12F',
    builtYear: 2021,
    rentYen: 82000,
    managementFeeYen: 7000,
    depositMonths: 0,
    keyMoneyMonths: 0,
    status: 'Available',
    published: true,
    inquiriesCount: 11,
    viewsCount: 398,
    updatedAt: '2026-12-07',
    managerName: 'Yuki Nakamura',
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900&auto=format&fit=crop&q=80',
    features: ['Zero Deposit', 'Zero Key Money', 'Furnished Option', 'Auto-Lock'],
  },
  {
    id: 'SH-APT-1005',
    name: 'Setagaya Garden Court',
    roomNumber: '301',
    buildingType: 'Modern Residence',
    prefecture: 'Tokyo',
    cityWard: 'Setagaya-ku',
    stationAccess: 'Sangenjaya Station · 8 min walk',
    layout: '3LDK+',
    areaSqm: 89.5,
    floor: '3F / 5F',
    builtYear: 2023,
    rentYen: 295000,
    managementFeeYen: 15000,
    depositMonths: 1,
    keyMoneyMonths: 1,
    status: 'Occupied',
    published: false,
    inquiriesCount: 8,
    viewsCount: 312,
    updatedAt: '2026-12-01',
    managerName: 'Shohei Hosokawa',
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&auto=format&fit=crop&q=80',
    features: ['Parking Included', 'Pet Friendly', 'Walk-in Closet', 'Balcony', 'Floor Heating'],
  },
  {
    id: 'SH-APT-1006',
    name: 'Kamogawa Machiya Suites',
    roomNumber: '205',
    buildingType: 'Designer Apartment',
    prefecture: 'Kyoto',
    cityWard: 'Nakagyo-ku',
    stationAccess: 'Karasuma Oike Station · 4 min walk',
    layout: '2DK',
    areaSqm: 48.0,
    floor: '2F / 6F',
    builtYear: 2019,
    rentYen: 118000,
    managementFeeYen: 8500,
    depositMonths: 1,
    keyMoneyMonths: 0,
    status: 'Available',
    published: true,
    inquiriesCount: 16,
    viewsCount: 524,
    updatedAt: '2026-12-09',
    managerName: 'Haruka Fujimoto',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&auto=format&fit=crop&q=80',
    features: ['Renovated Interior', 'Zero Key Money', 'Separate Bath/WC', 'Quiet Street'],
  },
  {
    id: 'SH-APT-1007',
    name: 'Hakata Sky Studio',
    roomNumber: '511',
    buildingType: 'RC Mansion',
    prefecture: 'Fukuoka',
    cityWard: 'Hakata-ku',
    stationAccess: 'Hakata Station · 6 min walk',
    layout: '1R',
    areaSqm: 20.5,
    floor: '5F / 11F',
    builtYear: 2022,
    rentYen: 64000,
    managementFeeYen: 5500,
    depositMonths: 0,
    keyMoneyMonths: 0,
    status: 'Available',
    published: true,
    inquiriesCount: 22,
    viewsCount: 615,
    updatedAt: '2026-12-09',
    managerName: 'Yuki Nakamura',
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=900&auto=format&fit=crop&q=80',
    features: ['Zero Deposit', 'Zero Key Money', 'Furnished', 'Fiber Wi-Fi'],
  },
  {
    id: 'SH-APT-1008',
    name: 'Minato Mirai Crest',
    roomNumber: '1102',
    buildingType: 'Tower Mansion',
    prefecture: 'Kanagawa',
    cityWard: 'Yokohama Nishi-ku',
    stationAccess: 'Yokohama Station · 9 min walk',
    layout: '2LDK',
    areaSqm: 61.4,
    floor: '11F / 20F',
    builtYear: 2023,
    rentYen: 178000,
    managementFeeYen: 12000,
    depositMonths: 1,
    keyMoneyMonths: 0,
    status: 'Available',
    published: true,
    inquiriesCount: 15,
    viewsCount: 530,
    updatedAt: '2026-12-06',
    managerName: 'Kenji Takahashi',
    imageUrl: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=900&auto=format&fit=crop&q=80',
    features: ['Harbor View', 'Zero Key Money', 'Auto-Lock', 'Delivery Box'],
  },
  {
    id: 'SH-APT-1009',
    name: 'Shinjuku West Loft',
    roomNumber: '703',
    buildingType: 'Designer Apartment',
    prefecture: 'Tokyo',
    cityWard: 'Shinjuku-ku',
    stationAccess: 'Nishi-Shinjuku Station · 3 min walk',
    layout: '1K',
    areaSqm: 25.8,
    floor: '7F / 10F',
    builtYear: 2021,
    rentYen: 108000,
    managementFeeYen: 9000,
    depositMonths: 1,
    keyMoneyMonths: 0,
    status: 'Occupied',
    published: false,
    inquiriesCount: 9,
    viewsCount: 287,
    updatedAt: '2026-11-29',
    managerName: 'Mina Sato',
    imageUrl: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=900&auto=format&fit=crop&q=80',
    features: ['Designer Loft', 'Fiber Wi-Fi', 'Auto-Lock', '24h Trash Room'],
  },
  {
    id: 'SH-APT-1010',
    name: 'Odori Park Residence',
    roomNumber: '902',
    buildingType: 'RC Mansion',
    prefecture: 'Hokkaido',
    cityWard: 'Sapporo Chuo-ku',
    stationAccess: 'Odori Station · 4 min walk',
    layout: '1LDK',
    areaSqm: 41.0,
    floor: '9F / 14F',
    builtYear: 2022,
    rentYen: 89000,
    managementFeeYen: 6500,
    depositMonths: 1,
    keyMoneyMonths: 0,
    status: 'Available',
    published: true,
    inquiriesCount: 12,
    viewsCount: 410,
    updatedAt: '2026-12-08',
    managerName: 'Haruka Fujimoto',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&auto=format&fit=crop&q=80',
    features: ['Double Glazed Windows', 'Heated Flooring', 'Zero Key Money', 'Fiber Wi-Fi'],
  },
  {
    id: 'SH-APT-1011',
    name: 'Sakae Central Heights',
    roomNumber: '506',
    buildingType: 'RC Mansion',
    prefecture: 'Aichi',
    cityWard: 'Nagoya Naka-ku',
    stationAccess: 'Sakae Station · 6 min walk',
    layout: '2DK',
    areaSqm: 46.2,
    floor: '5F / 10F',
    builtYear: 2018,
    rentYen: 94000,
    managementFeeYen: 7000,
    depositMonths: 1,
    keyMoneyMonths: 0,
    status: 'Under Review',
    published: true,
    inquiriesCount: 7,
    viewsCount: 245,
    updatedAt: '2026-12-05',
    managerName: 'Yuki Nakamura',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&auto=format&fit=crop&q=80',
    features: ['Corner Room', 'Separate Bath/WC', 'Zero Key Money'],
  },
  {
    id: 'SH-APT-1012',
    name: 'Daikanyama Courtyard Residence',
    roomNumber: '401',
    buildingType: 'Designer Apartment',
    prefecture: 'Tokyo',
    cityWard: 'Meguro-ku',
    stationAccess: 'Daikanyama Station · 4 min walk',
    layout: '1LDK',
    areaSqm: 49.5,
    floor: '4F / 6F',
    builtYear: 2025,
    rentYen: 215000,
    managementFeeYen: 14000,
    depositMonths: 1,
    keyMoneyMonths: 1,
    status: 'Draft',
    published: false,
    inquiriesCount: 0,
    viewsCount: 18,
    updatedAt: '2026-12-10',
    managerName: 'Shohei Hosokawa',
    imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=900&auto=format&fit=crop&q=80',
    features: ['New Construction', 'Pet Friendly', 'Walk-in Closet', 'Auto-Lock'],
  },
];

const formatYen = (amount: number) => `¥${amount.toLocaleString('en-US')}`;

const getStatusStyle = (status: ApartmentStatus) => {
  switch (status) {
    case 'Available':
      return {
        badge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        dot: 'bg-emerald-500',
      };
    case 'Occupied':
      return {
        badge: 'bg-slate-100 text-slate-700 border-slate-300',
        dot: 'bg-slate-500',
      };
    case 'Under Review':
      return {
        badge: 'bg-amber-50 text-amber-800 border-amber-200',
        dot: 'bg-amber-500',
      };
    case 'Draft':
      return {
        badge: 'bg-sky-50 text-sky-800 border-sky-200',
        dot: 'bg-sky-500',
      };
  }
};

type FormDraft = {
  name: string;
  roomNumber: string;
  buildingType: ManagedApartment['buildingType'];
  prefecture: string;
  cityWard: string;
  stationAccess: string;
  layout: LayoutCode;
  areaSqm: string;
  floor: string;
  builtYear: string;
  rentYen: string;
  managementFeeYen: string;
  depositMonths: string;
  keyMoneyMonths: string;
  status: ApartmentStatus;
  published: boolean;
  managerName: string;
  featuresText: string;
};

const EMPTY_FORM: FormDraft = {
  name: '',
  roomNumber: '',
  buildingType: 'RC Mansion',
  prefecture: 'Tokyo',
  cityWard: '',
  stationAccess: '',
  layout: '1LDK',
  areaSqm: '40.0',
  floor: '5F / 10F',
  builtYear: '2023',
  rentYen: '135000',
  managementFeeYen: '10000',
  depositMonths: '1',
  keyMoneyMonths: '0',
  status: 'Available',
  published: true,
  managerName: 'Shohei Hosokawa',
  featuresText: 'Zero Key Money, Auto-Lock, Fiber Wi-Fi, Separate Bath/WC',
};

const SeahomeManagementPage: React.FC = () => {
  const [apartments, setApartments] = useState<ManagedApartment[]>(INITIAL_APARTMENTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | ApartmentStatus>('All');
  const [layoutFilter, setLayoutFilter] = useState<'All' | LayoutCode>('All');
  const [prefectureFilter, setPrefectureFilter] = useState<string>('All');
  const [visibilityFilter, setVisibilityFilter] = useState<'All' | 'Published' | 'Unpublished'>('All');
  const [sortBy, setSortBy] = useState<'updated' | 'rentAsc' | 'rentDesc' | 'areaDesc' | 'inquiries'>('updated');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Modals & notifications
  const [inspectApt, setInspectApt] = useState<ManagedApartment | null>(null);
  const [inspectVisualTab, setInspectVisualTab] = useState<'photo' | 'blueprint'>('photo');
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formDraft, setFormDraft] = useState<FormDraft>(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<ManagedApartment | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const prefectures = useMemo(() => {
    const unique = Array.from(new Set(apartments.map((a) => a.prefecture))).sort();
    return ['All', ...unique];
  }, [apartments]);

  // Portfolio KPI metrics
  const metrics = useMemo(() => {
    const total = apartments.length;
    const available = apartments.filter((a) => a.status === 'Available').length;
    const occupied = apartments.filter((a) => a.status === 'Occupied').length;
    const underReview = apartments.filter((a) => a.status === 'Under Review').length;
    const published = apartments.filter((a) => a.published).length;
    const monthlyPortfolioYen = apartments.reduce((sum, a) => sum + a.rentYen, 0);
    const totalInquiries = apartments.reduce((sum, a) => sum + a.inquiriesCount, 0);
    return { total, available, occupied, underReview, published, monthlyPortfolioYen, totalInquiries };
  }, [apartments]);

  // Filtered & sorted listings
  const filteredApartments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = apartments.filter((apt) => {
      if (statusFilter !== 'All' && apt.status !== statusFilter) return false;
      if (layoutFilter !== 'All' && apt.layout !== layoutFilter) return false;
      if (prefectureFilter !== 'All' && apt.prefecture !== prefectureFilter) return false;
      if (visibilityFilter === 'Published' && !apt.published) return false;
      if (visibilityFilter === 'Unpublished' && apt.published) return false;

      if (q) {
        const haystack = [
          apt.id,
          apt.name,
          apt.roomNumber,
          apt.prefecture,
          apt.cityWard,
          apt.stationAccess,
          apt.layout,
          apt.buildingType,
          apt.managerName,
          ...apt.features,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'rentAsc':
          return a.rentYen - b.rentYen;
        case 'rentDesc':
          return b.rentYen - a.rentYen;
        case 'areaDesc':
          return b.areaSqm - a.areaSqm;
        case 'inquiries':
          return b.inquiriesCount - a.inquiriesCount;
        case 'updated':
        default:
          return b.updatedAt.localeCompare(a.updatedAt);
      }
    });
  }, [apartments, searchQuery, statusFilter, layoutFilter, prefectureFilter, visibilityFilter, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    statusFilter !== 'All' ||
    layoutFilter !== 'All' ||
    prefectureFilter !== 'All' ||
    visibilityFilter !== 'All';

  const resetFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
    setLayoutFilter('All');
    setPrefectureFilter('All');
    setVisibilityFilter('All');
    setSortBy('updated');
  };

  const togglePublish = (id: string) => {
    setApartments((prev) =>
      prev.map((apt) => {
        if (apt.id !== id) return apt;
        const nextPub = !apt.published;
        showToast(`${apt.name} #${apt.roomNumber} is now ${nextPub ? 'Published on site' : 'Unpublished (Hidden)'}.`);
        return {
          ...apt,
          published: nextPub,
          updatedAt: new Date().toISOString().slice(0, 10),
        };
      })
    );
    setInspectApt((prev) => (prev && prev.id === id ? { ...prev, published: !prev.published } : prev));
  };

  const updateStatus = (id: string, nextStatus: ApartmentStatus) => {
    setApartments((prev) =>
      prev.map((apt) =>
        apt.id === id
          ? { ...apt, status: nextStatus, updatedAt: new Date().toISOString().slice(0, 10) }
          : apt
      )
    );
    setInspectApt((prev) => (prev && prev.id === id ? { ...prev, status: nextStatus } : prev));
    showToast(`Status updated to "${nextStatus}".`);
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormDraft(EMPTY_FORM);
    setEditorOpen(true);
  };

  const openEditModal = (apt: ManagedApartment) => {
    setEditingId(apt.id);
    setFormDraft({
      name: apt.name,
      roomNumber: apt.roomNumber,
      buildingType: apt.buildingType,
      prefecture: apt.prefecture,
      cityWard: apt.cityWard,
      stationAccess: apt.stationAccess,
      layout: apt.layout,
      areaSqm: String(apt.areaSqm),
      floor: apt.floor,
      builtYear: String(apt.builtYear),
      rentYen: String(apt.rentYen),
      managementFeeYen: String(apt.managementFeeYen),
      depositMonths: String(apt.depositMonths),
      keyMoneyMonths: String(apt.keyMoneyMonths),
      status: apt.status,
      published: apt.published,
      managerName: apt.managerName,
      featuresText: apt.features.join(', '),
    });
    setEditorOpen(true);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedFeatures = formDraft.featuresText
      .split(',')
      .map((f) => f.trim())
      .filter(Boolean);
    const today = new Date().toISOString().slice(0, 10);

    if (editingId) {
      setApartments((prev) =>
        prev.map((apt) =>
          apt.id === editingId
            ? {
                ...apt,
                name: formDraft.name.trim(),
                roomNumber: formDraft.roomNumber.trim(),
                buildingType: formDraft.buildingType,
                prefecture: formDraft.prefecture.trim(),
                cityWard: formDraft.cityWard.trim(),
                stationAccess: formDraft.stationAccess.trim(),
                layout: formDraft.layout,
                areaSqm: Number(formDraft.areaSqm) || apt.areaSqm,
                floor: formDraft.floor.trim() || apt.floor,
                builtYear: Number(formDraft.builtYear) || apt.builtYear,
                rentYen: Number(formDraft.rentYen) || apt.rentYen,
                managementFeeYen: Number(formDraft.managementFeeYen) || 0,
                depositMonths: Number(formDraft.depositMonths) || 0,
                keyMoneyMonths: Number(formDraft.keyMoneyMonths) || 0,
                status: formDraft.status,
                published: formDraft.published,
                managerName: formDraft.managerName.trim() || apt.managerName,
                features: parsedFeatures.length > 0 ? parsedFeatures : apt.features,
                updatedAt: today,
              }
            : apt
        )
      );
      showToast(`Updated ${formDraft.name} #${formDraft.roomNumber}.`);
    } else {
      const nextNum = 1001 + apartments.length;
      const newApt: ManagedApartment = {
        id: `SH-APT-${nextNum}`,
        name: formDraft.name.trim(),
        roomNumber: formDraft.roomNumber.trim() || '101',
        buildingType: formDraft.buildingType,
        prefecture: formDraft.prefecture.trim() || 'Tokyo',
        cityWard: formDraft.cityWard.trim() || 'Shibuya-ku',
        stationAccess: formDraft.stationAccess.trim() || 'Central Station · 5 min walk',
        layout: formDraft.layout,
        areaSqm: Number(formDraft.areaSqm) || 35,
        floor: formDraft.floor.trim() || '4F / 10F',
        builtYear: Number(formDraft.builtYear) || 2024,
        rentYen: Number(formDraft.rentYen) || 120000,
        managementFeeYen: Number(formDraft.managementFeeYen) || 8000,
        depositMonths: Number(formDraft.depositMonths) || 1,
        keyMoneyMonths: Number(formDraft.keyMoneyMonths) || 0,
        status: formDraft.status,
        published: formDraft.published,
        inquiriesCount: 0,
        viewsCount: 0,
        updatedAt: today,
        managerName: formDraft.managerName.trim() || 'Shohei Hosokawa',
        imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&auto=format&fit=crop&q=80',
        features: parsedFeatures.length > 0 ? parsedFeatures : ['Auto-Lock', 'Fiber Wi-Fi'],
      };
      setApartments((prev) => [newApt, ...prev]);
      showToast(`Added ${newApt.name} #${newApt.roomNumber} (${newApt.id}) to listings.`);
    }
    setEditorOpen(false);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setApartments((prev) => prev.filter((a) => a.id !== deleteTarget.id));
    if (inspectApt?.id === deleteTarget.id) setInspectApt(null);
    showToast(`Removed ${deleteTarget.name} #${deleteTarget.roomNumber} from inventory.`);
    setDeleteTarget(null);
  };

  const exportCsv = () => {
    const headers = [
      'Listing ID',
      'Apartment Name',
      'Room',
      'Building Type',
      'Prefecture',
      'Ward/City',
      'Station Access',
      'Layout',
      'Area (m2)',
      'Rent (JPY)',
      'Mgmt Fee (JPY)',
      'Status',
      'Published',
      'Inquiries',
      'Updated',
    ];
    const rows = filteredApartments.map((a) => [
      a.id,
      `"${a.name}"`,
      a.roomNumber,
      `"${a.buildingType}"`,
      a.prefecture,
      `"${a.cityWard}"`,
      `"${a.stationAccess}"`,
      a.layout,
      a.areaSqm,
      a.rentYen,
      a.managementFeeYen,
      a.status,
      a.published ? 'Yes' : 'No',
      a.inquiriesCount,
      a.updatedAt,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `seahome-apartments-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${filteredApartments.length} apartment records to CSV.`);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-sky-500 selection:text-white">
      {/* 1. DEDICATED MANAGEMENT CONSOLE HEADER (Standalone — separate from Customer Navbar) */}
      <header className="sticky top-0 z-40 border-b border-sky-200/80 bg-white/95 backdrop-blur-md shadow-xs">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/Sora.png"
              alt="Seahome Management"
              className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 object-contain drop-shadow-sm"
            />
            <div className="min-w-0 leading-tight">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-base font-extrabold tracking-tight bg-gradient-to-r from-sky-700 via-sky-800 to-blue-950 bg-clip-text text-transparent sm:text-lg">
                  Seahome Apartment Management
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-sky-800">
                  Partner Console
                </span>
              </div>
              <p className="hidden truncate text-xs font-semibold text-slate-500 sm:block">
                Kaishi Residence Partners KK · Property Inventory &amp; Website Listings
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800">
              <Lock className="h-3.5 w-3.5 text-amber-600" />
              Direct Access (Pre-Auth)
            </span>

            <a
              href="/seahome-real-estates"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-bold text-sky-900 transition hover:border-sky-300 hover:bg-sky-100"
            >
              <ExternalLink className="h-3.5 w-3.5 text-sky-700" />
              <span>Customer Site</span>
            </a>

            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-600 via-sky-700 to-blue-800 px-3.5 py-2 text-xs sm:text-sm font-extrabold text-white shadow-md shadow-sky-900/15 transition hover:from-sky-500 hover:to-blue-700 active:scale-[0.98]"
            >
              <Plus className="h-4 w-4" />
              <span>Add Apartment</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. TOP HERO & EXECUTIVE KPI OVERVIEW */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#04122d] via-[#0a2b63] to-[#06183b] py-9 sm:py-11 text-white shadow-lg">
        <div className="absolute -top-20 -left-16 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-12 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/20 px-3 py-1 text-xs font-bold text-sky-200">
                <Sparkles className="h-3.5 w-3.5 text-sky-300" />
                <span>Single-Page Portfolio Control</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Company Apartment Listings Overview
              </h2>
              <p className="text-xs sm:text-sm text-sky-100/90 max-w-2xl font-medium">
                Manage every apartment added to the Kaishi Seahome platform in one place — monitor occupancy, toggle live website visibility, review floor plans, and track tenant inquiries.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <Download className="h-4 w-4 text-sky-200" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {/* KPI Metric Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between text-sky-200">
                <span className="text-xs font-bold uppercase tracking-wider">Total Apartments</span>
                <Building2 className="h-4 w-4 text-sky-300" />
              </div>
              <p className="mt-2 text-2xl sm:text-3xl font-black text-white">{metrics.total}</p>
              <p className="mt-1 text-xs font-semibold text-sky-200">
                <span className="text-white font-bold">{metrics.published}</span> published live on website
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between text-sky-200">
                <span className="text-xs font-bold uppercase tracking-wider">Available Now</span>
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
              </div>
              <p className="mt-2 text-2xl sm:text-3xl font-black text-white">{metrics.available}</p>
              <p className="mt-1 text-xs font-semibold text-emerald-200">
                {metrics.underReview} under review · {metrics.occupied} occupied
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between text-sky-200">
                <span className="text-xs font-bold uppercase tracking-wider">Monthly Rent Volume</span>
                <Home className="h-4 w-4 text-sky-300" />
              </div>
              <p className="mt-2 text-2xl sm:text-3xl font-black text-white">
                {formatYen(metrics.monthlyPortfolioYen)}
              </p>
              <p className="mt-1 text-xs font-semibold text-sky-200">
                Avg {formatYen(Math.round(metrics.monthlyPortfolioYen / Math.max(metrics.total, 1)))} / unit
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between text-sky-200">
                <span className="text-xs font-bold uppercase tracking-wider">Active Inquiries</span>
                <MessageSquare className="h-4 w-4 text-sky-300" />
              </div>
              <p className="mt-2 text-2xl sm:text-3xl font-black text-white">{metrics.totalInquiries}</p>
              <p className="mt-1 text-xs font-semibold text-sky-200">
                Across all listed Japan units
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MAIN WORKSPACE: SEARCH, FILTERS, SORT & LISTINGS */}
      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8 space-y-6">
        {/* Search & Multi-Filter Control Card */}
        <section
          aria-label="Search and filter apartments"
          className="rounded-2xl border border-sky-100 bg-white p-4 sm:p-5 shadow-sm space-y-4"
        >
          {/* Top Row: Search Input + View Switcher + Sort */}
          <div className="flex flex-col lg:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-600" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by apartment name, ID (SH-APT-1001), ward, station, layout, or feature..."
                className="w-full rounded-xl border border-sky-200 bg-sky-50/40 py-2.5 pl-10 pr-9 text-sm font-medium text-slate-900 placeholder:text-slate-400 transition focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-100"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Sort Selector */}
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700">
                <ArrowUpDown className="h-3.5 w-3.5 text-sky-700 shrink-0" />
                <select
                  aria-label="Sort apartments"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="bg-transparent text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
                >
                  <option value="updated">Sort: Recently Updated</option>
                  <option value="rentAsc">Sort: Rent (Low → High)</option>
                  <option value="rentDesc">Sort: Rent (High → Low)</option>
                  <option value="areaDesc">Sort: Area (Largest)</option>
                  <option value="inquiries">Sort: Most Inquiries</option>
                </select>
              </div>

              {/* Grid / Table View Toggle */}
              <div className="inline-flex rounded-xl border border-sky-200 bg-sky-50/60 p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                    viewMode === 'grid'
                      ? 'bg-sky-700 text-white shadow-xs'
                      : 'text-sky-900 hover:bg-sky-100'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>Cards</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                    viewMode === 'table'
                      ? 'bg-sky-700 text-white shadow-xs'
                      : 'text-sky-900 hover:bg-sky-100'
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                  <span>Table</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Row: Dropdown Filters + Status Quick Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-500 mr-1">
                <SlidersHorizontal className="h-3.5 w-3.5 text-sky-600" />
                Filters:
              </span>

              {/* Status Filter */}
              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'All' | ApartmentStatus)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-sky-300 focus:border-sky-500 focus:outline-none cursor-pointer"
              >
                <option value="All">Status: All</option>
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    Status: {s}
                  </option>
                ))}
              </select>

              {/* Layout Filter */}
              <select
                aria-label="Filter by layout"
                value={layoutFilter}
                onChange={(e) => setLayoutFilter(e.target.value as 'All' | LayoutCode)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-sky-300 focus:border-sky-500 focus:outline-none cursor-pointer"
              >
                <option value="All">Layout: All</option>
                {LAYOUT_OPTIONS.map((l) => (
                  <option key={l} value={l}>
                    Layout: {l}
                  </option>
                ))}
              </select>

              {/* Prefecture Filter */}
              <select
                aria-label="Filter by prefecture"
                value={prefectureFilter}
                onChange={(e) => setPrefectureFilter(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-sky-300 focus:border-sky-500 focus:outline-none cursor-pointer"
              >
                {prefectures.map((pref) => (
                  <option key={pref} value={pref}>
                    {pref === 'All' ? 'Prefecture: All Japan' : `Prefecture: ${pref}`}
                  </option>
                ))}
              </select>

              {/* Website Visibility Filter */}
              <select
                aria-label="Filter by website visibility"
                value={visibilityFilter}
                onChange={(e) =>
                  setVisibilityFilter(e.target.value as 'All' | 'Published' | 'Unpublished')
                }
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-sky-300 focus:border-sky-500 focus:outline-none cursor-pointer"
              >
                <option value="All">Visibility: All</option>
                <option value="Published">Published Live</option>
                <option value="Unpublished">Hidden / Unpublished</option>
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-extrabold text-sky-800 hover:bg-sky-100 transition"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              )}
            </div>

            <p className="text-xs font-bold text-slate-500">
              Showing <span className="font-black text-sky-800">{filteredApartments.length}</span> of{' '}
              <span className="font-black text-slate-800">{apartments.length}</span> apartments
            </p>
          </div>
        </section>

        {/* 4. APARTMENT LISTINGS DISPLAY (Empty / Grid Cards / Table) */}
        {filteredApartments.length === 0 ? (
          <div className="rounded-3xl border border-sky-200 bg-white p-12 text-center shadow-xs space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
              <Building2 className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-black text-slate-900">No apartments match your filters</h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Adjust your search keyword, layout, or status filter — or add a new apartment listing to your portfolio.
            </p>
            <div className="flex items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-extrabold text-sky-900 hover:bg-sky-100 transition"
              >
                Clear Filters
              </button>
              <button
                type="button"
                onClick={openAddModal}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-700 px-4 py-2 text-xs font-extrabold text-white hover:bg-sky-800 transition"
              >
                <Plus className="h-4 w-4" />
                Add New Apartment
              </button>
            </div>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredApartments.map((apt) => {
              const statusStyle = getStatusStyle(apt.status);
              return (
                <article
                  key={apt.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg"
                >
                  {/* Top Image Banner */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                    <img
                      src={apt.imageUrl}
                      alt={`${apt.name} Room ${apt.roomNumber}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-slate-950/35" />

                    {/* Top Left: Listing ID & Layout */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="rounded-lg bg-slate-950/75 px-2.5 py-1 text-[11px] font-black text-white backdrop-blur-xs">
                        {apt.id}
                      </span>
                      <span className="rounded-lg bg-sky-600 px-2.5 py-1 text-[11px] font-black text-white shadow-xs">
                        {apt.layout}
                      </span>
                    </div>

                    {/* Top Right: Status Badge */}
                    <span
                      className={`absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-extrabold shadow-xs ${statusStyle.badge}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`} />
                      {apt.status}
                    </span>

                    {/* Bottom Overlay: Rent & Visibility */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white">
                      <div>
                        <p className="text-xl font-black leading-none tracking-tight">
                          {formatYen(apt.rentYen)}
                          <span className="text-xs font-semibold text-sky-200"> /mo</span>
                        </p>
                        <p className="mt-1 text-[11px] font-semibold text-slate-200">
                          Mgmt {formatYen(apt.managementFeeYen)} · Dep {apt.depositMonths}m · Key {apt.keyMoneyMonths}m
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => togglePublish(apt.id)}
                        title={apt.published ? 'Published on customer site — click to hide' : 'Hidden from customer site — click to publish'}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-black backdrop-blur-md transition ${
                          apt.published
                            ? 'bg-emerald-500/90 text-white hover:bg-emerald-600'
                            : 'bg-slate-800/85 text-slate-200 hover:bg-slate-700'
                        }`}
                      >
                        {apt.published ? (
                          <>
                            <Globe className="h-3 w-3" />
                            Live
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3 w-3" />
                            Hidden
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate text-base font-black text-slate-950 group-hover:text-sky-700 transition-colors">
                            {apt.name}{' '}
                            <span className="text-sky-700">#{apt.roomNumber}</span>
                          </h3>
                          <p className="text-xs font-semibold text-slate-500">
                            {apt.buildingType} · Built {apt.builtYear} · {apt.floor}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-lg border border-sky-100 bg-sky-50 px-2 py-1 text-xs font-black text-sky-900">
                          {apt.areaSqm} m²
                        </span>
                      </div>

                      <div className="space-y-1 text-xs font-semibold text-slate-600">
                        <p className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-sky-600 shrink-0" />
                          <span>
                            {apt.prefecture} · {apt.cityWard}
                          </span>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <Train className="h-3.5 w-3.5 text-sky-600 shrink-0" />
                          <span className="truncate">{apt.stationAccess}</span>
                        </p>
                      </div>

                      {/* Feature Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {apt.features.slice(0, 3).map((feat) => (
                          <span
                            key={feat}
                            className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700"
                          >
                            {feat}
                          </span>
                        ))}
                        {apt.features.length > 3 && (
                          <span className="rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-sky-700">
                            +{apt.features.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Footer: Engagement Stats + Management Actions */}
                    <div className="space-y-3 border-t border-slate-100 pt-3">
                      <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <Eye className="h-3.5 w-3.5 text-sky-600" />
                            {apt.viewsCount}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MessageSquare className="h-3.5 w-3.5 text-sky-600" />
                            {apt.inquiriesCount} inquiries
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3 text-slate-400" />
                          {apt.updatedAt}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setInspectApt(apt);
                            setInspectVisualTab('photo');
                          }}
                          className="inline-flex items-center justify-center gap-1 rounded-xl border border-sky-200 bg-sky-50 py-2 text-xs font-extrabold text-sky-900 transition hover:bg-sky-100"
                        >
                          <Eye className="h-3.5 w-3.5 text-sky-700" />
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(apt)}
                          className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white py-2 text-xs font-extrabold text-slate-700 transition hover:border-sky-300 hover:text-sky-800"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(apt)}
                          className="inline-flex items-center justify-center gap-1 rounded-xl border border-rose-200 bg-rose-50/70 py-2 text-xs font-extrabold text-rose-700 transition hover:bg-rose-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* COMPACT TABLE VIEW */
          <div className="overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-sky-100 bg-sky-50/80 text-[11px] font-black uppercase tracking-wider text-sky-950">
                    <th className="py-3.5 pl-5 pr-3">Apartment &amp; ID</th>
                    <th className="px-3 py-3.5">Location &amp; Access</th>
                    <th className="px-3 py-3.5">Layout / Area</th>
                    <th className="px-3 py-3.5">Monthly Rent</th>
                    <th className="px-3 py-3.5">Status</th>
                    <th className="px-3 py-3.5">Website</th>
                    <th className="px-3 py-3.5 text-center">Inquiries</th>
                    <th className="py-3.5 pl-3 pr-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {filteredApartments.map((apt) => {
                    const statusStyle = getStatusStyle(apt.status);
                    return (
                      <tr key={apt.id} className="transition hover:bg-sky-50/40">
                        <td className="py-3.5 pl-5 pr-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={apt.imageUrl}
                              alt={apt.name}
                              className="h-12 w-16 shrink-0 rounded-lg object-cover border border-slate-200"
                            />
                            <div className="min-w-0">
                              <p className="font-extrabold text-slate-950 truncate max-w-[200px]">
                                {apt.name} <span className="text-sky-700">#{apt.roomNumber}</span>
                              </p>
                              <p className="text-[11px] font-bold text-slate-500">
                                {apt.id} · {apt.buildingType}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3.5">
                          <p className="font-bold text-slate-800">
                            {apt.prefecture}, {apt.cityWard}
                          </p>
                          <p className="text-xs text-slate-500">{apt.stationAccess}</p>
                        </td>
                        <td className="px-3 py-3.5">
                          <span className="inline-block rounded-md bg-sky-100 px-2 py-0.5 text-xs font-black text-sky-900">
                            {apt.layout}
                          </span>
                          <p className="mt-0.5 text-xs font-semibold text-slate-600">
                            {apt.areaSqm} m² · {apt.floor}
                          </p>
                        </td>
                        <td className="px-3 py-3.5">
                          <p className="font-black text-slate-950">{formatYen(apt.rentYen)}</p>
                          <p className="text-[11px] font-semibold text-slate-500">
                            +{formatYen(apt.managementFeeYen)} mgmt
                          </p>
                        </td>
                        <td className="px-3 py-3.5">
                          <select
                            aria-label={`Change status for ${apt.name}`}
                            value={apt.status}
                            onChange={(e) => updateStatus(apt.id, e.target.value as ApartmentStatus)}
                            className={`rounded-full border px-2.5 py-1 text-[11px] font-extrabold focus:outline-none cursor-pointer ${statusStyle.badge}`}
                          >
                            {STATUS_OPTIONS.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-3 py-3.5">
                          <button
                            type="button"
                            onClick={() => togglePublish(apt.id)}
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold transition ${
                              apt.published
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                                : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                            }`}
                          >
                            {apt.published ? (
                              <>
                                <Globe className="h-3 w-3" />
                                Live
                              </>
                            ) : (
                              <>
                                <EyeOff className="h-3 w-3" />
                                Hidden
                              </>
                            )}
                          </button>
                        </td>
                        <td className="px-3 py-3.5 text-center">
                          <span className="inline-flex items-center gap-1 font-extrabold text-sky-800">
                            <MessageSquare className="h-3.5 w-3.5 text-sky-600" />
                            {apt.inquiriesCount}
                          </span>
                          <p className="text-[10px] font-semibold text-slate-400">
                            {apt.viewsCount} views
                          </p>
                        </td>
                        <td className="py-3.5 pl-3 pr-5 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setInspectApt(apt);
                                setInspectVisualTab('photo');
                              }}
                              aria-label="Inspect apartment"
                              className="rounded-lg border border-sky-200 bg-sky-50 p-1.5 text-sky-800 hover:bg-sky-100 transition"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditModal(apt)}
                              aria-label="Edit apartment"
                              className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 hover:border-sky-300 hover:text-sky-800 transition"
                            >
                              <Edit3 className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(apt)}
                              aria-label="Delete apartment"
                              className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100 transition"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-10 border-t border-sky-100 bg-white py-6 text-center">
        <p className="text-xs font-semibold text-slate-500">
          Seahome Apartment Management Portal · Powered By{' '}
          <span className="font-bold text-sky-900">Kaishi Nihon</span>
        </p>
      </footer>

      {/* 5. INSPECT APARTMENT DETAIL MODAL (Photo + Blueprint + Quick Controls) */}
      {inspectApt && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs overflow-y-auto"
          onClick={() => setInspectApt(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="my-auto w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-sky-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 bg-gradient-to-r from-[#04122d] via-sky-800 to-blue-900 px-6 py-4 text-white">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="rounded-md bg-white/15 px-2 py-0.5">{inspectApt.id}</span>
                  <span className="rounded-md bg-sky-500 px-2 py-0.5">{inspectApt.layout}</span>
                  <span className="text-sky-200">{inspectApt.buildingType}</span>
                </div>
                <h3 className="mt-1 text-xl font-black">
                  {inspectApt.name} #{inspectApt.roomNumber}
                </h3>
                <p className="text-xs text-sky-200">
                  {inspectApt.prefecture} · {inspectApt.cityWard} · {inspectApt.stationAccess}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInspectApt(null)}
                aria-label="Close detail view"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Visual Toggle: Photo vs Floor Plan Blueprint */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-sky-900">
                    Property Media &amp; Floor Plan
                  </span>
                  <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setInspectVisualTab('photo')}
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-1 transition ${
                        inspectVisualTab === 'photo'
                          ? 'bg-sky-700 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Layers className="h-3.5 w-3.5" />
                      Property Photo
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectVisualTab('blueprint')}
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-1 transition ${
                        inspectVisualTab === 'blueprint'
                          ? 'bg-sky-700 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <FileText className="h-3.5 w-3.5" />
                      {inspectApt.layout} Blueprint
                    </button>
                  </div>
                </div>

                <div className="flex h-64 w-full items-center justify-center overflow-hidden rounded-2xl border border-sky-100 bg-[#fbfaf8]">
                  {inspectVisualTab === 'photo' ? (
                    <img
                      src={inspectApt.imageUrl}
                      alt={inspectApt.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <img
                      src={LAYOUT_BLUEPRINTS[inspectApt.layout]}
                      alt={`${inspectApt.layout} floor plan`}
                      className="max-h-full max-w-full object-contain p-3"
                    />
                  )}
                </div>
              </div>

              {/* Financial & Spec Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-3">
                  <span className="text-[11px] font-bold text-slate-500">Monthly Rent</span>
                  <p className="text-base font-black text-sky-900">{formatYen(inspectApt.rentYen)}</p>
                </div>
                <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-3">
                  <span className="text-[11px] font-bold text-slate-500">Management Fee</span>
                  <p className="text-base font-black text-slate-900">
                    {formatYen(inspectApt.managementFeeYen)}
                  </p>
                </div>
                <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-3">
                  <span className="text-[11px] font-bold text-slate-500">Deposit / Key Money</span>
                  <p className="text-base font-black text-slate-900">
                    {inspectApt.depositMonths}m / {inspectApt.keyMoneyMonths}m
                  </p>
                </div>
                <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-3">
                  <span className="text-[11px] font-bold text-slate-500">Area &amp; Floor</span>
                  <p className="text-base font-black text-slate-900">
                    {inspectApt.areaSqm} m² ({inspectApt.floor})
                  </p>
                </div>
              </div>

              {/* Quick Management Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-sky-200 bg-sky-50/60 p-4">
                <div className="space-y-1">
                  <p className="text-xs font-black uppercase tracking-wider text-sky-950">
                    Listing Status &amp; Website Visibility
                  </p>
                  <p className="text-xs text-slate-600">
                    Assigned Manager: <span className="font-bold text-slate-900">{inspectApt.managerName}</span> · Last Updated {inspectApt.updatedAt}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={inspectApt.status}
                    onChange={(e) => updateStatus(inspectApt.id, e.target.value as ApartmentStatus)}
                    className="rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs font-extrabold text-slate-800 focus:border-sky-500 focus:outline-none"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => togglePublish(inspectApt.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition ${
                      inspectApt.published
                        ? 'bg-emerald-600 hover:bg-emerald-700'
                        : 'bg-slate-700 hover:bg-slate-800'
                    }`}
                  >
                    {inspectApt.published ? (
                      <>
                        <Globe className="h-3.5 w-3.5" />
                        Published Live
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        Hidden (Publish)
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Features */}
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-slate-600 mb-2">
                  Unit Amenities &amp; Tags
                </p>
                <div className="flex flex-wrap gap-2">
                  {inspectApt.features.map((feat) => (
                    <span
                      key={feat}
                      className="inline-flex items-center gap-1 rounded-lg border border-sky-100 bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-900"
                    >
                      <Check className="h-3.5 w-3.5 text-sky-600" />
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Footer Buttons */}
              <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    const target = inspectApt;
                    setInspectApt(null);
                    openEditModal(target);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sky-700 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-sky-800 transition"
                >
                  <Edit3 className="h-4 w-4" />
                  Edit Apartment Details
                </button>
                <button
                  type="button"
                  onClick={() => setInspectApt(null)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. ADD / EDIT APARTMENT MODAL */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs overflow-y-auto"
          onClick={() => setEditorOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="my-auto w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl border border-sky-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-[#04122d] via-sky-800 to-blue-900 px-6 py-4 text-white">
              <div>
                <h3 className="text-lg font-black">
                  {editingId ? `Edit Apartment (${editingId})` : 'Add New Apartment Listing'}
                </h3>
                <p className="text-xs text-sky-200">
                  Changes sync immediately into your company inventory table.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Close editor"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="p-6 space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Apartment / Building Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kaishi Sky Residence Ebisu"
                    value={formDraft.name}
                    onChange={(e) => setFormDraft({ ...formDraft, name: e.target.value })}
                    className="w-full rounded-xl border border-sky-200 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Room No. *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 502"
                    value={formDraft.roomNumber}
                    onChange={(e) => setFormDraft({ ...formDraft, roomNumber: e.target.value })}
                    className="w-full rounded-xl border border-sky-200 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Prefecture *</label>
                  <input
                    type="text"
                    required
                    value={formDraft.prefecture}
                    onChange={(e) => setFormDraft({ ...formDraft, prefecture: e.target.value })}
                    className="w-full rounded-xl border border-sky-200 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">City / Ward *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Shibuya-ku"
                    value={formDraft.cityWard}
                    onChange={(e) => setFormDraft({ ...formDraft, cityWard: e.target.value })}
                    className="w-full rounded-xl border border-sky-200 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Building Type</label>
                  <select
                    value={formDraft.buildingType}
                    onChange={(e) =>
                      setFormDraft({
                        ...formDraft,
                        buildingType: e.target.value as ManagedApartment['buildingType'],
                      })
                    }
                    className="w-full rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:outline-none"
                  >
                    <option value="RC Mansion">RC Mansion</option>
                    <option value="Tower Mansion">Tower Mansion</option>
                    <option value="Designer Apartment">Designer Apartment</option>
                    <option value="Modern Residence">Modern Residence</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Nearest Station &amp; Walking Access *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ebisu Station · 5 min walk"
                  value={formDraft.stationAccess}
                  onChange={(e) => setFormDraft({ ...formDraft, stationAccess: e.target.value })}
                  className="w-full rounded-xl border border-sky-200 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Layout</label>
                  <select
                    value={formDraft.layout}
                    onChange={(e) =>
                      setFormDraft({ ...formDraft, layout: e.target.value as LayoutCode })
                    }
                    className="w-full rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:outline-none"
                  >
                    {LAYOUT_OPTIONS.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Area (m²)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={formDraft.areaSqm}
                    onChange={(e) => setFormDraft({ ...formDraft, areaSqm: e.target.value })}
                    className="w-full rounded-xl border border-sky-200 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Floor</label>
                  <input
                    type="text"
                    value={formDraft.floor}
                    onChange={(e) => setFormDraft({ ...formDraft, floor: e.target.value })}
                    className="w-full rounded-xl border border-sky-200 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Built Year</label>
                  <input
                    type="number"
                    value={formDraft.builtYear}
                    onChange={(e) => setFormDraft({ ...formDraft, builtYear: e.target.value })}
                    className="w-full rounded-xl border border-sky-200 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Monthly Rent (¥)</label>
                  <input
                    type="number"
                    required
                    value={formDraft.rentYen}
                    onChange={(e) => setFormDraft({ ...formDraft, rentYen: e.target.value })}
                    className="w-full rounded-xl border border-sky-200 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Mgmt Fee (¥)</label>
                  <input
                    type="number"
                    value={formDraft.managementFeeYen}
                    onChange={(e) =>
                      setFormDraft({ ...formDraft, managementFeeYen: e.target.value })
                    }
                    className="w-full rounded-xl border border-sky-200 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Deposit (mo)</label>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    value={formDraft.depositMonths}
                    onChange={(e) => setFormDraft({ ...formDraft, depositMonths: e.target.value })}
                    className="w-full rounded-xl border border-sky-200 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Key Money (mo)</label>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    value={formDraft.keyMoneyMonths}
                    onChange={(e) => setFormDraft({ ...formDraft, keyMoneyMonths: e.target.value })}
                    className="w-full rounded-xl border border-sky-200 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Status</label>
                  <select
                    value={formDraft.status}
                    onChange={(e) =>
                      setFormDraft({ ...formDraft, status: e.target.value as ApartmentStatus })
                    }
                    className="w-full rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:outline-none"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Property Manager</label>
                  <input
                    type="text"
                    value={formDraft.managerName}
                    onChange={(e) => setFormDraft({ ...formDraft, managerName: e.target.value })}
                    className="w-full rounded-xl border border-sky-200 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <label className="flex items-center gap-2 rounded-xl border border-sky-200 bg-sky-50/60 px-3 py-2 text-xs font-extrabold text-sky-950 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formDraft.published}
                    onChange={(e) => setFormDraft({ ...formDraft, published: e.target.checked })}
                    className="h-4 w-4 rounded border-sky-300 text-sky-700 focus:ring-sky-500"
                  />
                  <span>Publish on Website</span>
                </label>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Amenities / Features (comma separated)
                </label>
                <input
                  type="text"
                  value={formDraft.featuresText}
                  onChange={(e) => setFormDraft({ ...formDraft, featuresText: e.target.value })}
                  className="w-full rounded-xl border border-sky-200 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2.5 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-600 to-blue-800 px-5 py-2.5 text-xs font-extrabold text-white shadow-md hover:from-sky-500 hover:to-blue-700"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{editingId ? 'Save Changes' : 'Add Apartment'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 7. DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          onClick={() => setDeleteTarget(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-md rounded-2xl border border-rose-200 bg-white p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                <AlertCircle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-slate-950">Remove Apartment Listing?</h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  Are you sure you want to remove{' '}
                  <span className="font-bold text-slate-900">
                    {deleteTarget.name} #{deleteTarget.roomNumber}
                  </span>{' '}
                  ({deleteTarget.id}) from the company inventory?
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-rose-700"
              >
                Remove Listing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 8. FLOATING ACTION TOAST */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl border border-sky-400/40 bg-[#04122d] px-4 py-3 text-xs sm:text-sm font-bold text-white shadow-2xl">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default SeahomeManagementPage;
