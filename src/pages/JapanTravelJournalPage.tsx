import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  MapPin,
  Calendar,
  Clock,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  X,
  Utensils,
  Train,
  Camera,
  Heart,
  Search,
  ArrowRight,
  CheckCircle2,
  Hotel,
} from 'lucide-react';

const HUB_CONTAINER = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';

export interface TravelDestination {
  id: string;
  name: string;
  japaneseName: string;
  region: 'Kanto' | 'Kansai' | 'Hokkaido' | 'Chubu' | 'Kyushu' | 'Okinawa' | 'Chugoku';
  category: 'Iconic Cities' | 'Historic Temples' | 'Nature & Mountains' | 'Culinary & Foodie' | 'Tropical Beaches' | 'Onsen & Hot Springs';
  heroTagline: string;
  shortSummary: string;
  coverImage: string;
  galleryImages: {
    url: string;
    caption: string;
  }[];
  journalTitle: string;
  journalSubtitle: string;
  journalProse: string[];
  mustSeeSpots: {
    title: string;
    description: string;
  }[];
  bestTimeToVisit: {
    season: string;
    months: string;
    details: string;
  };
  culinaryHighlights: {
    dish: string;
    description: string;
  }[];
  transitInfo: {
    access: string;
    passRecommendation: string;
  };
  averageDailyCost: string;
  idealDuration: string;
  seahomeStayType: string;
  seahomeStayLink: string;
}

export const JAPAN_DESTINATIONS: TravelDestination[] = [
  {
    id: 'tokyo',
    name: 'Tokyo',
    japaneseName: '東京 • Metropolitan Capital',
    region: 'Kanto',
    category: 'Iconic Cities',
    heroTagline: 'A breathtaking collision of neon-drenched futuristic skyscrapers, tranquil Edo shrines, and Michelin-starred culinary artistry.',
    shortSummary: 'Japan’s hyper-modern capital where 24-hour urban energy harmonizes with ancient Buddhist temples and world-class fashion avenues.',
    coverImage: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1200&auto=format&fit=crop&q=80',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1200&auto=format&fit=crop&q=80',
        caption: 'Tokyo Skyline at twilight overlooking the iconic Tokyo Tower and endless metropolitan horizon.',
      },
      {
        url: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=1200&auto=format&fit=crop&q=80',
        caption: 'The buzzing Shibuya Scramble crossing, the beating neon heart of contemporary Tokyo youth culture.',
      },
      {
        url: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=1200&auto=format&fit=crop&q=80',
        caption: 'Senso-ji Temple in Asakusa, Tokyo’s oldest sacred temple grounds under illuminated paper lanterns.',
      },
      {
        url: 'https://images.unsplash.com/photo-1509356843151-3e7d96241e11?w=1200&auto=format&fit=crop&q=80',
        caption: 'Golden Ginkgo avenue in Meiji Jingu Gaien during Tokyo’s golden autumn foliage season.',
      },
    ],
    journalTitle: 'The Duality of Tokyo: Where Tomorrow Meets Yesterday',
    journalSubtitle: 'Walking through labyrinthine neon alleyways, sacred cypress forests, and the world’s most refined dining culture.',
    journalProse: [
      'Tokyo does not merely exist; it pulses. Stepping out onto the pavement of Shibuya or Shinjuku feels less like arriving in a foreign capital and more like boarding a gleaming vessel navigating the future. Trains glide with Swiss-watch precision, illuminated billboards tower over endless seas of umbrellas, and vending machines hum quietly under towering glass spires.',
      'Yet turn a single corner down an Asakusa or Yanaka alley, and the futuristic crescendo instantly falls away into ancient stillness. You encounter tiny wooden machiya storefronts that have served hot hojicha tea for two centuries, stone Jizo guardian statues wrapped in red knit bibs, and the lingering scent of burning cedar incense. This profound balance—technological hyper-efficiency walking arm-in-arm with deep reverence for antiquity—is Tokyo’s true magic.',
      'From dawn sushi breakfasts at the Tsukiji Outer Market to twilight cocktails looking down from Shibuya Sky, Tokyo rewards curiosity unlike any other destination on Earth. Every neighborhood possesses its own distinct heartbeat and visual poetry.',
    ],
    mustSeeSpots: [
      {
        title: 'Shibuya Sky & The Scramble Crossing',
        description: 'Take the open-air 360-degree rooftop deck 229 meters above the world’s busiest pedestrian intersection.',
      },
      {
        title: 'Senso-ji & Historic Asakusa',
        description: 'Tokyo’s oldest Buddhist temple founded in 628 AD, approached via the lively Nakamise-dori artisan shopping street.',
      },
      {
        title: 'Meiji Jingu & Yoyogi Forest',
        description: 'A serene 170-acre evergreen forest in the city center shielding Japan’s grandest Shinto shrine dedication.',
      },
      {
        title: 'Akihabara & Roppongi Art Triangle',
        description: 'Experience anime tech culture by day, and world-class modern art galleries like the Mori Art Museum by dusk.',
      },
    ],
    bestTimeToVisit: {
      season: 'Spring & Autumn',
      months: 'Late March to Mid-April (Sakura) • October to November (Foliage)',
      details: 'Crisp pleasant temperatures, clear blue skies, blooming cherry blossoms along the Meguro River, and comfortable walking weather.',
    },
    culinaryHighlights: [
      {
        dish: 'Edomae Nigiri Sushi',
        description: 'Locally caught Pacific fish aged to umami perfection and brushed with nikiri soy sauce over seasoned warm sushi rice.',
      },
      {
        dish: 'Tsukishima Monjayaki',
        description: 'Tokyo’s beloved communal pan-fried savory batter cooked live on iron teppan griddles with cabbage, cheese, and mentaiko.',
      },
      {
        dish: 'Shinjuku Tonkotsu & Shoyu Ramen',
        description: 'Rich, collagen-infused pork bone broths and artisanal chicken shoyu noodles simmered for over 18 hours.',
      },
    ],
    transitInfo: {
      access: 'Served by Narita International (NRT) & Haneda Airport (HND); Connected to all Japan via Tokyo Station Shinkansen bullet trains.',
      passRecommendation: 'Tokyo Subway 72-Hour Unlimited Ticket (¥1,500) paired with a Pasmo/Suica IC Card.',
    },
    averageDailyCost: '¥14,000 – ¥28,000 ($95 – $190 USD)',
    idealDuration: '4 to 7 Days',
    seahomeStayType: 'Central Tokyo Boutique Hotels & Luxury Serviced Apartments',
    seahomeStayLink: '/seahome-real-estates/JapanHotelsPage',
  },
  {
    id: 'kyoto',
    name: 'Kyoto',
    japaneseName: '京都 • Ancient Imperial Capital',
    region: 'Kansai',
    category: 'Historic Temples',
    heroTagline: 'Two thousand temples, whispering bamboo groves, stone zen rock gardens, and lantern-lit geisha districts.',
    shortSummary: 'The historical and cultural soul of Japan, preserved with unyielding grace and timeless architectural beauty.',
    coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&auto=format&fit=crop&q=80',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&auto=format&fit=crop&q=80',
        caption: 'Arashiyama bamboo grove path at dawn as morning sunlight filters through towering green stalks.',
      },
      {
        url: 'https://images.unsplash.com/photo-1478436127897-769e00d2c715?w=1200&auto=format&fit=crop&q=80',
        caption: 'Fushimi Inari Taisha’s endless corridor of vermilion torii gates winding up sacred Mount Inari.',
      },
      {
        url: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200&auto=format&fit=crop&q=80',
        caption: 'Kinkaku-ji (The Golden Pavilion) gleaming majestically across the mirror pond in northern Kyoto.',
      },
      {
        url: 'https://images.unsplash.com/photo-1528164344705-475426879c0d?w=1200&auto=format&fit=crop&q=80',
        caption: 'Lantern-lit preserved timber houses of Gion Shirakawa where Geiko and Maiko practice traditional arts.',
      },
    ],
    journalTitle: 'Kyoto: The Thousand-Year Whisper of Heian Splendor',
    journalSubtitle: 'A contemplative pilgrimage through stone zen gardens, bamboo sanctuaries, and evening tea ceremonies.',
    journalProse: [
      'For over a millennium, Kyoto served as the seat of the Japanese Emperor and the cultural cradle of the nation. Spared from the destruction of World War II, its wooden neighborhoods and hillside temples stand today as an intact testament to classical Japanese aesthetics: wabi-sabi, the beauty of imperfection and the passage of time.',
      'Early mornings along the Philosopher’s Path or through the towering emerald corridors of Arashiyama offer an encounter with profound silence. At Ryoan-ji, fifteen moss-encrusted boulders rest in raked white quartz gravel; no matter where you sit along the veranda, one rock remains hidden from view—a zen reminder of human limitation and contemplation.',
      'As dusk descends over the Kamogawa river, lantern lights reflect across the water while Gion teahouses come alive. Kyoto does not rush; it invites you to slow your stride, breathe the scent of tatami and cedar, and listen to temple bells echo across the eastern hills.',
    ],
    mustSeeSpots: [
      {
        title: 'Fushimi Inari Taisha',
        description: 'Hike through more than 10,000 vermilion torii gates dedicated to Inari, the Shinto deity of rice and business prosperity.',
      },
      {
        title: 'Kiyomizu-dera & Higashiyama',
        description: 'Perched on high wooden pillars without a single nail, commanding sweeping panoramic views over Kyoto.',
      },
      {
        title: 'Arashiyama & Sagano Romantic Train',
        description: 'Wander the ethereal bamboo forest and take an open-sided vintage train through the scenic Hozugawa river gorge.',
      },
      {
        title: 'Gion & Pontocho Alley',
        description: 'Atmospheric cobblestone alleys lined with exclusive wooden ochaya teahouses and riverside dining platforms (Kawayuka).',
      },
    ],
    bestTimeToVisit: {
      season: 'Autumn & Spring',
      months: 'November (Peak Fiery Maple Foliage) • Early April (Cherry Blossoms)',
      details: 'Autumn turns temple gardens into vibrant seas of red and amber leaves, accompanied by evening illumination festivals.',
    },
    culinaryHighlights: [
      {
        dish: 'Kyo-Kaiseki Banquet',
        description: 'Multi-course culinary art showcasing seasonal Kyoto vegetables, delicate dashi, and aesthetic ceramic dishware.',
      },
      {
        dish: 'Uji Matcha & Green Tea Parfaits',
        description: 'Stone-ground ceremonial grade green tea sweets, matcha soba, and artisanal wagashi confections.',
      },
      {
        dish: 'Yudofu (Simmered Silk Tofu)',
        description: 'Silky local tofu simmered in kelp broth with shaved bonito flakes, fresh ginger, and aged soy sauce in Arashiyama.',
      },
    ],
    transitInfo: {
      access: '2 hours 15 minutes from Tokyo via Tokaido Shinkansen bullet train; 30 minutes from Osaka.',
      passRecommendation: 'Kyoto City Bus & Subway 1-Day Pass (¥1,100) or rental bicycle.',
    },
    averageDailyCost: '¥12,000 – ¥25,000 ($80 – $165 USD)',
    idealDuration: '3 to 5 Days',
    seahomeStayType: 'Traditional Machiya Townhouses & Historic Onsen Ryokans',
    seahomeStayLink: '/seahome-real-estates/JapanRyokanOnsenPage',
  },
  {
    id: 'osaka',
    name: 'Osaka',
    japaneseName: '大阪 • The Nation’s Kitchen',
    region: 'Kansai',
    category: 'Culinary & Foodie',
    heroTagline: 'Japan’s street food capital of neon exuberance, towering castles, comedy theater, and irrepressible warmth.',
    shortSummary: 'A vibrant merchant metropolis famous for its "Kuidaore" (eat until you drop) philosophy and Dotonbori nightlife.',
    coverImage: 'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=1200&auto=format&fit=crop&q=80',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=1200&auto=format&fit=crop&q=80',
        caption: 'Dotonbori canal canal-side illuminated by the iconic Glico running man neon banner and giant moving crab.',
      },
      {
        url: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&auto=format&fit=crop&q=80',
        caption: 'Magnificent multi-tiered white and gold keep of Osaka Castle surrounded by historic stone moats.',
      },
      {
        url: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=1200&auto=format&fit=crop&q=80',
        caption: 'Shinsekai retro district framed by Tsutenkaku Tower and colorful paper pufferfish lanterns.',
      },
      {
        url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&auto=format&fit=crop&q=80',
        caption: 'Sizzling takoyaki octopus balls tossed with twin wooden picks at a street market stall.',
      },
    ],
    journalTitle: 'Osaka: The High-Octane Feast of Flavor and Laughter',
    journalSubtitle: 'Exploring Dotonbori canals, underground izakayas, and the warmest hospitality in the archipelago.',
    journalProse: [
      'If Tokyo is the poised executive and Kyoto the contemplative monk, Osaka is the charismatic merchant who pulls you into his shop with a wide grin and a plate of sizzling food. Osakans are famously boisterous, witty, and deeply hospitable; conversation flows freely at neighborhood street counters, and laughter reverberates down every covered arcade.',
      'The guiding motto here is Kuidaore—traditionally translated as "eat until you ruin yourself." At Dotonbori, giant animatronic crabs wave their claws above crowded bridges while steam rolls off griddles turning out gold-crisped takoyaki and thick okonomiyaki pancakes drizzled in savory sauce and dancing bonito flakes.',
      'Beyond its culinary fame, Osaka possesses immense historic gravitas. The towering keep of Osaka Castle recalls the legendary unifier Toyotomi Hideyoshi, while the futuristic floating garden observatory of the Umeda Sky Building offers breathtaking sunset views across Osaka Bay.',
    ],
    mustSeeSpots: [
      {
        title: 'Dotonbori & Shinsaibashi',
        description: 'The pulsing epicentre of street food, vibrant neon signs, canal cruise boats, and bustling covered shopping arcades.',
      },
      {
        title: 'Osaka Castle & Nishinomaru Garden',
        description: 'Imposing 16th-century fortress keep surrounded by massive granite moat walls and 600 cherry trees.',
      },
      {
        title: 'Shinsekai & Tsutenkaku Tower',
        description: 'A nostalgic retro 1912 entertainment district famed for Kushikatsu fried skewers and vintage gaming parlors.',
      },
      {
        title: 'Kuromon Ichiba Market',
        description: 'A 600-meter covered foodie street known as "Osaka’s Kitchen", serving fresh sea urchin, wagyu skewers, and giant oysters.',
      },
    ],
    bestTimeToVisit: {
      season: 'Spring & Autumn',
      months: 'March to May • October to November',
      details: 'Comfortable outdoor dining weather, lively outdoor festival seasons, and spectacular castle grounds park colors.',
    },
    culinaryHighlights: [
      {
        dish: 'Takoyaki (Octopus Balls)',
        description: 'Crispy sphere batter filled with tender octopus chunks, pickled ginger, and green onions, brushed with sweet brown glaze.',
      },
      {
        dish: 'Osaka Okonomiyaki',
        description: 'Savory cabbage and egg pancake packed with pork belly, squid, and shrimp, topped with Japanese kewpie mayo and aonori.',
      },
      {
        dish: 'Kushikatsu',
        description: 'Crisp golden panko-skewered meats, lotus root, and quail eggs served with the strict rule: "Never double-dip the sauce!"',
      },
    ],
    transitInfo: {
      access: 'Kansai International Airport (KIX); 2 hours 30 minutes from Tokyo via Tokaido Shinkansen bullet train.',
      passRecommendation: 'Osaka Amazing Pass (Free subway transit + 40 free sightseeing attraction entries).',
    },
    averageDailyCost: '¥11,000 – ¥22,000 ($75 – $150 USD)',
    idealDuration: '2 to 4 Days',
    seahomeStayType: 'Central Namba & Umeda Serviced High-Rise Condos',
    seahomeStayLink: '/seahome-real-estates/JapanHotelsPage',
  },
  {
    id: 'fuji-hakone',
    name: 'Mount Fuji & Hakone',
    japaneseName: '富士山・箱根 • Sacred Peak & Onsen',
    region: 'Chubu',
    category: 'Onsen & Hot Springs',
    heroTagline: 'Japan’s sacred snow-capped volcano peak rising above serene crater lakes and mineral-rich steaming hot spring ryokans.',
    shortSummary: 'The iconic symbol of Japan paired with the therapeutic geothermal onsen resorts of Fuji-Hakone-Izu National Park.',
    coverImage: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=1200&auto=format&fit=crop&q=80',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=1200&auto=format&fit=crop&q=80',
        caption: 'The majestic snow-capped cone of Mount Fuji rising serenely over Lake Kawaguchiko at dawn.',
      },
      {
        url: 'https://images.unsplash.com/photo-1578637387939-43c525550085?w=1200&auto=format&fit=crop&q=80',
        caption: 'Chureito Pagoda framing Mount Fuji amidst clouds of soft pink cherry blossoms in Arakurayama Sengen Park.',
      },
      {
        url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&auto=format&fit=crop&q=80',
        caption: 'Outdoor volcanic hot spring bath (Rotenburo) overlooking forested mountain ravines in Hakone.',
      },
      {
        url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80',
        caption: 'Hakone ropeway soaring over the steaming sulphur vents of Owakudani volcanic crater.',
      },
    ],
    journalTitle: 'Mount Fuji & Hakone: In the Presence of the Sacred Peak',
    journalSubtitle: 'Steam rising from volcanic baths, tranquil mountain lakes, and the timeless silhouette of Fujisan.',
    journalProse: [
      'Mount Fuji (3,776 meters) is not merely a mountain; it is an enduring spiritual presence that has captured Japanese poets, woodblock masters like Hokusai, and modern travelers for centuries. Its almost perfectly symmetrical conical peak evokes an immediate sense of awe and inner stillness.',
      'Just south of the peak lies Hakone, an idyllic geothermal valley nestled inside an ancient volcanic caldera. Here, travelers take the scenic zigzag mountain railway and ropeway soaring directly over the smoking white sulphur vents of Owakudani, before descending to Lake Ashi, where colorful pirate cruise ships sail past a massive crimson torii gate floating on the water.',
      'The crown jewel of any Hakone journey is an overnight stay at an onsen ryokan. Soaking in natural mineral-rich geothermal waters while breathing fresh pine mountain air, followed by a multi-course seasonal Kaiseki dinner served in your private tatami suite, is the quintessential Japanese relaxation ritual.',
    ],
    mustSeeSpots: [
      {
        title: 'Lake Kawaguchiko & Chureito Pagoda',
        description: 'The world-famous vantage point framing the 5-story red pagoda with Mount Fuji across the northern lakes.',
      },
      {
        title: 'Hakone Ropeway & Owakudani Volcanic Valley',
        description: 'Ride across steaming volcanic fissures and eat mineral-cooked black eggs said to add seven years to your life.',
      },
      {
        title: 'Lake Ashi & Hakone Shrine Torii',
        description: 'Cruising the caldera lake with dramatic views of the giant vermilion torii gate resting directly in the water.',
      },
      {
        title: 'Hakone Open-Air Museum',
        description: 'World-renowned sculpture park in the mountains featuring outdoor works by Picasso, Henry Moore, and Joan Miró.',
      },
    ],
    bestTimeToVisit: {
      season: 'Autumn & Winter',
      months: 'November to February (Best Fuji Visibility)',
      details: 'Cold crisp air yields the highest percentage of clear cloudless days for unobstructed Fuji views and steaming hot baths.',
    },
    culinaryHighlights: [
      {
        dish: 'Owakudani Kuro-Tamago (Black Eggs)',
        description: 'Local chicken eggs hard-boiled in bubbling volcanic hot spring water; geothermal sulphur turns the shells coal-black.',
      },
      {
        dish: 'Koshu Hoto Noodles',
        description: 'Wide, chewy flat noodles stewed in rich pumpkin miso soup with mountain vegetables and wild mushrooms.',
      },
      {
        dish: 'Hakone Tofu Katsu-ni',
        description: 'Crisp panko-crusted local tofu stuffed with minced pork and simmered in sweet dashi egg broth.',
      },
    ],
    transitInfo: {
      access: '85 minutes from Shinjuku Tokyo via Odakyu Romancecar express train to Hakone-Yumoto; or Fuji Excursion train to Kawaguchiko.',
      passRecommendation: 'Hakone Freepass (Unlimited travel on 8 mountain transit systems + discounts).',
    },
    averageDailyCost: '¥18,000 – ¥35,000 ($120 – $240 USD)',
    idealDuration: '2 to 3 Days',
    seahomeStayType: 'Onsen Ryokans & Mount Fuji Scenic View Villas',
    seahomeStayLink: '/seahome-real-estates/JapanRyokanOnsenPage',
  },
  {
    id: 'hokkaido',
    name: 'Hokkaido',
    japaneseName: '北海道 • The Northern Frontier',
    region: 'Hokkaido',
    category: 'Nature & Mountains',
    heroTagline: 'World-renowned champagne powder snow, vibrant summer lavender fields, and Japan’s richest dairy and seafood bounty.',
    shortSummary: 'Japan’s great northern wilderness island, delivering alpine ski paradises in winter and cool floral highlands in summer.',
    coverImage: 'https://images.unsplash.com/photo-1542640244-7e672d6cef4e?w=1200&auto=format&fit=crop&q=80',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1542640244-7e672d6cef4e?w=1200&auto=format&fit=crop&q=80',
        caption: 'Deep powder snow in Niseko with Mount Yotei towering through alpine clouds.',
      },
      {
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80',
        caption: 'Vibrant rolling lavender and flower hills of Farm Tomita in Furano during mid-summer.',
      },
      {
        url: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?w=1200&auto=format&fit=crop&q=80',
        caption: 'Historic Otaru canal lit with soft gas lanterns against snow-draped stone warehouses.',
      },
      {
        url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1200&auto=format&fit=crop&q=80',
        caption: 'Lavish Hokkaido seafood bowl loaded with fresh sea urchin (uni), salmon roe (ikura), and king crab.',
      },
    ],
    journalTitle: 'Hokkaido: Untamed Wilderness and Winter Champagne',
    journalSubtitle: 'Deep powder slopes, endless lavender horizons, and the world’s freshest ocean feast.',
    journalProse: [
      'Covering one-fifth of Japan’s total landmass but home to only five percent of its population, Hokkaido is an expansive sanctuary of open horizons, smoking volcanic calderas, and pristine wilderness. It represents a dramatic departure from the compact density of the mainland.',
      'In winter, moisture sweeping across the Sea of Japan from Siberia dumps what ski aficionados revere as "Japow"—unbelievably dry, feather-light champagne powder snow. Resorts in Niseko, Rusutsu, and Furano offer some of the most celebrated tree skiing and off-piste powder bowls on the planet.',
      'In summer, while Tokyo swelters in humidity, Hokkaido remains delightfully cool and breezy. The rolling hills of Biei and Furano explode into rainbow carpets of blooming lavender, sunflowers, and lupines. Add to this the extraordinary culinary richness—freshly caught Tarabagani king crabs, creamy Hokkaido soft-serve ice cream, and steaming bowls of spicy miso ramen.',
    ],
    mustSeeSpots: [
      {
        title: 'Niseko Alpine Ski Resorts',
        description: 'Globally renowned powder snow Mecca with night skiing, luxury chalet retreats, and natural thermal onsen.',
      },
      {
        title: 'Sapporo & Odori Park',
        description: 'Host of the world-famous Sapporo Snow Festival in February, vibrant Susukino nightlife, and historic beer museum.',
      },
      {
        title: 'Otaru Port Canal & Music Box Museum',
        description: 'Romantic 19th-century port town lined with vintage gas lamps, artisanal glassblowing studios, and fresh sushi counters.',
      },
      {
        title: 'Furano & Biei Flower Hills',
        description: 'Vast scenic countryside known for the iconic Blue Pond (Aoi-ike) and endless purple lavender fields in July.',
      },
    ],
    bestTimeToVisit: {
      season: 'Winter & Summer',
      months: 'Dec to Feb (World-Class Skiing) • July to August (Lavender & Flowers)',
      details: 'Winter delivers up to 15 meters of snow; summer brings cool dry air, blooming flowers, and refreshing outdoor road trips.',
    },
    culinaryHighlights: [
      {
        dish: 'Sapporo Miso Butter-Corn Ramen',
        description: 'Rich, warming miso broth topped with melting Hokkaido butter, sweet sweetcorn, tender chashu, and spring onions.',
      },
      {
        dish: 'Kaisendon (Seafood Rice Bowl)',
        description: 'Steamed rice heaped with sweet raw Botan shrimp, ruby salmon roe, creamy sea urchin, and succulent crab meat.',
      },
      {
        dish: 'Jingisukan (Genghis Khan BBQ)',
        description: 'Tender sliced lamb and mutton grilled at your table on a convex domed metal helmet with onions and bean sprouts.',
      },
    ],
    transitInfo: {
      access: 'Fly into New Chitose Airport (CTS) from Tokyo (90 mins); JR Hokkaido rail passes connect Sapporo, Otaru, and Hakodate.',
      passRecommendation: 'JR Hokkaido Rail Pass or rental car for exploring Furano and coastal national parks.',
    },
    averageDailyCost: '¥15,000 – ¥30,000 ($100 – $200 USD)',
    idealDuration: '5 to 8 Days',
    seahomeStayType: 'Luxury Ski Chalets, Alpine Villas & Lake View Lodges',
    seahomeStayLink: '/seahome-real-estates/JapanVillasPage',
  },
  {
    id: 'okinawa',
    name: 'Okinawa & Islands',
    japaneseName: '沖縄 • Subtropical Ryukyu Paradise',
    region: 'Okinawa',
    category: 'Tropical Beaches',
    heroTagline: 'Turquoise coral lagoons, powdery white sands, ancient Ryukyu castle fortresses, and the secret to human longevity.',
    shortSummary: 'Japan’s subtropical island paradise, offering year-round marine adventures, pristine diving reefs, and warm island spirit.',
    coverImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&auto=format&fit=crop&q=80',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&auto=format&fit=crop&q=80',
        caption: 'Crystal-clear emerald waters and pristine white sands of Kabira Bay in Ishigaki island.',
      },
      {
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80',
        caption: 'Sunayama Beach in Miyako Island with its iconic natural coral stone arch framing the turquoise sea.',
      },
      {
        url: 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=1200&auto=format&fit=crop&q=80',
        caption: 'Dramatic ocean view from the limestone cliffs of Cape Manzamo on mainland Okinawa.',
      },
      {
        url: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=1200&auto=format&fit=crop&q=80',
        caption: 'Colorful tropical coral reef teeming with sea turtles and clownfish in the Kerama Islands marine park.',
      },
    ],
    journalTitle: 'Okinawa: Whispers of the Coral Kingdom',
    journalSubtitle: 'Azure lagoons, sea turtle sanctuaries, and the timeless rhythm of Ryukyu island living.',
    journalProse: [
      'Over 600 kilometers southwest of the Japanese mainland lies Okinawa—a sprawling chain of subtropical coral islands bathed in eternal summer. Once the independent Ryukyu Kingdom, it possesses a vibrant indigenous culture, distinctive musical heritage played on snakeskin sanshin lutes, and architecture guarded by fierce Shisa lion spirits.',
      'The ocean here is famous for its mesmerizing "Kerama Blue"—a spectrum of crystalline turquoise and deep cobalt so clear that sea turtles and manta rays can be spotted from boats twenty feet above. Outer islands like Miyako and Ishigaki boast some of the finest scuba diving, snorkeling, and barefoot sand beaches in the Asia-Pacific.',
      'Okinawa is also globally famous as one of the world’s original "Blue Zones"—home to the highest proportion of centenarians on Earth. The secret lies in a low-stress communal lifestyle known as "Yuimaru" and a nutrient-rich diet of sea vegetables, purple sweet potatoes, bitter melon, and mineral sea salts.',
    ],
    mustSeeSpots: [
      {
        title: 'Miyako & Ishigaki Outer Islands',
        description: 'World-class powdery white sand beaches, coral barrier reefs, and romantic bridge drives over azure water.',
      },
      {
        title: 'Churaumi Aquarium & Ocean Expo Park',
        description: 'One of the world’s largest aquarium viewing tanks, housing gigantic whale sharks and majestic manta rays.',
      },
      {
        title: 'Cape Manzamo & Kouri Island',
        description: 'Dramatic elephant-trunk shaped limestone cliff towering over crashing Pacific waves.',
      },
      {
        title: 'Shuri Castle & Kokusai Dori',
        description: 'The reconstructed crimson imperial palace of the Ryukyu Kingdom, followed by lively evening shopping in Naha.',
      },
    ],
    bestTimeToVisit: {
      season: 'Late Spring to Autumn',
      months: 'May to October (Beach & Scuba Season)',
      details: 'Balmy water temperatures (26°C–29°C), high sunshine, and blooming tropical hibiscus flowers.',
    },
    culinaryHighlights: [
      {
        dish: 'Okinawa Soba',
        description: 'Thick wheat noodles served in a rich pork and bonito broth, topped with melt-in-your-mouth stewed pork spare ribs (Soki).',
      },
      {
        dish: 'Goya Champuru',
        description: 'Stir-fry of crisp bitter melon, island tofu, eggs, and pork belly—a longevity superfood staple.',
      },
      {
        dish: 'Umibudo (Sea Grapes)',
        description: 'Fresh sea algae pearls nicknamed "green caviar" that pop in your mouth with fresh oceanic salinity.',
      },
    ],
    transitInfo: {
      access: 'Fly into Naha Airport (OKA) from Tokyo (2.5 hrs) or direct flights to Miyako & Ishigaki.',
      passRecommendation: 'Rental car is strongly recommended for exploring scenic coastal roads.',
    },
    averageDailyCost: '¥13,000 – ¥26,000 ($90 – $175 USD)',
    idealDuration: '4 to 6 Days',
    seahomeStayType: 'Oceanfront Luxury Pool Villas & Private Beach Stays',
    seahomeStayLink: '/seahome-real-estates/JapanVillasPage',
  },
  {
    id: 'nara',
    name: 'Nara',
    japaneseName: '奈良 • Ancient Deer Sanctuary',
    region: 'Kansai',
    category: 'Historic Temples',
    heroTagline: 'Free-roaming sacred sika deer, the colossal Great Bronze Buddha, and Japan’s oldest wooden architectural treasures.',
    shortSummary: 'Japan’s first permanent imperial capital, where sacred deer bow for treats amid monumental 8th-century temple grounds.',
    coverImage: 'https://images.unsplash.com/photo-1578637387939-43c525550085?w=1200&auto=format&fit=crop&q=80',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1578637387939-43c525550085?w=1200&auto=format&fit=crop&q=80',
        caption: 'Curious sacred Sika deer standing in front of the colossal Todai-ji Temple entrance.',
      },
      {
        url: 'https://images.unsplash.com/photo-1528164344705-475426879c0d?w=1200&auto=format&fit=crop&q=80',
        caption: 'Stone lanterns covered in green moss along the forested path to Kasuga Taisha Shrine.',
      },
      {
        url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&auto=format&fit=crop&q=80',
        caption: 'Five-story pagoda of Kofuku-ji reflecting gracefully across the tranquil Sarusawa Pond.',
      },
    ],
    journalTitle: 'Nara: Where Sacred Deer Walk Among the Gods',
    journalSubtitle: 'Stepping into 8th-century imperial history beneath the giant gaze of the Great Buddha.',
    journalProse: [
      'Established in 710 AD as Heijo-kyo, Nara was Japan’s very first permanent capital. Here, in the shadow of Mount Kasuga, more than 1,200 wild Sika deer roam entirely free. According to Shinto legend, the deity Takemikazuchi arrived riding a white deer to protect the city; ever since, the deer have been protected as sacred national treasures.',
      'Todai-ji Temple dominates the landscape. The Daibutsuden (Great Buddha Hall) is one of the world’s largest wooden buildings, housing the 15-meter-tall bronze Daibutsu statue cast in 752 AD. Standing at its feet, watching light spill through the high wooden windows, evokes a profound sense of antiquity.',
      'A short walk into the cedar woods brings you to Kasuga Taisha, illuminated by three thousand bronze and stone lanterns that glow during seasonal night festivals. Nara is peaceful, slow-paced, and deeply spiritual.',
    ],
    mustSeeSpots: [
      {
        title: 'Todai-ji Temple & The Great Buddha',
        description: 'Monumental wooden temple housing the 500-ton bronze statue of Vairochana Buddha.',
      },
      {
        title: 'Nara Park & Sacred Deer',
        description: 'Interact with friendly wild deer who bow when offered "Shika-senbei" wheat crackers.',
      },
      {
        title: 'Kasuga Taisha & Primeval Forest',
        description: 'Vibrant vermilion Shinto shrine framed by thousands of hanging lanterns and ancient wisteria.',
      },
    ],
    bestTimeToVisit: {
      season: 'Spring & Autumn',
      months: 'April • October to November',
      details: 'Comfortable walking weather through the 1,300-acre parkland under cherry blossoms or red maple canopies.',
    },
    culinaryHighlights: [
      {
        dish: 'Kaki-no-Ha Zushi',
        description: 'Traditional cured salmon or mackerel sushi wrapped tightly in persimmon leaves for gentle fragrance and preservation.',
      },
      {
        dish: 'Miwa Somen Noodles',
        description: 'Ultra-thin handcrafted wheat noodles with 1,200 years of history, served ice-cold in summer or in warm dashi in winter.',
      },
    ],
    transitInfo: {
      access: '45 minutes from Kyoto or Osaka via JR or Kintetsu rail lines.',
      passRecommendation: 'Kintetsu Rail Pass for convenient travel between Osaka, Kyoto, and Nara.',
    },
    averageDailyCost: '¥9,000 – ¥18,000 ($60 – $120 USD)',
    idealDuration: '1 to 2 Days',
    seahomeStayType: 'Traditional Ryokan & Quiet Countryside Stays',
    seahomeStayLink: '/seahome-real-estates/JapanRyokanOnsenPage',
  },
  {
    id: 'hiroshima',
    name: 'Hiroshima & Miyajima',
    japaneseName: '広島・宮島 • Peace & Sacred Sea Gate',
    region: 'Chugoku',
    category: 'Historic Temples',
    heroTagline: 'The ethereal floating red Torii gate of Itsukushima Shrine paired with the moving world message of Peace Memorial Park.',
    shortSummary: 'A city reborn from tragedy as a beacon of global peace, adjacent to one of Japan’s Top 3 scenic sacred island treasures.',
    coverImage: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200&auto=format&fit=crop&q=80',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200&auto=format&fit=crop&q=80',
        caption: 'The majestic floating Grand Torii gate of Itsukushima Shrine at high tide in Miyajima.',
      },
      {
        url: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1200&auto=format&fit=crop&q=80',
        caption: 'The Genbaku Dome (A-Bomb Dome) standing as an eternal silent witness to world peace.',
      },
      {
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop&q=80',
        caption: 'Panoramic view of the Seto Inland Sea islands from Mount Misen summit in Miyajima.',
      },
    ],
    journalTitle: 'Hiroshima & Miyajima: Rebirth, Peace, and the Floating Gate',
    journalSubtitle: 'From the solemn silence of the Peace Memorial to the mystical tides of Itsukushima.',
    journalProse: [
      'Few places on Earth carry the emotional resonance of Hiroshima. Completely rebuilt into a vibrant, tree-lined modern metropolis traversed by cheerful retro streetcars, it stands today as an international beacon of resilience and nuclear non-proliferation. The Peace Memorial Museum is a deeply moving experience that stays with every traveler forever.',
      'Just a brief ferry ride across the bay lies Miyajima (Itsukushima), recognized since antiquity as an island where gods dwell. Itsukushima Shrine was built entirely on stilts over the tidal inlet so ordinary mortals would not defile the sacred ground.',
      'At high tide, the massive 16-meter vermilion camphor-wood Torii gate appears to float serenely on the sparkling waters of the Seto Inland Sea—an image etched into Japan’s cultural consciousness.',
    ],
    mustSeeSpots: [
      {
        title: 'Itsukushima Shrine & Floating Torii',
        description: 'UNESCO World Heritage water shrine where the gate floats at high tide and can be walked up to at low tide.',
      },
      {
        title: 'Peace Memorial Park & A-Bomb Dome',
        description: 'Profound memorial complex including the Children’s Peace Monument and eternal Flame of Peace.',
      },
      {
        title: 'Mount Misen Summit Ropeway',
        description: 'Ascend to the highest peak on Miyajima for sweeping vistas over hundreds of Seto Inland Sea islands.',
      },
    ],
    bestTimeToVisit: {
      season: 'Autumn & Spring',
      months: 'October to November • March to May',
      details: 'Miyajima’s Momijidani (Maple Valley) turns brilliant scarlet in November; oysters are in peak season.',
    },
    culinaryHighlights: [
      {
        dish: 'Hiroshima-style Okonomiyaki',
        description: 'Layered crepe-style pancake stacked with savory cabbage, pork belly, fried yakisoba noodles, and a fried egg.',
      },
      {
        dish: 'Grilled Seto Inland Sea Oysters (Kaki)',
        description: 'Plump, juicy oysters grilled over hot coals with lemon juice or deep-fried golden in panko crumbs.',
      },
    ],
    transitInfo: {
      access: '80 minutes from Osaka or 4 hours from Tokyo via Sanyo Shinkansen bullet train; 10-minute ferry to Miyajima.',
      passRecommendation: 'JR West Kansai-Hiroshima Area Pass.',
    },
    averageDailyCost: '¥10,000 – ¥20,000 ($70 – $135 USD)',
    idealDuration: '2 Days',
    seahomeStayType: 'Island Ryokan & Downtown Hiroshima Business Hotels',
    seahomeStayLink: '/seahome-real-estates/JapanHotelsPage',
  },
  {
    id: 'kanazawa',
    name: 'Kanazawa',
    japaneseName: '金沢 • Little Kyoto of the North',
    region: 'Chubu',
    category: 'Historic Temples',
    heroTagline: 'One of Japan’s three supreme landscape gardens, preserved samurai districts, geisha teahouses, and gold leaf wizardry.',
    shortSummary: 'The historic capital of the Maeda clan, boasting intact Edo samurai quarters, fresh seafood from the Japan Sea, and artisanal crafts.',
    coverImage: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200&auto=format&fit=crop&q=80',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200&auto=format&fit=crop&q=80',
        caption: 'Kenroku-en garden stone lantern framed by pine trees protected by conical winter rope cones (Yukitsuri).',
      },
      {
        url: 'https://images.unsplash.com/photo-1528164344705-475426879c0d?w=1200&auto=format&fit=crop&q=80',
        caption: 'Higashi Chaya teahouse district with traditional dark timber lattice windows (Kimusuko).',
      },
    ],
    journalTitle: 'Kanazawa: The Golden City of Samurai and Tea',
    journalSubtitle: 'Exploring Kenroku-en garden, earthen wall estates, and gold leaf gastronomy.',
    journalProse: [
      'During the Edo period, the Maeda clan of Kaga province poured their immense wealth into cultural and artistic pursuits rather than military arms. Because Kanazawa was spared war damage, its historic fabric remains astonishingly intact.',
      'Kenroku-en, celebrated as one of Japan’s "Three Great Gardens," is a masterclass in classical landscape design: spaciousness, seclusion, artifice, antiquity, water features, and expansive panoramas. In winter, conical straw ropes (Yukitsuri) protect centuries-old black pines from heavy snowfalls.',
      'Kanazawa produces 99% of Japan’s gold leaf (Haku). Here you can eat soft-serve ice cream wrapped in pure 24-karat gold leaf, visit 400-year-old samurai villas in Nagamachi, and feast on blackthroat seaperch (Nodoguro) fresh from the Sea of Japan.',
    ],
    mustSeeSpots: [
      {
        title: 'Kenroku-en Garden',
        description: 'Impeccable stroll garden featuring teahouses, meandering streams, and the iconic two-legged Kotoji-toro lantern.',
      },
      {
        title: 'Higashi Chaya Geisha District',
        description: 'Preserved 1820s entertainment quarter where traditional geisha performances continue to this day.',
      },
      {
        title: 'Nagamachi Samurai District',
        description: 'Wander along historic mud-and-straw walls and canals that sheltered high-ranking samurai families.',
      },
    ],
    bestTimeToVisit: {
      season: 'Winter & Spring',
      months: 'December to February (Snow Yukitsuri & Crab) • April (Cherry Blossoms)',
      details: 'Winter offers a magical fairy-tale snowy landscape and the finest cold-water seafood of the year.',
    },
    culinaryHighlights: [
      {
        dish: 'Nodoguro (Blackthroat Seaperch)',
        description: 'Fatty white fish grilled with sea salt, prized across Japan as the king of winter whitefish.',
      },
      {
        dish: 'Gold Leaf Soft Cream',
        description: 'Rich creamy vanilla ice cream topped with an entire whisper-thin sheet of edible 24K gold leaf.',
      },
    ],
    transitInfo: {
      access: '2 hours 30 minutes direct from Tokyo via Hokuriku Shinkansen bullet train.',
      passRecommendation: 'Kanazawa Loop Bus 1-Day Pass (¥800).',
    },
    averageDailyCost: '¥11,000 – ¥22,000 ($75 – $150 USD)',
    idealDuration: '2 to 3 Days',
    seahomeStayType: 'Boutique Samurai Townhouses & Hot Spring Inns',
    seahomeStayLink: '/seahome-real-estates/JapanHotelsPage',
  },
  {
    id: 'fukuoka',
    name: 'Fukuoka & Hakata',
    japaneseName: '福岡・博多 • Kyushu’s Dynamic Gateway',
    region: 'Kyushu',
    category: 'Culinary & Foodie',
    heroTagline: 'Atmospheric riverside open-air Yatai food stalls, rich Tonkotsu ramen broth, and warm cosmopolitan energy.',
    shortSummary: 'Kyushu island’s largest economic powerhouse, famed worldwide for its open-air food stall culture and beach lifestyle.',
    coverImage: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=1200&auto=format&fit=crop&q=80',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=1200&auto=format&fit=crop&q=80',
        caption: 'Nakasu riverside Yatai food stalls welcoming diners under glowing red lanterns.',
      },
      {
        url: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1200&auto=format&fit=crop&q=80',
        caption: 'Dazaifu Tenmangu Shrine vermilion bridge crossing over the sacred iris pond.',
      },
    ],
    journalTitle: 'Fukuoka: Yatai Nights and the Soul of Tonkotsu',
    journalSubtitle: 'Riverside street stall culture, ancient plum blossoms, and the gateway to Kyushu.',
    journalProse: [
      'Fukuoka consistently ranks among Asia’s most liveable cities: a compact coastal metropolis where international airport, beach, mountain hikes, and business hubs are all within twenty minutes of each other.',
      'As night falls, Fukuoka transforms. Along the Nakasu river and Tenjin avenues, over one hundred mobile open-air food carts (Yatai) unpack their stools and light their paper lanterns. Sitting shoulder-to-shoulder with local salarymen and travelers, you order sizzling yakitori, bubbling beef offal stew (Motsunabe), and steaming bowls of authentic Hakata Tonkotsu ramen with hard-boiled noodles (Katame).',
      'By day, visit Dazaifu Tenmangu, Japan’s supreme shrine to the deity of learning, surrounded by 6,000 blooming plum trees. Fukuoka is warm, accessible, and delicious.',
    ],
    mustSeeSpots: [
      {
        title: 'Nakasu Yatai Food Stalls',
        description: 'Iconic open-air street carts serving ramen, gyoza, and oden along the riverfront.',
      },
      {
        title: 'Dazaifu Tenmangu Shrine',
        description: 'Vast ancient shrine dedicated to Sugawara no Michizane, celebrated for its arched drum bridges and Umegae mochi sweets.',
      },
      {
        title: 'Ohori Park & Fukuoka Castle Ruins',
        description: 'Scenic lake park modeled after West Lake in Hangzhou, perfect for sunset walks and museum visits.',
      },
    ],
    bestTimeToVisit: {
      season: 'Spring & Autumn',
      months: 'March to May • October to November',
      details: 'Mild warm weather, blooming plum blossoms in February–March, and lively autumn festival seasons.',
    },
    culinaryHighlights: [
      {
        dish: 'Hakata Tonkotsu Ramen',
        description: 'Thin straight noodles in rich milky pork bone broth topped with chashu, wood ear mushrooms, and pickled ginger.',
      },
      {
        dish: 'Motsunabe',
        description: 'Hearty hot pot of tender beef offal, cabbage, chives, garlic, and chili in a soy or miso dashi broth.',
      },
    ],
    transitInfo: {
      access: 'Fukuoka Airport (FUK) is just 5 minutes by subway from downtown Hakata station.',
      passRecommendation: 'Fukuoka Tourist City Pass (Subway, bus, and trains).',
    },
    averageDailyCost: '¥10,000 – ¥20,000 ($70 – $135 USD)',
    idealDuration: '2 to 4 Days',
    seahomeStayType: 'Hakata Station Modern Hotels & Coastal Condos',
    seahomeStayLink: '/seahome-real-estates/JapanHotelsPage',
  },
];

export const JapanTravelJournalPage: React.FC = () => {
  const [selectedDestination, setSelectedDestination] = useState<TravelDestination | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [savedIds, setSavedIds] = useState<string[]>([]);

  // Filter destinations
  const filteredDestinations = useMemo(() => {
    return JAPAN_DESTINATIONS.filter((dest) => {
      const matchesRegion = selectedRegion === 'All' || dest.region === selectedRegion;
      const matchesCategory = selectedCategory === 'All' || dest.category === selectedCategory;
      const matchesSearch =
        dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.japaneseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.heroTagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.mustSeeSpots.some((s) => s.title.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesRegion && matchesCategory && matchesSearch;
    });
  }, [selectedRegion, selectedCategory, searchQuery]);

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleOpenDestination = (dest: TravelDestination) => {
    setSelectedDestination(dest);
    setActiveImageIndex(0);
  };

  const handleCloseModal = () => {
    setSelectedDestination(null);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedDestination) return;
    setActiveImageIndex((prev) =>
      prev < selectedDestination.galleryImages.length - 1 ? prev + 1 : 0
    );
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedDestination) return;
    setActiveImageIndex((prev) =>
      prev > 0 ? prev - 1 : selectedDestination.galleryImages.length - 1
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-sky-500 selection:text-white">
      {/* 1. TOP BREADCRUMB STRIP */}
      <nav className="border-b border-sky-100 bg-white py-3 shadow-2xs">
        <div className={`${HUB_CONTAINER} flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-700`}>
          <Link to="/seahome-real-estates" className="text-sky-700 hover:text-sky-900 hover:underline transition-colors font-bold">
            Real Estate & Housing Top
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="text-sky-950 font-black">Japan Travel & Destination Journal (All Regions)</span>
        </div>
      </nav>

      {/* 2. EXTRAORDINARY CINEMATIC HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#04122d] via-[#092557] to-[#030d20] py-16 sm:py-24 text-white shadow-2xl">
        {/* Ambient Glowing Background Orbs */}
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-sky-500/20 blur-3xl animate-pulse pointer-events-none" />
        <div className="absolute bottom-[-15%] right-[-5%] w-[550px] h-[550px] rounded-full bg-blue-600/20 blur-3xl animate-pulse pointer-events-none duration-1000" />
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1800&auto=format&fit=crop&q=80')] bg-cover bg-center pointer-events-none" />

        <div className={`relative z-10 ${HUB_CONTAINER} space-y-6 text-center max-w-4xl mx-auto`}>
          {/* Animated Travel Pill Badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-sky-500/30 via-sky-400/20 to-blue-500/30 px-5 py-2 text-xs sm:text-sm font-black uppercase tracking-widest text-sky-200 border border-sky-300/40 backdrop-blur-md shadow-xl">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-300" />
            </span>
            <Compass className="h-4 w-4 text-sky-300" />
            <span>The Kaishi Japan Travel Journal & Editorial Guide</span>
          </div>

          {/* Main Cinematic Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-white drop-shadow-lg">
            Discover the Soul of Japan:{' '}
            <span className="bg-gradient-to-r from-sky-300 via-sky-100 to-white bg-clip-text text-transparent">
              Iconic Cities, Sacred Peaks & Hidden Sanctuaries
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-sky-100/95 font-medium leading-relaxed max-w-3xl mx-auto drop-shadow-xs">
            From the electric neon avenues of Tokyo to the bamboo groves of Kyoto and snow-blanketed alpine villages. Click any destination below to open its rich editorial journal, photo carousel, transit advice, and insider culinary secrets.
          </p>

          {/* Search Input Bar in Hero */}
          <div className="pt-2 max-w-2xl mx-auto">
            <div className="relative flex items-center rounded-2xl border border-sky-300/40 bg-white/10 backdrop-blur-xl p-2 shadow-2xl focus-within:bg-white focus-within:border-sky-500 focus-within:text-slate-900 transition-all duration-300">
              <Search className="h-5 w-5 text-sky-300 ml-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destinations (e.g. Tokyo, Mount Fuji, Osaka, Onsen, Skiing)..."
                className="w-full bg-transparent px-3 py-2 text-sm sm:text-base text-white placeholder:text-sky-200/70 focus:text-slate-900 focus:placeholder:text-slate-400 focus:outline-hidden font-medium"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-700 mr-2"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE REGION & EXPERIENCE FILTER BAR */}
      <section className="sticky top-16 z-30 border-b border-sky-100 bg-white/95 backdrop-blur-md shadow-xs py-3.5">
        <div className={`${HUB_CONTAINER} space-y-2.5`}>
          {/* Region Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs sm:text-sm font-bold scrollbar-none">
            <span className="text-slate-400 uppercase tracking-wider text-[11px] font-black shrink-0 mr-1">
              Regions:
            </span>
            {['All', 'Kanto', 'Kansai', 'Chubu', 'Hokkaido', 'Kyushu', 'Okinawa', 'Chugoku'].map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => setSelectedRegion(reg)}
                className={`shrink-0 px-3.5 py-1.5 rounded-xl transition-all ${
                  selectedRegion === reg
                    ? 'bg-sky-700 text-white shadow-sm font-black'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {reg === 'All' ? 'All Japan' : reg}
              </button>
            ))}
          </div>

          {/* Experience Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-semibold scrollbar-none border-t border-slate-100 pt-2">
            <span className="text-slate-400 uppercase tracking-wider text-[10px] font-black shrink-0 mr-1">
              Experience:
            </span>
            {[
              'All',
              'Iconic Cities',
              'Historic Temples',
              'Nature & Mountains',
              'Culinary & Foodie',
              'Tropical Beaches',
              'Onsen & Hot Springs',
            ].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 px-3 py-1 rounded-lg transition-all ${
                  selectedCategory === cat
                    ? 'bg-sky-100 text-sky-950 font-black border border-sky-300'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DESTINATION CARDS EDITORIAL GALLERY */}
      <main className={`${HUB_CONTAINER} py-12 space-y-10`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-sky-100 pb-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Curated Destinations of Japan
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Click on any destination card to open the interactive in-window travel journal & photo gallery.
            </p>
          </div>
          <span className="text-xs sm:text-sm font-extrabold text-sky-900 bg-sky-50 px-3 py-1.5 rounded-xl border border-sky-200 shrink-0">
            {filteredDestinations.length} Destinations Available
          </span>
        </div>

        {/* Destination Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((dest) => {
            const isSaved = savedIds.includes(dest.id);
            return (
              <article
                key={dest.id}
                onClick={() => handleOpenDestination(dest)}
                className="group cursor-pointer rounded-3xl border border-sky-100 bg-white overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  {/* Card Cover Image with Overlay */}
                  <div className="relative h-64 w-full overflow-hidden">
                    <img
                      src={dest.coverImage}
                      alt={dest.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="rounded-full bg-sky-900/90 text-white text-xs font-black px-3 py-1 backdrop-blur-md shadow-md">
                        {dest.region}
                      </span>
                      <span className="rounded-full bg-white/90 text-sky-950 text-xs font-bold px-2.5 py-1 backdrop-blur-md shadow-md">
                        {dest.category}
                      </span>
                    </div>

                    {/* Favorite Heart Button */}
                    <button
                      type="button"
                      onClick={(e) => toggleSave(dest.id, e)}
                      className={`absolute top-3 right-3 rounded-full p-2 backdrop-blur-md transition-all ${
                        isSaved
                          ? 'bg-rose-500 text-white shadow-md'
                          : 'bg-black/40 text-white hover:bg-white hover:text-rose-500'
                      }`}
                      aria-label="Save destination"
                    >
                      <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>

                    {/* Image Bottom Callout */}
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <span className="text-[11px] font-bold text-sky-300 uppercase tracking-widest block">
                        {dest.japaneseName}
                      </span>
                      <h3 className="text-2xl font-black text-white leading-tight">
                        {dest.name}
                      </h3>
                    </div>
                  </div>

                  {/* Card Editorial Summary Content */}
                  <div className="p-6 space-y-3.5">
                    <p className="text-xs sm:text-sm font-bold text-sky-900 italic line-clamp-2">
                      &ldquo;{dest.heroTagline}&rdquo;
                    </p>

                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed font-normal">
                      {dest.shortSummary}
                    </p>

                    {/* Top 3 Must-See Spot Pills */}
                    <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-800 font-semibold">
                      <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                        Signature Highlights:
                      </span>
                      {dest.mustSeeSpots.slice(0, 2).map((spot, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-sky-600 shrink-0" />
                          <span className="truncate">{spot.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Interactive Footer Action */}
                <div className="p-6 pt-0">
                  <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold text-slate-700">
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{dest.idealDuration}</span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-sky-700 font-black group-hover:text-sky-900 group-hover:translate-x-1 transition-all">
                      <span>Read Journal Article</span>
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      {/* 5. IN-WINDOW JOURNAL ARTICLE MODAL (Opener Window with Carousel & Full Editorial Experience) */}
      {selectedDestination && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
          onClick={handleCloseModal}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-sky-100 text-slate-900 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Modal Header Bar */}
            <div className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white/95 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-sky-100 text-sky-900 px-3 py-1 text-xs font-black">
                  {selectedDestination.region} Region
                </span>
                <span className="text-xs font-bold text-slate-400">
                  {selectedDestination.japaneseName}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => toggleSave(selectedDestination.id, e)}
                  className={`rounded-full p-2 transition-all ${
                    savedIds.includes(selectedDestination.id)
                      ? 'bg-rose-50 text-rose-600'
                      : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                  }`}
                  aria-label="Save"
                >
                  <Heart
                    className={`h-5 w-5 ${
                      savedIds.includes(selectedDestination.id) ? 'fill-current' : ''
                    }`}
                  />
                </button>

                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-800 transition-colors"
                  aria-label="Close window"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            {/* Modal Body Container */}
            <div className="p-6 sm:p-8 space-y-8">
              {/* PHOTO CAROUSEL SECTION */}
              <div className="space-y-2">
                <div className="relative h-72 sm:h-96 md:h-[420px] w-full overflow-hidden rounded-3xl bg-slate-900 shadow-xl group">
                  <img
                    src={selectedDestination.galleryImages[activeImageIndex].url}
                    alt={selectedDestination.name}
                    className="h-full w-full object-cover transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                  {/* Left Carousel Navigation Arrow */}
                  <button
                    type="button"
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2.5 text-white hover:bg-white hover:text-slate-900 transition-all backdrop-blur-md shadow-lg"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  {/* Right Carousel Navigation Arrow */}
                  <button
                    type="button"
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2.5 text-white hover:bg-white hover:text-slate-900 transition-all backdrop-blur-md shadow-lg"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>

                  {/* Photo Caption & Slide Counter */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-white">
                    <p className="text-xs sm:text-sm font-medium drop-shadow-md line-clamp-2 max-w-xl">
                      <Camera className="h-3.5 w-3.5 inline mr-1 text-sky-300" />
                      {selectedDestination.galleryImages[activeImageIndex].caption}
                    </p>
                    <span className="shrink-0 rounded-full bg-black/60 px-3 py-1 text-xs font-black backdrop-blur-md">
                      {activeImageIndex + 1} / {selectedDestination.galleryImages.length}
                    </span>
                  </div>
                </div>

                {/* Thumbnails Row */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {selectedDestination.galleryImages.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                        activeImageIndex === idx
                          ? 'border-sky-600 scale-102 shadow-md'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img.url} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* EDITORIAL JOURNAL HEADLINE & ARTICLE */}
              <div className="space-y-4 border-b border-slate-100 pb-8">
                <span className="text-xs sm:text-sm font-black uppercase tracking-widest text-sky-700">
                  Exclusive Travel Journal Entry
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
                  {selectedDestination.journalTitle}
                </h2>
                <p className="text-base sm:text-lg font-bold text-sky-900 italic">
                  &ldquo;{selectedDestination.journalSubtitle}&rdquo;
                </p>

                {/* Prose Paragraphs in Elegant Journal Style */}
                <div className="space-y-3.5 pt-2 text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                  {selectedDestination.journalProse.map((paragraph, idx) => (
                    <p key={idx} className={idx === 0 ? 'first-letter:text-4xl first-letter:font-black first-letter:text-sky-700 first-letter:mr-1' : ''}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* TRAVEL INTELLIGENCE FACT SHEET */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-2xl bg-sky-50/80 border border-sky-100 p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-sky-900">
                    <Calendar className="h-4 w-4 text-sky-600" />
                    <span>Best Season</span>
                  </div>
                  <p className="text-sm font-black text-slate-950">{selectedDestination.bestTimeToVisit.season}</p>
                  <p className="text-xs text-slate-600">{selectedDestination.bestTimeToVisit.months}</p>
                </div>

                <div className="rounded-2xl bg-sky-50/80 border border-sky-100 p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-sky-900">
                    <Clock className="h-4 w-4 text-sky-600" />
                    <span>Ideal Stay</span>
                  </div>
                  <p className="text-sm font-black text-slate-950">{selectedDestination.idealDuration}</p>
                  <p className="text-xs text-slate-600">Recommended exploration timeframe</p>
                </div>

                <div className="rounded-2xl bg-sky-50/80 border border-sky-100 p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-sky-900">
                    <Sparkles className="h-4 w-4 text-sky-600" />
                    <span>Daily Budget</span>
                  </div>
                  <p className="text-sm font-black text-slate-950">{selectedDestination.averageDailyCost.split('(')[0]}</p>
                  <p className="text-xs text-slate-600">{selectedDestination.averageDailyCost.split('(')[1]?.replace(')', '') || 'Mid-range traveler'}</p>
                </div>

                <div className="rounded-2xl bg-sky-50/80 border border-sky-100 p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-sky-900">
                    <Train className="h-4 w-4 text-sky-600" />
                    <span>Transit Rail Pass</span>
                  </div>
                  <p className="text-sm font-black text-slate-950 truncate">{selectedDestination.transitInfo.passRecommendation.split('(')[0]}</p>
                  <p className="text-xs text-slate-600 truncate">{selectedDestination.transitInfo.access.split(';')[0]}</p>
                </div>
              </div>

              {/* MUST-VISIT SIGNATURE ATTRACTIONS */}
              <div className="space-y-4 border-b border-slate-100 pb-8">
                <h3 className="text-xl font-black text-slate-950 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-sky-600" />
                  <span>Curated Highlights & Must-See Sights in {selectedDestination.name}</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedDestination.mustSeeSpots.map((spot, i) => (
                    <div key={i} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1 hover:border-sky-300 transition">
                      <h4 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-100 text-sky-800 text-xs font-black">
                          {i + 1}
                        </span>
                        {spot.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                        {spot.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CULINARY SPECIALTIES & FOOD GUIDE */}
              <div className="space-y-4 border-b border-slate-100 pb-8">
                <h3 className="text-xl font-black text-slate-950 flex items-center gap-2">
                  <Utensils className="h-5 w-5 text-sky-600" />
                  <span>Local Gastronomy & Dishes You Must Taste</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {selectedDestination.culinaryHighlights.map((dish, i) => (
                    <div key={i} className="rounded-2xl border border-sky-100 bg-sky-50/40 p-4 space-y-1.5">
                      <h4 className="text-sm font-black text-slate-900">{dish.dish}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">
                        {dish.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* SEAHOME HOTEL & VILLA BOOKING BANNER */}
              <div className="rounded-3xl bg-gradient-to-r from-sky-900 via-sky-800 to-blue-950 p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
                <div className="space-y-2 text-center sm:text-left">
                  <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/20 px-3 py-1 text-xs font-bold text-sky-200">
                    <Hotel className="h-3.5 w-3.5 text-sky-400" />
                    <span>Recommended Accommodations</span>
                  </div>
                  <h4 className="text-xl sm:text-2xl font-black">
                    Planning a trip to {selectedDestination.name}?
                  </h4>
                  <p className="text-xs sm:text-sm text-sky-100 max-w-lg">
                    Discover hand-picked boutique hotels, traditional onsen ryokans, and luxury villas verified by Kaishi Seahome.
                  </p>
                </div>

                <Link
                  to={selectedDestination.seahomeStayLink}
                  onClick={handleCloseModal}
                  className="rounded-2xl bg-white px-6 py-3.5 text-xs sm:text-sm font-black text-sky-950 hover:bg-sky-50 transition-all shadow-lg hover:scale-[1.02] shrink-0"
                >
                  <span>Explore Stays in {selectedDestination.name}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. BOTTOM ACTION BANNER */}
      <section className="bg-gradient-to-r from-[#04122d] via-sky-900 to-blue-950 py-16 text-white shadow-xl">
        <div className={`${HUB_CONTAINER} flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left`}>
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-black">
              Ready to explore or rent a property across Japan?
            </h3>
            <p className="text-sm sm:text-base text-sky-100 font-medium">
              Kaishi Seahome provides comprehensive real estate rental search, hotel reservations, and bilingual relocation guidance across all 47 prefectures.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/seahome-real-estates/JapanHotelsPage"
              className="rounded-2xl bg-white px-6 py-4 text-sm sm:text-base font-black text-sky-950 shadow-lg hover:bg-sky-50 transition-all hover:scale-[1.02]"
            >
              Browse Hotel Bookings
            </Link>
            <Link
              to="/seahome-real-estates/JapanVillasPage"
              className="rounded-2xl border border-white/30 bg-sky-900/60 hover:bg-sky-900 px-6 py-4 text-sm sm:text-base font-black text-white transition-all hover:scale-[1.02]"
            >
              Explore Vacation Villas
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default JapanTravelJournalPage;
