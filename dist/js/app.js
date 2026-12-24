// Master Destinations & Sights Data with Real Wikimedia Commons High-Res Imagery
const destinationData = [
  {
    id: "london",
    name: "London & Southampton",
    country: "United Kingdom",
    dates: "12–15 Dec 2026",
    coords: [51.5074, -0.1278],
    badgeClass: "badge-uk",
    category: "Family Base & Entry",
    heroImage: "public/images/destinations/london.jpg",
    description: "Our holiday home base in Southampton, and gateway through London Victoria Coach Station across the Channel.",
    mustVisitSites: [
      {
        name: "London Victoria & Westminster",
        type: "Landmark / Transit Hub",
        desc: "Historic departure station for overnight European sleeper coaches, right beside iconic Westminster and Big Ben.",
        image: "public/images/sights/london-westminster.jpg",
        coords: [51.4952, -0.1441]
      },
      {
        name: "Southampton Historic Waterfront & Old Town",
        type: "Holiday Base",
        desc: "Cozy holiday base in Hampshire, historic medieval city walls, and seaside docks.",
        image: "public/images/sights/southampton-waterfront.jpg",
        coords: [50.8998, -1.4044]
      }
    ]
  },
  {
    id: "amsterdam",
    name: "Amsterdam & The Hague",
    country: "Netherlands",
    dates: "16–18 Dec 2026 (3 Nights Base)",
    coords: [52.3676, 4.9041],
    badgeClass: "badge-nl",
    category: "Canals, Culture & Festive Lights",
    heroImage: "public/images/destinations/amsterdam.jpg",
    description: "Famous for its UNESCO World Heritage canal rings, historic merchant houses, Rembrandt masterpieces, and winter light festival installations.",
    mustVisitSites: [
      {
        name: "Rijksmuseum & Museumplein",
        type: "Art & Culture",
        desc: "Home to Rembrandt's The Night Watch and Vermeer's masterpieces with grand 19th-century brick architecture.",
        image: "public/images/sights/rijksmuseum.jpg",
        coords: [52.3600, 4.8852]
      },
      {
        name: "Amsterdam Light Festival & UNESCO Canals",
        type: "Seasonal Highlight",
        desc: "Magical illuminated art installations suspended over romantic bridges and reflecting upon the canal waters.",
        image: "public/images/sights/amsterdam-canals.jpg",
        coords: [52.3702, 4.8952]
      },
      {
        name: "Ice Village & Museumplein Christmas Market",
        type: "Holiday Market",
        desc: "Festive open-air ice rink surrounded by wooden chalets serving fresh Dutch stroopwafels, poffertjes, and warm spiced cider.",
        image: "public/images/sights/amsterdam-ice-village.jpg",
        coords: [52.3579, 4.8828]
      },
      {
        name: "The Jordaan & Nine Streets (De Negen Straatjes)",
        type: "Charming Neighborhood",
        desc: "Quintessential Amsterdam stroll with quaint bridges, boutique shops, and cozy candlelit bruin cafés.",
        image: "public/images/sights/the-jordaan.jpg",
        coords: [52.3738, 4.8820]
      },
      {
        name: "The Hague (ICC, Peace Palace & LDS Temple)",
        type: "Day Trip Excursion (48 min train)",
        desc: "Day trip to the International Criminal Court, historic Peace Palace, Mauritshuis, and The Hague Netherlands Temple in Zoetermeer.",
        image: "public/images/temples/the-hague-temple.jpg",
        coords: [52.0786, 4.3164]
      },
      {
        name: "Zaanse Schans Windmills & Cheese Farm",
        type: "Historic Countryside (17 min train)",
        desc: "Iconic 18th-century working wooden windmills along the river, traditional wooden clog crafting, and artisanal Gouda cheese tastings.",
        image: "public/images/sights/zaanse-schans.jpg",
        coords: [52.4729, 4.8219]
      }
    ]
  },
  {
    id: "cologne-dusseldorf",
    name: "Cologne & Düsseldorf",
    country: "Germany",
    dates: "19–21 Dec 2026 (2 Nights Base)",
    coords: [50.9413, 6.9583],
    badgeClass: "badge-de",
    category: "Gothic Splendor & Themed Christmas Markets",
    heroImage: "public/images/destinations/cologne-dusseldorf.jpg",
    description: "Our confirmed 2-night Airbnb base at Brucknerstraße 3, Cologne (50931 Lindenthal): marvel at the monumental twin spires of Kölner Dom and the Lindt Chocolate Museum in Cologne, then take a 20-min train to explore Düsseldorf's 7 magical themed Christmas markets.",
    mustVisitSites: [
      {
        name: "Cologne Cathedral (Kölner Dom)",
        type: "UNESCO World Heritage Landmark",
        desc: "Monumental Gothic cathedral housing the Shrine of the Three Kings, towering 157 meters over the Rhine River.",
        image: "public/images/sights/koelner-dom.jpg",
        coords: [50.9413, 6.9583]
      },
      {
        name: "Lindt Chocolate Museum (Schokoladenmuseum)",
        type: "Culinary Experience (Daytime)",
        desc: "Located on a peninsula right along the Rhine with a 3-meter-tall golden chocolate fountain offering freshly dipped warm waffles.",
        image: "public/images/sights/schokoladenmuseum.jpg",
        coords: [50.9322, 6.9642]
      },
      {
        name: "Düsseldorf 7 Themed Christmas Markets",
        type: "Winter Holiday Trail",
        desc: "Magnificent walking trail featuring Engelchen-Markt (Art Nouveau angels), Sternchen-Markt (crystal stars), and Handwerker-Markt before the historic Rathaus.",
        image: "public/images/sights/duesseldorf-markets.jpg",
        coords: [51.2256, 6.7719]
      },
      {
        name: "Königsallee & Corneliusplatz Ice Rink",
        type: "Canal Boulevard & Ice Skating",
        desc: "Glamorous canal promenade lined with 200-year-old chestnuts, featuring the massive 1,700m² DEG-Winterwelt open-air ice rink.",
        image: "public/images/sights/koenigsallee.jpg",
        coords: [51.2244, 6.7794]
      }
    ]
  },
  {
    id: "frankfurt",
    name: "Frankfurt am Main & Temple",
    country: "Germany",
    dates: "21–23 Dec 2026 (2 Nights Base)",
    coords: [50.1109, 8.6821],
    badgeClass: "badge-de",
    category: "Historic Altstadt, Sacred Temple & Skyline",
    heroImage: "public/images/destinations/frankfurt.jpg",
    description: "Our comfortable 2-night holiday base in central Germany: combining historic half-timbered Römerberg, Paulsplatz markets, Goethe House, Museumsufer, and the sacred Frankfurt Germany LDS Temple.",
    mustVisitSites: [
      {
        name: "Frankfurt Germany LDS Temple",
        type: "Sacred Temple & Spiritual Sanctuary",
        desc: "Quiet sanctuary in the Taunus foothills in Friedrichsdorf, dedicated in 1987. Accessible via 29-min direct S-Bahn S5 from Frankfurt Hbf (tief).",
        image: "public/images/temples/frankfurt-temple.jpg",
        coords: [50.2589, 8.6433]
      },
      {
        name: "Eiserner Steg & Kaiserdom",
        type: "Iconic Iron Footbridge & Imperial Cathedral",
        desc: "Historic 1869 pedestrian bridge with locks offering panoramic views of the river and Frankfurt skyline, leading to the Imperial Cathedral of St. Bartholomew.",
        image: "public/images/sights/eiserner-steg.jpg",
        coords: [50.1087, 8.6823]
      },
      {
        name: "Frankfurter Weihnachtsmarkt (Römerberg & Paulsplatz)",
        type: "Historic Christmas Market (Est. 1393)",
        desc: "One of Germany's grandest and oldest holiday markets, filling the medieval square with festive lights, a 30m Christmas tree, and hot spiced Apfelwein.",
        image: "public/images/sights/roemerberg.jpg",
        coords: [50.1103, 8.6821]
      }
    ]
  },
  {
    id: "strasbourg-colmar",
    name: "Strasbourg & Colmar (Alsace)",
    country: "France",
    dates: "23–25 Dec 2026 (2 Nights · Kehl Base)",
    coords: [48.5734, 7.7521],
    badgeClass: "badge-fr",
    category: "Capitale de Noël & Fairytale Alsace (Beauty & the Beast & Howl's Castle Inspiration)",
    heroImage: "public/images/destinations/strasbourg-colmar.jpg",
    description: "Staying at B&B Hotel Kehl across the Rhine as our strategic base to visit Strasbourg ('Capital of Christmas') and fairytale Colmar in France, the real-world inspiration for Disney's Beauty and the Beast and Studio Ghibli's Howl's Moving Castle.",
    mustVisitSites: [
      {
        name: "B&B Hotel Kehl (Confirmed Base)",
        type: "Strategic Cross-Border Base (15 min Tram D to Strasbourg)",
        desc: "Our confirmed hotel base in Kehl, Germany across the Rhine, used strictly as a base to visit and explore Strasbourg and Colmar in France.",
        image: "public/images/sights/kehl-tram.jpg",
        coords: [48.5683, 7.8189]
      },
      {
        name: "Strasbourg Place Kléber & Great Christmas Tree",
        type: "Capitale de Noël",
        desc: "The towering 30-meter authentic illuminated fir tree at Place Kléber and the historic Christkindelsmärik around the pink sandstone Cathedral.",
        image: "public/images/sights/place-kleber.jpg",
        coords: [48.5839, 7.7455]
      },
      {
        name: "Colmar Petite Venise (Beauty & the Beast Inspiration)",
        type: "Fairytale Canals & Belle's Village Inspiration",
        desc: "Pastel half-timbered merchant houses along the quiet canals of Petite Venise and Quai de la Poissonnerie that directly inspired Belle's village in Disney's Beauty and the Beast.",
        image: "public/images/sights/colmar-petite-venise.jpg",
        coords: [48.0740, 7.3590]
      },
      {
        name: "Maison Pfister & Old Town (Howl's Moving Castle Inspiration)",
        type: "1537 Renaissance Landmark & Miyazaki's Inspiration",
        desc: "The famous 1537 wooden turreted house on Rue des Marchands that directly inspired Hayao Miyazaki's Studio Ghibli masterpiece Howl's Moving Castle.",
        image: "public/images/sights/maison-pfister-colmar.jpg",
        coords: [48.0768, 7.3582]
      },
      {
        name: "Petite France & Covered Bridges (Ponts Couverts)",
        type: "Historic District",
        desc: "Medieval tanners' quarter surrounded by the Ill River canals, weeping willows, and ancient stone watchtowers.",
        image: "public/images/sights/strasbourg-petite-france.jpg",
        coords: [48.5797, 7.7399]
      }
    ]
  },
  {
    id: "lauterbrunnen-base",
    name: "Lucerne & Lauterbrunnen Base",
    country: "Switzerland",
    dates: "25 Dec 2026 (Day 11 · Valley Hostel Base)",
    coords: [46.5935, 7.9077],
    badgeClass: "badge-ch",
    category: "Medieval Lucerne, Daylight Brünig Express & Valley of 72 Waterfalls",
    heroImage: "public/images/sights/staubbach-falls-lauterbrunnen.jpg",
    description: "Optimized Christmas Day arrival in Switzerland (No Zurich, only 1 luggage locker): calm morning across Lucerne's Chapel Bridge, Old Town squares & Lion Monument, followed by the 11:06 Luzern-Interlaken Express in full midday daylight past Lake Lungern (CLOY) to our 4-night base at Valley Hostel by 13:25 PM.",
    mustVisitSites: [
      {
        name: "Chapel Bridge (Kapellbrücke) & Old Town Lucerne",
        type: "Historic Medieval Lucerne (08:00 – 11:00 AM)",
        desc: "14th-century covered wooden footbridge across the Reuss River, painted Altstadt squares (Weinmarkt, Hirschenplatz, Kornmarkt), and Lion Monument.",
        image: "public/images/sights/kapellbruecke-lucerne.jpg",
        coords: [47.0516, 8.3075]
      },
      {
        name: "Lake Lungern (Midday Daylight Scenic Pass)",
        type: "CLOY Finale Lakeside View from 11:06 Express",
        desc: "Sit on the right side of the 11:06 Luzern–Interlaken Express over Brünig Pass to enjoy turquoise Lake Lungern and Lake Brienz in full daylight.",
        image: "public/images/sights/lake-thun-spiez.jpg",
        coords: [46.7870, 8.1570]
      },
      {
        name: "Valley Hostel & Staubbach Falls",
        type: "Confirmed 4-Night Alpine Base (Arr. 13:25 PM)",
        desc: "Cozy alpine base on the Lauterbrunnen valley floor (Conf: 5275.904.352) — early arrival for afternoon rest, free digital Guest Card & flat stroll to 297m Staubbach Falls.",
        image: "public/images/sights/staubbach-falls-lauterbrunnen.jpg",
        coords: [46.5935, 7.9077]
      }
    ]
  },
  {
    id: "jungfraujoch-grindelwald",
    name: "Jungfraujoch & Grindelwald First (Flex Day A)",
    country: "Switzerland",
    dates: "26 Dec 2026 (Day 12 · Clearest Sky #1 · Mountain Loop)",
    coords: [46.5483, 7.9806],
    badgeClass: "badge-ch",
    category: "3,454m Top of Europe, Eiger Express 3S & First Cliff Walk",
    heroImage: "public/images/sights/schreckfeld-kleine-scheidegg.jpg",
    description: "Flexible Day A (take on your clearest blue-sky morning): 07:55 AM mountain-peaks loop via Wengen & Kleine Scheidegg (CLOY) to Jungfraujoch (3,454m), descending on the 15-min Eiger Express 3S to Grindelwald for Grindelwald First (2,168m) & Tissot Cliff Walk (CLOY reunion slopes), returning via Zweilütschinen.",
    mustVisitSites: [
      {
        name: "Wengen, Kleine Scheidegg (2,061m) & Jungfraujoch (3,454m)",
        type: "CLOY Paraglider Pass & Top of Europe",
        desc: "07:55 AM cogwheel via car-free Wengen (300m overlook) & Kleine Scheidegg (CLOY) up to Sphinx Observatory, Aletsch Glacier & Ice Palace.",
        image: "public/images/sights/schreckfeld-kleine-scheidegg.jpg",
        coords: [46.5483, 7.9806]
      },
      {
        name: "Eiger Express 3S & Grindelwald First (2,168m · CLOY)",
        type: "Tissot Cliff Walk & Ep. 16 Reunion Slopes",
        desc: "15-min Eiger Express down to Grindelwald Terminal + Bus 121/122 (front door Apple Pay) + Firstbahn gondola (~14:15 PM, before ~15:30–16:00 last winter ascent).",
        image: "public/images/sights/grindelwald-first-cliff-walk.jpg",
        coords: [46.6608, 8.0536]
      }
    ]
  },
  {
    id: "iseltwald-sigriswil",
    name: "CLOY Lakes & Sigriswil Bridge (Flex Day C)",
    country: "Switzerland",
    dates: "27 Dec 2026 (Day 13 · Zero-Backtracking East ➔ West Loop)",
    coords: [46.7114, 7.9626],
    badgeClass: "badge-ch",
    category: "Iseltwald Pier, Victoria-Jungfrau, Lake Thun & Sigriswil Bridge",
    heroImage: "public/images/destinations/iseltwald.jpg",
    description: "Flexible Day C — Dedicated CLOY Lakes & Suspension Bridge Day (zero backtracking!): morning PostBus 103 to Iseltwald Pier (CLOY #1), Interlaken lunch at Victoria-Jungfrau & Höhematte (CLOY #2), STI Bus 21 along Lake Thun (CLOY #3) + Bus 25 to Panoramabrücke Sigriswil (CLOY #4), continuing west to Thun & fast SBB train home!",
    mustVisitSites: [
      {
        name: "Iseltwald Pier & Interlaken Victoria-Jungfrau (CLOY #1 & #2)",
        type: "Captain Ri's Piano Jetty & Ep. 16 Hotel Backdrop",
        desc: "Morning PostBus 103 to Iseltwald Pier (CHF 5 turnstile, beats tour groups), then Interlaken Höhematte paraglider meadow & warm sit-down lunch.",
        image: "public/images/sights/iseltwald-landing-stage.jpg",
        coords: [46.7114, 7.9626]
      },
      {
        name: "Panoramabrücke Sigriswil (CLOY #4) & Thun Old Town",
        type: "340m Suspension Bridge & Lake Thun Shoreline",
        desc: "STI Bus 21 along Lake Thun + Bus 25 uphill to Sigriswil's 182m-high CLOY bridge (CHF 8), then Bus 25 past Oberhofen Castle to Thun lock bridges & fast SBB train home.",
        image: "public/images/sights/panoramabruecke-sigriswil.jpg",
        coords: [46.7180, 7.7079]
      }
    ]
  },
  {
    id: "muerren-schilthorn",
    name: "Mürren & Schilthorn (Flex Day B)",
    country: "Switzerland",
    dates: "28 Dec 2026 (Day 14 · Clearest Sky #2 · 2,970m)",
    coords: [46.5594, 7.8927],
    badgeClass: "badge-ch",
    category: "Car-Free Alpine Terrace, Birg & 2,970m Piz Gloria",
    heroImage: "public/images/sights/muerren-village.jpg",
    description: "Flexible Day B (take on your 2nd clearest morning): Grütschalp cable car + cliffside BLM mountain rail to car-free Mürren (1,638m), Birg glass Thrill Walk & 2,970m Schilthorn Piz Gloria, descending via the NEW <4-min Direct Cable Car to Stechelberg + FREE PostBus 141.",
    mustVisitSites: [
      {
        name: "Mürren Alpine Village & BLM Cliff Rail",
        type: "Car-Free Alpine Terrace (1,638m)",
        desc: "Scenic cliffside train (sit LEFT for Eiger, Mönch & Jungfrau views) and flat 10–15 min village walk through snowy Mürren to the Schilthornbahn.",
        image: "public/images/sights/muerren-village.jpg",
        coords: [46.5594, 7.8927]
      },
      {
        name: "Schilthorn / Piz Gloria (2,970m) & Birg Thrill Walk",
        type: "360° Summit & James Bond 007 Site",
        desc: "Funifor cableway to Birg's cliffside glass walkway and Piz Gloria summit, plus the NEW steepest <4-min direct cable car down to Stechelberg & free PostBus 141.",
        image: "public/images/sights/grindelwald-valley.jpg",
        coords: [46.5575, 7.8353]
      }
    ]
  },
  {
    id: "bern-temple",
    name: "Bern Temple, Old Town & TGV 9780",
    country: "Switzerland",
    dates: "29 Dec 2026 (Day 15 · STRICT 16:04 IR 2526 + TGV 9780)",
    coords: [47.0022, 7.4582],
    badgeClass: "badge-ch",
    category: "Sacred Temple Worship, UNESCO Arcades & Confirmed Paris Rail",
    heroImage: "public/images/temples/bern-temple.jpg",
    description: "06:33 train from Lauterbrunnen to Bern Hbf (CHF 6 Libero Day Pass Zones 100/101), confirmed 09:00 AM Bern Switzerland Temple endowment session, UNESCO arcades & Bus 10 Rosengarten, then STRICT 16:04 SBB IR 2526 to Genève & 18:23 TGV Lyria 9780 (Ref LQWENR) to Paris Gare de Lyon (21:42).",
    mustVisitSites: [
      {
        name: "Bern Switzerland LDS Temple",
        type: "Sacred Temple & Spiritual Sanctuary",
        desc: "The historic first LDS temple in Europe (dedicated in 1955) in Zollikofen — 7–8 min S-Bahn + flat 4-min walk, covered by your CHF 6 Libero Day Pass.",
        image: "public/images/temples/bern-temple.jpg",
        coords: [47.0022, 7.4582]
      },
      {
        name: "Bern UNESCO Old Town & Rosengarten Panorama",
        type: "Medieval Sandstone Arcades & Aare River Loop",
        desc: "15th-century covered arcades (Lauben), Zytglogge clock tower, Münster, Bear Park, Bus 10 Rosengarten & cheap Swiss chocolate shopping at Bern Hbf (leave Rosengarten by 15:15!).",
        image: "public/images/sights/bern-rosengarten.jpg",
        coords: [46.9472, 7.4595]
      },
      {
        name: "SBB IR 2526 (16:04) + TGV Lyria 9780 (18:23) to Paris",
        type: "Confirmed Prepaid Rail (Ref LQWENR · CHF 175 Paid)",
        desc: "STRICT 16:04 IR 2526 Bern Plat 7 ➔ Genève Plat 3 (18:05) · 18-min transfer ➔ 18:23 TGV Lyria 9780 (Coach 17, Seats 780/781) ➔ Paris Gare de Lyon (21:42).",
        image: "public/images/sights/tgv-lyria.jpg",
        coords: [46.9490, 7.4395]
      }
    ]
  },
  {
    id: "paris",
    name: "Paris & Palace of Versailles",
    country: "France",
    dates: "29 Dec 2026 – 03 Jan 2027 (5 Nights Base)",
    coords: [48.8566, 2.3522],
    badgeClass: "badge-fr",
    category: "City of Light & Royal Splendor",
    heroImage: "public/images/destinations/paris.jpg",
    description: "The grand finale: 5 full nights based at Break & Home Paris Italie ringing in the New Year 2027 amidst world-famous art, romantic boulevards, and royal history.",
    mustVisitSites: [
      {
        name: "Eiffel Tower & New Year's Eve on Champs-Élysées",
        type: "World Wonder & NYE 2027",
        desc: "Witness the sparkling golden lights of the Eiffel Tower from Trocadéro and join thousands celebrating the countdown at the Arc de Triomphe.",
        image: "public/images/sights/eiffel-tower.jpg",
        coords: [48.8584, 2.2945]
      },
      {
        name: "Musée du Louvre & Tuileries Garden",
        type: "Masterpiece Museum",
        desc: "Marvel at the Mona Lisa, Venus de Milo, and the Winged Victory of Samothrace inside the former royal fortress palace.",
        image: "public/images/sights/louvre.jpg",
        coords: [48.8606, 2.3376]
      },
      {
        name: "Palace of Versailles (Château de Versailles)",
        type: "UNESCO Royal Estate Excursion",
        desc: "Tour the breathtaking Hall of Mirrors, the King's Grand Apartments, and walk the grand royal gardens of the Sun King Louis XIV.",
        image: "public/images/sights/palace-versailles.jpg",
        coords: [48.8049, 2.1204]
      },
      {
        name: "Montmartre & Basilique du Sacré-Cœur",
        type: "Bohemian Hilltop",
        desc: "Climb the steps to Sacré-Cœur for panoramic views over Paris, wander artists' Place du Tertre, and discover hidden cobbled alleys.",
        image: "public/images/sights/montmartre-sacre-coeur.jpg",
        coords: [48.8867, 2.3431]
      },
      {
        name: "Jardin du Luxembourg & Galeries Lafayette Holiday Dome",
        type: "Festive Splendor",
        desc: "Stroll the serene royal Luxembourg Gardens and historic Saint-Germain, then admire the giant animated Christmas tree beneath the stained-glass dome at Haussmann.",
        image: "public/images/sights/jardin-du-luxembourg.jpg",
        coords: [48.8462, 2.3372]
      }
    ]
  },
  {
    id: "london-return",
    name: "London & Southampton Return",
    country: "United Kingdom",
    dates: "04 Jan 2027",
    coords: [51.5074, -0.1278],
    badgeClass: "badge-uk",
    category: "Journey Completion & UK Return",
    heroImage: "public/images/destinations/london-return.jpg",
    description: "Arrival back in the UK from Paris via overnight FlixBus N700 to London Victoria, followed by confirmed National Express Service 032 direct home to Southampton Coach Station (Harbour Parade).",
    mustVisitSites: [
      {
        name: "London Victoria Station & Westminster",
        type: "UK Transit Gateway",
        desc: "Arrival terminal for the overnight coach from Paris Bercy Seine, connected directly to Westminster and London Underground.",
        image: "public/images/sights/london-westminster.jpg",
        coords: [51.4952, -0.1441]
      },
      {
        name: "Southampton Waterfront & Old Town",
        type: "Holiday Home Base",
        desc: "Peaceful rest in Hampshire after an unforgettable 21-day grand European winter expedition.",
        image: "public/images/sights/southampton-waterfront.jpg",
        coords: [50.8998, -1.4044]
      }
    ]
  }
];

// Temples of The Church of Jesus Christ of Latter-day Saints along or near the itinerary
const ldsTemplesData = [
  {
    id: "paris-temple",
    name: "Paris France Temple",
    nativeName: "Temple de Paris",
    city: "Le Chesnay-Rocquencourt (Versailles)",
    country: "France",
    coords: [48.8179, 2.1232],
    address: "46 Boulevard Saint-Antoine, 78150 Le Chesnay-Rocquencourt, France",
    dedicated: "21 May 2017",
    image: "public/images/temples/paris-temple.jpg",
    itineraryMatch: "Day 16: Afternoon Endowment Session (Wed 30 Dec 2026 @ 2:30 PM, Arrive 2:00 PM)",
    distanceFromStop: "~10 min by Bus 6202 (former Phébus Bus 2) from Palace of Versailles / Versailles Château Rive Gauche",
    transitDirections: "From Paris: RER Line C (verify overhead board says 'Versailles Château - Rive Gauche'), then Bus 6202 (renumbered from Phébus Bus 2; dir. La Celle-Saint-Cloud) to Place de la Loi or Berthier (alt: Bus 7826). Use Citymapper + Bonjour RATP / IDFM (Apple Wallet Navigo) for live alerts & tickets.",
    description: "Located right beside the historic royal estate of Versailles. Features elegant warm limestone architecture, manicured courtyard gardens with quiet fountains, and stained glass reflecting French botanical motifs."
  },
  {
    id: "bern-temple",
    name: "Bern Switzerland Temple",
    nativeName: "Schweiz-Tempel (Bern-Tempel)",
    city: "Zollikofen / Bern",
    country: "Switzerland",
    coords: [47.0022, 7.4582],
    address: "Tempelstrasse 2, 3052 Zollikofen, Switzerland",
    dedicated: "11 September 1955",
    image: "public/images/temples/bern-temple.jpg",
    itineraryMatch: "Day 15: Confirmed Morning Endowment Session (Tue 29 Dec 2026 @ 9:00 AM, Arrive 8:30 AM)",
    distanceFromStop: "7–8 mins direct from Bern Hbf via SBB/BLS S3, S31, S4, or S44 to Zollikofen (every 10–15 min)",
    transitDirections: "From Bern Hbf: SBB/BLS S-Bahn S3, S31, S4, or S44 to Zollikofen (7–8 mins; closer than RBS Oberzollikofen), then a flat 4-minute (340m) walk down Tempelstrasse. Use SBB Mobile for live tracks & EasyRide (Apple Pay) and Google Maps for the 4-min walk.",
    description: "The historic first temple built in Europe (dedicated in 1955 by President David O. McKay). Framed by towering alpine pines with breathtaking vistas of the snowy Bernese Alps."
  },
  {
    id: "the-hague-temple",
    name: "The Hague Netherlands Temple",
    nativeName: "Tempel van Den Haag",
    city: "Zoetermeer (The Hague Area)",
    country: "Netherlands",
    coords: [52.0545, 4.5030],
    address: "Osylaan 2, 2722 CV Zoetermeer, Netherlands",
    dedicated: "8 September 2002",
    image: "public/images/temples/the-hague-temple.jpg",
    itineraryMatch: "Day 4: Confirmed Session (Fri 18 Dec 2026 @ 9:30 AM, Arrive 9:10 AM)",
    distanceFromStop: "~1h 15m from Hostel Leidseplein: Tram 5 to Amsterdam Zuid, 35-min NS Intercity to Den Haag Laan van NOI, 18-min RandstadRail 4 to Palenstein",
    transitDirections: "Take GVB Tram 5 south to Amsterdam Zuid (12 min), direct NS Intercity to Den Haag Laan van NOI (35 min), then RandstadRail 4 (16–18 min) or 3 (21 min) to Zoetermeer, Palenstein (8-min / 570m flat walk to Osylaan 2). Use 9292 + NS apps for live timings and Google Maps for the final walk.",
    description: "Surrounded by tranquil Dutch canals, weeping willows, and park waters in Zoetermeer. Built with polished granite and a graceful spire topped by the Angel Moroni."
  },
  {
    id: "frankfurt-temple",
    name: "Frankfurt Germany Temple",
    nativeName: "Frankfurt-Tempel",
    city: "Friedrichsdorf (Frankfurt am Main)",
    country: "Germany",
    coords: [50.2583, 8.6412],
    address: "Talstraße 10, 61381 Friedrichsdorf, Germany",
    dedicated: "28 August 1987",
    image: "public/images/temples/frankfurt-temple.jpg",
    itineraryMatch: "Day 8: Confirmed Session (Tue 22 Dec 2026 @ 6:00 PM, Arrive 5:15 PM)",
    distanceFromStop: "29 mins direct via S-Bahn S5 from Frankfurt Hbf (tief) to Friedrichsdorf (every 30 min)",
    transitDirections: "From Frankfurt Hbf (tief, underground tracks 101–104) or Hauptwache: S-Bahn S5 signed 'Friedrichsdorf' (NOT Bad Homburg short-turns; 29 min direct, backup RB15 from surface tracks), then a 10–12 min uphill walk (~700m–1 km) or Bus 53/56 to Wachthaus. Use DB Navigator (live tracks + Apple Pay RMV ticket) and Google Maps for the final walk.",
    description: "Notable for its distinctive copper roof and standalone white spire with golden Angel Moroni, set against the wooded foothills of the Taunus mountains."
  }
];

// Initialize Interactive Map with Smooth Zoom In/Out & Responsive Popups
let map;
let markers = [];
let routeLine;
let sightMarkers = []; // Star markers for individual sights
let templeMarkers = []; // Pin markers for LDS Temples
let templesVisible = true;
const DEFAULT_CENTER = [48.2, 5.0];
const DEFAULT_ZOOM = window.innerWidth <= 768 ? 4 : 5;
// Google Maps Tile Layers (initialized safely in initMap)
let googleLayers = {};

const DETAIL_ZOOM = window.innerWidth <= 768 ? 9 : 10;
let isProgrammaticZoom = false;
let currentLayer = 'roadmap';

// Itinerary overview metadata for the top navigation bar (strictly chronological)
const itineraryOverview = [
  { id: "london", flag: "🇬🇧", shortName: "London & Southampton", shortDates: "12–15 Dec" },
  { id: "amsterdam", flag: "🇳🇱", shortName: "Amsterdam & The Hague", shortDates: "16–18 Dec" },
  { id: "cologne-dusseldorf", flag: "🇩🇪", shortName: "Cologne & Düsseldorf", shortDates: "19–21 Dec" },
  { id: "frankfurt", flag: "🇩🇪", shortName: "Frankfurt & Temple", shortDates: "21–23 Dec" },
  { id: "strasbourg-colmar", flag: "🇫🇷", shortName: "Strasbourg & Colmar", shortDates: "23–25 Dec" },
  { id: "lauterbrunnen-base", flag: "🇨🇭", shortName: "Lucerne & Base", shortDates: "25 Dec" },
  { id: "jungfraujoch-grindelwald", flag: "🇨🇭", shortName: "Jungfraujoch & First (Day A)", shortDates: "26 Dec" },
  { id: "iseltwald-sigriswil", flag: "🇨🇭", shortName: "CLOY Lakes & Sigriswil (Day C)", shortDates: "27 Dec" },
  { id: "muerren-schilthorn", flag: "🇨🇭", shortName: "Schilthorn (Day B)", shortDates: "28 Dec" },
  { id: "bern-temple", flag: "🇨🇭", shortName: "Bern Temple & TGV 9780", shortDates: "29 Dec" },
  { id: "paris", flag: "🇫🇷", shortName: "Paris & Versailles", shortDates: "29 Dec – 03 Jan" },
  { id: "london-return", flag: "🇬🇧", shortName: "London Return", shortDates: "04 Jan" }
];

itineraryOverview.forEach(item => {
  const dest = destinationData.find(d => d.id === item.id);
  if (dest) {
    dest.flag = item.flag;
    dest.shortName = item.shortName;
    dest.shortDates = item.shortDates;
  }
});

// Create star-shaped SVG icon for permanent sight markers
function createStarIcon(color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
      fill="${color}" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>
  </svg>`;
  return L.divIcon({
    html: svg,
    className: 'sight-star-icon',
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    popupAnchor: [0, -13]
  });
}

// Create golden temple pin icon for LDS Temples
function createTempleIcon() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="38" viewBox="0 0 32 38">
    <defs>
      <filter id="templeGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#78350f" flood-opacity="0.5"/>
      </filter>
    </defs>
    <g filter="url(#templeGlow)">
      <path d="M16 36 C16 36 29 23 29 14.5 C29 6.8 23.2 1 16 1 C8.8 1 3 6.8 3 14.5 C3 23 16 36 16 36 Z" fill="#d97706" stroke="#ffffff" stroke-width="2"/>
      <circle cx="16" cy="4.5" r="1.5" fill="#fef08a"/>
      <path d="M16 5.5 L14 13 L18 13 Z" fill="#fef3c7"/>
      <polygon points="8,13 16,9 24,13" fill="#fef3c7"/>
      <rect x="9" y="13" width="14" height="10" rx="1" fill="#ffffff"/>
      <rect x="11.5" y="15" width="2" height="8" fill="#d97706"/>
      <rect x="15" y="16.5" width="2" height="6.5" fill="#92400e"/>
      <rect x="18.5" y="15" width="2" height="8" fill="#d97706"/>
    </g>
  </svg>`;
  return L.divIcon({
    html: svg,
    className: 'lds-temple-icon',
    iconSize: [32, 38],
    iconAnchor: [16, 36],
    popupAnchor: [0, -34]
  });
}

// Focus the map on a specific destination without opening popout text box
function focusDestination(index, skipCalendarSync = false) {
  const dest = destinationData[index];
  if (!dest || !map) return;

  isProgrammaticZoom = true;
  map.closePopup();
  map.flyTo(dest.coords, DETAIL_ZOOM, {
    duration: 1.0,
    easeLinearity: 0.25
  });

  setTimeout(() => {
    isProgrammaticZoom = false;
  }, 650);

  if (!skipCalendarSync) {
    setActiveItineraryStop(index);
  }
}

// Master Trip Calendar Data (Dec 2026 & Jan 2027)
const tripCalendarData = {
  // Pre-Trip UK
  '2026-12-12': {
    dateKey: '2026-12-12',
    dayNum: 12,
    month: 'dec',
    dayLabel: 'Pre-Trip',
    dayBadge: 'PRE',
    country: 'United Kingdom',
    countryClass: 'country-uk',
    flag: '🇬🇧',
    city: 'London & Southampton',
    title: 'Arrival in UK & Southampton Base',
    summary: 'Touchdown in London, journey to Hampshire seaside & historic Southampton Old Town base.',
    destIndex: 0,
    tableDayId: null
  },
  '2026-12-13': {
    dateKey: '2026-12-13',
    dayNum: 13,
    month: 'dec',
    dayLabel: 'Pre-Trip',
    dayBadge: 'PRE',
    country: 'United Kingdom',
    countryClass: 'country-uk',
    flag: '🇬🇧',
    city: 'Southampton',
    title: 'Southampton Old Town & Waterfront',
    summary: 'Historic medieval town walls, Bargate monument, maritime docks, and restful Sabbath prep.',
    destIndex: 0,
    tableDayId: null
  },
  '2026-12-14': {
    dateKey: '2026-12-14',
    dayNum: 14,
    month: 'dec',
    dayLabel: 'Pre-Trip',
    dayBadge: 'PRE',
    country: 'United Kingdom',
    countryClass: 'country-uk',
    flag: '🇬🇧',
    city: 'London Westminster',
    title: 'London Westminster & Big Ben',
    summary: 'Thames riverside walk, Houses of Parliament, Westminster Abbey, and pre-departure staging.',
    destIndex: 0,
    tableDayId: null
  },

  // Schengen Tour Days (Days 1–21)
  '2026-12-15': {
    dateKey: '2026-12-15',
    dayNum: 15,
    month: 'dec',
    dayLabel: 'Day 1',
    dayBadge: 'D1',
    country: 'Transit',
    countryClass: 'country-transit',
    flag: '🚌',
    city: 'Southampton ➔ London ➔ Amsterdam',
    title: 'National Express 032 to London Victoria & Overnight FlixBus N824',
    summary: 'Depart Southampton Coach Station (Harbour Parade) at 13:45 on confirmed National Express 032 (arr London Victoria 16:50, Ref QTZBK0EX), dinner near Victoria, then board FlixBus Line N824 at 22:00 (10:00 PM) overnight across the Channel to Amsterdam Central (arr 10:25 AM).',
    destIndex: 0,
    tableDayId: 'Day-1'
  },
  '2026-12-16': {
    dateKey: '2026-12-16',
    dayNum: 16,
    month: 'dec',
    dayLabel: 'Day 2',
    dayBadge: 'D2',
    country: 'Netherlands',
    countryClass: 'country-nl',
    flag: '🇳🇱',
    city: 'Amsterdam',
    title: 'Arrival in Amsterdam & UNESCO Canals',
    summary: 'Morning arrival at Amsterdam Central (De Ruijterkade at 10:25 AM), check into Amsterdam Hostel Leidseplein (Night 1 of 3), Dam Square, and Amsterdam Light Festival.',
    destIndex: 1,
    tableDayId: 'Day-2'
  },
  '2026-12-17': {
    dateKey: '2026-12-17',
    dayNum: 17,
    month: 'dec',
    dayLabel: 'Day 3',
    dayBadge: 'D3',
    country: 'Netherlands',
    countryClass: 'country-nl',
    flag: '🇳🇱',
    city: 'Zaanse Schans & Museumplein',
    title: 'Zaanse Schans Windmills, De Gooyer & Museumplein',
    summary: 'Morning Sprinter to Zaanse Schans windmills, midday stop at De Gooyer Windmill, Museumplein grounds (Rijksmuseum & Van Gogh exterior walks), daylight Vondelpark Pavilion & Tram 7/19 to Jordaan canals (Night 2 of 3).',
    destIndex: 1,
    tableDayId: 'Day-3'
  },
  '2026-12-18': {
    dateKey: '2026-12-18',
    dayNum: 18,
    month: 'dec',
    dayLabel: 'Day 4',
    dayBadge: 'D4',
    country: 'Netherlands',
    countryClass: 'country-nl',
    flag: '🇳🇱',
    city: 'The Hague & Temple',
    title: 'The Hague Diplomacy & Netherlands Temple',
    summary: 'Confirmed 9:30 AM session at The Hague Netherlands Temple in Zoetermeer (arrive 9:10 AM), Peace Palace, Albert Cuyp Markt, return to hostel (Night 3 of 3).',
    destIndex: 1,
    tableDayId: 'Day-4'
  },
  '2026-12-19': {
    dateKey: '2026-12-19',
    dayNum: 19,
    month: 'dec',
    dayLabel: 'Day 5',
    dayBadge: 'D5',
    country: 'Germany',
    countryClass: 'country-de',
    flag: '🇩🇪',
    city: 'Düsseldorf ➔ Cologne Base',
    title: 'FlixBus 011 to Düsseldorf, Benrath, Markets & Little Tokyo ➔ Cologne',
    summary: 'FlixBus Route 011 from Amsterdam Sloterdijk (07:45 AM ➔ 10:55 AM Düsseldorf ZOB · Ref: 340 359 5705 · Seats 11A/11B), drop bags in Düsseldorf Hbf lockers, explore Schlosspark Benrath, optional Classic Remise, Königsallee & Altstadt Christmas markets, Little Tokyo ramen, then evening DB RE 1/5 to Köln Hbf & Cologne Airbnb check-in (Night 1 of 2).',
    destIndex: 2,
    tableDayId: 'Day-5'
  },
  '2026-12-20': {
    dateKey: '2026-12-20',
    dayNum: 20,
    month: 'dec',
    dayLabel: 'Day 6',
    dayBadge: 'D6',
    country: 'Germany',
    countryClass: 'country-de',
    flag: '🇩🇪',
    city: 'Cologne (Full City Day)',
    title: 'Sunday Worship, Flora Glasshouses, Kölner Dom & Rhine Markets',
    summary: '100% Cologne local day (no extra rail to Düsseldorf!): Sunday worship, free Flora tropical botanical glasshouses, Kölner Dom at 13:30 Sunday tourist opening (request moving Ref DZBKKWSTJ2CR via tickets@koelner-dom.de, or Mon AM backup), Hohenzollern Bridge, KölnTriangle sunset deck, KVB Tram 1/7/9 to Rheinauhafen & Alter Markt Christmas markets (Night 2 of 2).',
    destIndex: 2,
    tableDayId: 'Day-6'
  },
  '2026-12-21': {
    dateKey: '2026-12-21',
    dayNum: 21,
    month: 'dec',
    dayLabel: 'Day 7',
    dayBadge: 'D7',
    country: 'Germany',
    countryClass: 'country-de',
    flag: '🇩🇪',
    city: 'Cologne ➔ Frankfurt',
    title: 'FlixBus X68 from CGN Airport to Frankfurt & Evening Römerberg Market',
    summary: 'Relaxed morning in Cologne & 13:00 Airbnb checkout, S19/RE6 to Cologne Airport CGN (Terminal 2), FlixBus Route X68 (16:15 ➔ 18:25 Frankfurt Hbf · Ref: 340 359 9422 · Seats 11C/11D), direct check-in at Premier Inn Frankfurt City Centre (Night 1 of 2), evening Römerberg & Paulsplatz Christmas market, Neue Altstadt & illuminated Eiserner Steg.',
    destIndex: 3,
    tableDayId: 'Day-7'
  },
  '2026-12-22': {
    dateKey: '2026-12-22',
    dayNum: 22,
    month: 'dec',
    dayLabel: 'Day 8',
    dayBadge: 'D8',
    country: 'Germany',
    countryClass: 'country-de',
    flag: '🇩🇪',
    city: 'Frankfurt & Temple',
    title: 'Palmengarten Biomes, Museumsufer & Frankfurt Germany LDS Temple',
    summary: 'Morning U-Bahn U4 to Palmengarten tropical glasshouses, U6/U7 to Kaiserdom, Eiserner Steg, Museumsufer & Zeil, then S-Bahn S5 to Frankfurt Germany Temple in Friedrichsdorf for confirmed 6:00 PM session (arrive 5:15 PM), return Premier Inn (Night 2 of 2).',
    destIndex: 3,
    tableDayId: 'Day-8'
  },
  '2026-12-23': {
    dateKey: '2026-12-23',
    dayNum: 23,
    month: 'dec',
    dayLabel: 'Day 9',
    dayBadge: 'D9',
    country: 'France',
    countryClass: 'country-fr',
    flag: '🇫🇷',
    city: 'Frankfurt ➔ Strasbourg',
    title: 'FlixBus N13 to Alsace & B&B Hotel Kehl Base',
    summary: 'Board FlixBus Line N13 at Frankfurt central station (04:35 AM ➔ 08:35 AM Strasbourg · Ref: 339 153 0857 · Seats 3A/3B), check in B&B Hotel Kehl base (Night 1 of 2), Place Kléber Great Tree & Petite-France.',
    destIndex: 4,
    tableDayId: 'Day-9'
  },
  '2026-12-24': {
    dateKey: '2026-12-24',
    dayNum: 24,
    month: 'dec',
    dayLabel: 'Day 10',
    dayBadge: 'D10',
    country: 'France',
    countryClass: 'country-fr',
    flag: '🇫🇷',
    city: 'Colmar (Alsace)',
    title: 'Colmar Fairy-Tale Village Christmas Eve',
    summary: '30-min TER train to Colmar, Little Venice canals, Pfister House (Beauty & the Beast inspiration), return B&B Hotel Kehl for Christmas Eve (Night 2 of 2).',
    destIndex: 4,
    tableDayId: 'Day-10'
  },
  '2026-12-25': {
    dateKey: '2026-12-25',
    dayNum: 25,
    month: 'dec',
    dayLabel: 'Day 11',
    dayBadge: 'D11',
    country: 'Switzerland',
    countryClass: 'country-ch',
    flag: '🇨🇭',
    city: 'Lucerne ➔ Lauterbrunnen (No Zurich)',
    title: 'Lucerne Morning & Daylight Brünig Express to Lauterbrunnen',
    summary: 'FlixBus N846 (04:05 AM Strasbourg ➔ 07:10 AM Lucerne · Ref: 339 152 8020 · Seats 11C/11D), ONLY 1 SBB locker (~CHF 9–12), calm Lucerne Old Town walk (08:00–11:00: Chapel Bridge, Altstadt squares, Lion Monument), 11:06 Luzern–Interlaken Express in midday daylight past Lake Lungern (CLOY), arrive Valley Hostel 13:25 PM + nap & Staubbach Falls (Night 1 of 4).',
    destIndex: 5,
    tableDayId: 'Day-11'
  },
  '2026-12-26': {
    dateKey: '2026-12-26',
    dayNum: 26,
    month: 'dec',
    dayLabel: 'Day 12',
    dayBadge: 'D12',
    country: 'Switzerland',
    countryClass: 'country-ch',
    flag: '🇨🇭',
    city: 'Jungfraujoch & Grindelwald First (Flex Day A)',
    title: 'Flex Day A (Sky #1): Jungfraujoch + Eiger Express + Grindelwald First Loop',
    summary: 'Weather-swappable Day A (07:55 AM start essential!): Wengen & Kleine Scheidegg (CLOY) ➔ Jungfraujoch (3,454m) ➔ 13:00–13:30 Eiger Express 3S to Grindelwald Terminal ➔ Bus 121/122 (front door Apple Pay) ➔ ~14:15 Grindelwald First & Cliff Walk (CLOY) ➔ BOB via Zweilütschinen to Valley Hostel (Night 2 of 4).',
    destIndex: 6,
    tableDayId: 'Day-12'
  },
  '2026-12-27': {
    dateKey: '2026-12-27',
    dayNum: 27,
    month: 'dec',
    dayLabel: 'Day 13',
    dayBadge: 'D13',
    country: 'Switzerland',
    countryClass: 'country-ch',
    flag: '🇨🇭',
    city: 'CLOY Lakes & Sigriswil Bridge (Flex Day C)',
    title: 'Flex Day C: Iseltwald Pier, Interlaken, Lake Thun, Sigriswil Bridge & Thun',
    summary: 'Zero-backtracking East ➔ West CLOY loop: 08:33/09:03 BOB + PostBus 103 to Iseltwald Pier (CLOY #1) ➔ Interlaken Victoria-Jungfrau & Höhematte lunch (CLOY #2) ➔ STI Bus 21 Lake Thun (CLOY #3) + Bus 25 to Panoramabrücke Sigriswil (CLOY #4, CHF 8) ➔ Bus 25 via Oberhofen to Thun ➔ Fast SBB+BOB home (~17:30–18:00, Night 3 of 4).',
    destIndex: 7,
    tableDayId: 'Day-13'
  },
  '2026-12-28': {
    dateKey: '2026-12-28',
    dayNum: 28,
    month: 'dec',
    dayLabel: 'Day 14',
    dayBadge: 'D14',
    country: 'Switzerland',
    countryClass: 'country-ch',
    flag: '🇨🇭',
    city: 'Mürren & Schilthorn 2,970m (Flex Day B)',
    title: 'Flex Day B (Sky #2): Schilthorn & Mürren Loop (Free PostBus 141)',
    summary: 'Weather-swappable Day B (check schilthorn.ch at 7:30 AM): Grütschalp cable car + BLM cliff train (sit LEFT) to Mürren (1,638m), Birg Thrill Walk & Schilthorn Piz Gloria (2,970m), NEW steepest <4m Direct Cable Car to Stechelberg + FREE PostBus 141 to Valley Hostel (Night 4 of 4).',
    destIndex: 8,
    tableDayId: 'Day-14'
  },
  '2026-12-29': {
    dateKey: '2026-12-29',
    dayNum: 29,
    month: 'dec',
    dayLabel: 'Day 15',
    dayBadge: 'D15',
    country: 'France',
    countryClass: 'country-fr',
    flag: '🇫🇷',
    city: 'Bern Temple & Old Town ➔ Genève ➔ Paris',
    title: 'Bern Temple, Old Town & STRICT 16:04 IR 2526 + 18:23 TGV 9780',
    summary: '06:20 checkout (06:33 train), Bern Hbf lockers & CHF 6 Libero Day Pass, confirmed 09:00 AM Bern Temple session, UNESCO arcades & Bus 10 Rosengarten (leave by 15:15!), STRICT 16:04 IR 2526 ➔ Genève (18:05) ➔ 18:23 TGV Lyria 9780 (Ref LQWENR, Coach 17 Seats 780/781) ➔ Paris (21:42) ➔ Apple Wallet Navigo Metro 14/7 (Night 1 of 5).',
    destIndex: 9,
    tableDayId: 'Day-15'
  },
  '2026-12-30': {
    dateKey: '2026-12-30',
    dayNum: 30,
    month: 'dec',
    dayLabel: 'Day 16',
    dayBadge: 'D16',
    country: 'France',
    countryClass: 'country-fr',
    flag: '🇫🇷',
    city: 'Le Chesnay & Versailles',
    title: 'Palace of Versailles Opening Wave & Paris France Temple',
    summary: '09:00 AM opening wave at Palace of Versailles Hall of Mirrors & Royal Gardens (uncrowded entry), lunch in Versailles town, and 2:30 PM Proxy Endowment session at Paris France Temple in Le Chesnay (arrive 2:00 PM).',
    destIndex: 10,
    tableDayId: 'Day-16'
  },
  '2026-12-31': {
    dateKey: '2026-12-31',
    dayNum: 31,
    month: 'dec',
    dayLabel: 'Day 17',
    dayBadge: 'D17',
    country: 'France',
    countryClass: 'country-fr',
    flag: '🇫🇷',
    city: 'Paris New Year’s Eve',
    title: 'Île de la Cité, Panthéon & Champs-Élysées NYE Countdown',
    summary: 'Île de la Cité, Notre-Dame Cathedral, Panthéon (closes 17:00 NYE), Jardin du Luxembourg, Trocadéro Eiffel Tower views, and Champs-Élysées / Arc de Triomphe midnight NYE countdown (100% free all-night Metro).',
    destIndex: 10,
    tableDayId: 'Day-17'
  },

  // January 2027
  '2027-01-01': {
    dateKey: '2027-01-01',
    dayNum: 1,
    month: 'jan',
    dayLabel: 'Day 18',
    dayBadge: 'D18',
    country: 'France',
    countryClass: 'country-fr',
    flag: '🇫🇷',
    city: 'Paris New Year’s Day',
    title: 'Le Marais, Place des Vosges & Saint-Germain',
    summary: 'Relaxed New Year\'s Day stroll through Le Marais historic mansions, Place des Vosges, Seine quays, and Saint-Germain-des-Prés (Café La Palette).',
    destIndex: 10,
    tableDayId: 'Day-18'
  },
  '2027-01-02': {
    dateKey: '2027-01-02',
    dayNum: 2,
    month: 'jan',
    dayLabel: 'Day 19',
    dayBadge: 'D19',
    country: 'France',
    countryClass: 'country-fr',
    flag: '🇫🇷',
    city: 'Paris (Louvre & Arc)',
    title: 'Musée du Louvre Masterpieces (Booked 09:30), Historic Axis, Arc de Triomphe Vista & Farewell Dinner',
    summary: 'Confirmed 09:30 AM entry to Musée du Louvre (Carrousel entrance, focused 2.5h loop), flat walk through Tuileries & Place de la Concorde, Metro Line 1 uphill to Arc de Triomphe vista & eternal flame, 1-stop RER A to Galeries Lafayette rooftop, and celebratory farewell dinner.',
    destIndex: 10,
    tableDayId: 'Day-19'
  },
  '2027-01-03': {
    dateKey: '2027-01-03',
    dayNum: 3,
    month: 'jan',
    dayLabel: 'Day 20',
    dayBadge: 'D20',
    country: 'Transit',
    countryClass: 'country-transit',
    flag: '🚌',
    city: 'Paris ➔ London (FlixBus N700)',
    title: 'Final Paris Walk & Overnight FlixBus N700 to UK',
    summary: '09:30 AM checkout & bag storage at Break & Home Paris Italie, Pont Alexandre III Seine walk, Latin Quarter afternoon, board FlixBus Line N700 at Paris Bercy Seine (21:00 departure · Ref: 338 920 9866 · Seats 20C/20E) to London Victoria (arr 05:25 AM).',
    destIndex: 11,
    tableDayId: 'Day-20'
  },
  '2027-01-04': {
    dateKey: '2027-01-04',
    dayNum: 4,
    month: 'jan',
    dayLabel: 'Day 21',
    dayBadge: 'D21',
    country: 'United Kingdom',
    countryClass: 'country-uk',
    flag: '🇬🇧',
    city: 'London ➔ Southampton',
    title: 'London Victoria Arrival & National Express 032 Return to Southampton',
    summary: 'Arrive London Victoria Coach Station at 05:25 AM on FlixBus N700, English breakfast & relaxed morning around Victoria/Westminster (Left Luggage available), then board confirmed National Express 032 at 13:00 from Victoria Coach Station Departures Hall direct to Southampton Coach Station Harbour Parade (arr 15:55; flights depart LGW on 08 Jan).',
    destIndex: 11,
    tableDayId: 'Day-21'
  }
};

function getCountryBadgeSlug(country) {
  switch (country) {
    case 'Netherlands': return 'nl';
    case 'Germany': return 'de';
    case 'France': return 'fr';
    case 'Switzerland': return 'ch';
    case 'United Kingdom': return 'uk';
    case 'Transit': return 'transit';
    default: return 'route';
  }
}

// Highlight the corresponding calendar cell(s) when destination is focused
function setActiveItineraryStop(index) {
  const matchingDateKeys = Object.keys(tripCalendarData).filter(k => tripCalendarData[k].destIndex === index);
  if (matchingDateKeys.length > 0) {
    document.querySelectorAll('.cal-day-cell').forEach(c => c.classList.remove('is-selected'));
    matchingDateKeys.forEach(k => {
      const cell = document.querySelector(`.cal-day-cell[data-date="${k}"]`);
      if (cell) cell.classList.add('is-selected');
    });

    // Populate drawer with first date of this stop
    const firstKey = matchingDateKeys[0];
    const info = tripCalendarData[firstKey];
    updateCalendarDrawer(info);
  }
}

// Update the Selected Day Drawer
function updateCalendarDrawer(info) {
  const drawer = document.getElementById('calSelectedDrawer');
  const drawerContent = document.getElementById('calDrawerContent');
  if (!drawer || !drawerContent || !info) return;

  const dateParts = info.dateKey.split('-');
  const dateFormatted = `${parseInt(dateParts[2], 10)} ${info.month === 'dec' ? 'Dec 2026' : 'Jan 2027'}`;
  const itinMatch = (typeof itineraryData !== 'undefined' && Array.isArray(itineraryData))
    ? itineraryData.find(d => d.day === info.dayLabel)
    : null;
  const w = itinMatch && itinMatch.weather ? itinMatch.weather : null;
  const calWeatherHtml = w ? `
          <a href="${w.url}" target="_blank" rel="noopener noreferrer" class="cal-drawer-weather weather-tone-${w.tone || 'cloud'}" title="Open live AccuWeather forecast for ${w.city}">
            <span>${w.icon} <strong>${w.high} / ${w.low}</strong> · ${w.cond} (AccuWeather ↗)</span>
          </a>` : '';

  drawerContent.innerHTML = `
    <div class="cal-drawer-inner">
      <div class="cal-drawer-info">
        <div class="cal-drawer-title-row">
          <span class="cal-drawer-tag badge-${getCountryBadgeSlug(info.country)}">${info.flag} ${info.dayLabel} · ${info.country}</span>
          <span class="cal-drawer-title">${dateFormatted}: ${info.city}</span>${calWeatherHtml}
        </div>
        <div class="cal-drawer-desc">
          <strong>${info.title}:</strong> ${info.summary}
        </div>
      </div>
      <div class="cal-drawer-actions">
        <button type="button" class="cal-action-btn btn-primary" id="calBtnFlyMap">
          <span>🗺️ Focus Map on ${info.city.split('➔')[0].trim()}</span>
        </button>
        ${info.tableDayId ? `
        <button type="button" class="cal-action-btn" id="calBtnScrollTable">
          <span>📋 View Schedule in Table</span>
        </button>` : ''}
      </div>
    </div>
  `;

  drawer.classList.add('active');

  const flyBtn = document.getElementById('calBtnFlyMap');
  if (flyBtn) {
    flyBtn.addEventListener('click', () => {
      if (typeof info.destIndex === 'number') {
        focusDestination(info.destIndex, true);
      }
    });
  }

  const scrollBtn = document.getElementById('calBtnScrollTable');
  if (scrollBtn && info.tableDayId) {
    scrollBtn.addEventListener('click', () => {
      scrollToItineraryDay(info.tableDayId);
    });
  }
}

// Switch Active Month on Mobile View
function switchCalendarMonth(targetMonth) {
  const monthTabs = document.querySelectorAll('#calMonthTabs .cal-month-tab');
  const monthDec = document.getElementById('calMonthDec');
  const monthJan = document.getElementById('calMonthJan');

  monthTabs.forEach(t => {
    t.classList.toggle('active', t.getAttribute('data-month') === targetMonth);
  });

  if (targetMonth === 'dec') {
    if (monthDec) monthDec.classList.add('active-tab');
    if (monthJan) monthJan.classList.remove('active-tab');
  } else {
    if (monthDec) monthDec.classList.remove('active-tab');
    if (monthJan) monthJan.classList.add('active-tab');
  }
}

// Select a day in the calendar
function selectCalendarDay(dateKey, shouldScrollTable = false) {
  const info = tripCalendarData[dateKey];
  if (!info) return;

  if (info.month) {
    switchCalendarMonth(info.month);
  }

  document.querySelectorAll('.cal-day-cell').forEach(c => c.classList.remove('is-selected'));
  const activeCells = document.querySelectorAll(`.cal-day-cell[data-date="${dateKey}"]`);
  activeCells.forEach(c => c.classList.add('is-selected'));

  updateCalendarDrawer(info);

  if (typeof info.destIndex === 'number') {
    focusDestination(info.destIndex, true);
  }

  if (shouldScrollTable && info.tableDayId) {
    scrollToItineraryDay(info.tableDayId);
  }
}

// Filter Calendar Days by Country
function filterCalendarByCountry(country) {
  const chips = document.querySelectorAll('#calLegendBar .cal-legend-chip');
  chips.forEach(chip => {
    const chipCountry = chip.getAttribute('data-country');
    chip.classList.toggle('active', chipCountry === country);
  });

  const dayCells = document.querySelectorAll('.cal-day-cell[data-country]');
  if (country === 'all') {
    dayCells.forEach(cell => cell.classList.remove('is-dimmed'));
    return;
  }

  dayCells.forEach(cell => {
    const cellCountry = cell.getAttribute('data-country');
    cell.classList.toggle('is-dimmed', cellCountry !== country);
  });

  // Automatically focus on the first day of that country
  const firstMatchingDate = Object.keys(tripCalendarData).find(key => tripCalendarData[key].country === country);
  if (firstMatchingDate) {
    selectCalendarDay(firstMatchingDate);
  }
}

// Scroll to Itinerary Day in Master Table
function scrollToItineraryDay(dayId) {
  // Reset table filter button to 'all' if the row might be filtered out
  const filterBtns = document.querySelectorAll('.table-filter-btn');
  filterBtns.forEach(btn => {
    if (btn.getAttribute('data-filter') === 'all' && !btn.classList.contains('active')) {
      btn.click();
    }
  });

  const cleanDayStr = dayId.replace('-', ' ').trim().toLowerCase();
  let row = document.getElementById(`tableRow-${dayId}`);
  if (!row) {
    const rows = document.querySelectorAll('.itinerary-table-row');
    row = Array.from(rows).find(r => {
      const badge = r.querySelector('.table-day-badge');
      return badge && badge.textContent.trim().toLowerCase() === cleanDayStr;
    });
  }

  if (row) {
    row.scrollIntoView({ behavior: 'smooth', block: 'center' });
    row.classList.add('table-row-highlight');
    setTimeout(() => {
      row.classList.remove('table-row-highlight');
    }, 2500);
  }
}

// Render Master Trip Calendar (December 2026 & January 2027)
function renderTripCalendar() {
  const decGrid = document.getElementById('calGridDec');
  const janGrid = document.getElementById('calGridJan');
  if (!decGrid || !janGrid) return;

  decGrid.innerHTML = '';
  janGrid.innerHTML = '';

  // 1. Render December 2026 (Sunday to Saturday: 1 Dec is Tuesday -> 2 leading pad days: Nov 29, 30)
  const decPadPre = [29, 30];
  decPadPre.forEach(num => {
    const pad = document.createElement('div');
    pad.className = 'cal-day-cell pad-day';
    pad.innerHTML = `<div class="cal-day-top"><span class="cal-day-num">${num}</span></div>`;
    decGrid.appendChild(pad);
  });

  // 31 days in Dec (1 to 31)
  for (let d = 1; d <= 31; d++) {
    const dateKey = `2026-12-${String(d).padStart(2, '0')}`;
    const cell = document.createElement('div');
    const info = tripCalendarData[dateKey];

    if (info) {
      cell.className = `cal-day-cell ${info.countryClass}`;
      cell.setAttribute('data-date', dateKey);
      cell.setAttribute('data-country', info.country);
      cell.setAttribute('title', `${info.dayLabel}: ${info.city} (${info.country})`);
      cell.innerHTML = `
        <div class="cal-day-top">
          <span class="cal-day-num">${d}</span>
          <span class="cal-day-badge">${info.dayBadge}</span>
        </div>
        <div class="cal-day-body">
          <span class="cal-day-flag">${info.flag}</span>
          <span class="cal-day-city">${info.city}</span>
        </div>
      `;
      cell.addEventListener('click', () => {
        selectCalendarDay(dateKey);
      });
    } else {
      cell.className = 'cal-day-cell non-trip-day';
      cell.setAttribute('title', `${d} Dec 2026`);
      cell.innerHTML = `
        <div class="cal-day-top">
          <span class="cal-day-num">${d}</span>
        </div>
      `;
    }
    decGrid.appendChild(cell);
  }

  // Trailing pad days for Dec (31 Dec is Thu -> Fri 1, Sat 2 to complete 5th week: 35 cells)
  const decPadPost = [1, 2];
  decPadPost.forEach(num => {
    const pad = document.createElement('div');
    pad.className = 'cal-day-cell pad-day';
    pad.innerHTML = `<div class="cal-day-top"><span class="cal-day-num">${num}</span></div>`;
    decGrid.appendChild(pad);
  });

  // 2. Render January 2027 (Sunday to Saturday: 1 Jan is Friday -> 5 leading pad days: Dec 27, 28, 29, 30, 31)
  const janPadDates = [27, 28, 29, 30, 31];
  janPadDates.forEach(num => {
    const pad = document.createElement('div');
    pad.className = 'cal-day-cell pad-day';
    pad.innerHTML = `<div class="cal-day-top"><span class="cal-day-num">${num}</span></div>`;
    janGrid.appendChild(pad);
  });

  // 31 days in Jan (Jan 1 to 31)
  for (let d = 1; d <= 31; d++) {
    const dateKey = `2027-01-${String(d).padStart(2, '0')}`;
    const cell = document.createElement('div');
    const info = tripCalendarData[dateKey];

    if (info) {
      cell.className = `cal-day-cell ${info.countryClass}`;
      cell.setAttribute('data-date', dateKey);
      cell.setAttribute('data-country', info.country);
      cell.setAttribute('title', `${info.dayLabel}: ${info.city} (${info.country})`);
      cell.innerHTML = `
        <div class="cal-day-top">
          <span class="cal-day-num">${d}</span>
          <span class="cal-day-badge">${info.dayBadge}</span>
        </div>
        <div class="cal-day-body">
          <span class="cal-day-flag">${info.flag}</span>
          <span class="cal-day-city">${info.city}</span>
        </div>
      `;
      cell.addEventListener('click', () => {
        selectCalendarDay(dateKey);
      });
    } else {
      cell.className = 'cal-day-cell non-trip-day';
      cell.setAttribute('title', `${d} Jan 2027`);
      cell.innerHTML = `
        <div class="cal-day-top">
          <span class="cal-day-num">${d}</span>
        </div>
      `;
    }
    janGrid.appendChild(cell);
  }

  // Trailing pad days for Jan (31 Jan is Sun -> Mon 1 to Sat 6 Feb to complete 6th week: 42 cells)
  const janPadPost = [1, 2, 3, 4, 5, 6];
  janPadPost.forEach(num => {
    const pad = document.createElement('div');
    pad.className = 'cal-day-cell pad-day';
    pad.innerHTML = `<div class="cal-day-top"><span class="cal-day-num">${num}</span></div>`;
    janGrid.appendChild(pad);
  });

  // 3. Setup Legend Country Filter Chips
  const legendChips = document.querySelectorAll('#calLegendBar .cal-legend-chip');
  legendChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const country = chip.getAttribute('data-country');
      filterCalendarByCountry(country);
    });
  });

  // 4. Setup Mobile Month Tabs Switcher
  const monthTabs = document.querySelectorAll('#calMonthTabs .cal-month-tab');
  const monthDec = document.getElementById('calMonthDec');
  const monthJan = document.getElementById('calMonthJan');

  monthTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetMonth = tab.getAttribute('data-month');
      switchCalendarMonth(targetMonth);
    });
  });

  // Select Day 1 by default to open with useful initial context
  const defaultDate = '2026-12-15';
  const defaultCell = document.querySelector(`.cal-day-cell[data-date="${defaultDate}"]`);
  if (defaultCell) {
    defaultCell.classList.add('is-selected');
    updateCalendarDrawer(tripCalendarData[defaultDate]);
  }

  // Support URL query parameters ?month=dec|jan and ?day=YYYY-MM-DD
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const qMonth = urlParams.get('month');
    const qDay = urlParams.get('day');
    if (qMonth === 'jan') switchCalendarMonth('jan');
    if (qDay && tripCalendarData[qDay]) {
      selectCalendarDay(qDay);
      if (tripCalendarData[qDay].month === 'jan') switchCalendarMonth('jan');
    }
  } catch (e) {
    // ignore
  }
}


// Calculate side-opening offset (left or right of pin) so the map view never moves or rearranges
function getSidePopupOffset(latlng, width = 230, height = 240) {
  if (!map) return [0, -10];
  const containerPoint = map.latLngToContainerPoint(latlng);
  const mapSize = map.getSize();
  const mapWidth = mapSize.x;
  const mapHeight = mapSize.y;

  const isMobile = window.innerWidth <= 768;
  const effectiveW = isMobile ? Math.min(width, 185) : width;
  const effectiveH = isMobile ? Math.min(height, 120) : height;

  const actualWidth = Math.min(effectiveW, mapWidth - 30);
  const spaceOnRight = mapWidth - containerPoint.x;
  const spaceOnLeft = containerPoint.x;

  // Decide whether to open to the right or left of the pin
  let openToLeft = false;
  if (spaceOnRight < actualWidth + 20 && spaceOnLeft > spaceOnRight) {
    openToLeft = true;
  } else if (containerPoint.x > mapWidth * 0.52) {
    openToLeft = true;
  }

  let hOffset = Math.round(actualWidth / 2) + 14;
  let finalH = openToLeft ? -hOffset : hOffset;

  // Ensure horizontal bounds stay inside map padding
  let left = containerPoint.x - Math.round(actualWidth / 2) + finalH;
  let right = left + actualWidth;
  if (right > mapWidth - 10) {
    finalH -= (right - (mapWidth - 10));
  }
  if (left < 10) {
    finalH += (10 - left);
  }

  // Vertical centering and clamp (Leaflet popup has margin-bottom: 20px)
  const margin = 20;
  let vOffset = margin + Math.round(effectiveH / 2);
  let bottom = containerPoint.y + vOffset - margin;
  let top = bottom - effectiveH;

  if (top < 15) {
    vOffset = 15 - containerPoint.y + margin + effectiveH;
  } else if (bottom > mapHeight - 15) {
    vOffset = mapHeight - 15 - containerPoint.y + margin;
  }

  return [Math.round(finalH), Math.round(vOffset)];
}

function initMap() {
  const mapContainer = document.getElementById('leafletMap');
  if (!mapContainer) return;

  if (typeof L === 'undefined') {
    console.warn('Leaflet library (L) not available.');
    return;
  }

  googleLayers = {
    roadmap: L.tileLayer('https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
      subdomains: ['0', '1', '2', '3'],
      attribution: '&copy; Google Maps',
      maxZoom: 20
    }),
    terrain: L.tileLayer('https://mt{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}', {
      subdomains: ['0', '1', '2', '3'],
      attribution: '&copy; Google Maps (Terrain)',
      maxZoom: 20
    }),
    satellite: L.tileLayer('https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
      subdomains: ['0', '1', '2', '3'],
      attribution: '&copy; Google Maps (Satellite & Labels)',
      maxZoom: 20
    })
  };

  map = L.map('leafletMap', {
    scrollWheelZoom: true,
    doubleClickZoom: false,
    tap: false,
    zoomControl: true
  }).setView(DEFAULT_CENTER, DEFAULT_ZOOM);
  window.map = map;

  // Add initial Google Roadmap layer
  if (googleLayers[currentLayer]) {
    googleLayers[currentLayer].addTo(map);
  }

  const latlngs = [];

  // 1. Add Permanent Sight Star Markers for ALL visited places from the 21-day itinerary
  const addedCoords = new Set();
  
  // First add all itinerary locations
  itineraryData.forEach(dayItem => {
    const color = getCountryColor(dayItem.country);
    (dayItem.locations || []).forEach(loc => {
      if (!loc.coords) return;
      const coordKey = `${loc.coords[0].toFixed(4)},${loc.coords[1].toFixed(4)}`;
      if (addedCoords.has(coordKey)) return;
      addedCoords.add(coordKey);

      const starMarker = L.marker(loc.coords, {
        icon: createStarIcon(color),
        zIndexOffset: 650,
        title: loc.name
      }).addTo(map);

      // Tooltip on hover
      starMarker.bindTooltip(`⭐ ${loc.name} (${dayItem.day})`, {
        permanent: false,
        direction: 'top',
        offset: [0, -12],
        className: 'sight-star-tooltip'
      });

      // Rich popup on click with place details & Google reviews link
      const gmapsSightUrl = getLocationMapsUrl(loc, dayItem);
      const cultureBadgeHtml = loc.badge ? `<div style="margin: 4px 0;"><span class="table-pin-culture-badge ${loc.badgeClass || ''}">${loc.badge}</span></div>` : '';
      
      const sightPopupHtml = `
        <div class="sight-star-popup" style="padding: 12px; min-width: 190px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 6px;">
            <span class="sight-star-badge" style="background: ${color}; color: #fff; padding: 2px 7px; border-radius: 4px; font-size: 11px; font-weight: 700;">${dayItem.day} · ${dayItem.city}</span>
          </div>
          <h4 class="sight-star-title" style="margin: 4px 0 2px; font-size: 13.5px; font-weight: 800; color: #0f172a; line-height: 1.3;">${loc.name}</h4>
          ${cultureBadgeHtml}
          <div style="margin-top: 8px; border-top: 1px solid #f1f5f9; padding-top: 6px;">
            <a href="${gmapsSightUrl}" target="_blank" rel="noopener noreferrer" class="btn-popup-gmaps" style="display: inline-block; font-size: 11.5px; font-weight: 700; color: #2563eb; text-decoration: none;">
              ⭐ Google Reviews &amp; Nearby ↗
            </a>
          </div>
        </div>
      `;

      starMarker.bindPopup(sightPopupHtml, {
        maxWidth: 240,
        minWidth: 190,
        className: 'custom-sight-popup'
      });

      sightMarkers.push(starMarker);
    });
  });

  // Also ensure any destination mustVisitSites not in itinerary locations are plotted
  destinationData.forEach(dest => {
    const color = getCountryColor(dest.country);
    dest.mustVisitSites.forEach(site => {
      if (!site.coords) return;
      const coordKey = `${site.coords[0].toFixed(4)},${site.coords[1].toFixed(4)}`;
      if (addedCoords.has(coordKey)) return;
      addedCoords.add(coordKey);

      const starMarker = L.marker(site.coords, {
        icon: createStarIcon(color),
        zIndexOffset: 600,
        title: site.name
      }).addTo(map);

      starMarker.bindTooltip(`⭐ ${site.name}`, {
        permanent: false,
        direction: 'top',
        offset: [0, -12],
        className: 'sight-star-tooltip'
      });

      const gmapsSightQuery = encodeURIComponent(`${site.name}, ${dest.name}`);
      const sightPopupHtml = `
        <div class="sight-star-popup" style="padding: 12px; min-width: 190px;">
          <span class="sight-star-badge" style="background: ${color}; color: #fff; padding: 2px 7px; border-radius: 4px; font-size: 11px; font-weight: 700;">${dest.name}</span>
          <div class="sight-star-type" style="font-size: 11px; color: #64748b; margin-top: 4px;">${site.type}</div>
          <h4 class="sight-star-title" style="margin: 2px 0; font-size: 13.5px; font-weight: 800; color: #0f172a;">${site.name}</h4>
          <p class="sight-star-desc" style="font-size: 12px; color: #475569; margin: 4px 0 8px;">${site.desc}</p>
          <a href="https://www.google.com/maps/search/?api=1&query=${gmapsSightQuery}" target="_blank" rel="noopener noreferrer" class="btn-popup-gmaps" style="font-size: 11.5px; font-weight: 700; color: #2563eb; text-decoration: none;">
            ⭐ Google Reviews &amp; Nearby ↗
          </a>
        </div>
      `;

      starMarker.bindPopup(sightPopupHtml, {
        maxWidth: 240,
        minWidth: 190,
        className: 'custom-sight-popup'
      });

      sightMarkers.push(starMarker);
    });
  });

  // 1b. Add LDS Temple Markers with Custom Golden Spire Icons
  ldsTemplesData.forEach(temple => {
    const templeMarker = L.marker(temple.coords, {
      icon: createTempleIcon(),
      zIndexOffset: 750,
      title: temple.name
    }).addTo(map);

    templeMarker.bindTooltip(`🏛️ ${temple.name}`, {
      permanent: false,
      direction: 'top',
      offset: [0, -14],
      className: 'temple-tooltip'
    });

    const gmapsTempleQuery = encodeURIComponent(`${temple.name}, ${temple.address}`);
    const templePopupHtml = `
      <div class="sight-star-popup lds-temple-popup">
        <button type="button" class="popup-custom-close" aria-label="Close" onclick="if(window.map){window.map.closePopup();}">✕</button>
        <div class="sight-star-thumb-wrap temple-thumb-wrap">
          <img src="${temple.image}" alt="${temple.name}" class="sight-star-thumb" loading="lazy" onerror="this.onerror=null; this.src='public/images/temples/frankfurt-temple.jpg'" />
          <span class="sight-star-badge badge-temple-tag">🏛️ LDS Temple · ${temple.country}</span>
        </div>
        <div class="sight-star-content temple-popup-body">
          <div class="temple-popup-match">✨ ${temple.itineraryMatch}</div>
          <h4 class="sight-star-title">${temple.name}</h4>
          <p class="temple-popup-address">📍 ${temple.address}</p>
          <p class="sight-star-desc">${temple.description}</p>
          <div class="temple-popup-transit">
            <strong>🚆 Transit:</strong> ${temple.transitDirections}
          </div>
          <a href="https://www.google.com/maps/search/?api=1&query=${gmapsTempleQuery}" target="_blank" rel="noopener noreferrer" class="btn-popup-gmaps" style="margin-top: 8px;">
            ⭐ Google Reviews, Photos & Hours ↗
          </a>
        </div>
      </div>
    `;

    templeMarker.bindPopup(templePopupHtml, {
      maxWidth: window.innerWidth <= 768 ? 195 : 270,
      minWidth: window.innerWidth <= 768 ? 180 : 240,
      autoPan: false,
      className: 'custom-sight-popup custom-temple-popup side-popup'
    });

    templeMarker.on('click', () => {
      const popup = templeMarker.getPopup();
      if (popup) {
        const offset = getSidePopupOffset(temple.coords, 250, 300);
        popup.options.offset = L.point(offset);
        popup.options.autoPan = false;
      }
    });

    templeMarkers.push(templeMarker);
  });

  // 2. Add Destination City Markers & Popups
  destinationData.forEach((dest, index) => {
    latlngs.push(dest.coords);

    // Dynamic marker styling
    const color = getCountryColor(dest.country);
    const marker = L.circleMarker(dest.coords, {
      radius: window.innerWidth <= 768 ? 11 : 9, // larger touch target on mobile
      fillColor: color,
      color: '#ffffff',
      weight: 3,
      opacity: 1,
      fillOpacity: 0.95,
      zIndexOffset: 800
    }).addTo(map);

    // Build rich popup HTML with photography, bulleted sights, and an explicit close button
    const sightsListHtml = dest.mustVisitSites.map(s => `
      <div class="popup-site-row">
        <img src="${s.image}" alt="${s.name}" class="popup-site-thumb" loading="lazy" onerror="this.src='public/images/destinations/paris.jpg'" />
        <div class="popup-site-info">
          <strong>${s.name}</strong>
          <span>${s.type}</span>
        </div>
      </div>
    `).join('');

    const popupHtml = `
      <div class="rich-popup-card">
        <button type="button" class="popup-custom-close" aria-label="Close" onclick="if(window.map){window.map.closePopup();}">✕</button>
        <div class="popup-hero-wrap">
          <img src="${dest.heroImage}" alt="${dest.name}" class="popup-hero-img" loading="lazy" onerror="this.src='public/images/destinations/paris.jpg'" />
          <span class="popup-country-tag ${dest.badgeClass}">${dest.country}</span>
        </div>
        <div class="popup-body">
          <div class="popup-dates">${dest.dates} <span class="popup-country-inline">· ${dest.country}</span></div>
          <h3 class="popup-title">${dest.name}</h3>
          
          <div class="popup-sites-title">⭐ Key Sights (starred on map):</div>
          <div class="popup-sites-list">
            ${sightsListHtml}
          </div>
          <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dest.name + ', ' + dest.country)}" target="_blank" rel="noopener noreferrer" class="btn-popup-gmaps" style="margin-top: 6px;">
            <span class="gmaps-desktop-btn">🗺️ Explore ${dest.name} &amp; Reviews on Google Maps ↗</span>
            <span class="gmaps-mobile-btn">🗺️ Google Reviews &amp; Places ↗</span>
          </a>
        </div>
      </div>
    `;

    // When clicking the city dot directly on the map: focus destination and sync calendar WITHOUT opening any popout text box
    marker.on('click', () => {
      focusDestination(index);
    });

    markers.push(marker);
  });

  // Polyline for journey flow
  routeLine = L.polyline(latlngs, {
    color: '#3b82f6',
    weight: 3.5,
    opacity: 0.8,
    dashArray: '7, 9',
    smoothFactor: 1
  }).addTo(map);

  // Double-click or double-tap anywhere on the map to inspect background places
  let lastMapClickTime = 0;
  let lastMapClickLatLng = null;
  let lastPopupTriggerTime = 0;

  function showSelectedLocationPopup(latlng) {
    const now = Date.now();
    if (now - lastPopupTriggerTime < 500) return; // Debounce to prevent duplicate popup
    lastPopupTriggerTime = now;

    const lat = latlng.lat;
    const lng = latlng.lng;
    const gmapsExploreUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    const gmapsNearbyUrl = `https://www.google.com/maps/search/restaurants+attractions/@${lat},${lng},16z`;

    const content = `
      <div class="map-click-explore-card">
        <div class="map-click-head">
          <span class="map-click-pin">📍</span>
          <div>
            <strong>Selected Map Location</strong>
            <div class="map-click-coords">${lat.toFixed(4)}°N, ${lng.toFixed(4)}°E</div>
          </div>
        </div>
        <p class="map-click-note">Background businesses on the map are flat image tiles. Click below to view live Google Maps reviews, photos & nearby places for this spot:</p>
        <div class="map-click-btns">
          <a href="${gmapsExploreUrl}" target="_blank" rel="noopener noreferrer" class="btn-gmaps-primary">
            🗺️ Open Exact Spot in Google Maps ↗
          </a>
          <a href="${gmapsNearbyUrl}" target="_blank" rel="noopener noreferrer" class="btn-gmaps-secondary">
            🍽️ Search Nearby Restaurants & Reviews ↗
          </a>
        </div>
      </div>
    `;

    const offset = getSidePopupOffset(latlng, 260, 240);
    L.popup({
      maxWidth: window.innerWidth <= 768 ? 190 : 260,
      minWidth: window.innerWidth <= 768 ? 175 : 230,
      autoPan: false,
      offset: L.point(offset),
      className: 'custom-click-explore-popup side-popup'
    })
    .setLatLng(latlng)
    .setContent(content)
    .openOn(map);
  }

  // Native desktop double-click
  map.on('dblclick', (e) => {
    showSelectedLocationPopup(e.latlng);
  });

  // Mobile double-tap detection (tap twice within 380ms)
  map.on('click', (e) => {
    const now = Date.now();
    const timeDiff = now - lastMapClickTime;

    if (timeDiff < 380 && lastMapClickLatLng && map.distance(e.latlng, lastMapClickLatLng) < 2000) {
      showSelectedLocationPopup(e.latlng);
      lastMapClickTime = 0;
      lastMapClickLatLng = null;
    } else {
      lastMapClickTime = now;
      lastMapClickLatLng = e.latlng;
    }
  });

  // Safety net: ensure any opened popup never autoPans and stays nicely positioned on the side
  map.on('popupopen', (e) => {
    const popup = e.popup;
    if (!popup) return;
    popup.options.autoPan = false;
    const source = popup._source;
    if (source && source.getLatLng) {
      const isTemple = popup.options.className && popup.options.className.includes('custom-temple-popup');
      const isCity = popup.options.className && popup.options.className.includes('custom-leaflet-popup');
      const w = isTemple ? 250 : (isCity ? 260 : 230);
      const h = isTemple ? 300 : (isCity ? 310 : 240);
      const offset = getSidePopupOffset(source.getLatLng(), w, h);
      popup.options.offset = L.point(offset);
      popup.update();
    }
  });
}

function getCountryColor(country) {
  switch (country) {
    case 'France': return '#3b82f6';
    case 'Switzerland': return '#ef4444';
    case 'Netherlands': return '#f97316';
    case 'Germany': return '#eab308';
    case 'United Kingdom': return '#8b5cf6';
    default: return '#64748b';
  }
}

// Render Destination Cards Grid
function renderDestinationsGrid() {
  const grid = document.getElementById('destinationsGrid');
  if (!grid) return;
  grid.innerHTML = '';

  destinationData.forEach((dest, index) => {
    const card = document.createElement('div');
    card.className = 'dest-gallery-card';
    const heroImg = dest.heroImage || 'public/images/destinations/paris.jpg';
    const countryBadge = dest.badgeClass || 'badge-transit';
    const subTitle = dest.category || '';
    const descText = dest.description || '';

    card.innerHTML = `
      <div class="dest-gallery-img-wrap">
        <img src="${heroImg}" alt="${dest.name}" class="dest-gallery-img" loading="lazy" onerror="this.onerror=null; this.src='public/images/destinations/paris.jpg';">
        <span class="badge-country ${countryBadge}">${dest.country}</span>
      </div>
      <div class="dest-gallery-content">
        <div class="dest-dates">${dest.dates}</div>
        <h3>${dest.name}</h3>
        ${subTitle ? `<p class="dest-sub">${subTitle}</p>` : ''}
        ${descText ? `<p class="dest-desc">${descText}</p>` : ''}
        
        <div class="dest-sights-label">Must-See Sights:</div>
        <div class="dest-sights-chips">
          ${(dest.mustVisitSites || []).map(s => `<span class="site-chip" title="${s.desc}">${s.name}</span>`).join('')}
        </div>
        
        <div class="dest-gallery-actions" style="display: flex; flex-direction: column; gap: 6px;">
          <button class="btn btn-sm-map" data-index="${index}">
            📍 Locate on Map & View Sights
          </button>
          <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dest.name + ', ' + dest.country)}" target="_blank" rel="noopener noreferrer" class="btn-card-gmaps" style="margin-top: 0;" title="Check Google reviews & explore on Google Maps">
            ⭐ Google Reviews & Places ↗
          </a>
        </div>
      </div>
    `;

    card.querySelector('.btn-sm-map').addEventListener('click', () => {
      const mapElem = document.getElementById('interactiveMap');
      if (mapElem) {
        mapElem.scrollIntoView({ behavior: 'smooth' });
      }
      focusDestination(index);
    });

    grid.appendChild(card);
  });
}

// Focus map on a specific temple
function focusTemple(templeId) {
  const templeIndex = ldsTemplesData.findIndex(t => t.id === templeId);
  if (templeIndex === -1 || !map) return;
  const temple = ldsTemplesData[templeIndex];

  // If temples are currently hidden, turn them back on
  if (!templesVisible) {
    toggleTemplesLayer(true);
  }

  isProgrammaticZoom = true;
  map.flyTo(temple.coords, DETAIL_ZOOM + 1, {
    duration: 1.1,
    easeLinearity: 0.25
  });

  setTimeout(() => {
    if (templeMarkers[templeIndex]) {
      const marker = templeMarkers[templeIndex];
      const popup = marker.getPopup();
      if (popup) {
        const offset = getSidePopupOffset(temple.coords, 250, 300);
        popup.options.offset = L.point(offset);
        popup.options.autoPan = false;
      }
      marker.openPopup();
    }
    isProgrammaticZoom = false;
  }, 900);
}

// Toggle temple markers on/off
function toggleTemplesLayer(forceState) {
  templesVisible = (typeof forceState === 'boolean') ? forceState : !templesVisible;
  templeMarkers.forEach(m => {
    if (templesVisible) {
      if (!map.hasLayer(m)) m.addTo(map);
    } else {
      if (map.hasLayer(m)) map.removeLayer(m);
    }
  });

  const btn = document.getElementById('templeToggleBtn');
  if (btn) {
    btn.classList.toggle('active', templesVisible);
  }
}

// Render LDS Temples Grid Showcase
function renderTemplesGrid() {
  const grid = document.getElementById('templesGrid');
  if (!grid) return;
  grid.innerHTML = '';

  ldsTemplesData.forEach(temple => {
    const card = document.createElement('div');
    card.className = 'temple-card';
    card.innerHTML = `
      <div class="temple-img-wrap">
        <img src="${temple.image}" alt="${temple.name}" class="temple-img" loading="lazy" onerror="this.onerror=null; this.src='public/images/temples/frankfurt-temple.jpg'">
        <span class="temple-badge-tag">🏛️ LDS Temple</span>
        <span class="temple-badge-country">${temple.country}</span>
      </div>
      <div class="temple-card-body">
        <div class="temple-match-banner">
          <span class="temple-match-icon">📍</span>
          <span><b>Nearest Stop:</b> ${temple.itineraryMatch}</span>
        </div>
        <h3 class="temple-title">${temple.name}</h3>
        <div class="temple-native-name">${temple.nativeName} · Dedicated ${temple.dedicated}</div>
        <div class="temple-address">📌 ${temple.address}</div>
        <div class="temple-dist-pill">⏱️ ${temple.distanceFromStop}</div>
        <p class="temple-desc">${temple.description}</p>
        
        <div class="temple-transit-box">
          <strong>🚆 Public Transit Access:</strong>
          <p>${temple.transitDirections}</p>
        </div>

        <button type="button" class="btn btn-temple-map" data-temple-id="${temple.id}">
          📍 Locate on Map & View Surroundings
        </button>
      </div>
    `;

    card.querySelector('.btn-temple-map').addEventListener('click', () => {
      const mapElem = document.getElementById('interactiveMap');
      if (mapElem) {
        mapElem.scrollIntoView({ behavior: 'smooth' });
      }
      focusTemple(temple.id);
    });

    grid.appendChild(card);
  });
}

// 21-Day Itinerary Data
const itineraryData = [
  {
    "day": "Day 1",
    "date": "15 Dec 2026 (Tue)",
    "city": "Southampton ➔ London ➔ Amsterdam",
    "country": "Transit",
    "weather": {
      "icon": "🌥️",
      "high": "8°",
      "low": "3°C",
      "cond": "Cloudy & cool evening",
      "note": "13:45 Soton coach · damp 22:00 boarding",
      "tone": "cloud",
      "city": "London",
      "url": "https://www.accuweather.com/en/gb/london/ec4a-2/december-weather/328328"
    },
    "badgeClass": "badge-transit",
    "cardHighlight": "highlight-transit",
    "title": "National Express 032 to London Victoria & FlixBus N824 Overnight (Confirmed)",
    "locations": [
      {
        "name": "Southampton Coach Station (Harbour Parade, SO15 1BA)",
        "coords": [
          50.9060,
          -1.4089
        ]
      },
      {
        "name": "London Victoria Coach Station (164 Buckingham Palace Rd)",
        "coords": [
          51.4925,
          -0.1481
        ]
      },
      {
        "name": "FlixBus Route N824 (Eurotunnel / Dover)",
        "coords": [
          51.1279,
          1.3134
        ]
      }
    ],
    "activities": [
      "• Arrive at <u>Southampton Coach Station (Harbour Parade)</u> by 13:35 (10+ min early) for <u>National Express Service 032</u> (Trip ALHD · Ticket: QTZBK0EX · 2x Adult Standard Fare, Lead: Avery Belleza).",
      "• Depart 13:45 ➔ Arrive <u>London Victoria Coach Station (Arrivals Hall)</u> at 16:50 (3h 05m direct; 5h 10m layover before Amsterdam sleeper).",
      "• Optional: Drop suitcases at <u>Victoria Coach Station Left Luggage</u> (open until 22:00) for a warm dinner nearby at <u>Eccleston Yards</u> or <u>Victoria Station</u> (5–7 min flat walk), then cross to Departures Hall by 20:45–21:00.",
      "• Board <u>FlixBus Route N824</u> departing at 22:00 (10:00 PM; Seats 11C & 11D · Booking Ref: 338 890 0447) via <u>Dover Port</u> and <u>Eurotunnel</u> overnight into the Netherlands."
    ],
    "stayTitle": "Transit: FlixBus Route N824 Sleeper (Confirmed)",
    "stayDesc": "National Express 032 (Southampton 13:45 ➔ Victoria 16:50 · Ref: QTZBK0EX) + FlixBus N824 (Victoria 22:00 ➔ Amsterdam 10:25+1d · Seats 11C & 11D · Ref: 338 890 0447)",
    "transitInfo": "🚌 National Express 032 (13:45–16:50 · Prepaid) + 🚌 FlixBus N824 (22:00–10:25+1d · AUD $135.96 Paid)",
    "walkInfo": "~1.2 km · Light (Same-station Arrivals-to-Departures transfer at Victoria + dinner nearby)",
    "keyTip": "Luggage overlap rule: National Express allows 1x 20 kg suitcase (75x50x32 cm) + 1 carry-on (45x35x20 cm); FlixBus allows 20 kg (80x50x30 cm). Pack within 75x50x30 cm & 20 kg so both coaches accept it smoothly. No hot food or alcohol on National Express; track live 2 hrs prior via Coach Tracker. Keep passports ready for French border police (PAF) at Dover/Eurotunnel.",
    "costs": {
      "sightseeing": "Free ($0 AUD)",
      "transit": "National Express 032 (Prepaid) + FlixBus N824 AUD $135.96 (Prepaid)",
      "stay": "Included on Sleeper Coach",
      "transitPay": {
        "mode": "tap",
        "badge": "✅ Both Coaches Prepaid (Zero Extra Rail)",
        "apps": "National Express App (Coach Tracker) + FlixBus App + TfL Go",
        "note": "Both Southampton ➔ London (National Express 032, Ref QTZBK0EX) and London ➔ Amsterdam (FlixBus N824) are prepaid (show offline QR tickets). Zero Tube required between coaches; if you ride London TfL bus/Tube during the evening layover, tap Apple Pay or contactless card directly (1 separate card/device per person)."
      },
      "totalHighlight": "Free Sightseeing ($0 AUD)"
    }
  },
  {
    "day": "Day 2",
    "date": "16 Dec 2026 (Wed)",
    "city": "Amsterdam",
    "country": "Netherlands",
    "weather": {
      "icon": "🌧️",
      "high": "12°",
      "low": "8°C",
      "cond": "Occasional showers / rain",
      "note": "Waterproof jacket & umbrella",
      "tone": "rain",
      "city": "Amsterdam",
      "url": "https://www.accuweather.com/en/nl/amsterdam/249758/december-weather/249758"
    },
    "badgeClass": "badge-nl",
    "cardHighlight": "highlight-nl",
    "title": "Canal Ring & Amsterdam Light Festival",
    "locations": [
      {
        "name": "Amsterdam Central Station (De Ruijterkade 153)",
        "coords": [
          52.3791,
          4.9003
        ]
      },
      {
        "name": "Amsterdam Hostel Leidseplein (Korte Leidsedwarsstraat 79)",
        "coords": [
          52.3638,
          4.8833
        ]
      },
      {
        "name": "Herengracht",
        "coords": [
          52.37219,
          4.88725
        ]
      },
      {
        "name": "Dam",
        "coords": [
          52.37307,
          4.89265
        ]
      },
      {
        "name": "Royal Palace Amsterdam",
        "coords": [
          52.37318,
          4.89138
        ]
      },
      {
        "name": "Begijnhof",
        "coords": [
          52.36963,
          4.89018
        ]
      },
      {
        "name": "Leidseplein",
        "coords": [
          52.36377,
          4.88225
        ]
      }
    ],
    "activities": [
      "• <u>Amsterdam Centraal</u> (waterfront drop-off <u>De Ruijterkade 153</u>) at 10:25 AM.",
      "• <u>Amsterdam Hostel Leidseplein</u> via <u>GVB Tram Line 2/12</u> at 11:30 AM (early luggage drop; return at 14:00 PM for room check-in & post-sleeper foot rest).",
      "• Ride <u>GVB Tram Line 2/12</u> north to <u>Dam Square</u> (15:15 PM), then walk one-way south past <u>Royal Palace (Koninklijk Paleis)</u> exterior & <u>Nieuwe Kerk</u>.",
      "• <u>Kalverstraat</u> & arched wooden gateway at <u>Spui</u> into quiet <u>Begijnhof</u> courtyard & <u>English Reformed Church</u>.",
      "• Flat stroll along UNESCO <u>Herengracht</u> ('Gentlemen's Canal') & <u>Leidsestraat</u> back to <u>Leidseplein</u> for <u>Amsterdam Light Festival</u>."
    ],
    "stayTitle": "Amsterdam Hostel Leidseplein (Confirmed: 5969.499.141)",
    "stayDesc": "Korte Leidsedwarsstraat 79, Amsterdam · Check-in 14:00 / Early luggage drop 11:30 AM · Night 1 of 3",
    "transitInfo": "🚇 GVB Tram Line 2/12 (€3.40 / ride · take tram north to Dam Square & walk one-way back)",
    "walkInfo": "~4.5 km · Easy-Moderate (Tram 2/12 north, flat one-way walk south + 14:00 rest)",
    "keyTip": "Pay tourist taxes at front desk (€137.69 total for 3 nights for 2). Keep valuables in hostel lockers.",
    "costs": {
      "sightseeing": "Free ($0 AUD)",
      "transit": "€6.80 (2 × GVB Tram rides)",
      "stay": "€45.90 / night (€137.69 total 3N)",
      "transitPay": {
        "mode": "tap",
        "badge": "✅ Direct Tap (OVpay)",
        "apps": "9292 + GVB App (Google Maps for walks)",
        "note": "Tap Apple Pay or contactless card IN & OUT on GVB Tram 2/12 readers. Use the exact same device/card for both taps (1 separate card/device per person; GVB auto-caps at €10.50/day)."
      },
      "totalHighlight": "Free Sightseeing ($0 AUD)"
    }
  },
  {
    "day": "Day 3",
    "date": "17 Dec 2026 (Thu)",
    "city": "Amsterdam & Zaandam",
    "country": "Netherlands",
    "weather": {
      "icon": "☁️",
      "high": "10°",
      "low": "6°C",
      "cond": "Mostly cloudy, breezy",
      "note": "Windy by Zaanse Schans windmills",
      "tone": "cloud",
      "city": "Amsterdam",
      "url": "https://www.accuweather.com/en/nl/amsterdam/249758/december-weather/249758"
    },
    "badgeClass": "badge-nl",
    "cardHighlight": "highlight-nl",
    "title": "Zaanse Schans Windmills, De Gooyer, Museumplein Grounds & Vondelpark",
    "locations": [
      {
        "name": "Zaanse Schans (Zaandam)",
        "coords": [
          52.47402,
          4.82273
        ]
      },
      {
        "name": "De Gooyer Windmill & Brouwerij 't IJ",
        "coords": [
          52.36681,
          4.92619
        ]
      },
      {
        "name": "Museumplein",
        "coords": [
          52.35726,
          4.88233
        ]
      },
      {
        "name": "Rijksmuseum (Exterior Architecture & Gardens)",
        "coords": [
          52.36,
          4.88522
        ]
      },
      {
        "name": "Van Gogh Museum (Exterior & Museumplein Grounds)",
        "coords": [
          52.35808,
          4.88121
        ]
      },
      {
        "name": "Vondelpark Pavilion & Entrance",
        "coords": [
          52.3585,
          4.8735
        ]
      },
      {
        "name": "Jordaan",
        "coords": [
          52.37325,
          4.88024
        ]
      }
    ],
    "activities": [
      "• <u>NS Sprinter Train</u> from <u>Amsterdam Centraal</u> (08:15 AM) to <u>Zaandijk Zaanse Schans</u> (17 min, €3.60).",
      "• <u>Zaanse Schans</u> historic windmills, clog workshop & <u>Catharina Hoeve cheese farm</u> (08:50 AM – 11:00 AM; flat 1.1 km approach over <u>Julianabrug</u>).",
      "• Return Sprinter to <u>Amsterdam Centraal</u> + <u>GVB Bus 22 / Tram 14</u> to <u>De Gooyer Windmill</u> & <u>Brouwerij 't IJ</u> (11:45 AM daylight stop).",
      "• <u>GVB Tram 7</u> to <u>Rijksmuseum</u> (12:30 PM); neo-Renaissance facade, Cuypers passage & garden grounds, then adjacent <u>Museumplein</u> & <u>Van Gogh Museum</u> exterior pavilion (14:00 PM).",
      "• <u>Vondelpark Pavilion & Entrance</u> (15:00 PM in full daylight, well before 16:28 winter sunset; avoids hiking deep into winter-bare Rosarium).",
      "• Hop on <u>GVB Tram 7/19</u> (8 min, covered by GVB 24h Pass) straight to <u>Jordaan</u> (16:00 PM) for relaxed twilight canal lanes, cutting 2.7 km of pavement walking."
    ],
    "stayTitle": "Amsterdam Hostel Leidseplein (Night 2 of 3)",
    "stayDesc": "Korte Leidsedwarsstraat 79, Amsterdam (Hostel base near Leidseplein)",
    "transitInfo": "🚆 NS Train to Zaandijk (€7.20 return) + 🚇 GVB 24h Day Pass (Tram 14/7/19)",
    "walkInfo": "~7.2 km · Moderate (Zaanse Schans flat + Tram 14/7/19 hops; cut from ~13.6 km)",
    "keyTip": "Visiting De Gooyer clockwise and riding GVB Tram 7/19 from Vondelpark to Jordaan cuts nearly 6.4 km of winter walking. Visit Vondelpark Pavilion by 15:00 PM before the 16:28 sunset.",
    "costs": {
      "sightseeing": "Free ($0 AUD · Exterior walks & park grounds)",
      "transit": "€7.20 (NS Return) + €9.50–€10.50 (GVB Cap / 24h)",
      "stay": "€45.90 / night (Night 2 of 3)",
      "transitPay": {
        "mode": "tap",
        "badge": "✅ Direct Tap (OVpay)",
        "apps": "9292 + NS App (live Sprinter tracks)",
        "note": "Tap Apple Pay or card IN & OUT at NS train gates (Centraal & Zaandijk) and on all GVB trams/buses. GVB auto-caps at €10.50/day (or buy a GVB 24h ticket in the GVB app with Apple Pay)."
      },
      "totalHighlight": "Free Sightseeing ($0 AUD)"
    }
  },
  {
    "day": "Day 4",
    "date": "18 Dec 2026 (Fri)",
    "city": "The Hague & Amsterdam",
    "country": "Netherlands",
    "weather": {
      "icon": "🌦️",
      "high": "9°",
      "low": "5°C",
      "cond": "Overcast, light PM rain",
      "note": "North Sea breeze · pack rain shell",
      "tone": "rain",
      "city": "The Hague / AMS",
      "url": "https://www.accuweather.com/en/nl/amsterdam/249758/december-weather/249758"
    },
    "badgeClass": "badge-nl",
    "cardHighlight": "highlight-nl",
    "title": "Sacred Temple Worship, Peace Palace & Street Markets",
    "locations": [
      {
        "name": "The Hague Netherlands Temple (Osylaan 2, Zoetermeer)",
        "badge": "✨ Sacred LDS Temple Appointment",
        "badgeClass": "badge-temple",
        "coords": [
          52.0543,
          4.4984
        ]
      },
      {
        "name": "Peace Palace (Vredespaleis, The Hague)",
        "coords": [
          52.08694,
          4.29547
        ]
      },
      {
        "name": "International Criminal Court (ICC, The Hague)",
        "coords": [
          52.1056,
          4.31774
        ]
      },
      {
        "name": "Albert Cuyp Markt (Amsterdam)",
        "coords": [
          52.35531,
          4.89155
        ]
      },
      {
        "name": "Anne Frank House (Amsterdam)",
        "coords": [
          52.37522,
          4.88398
        ]
      }
    ],
    "activities": [
      "• Depart <u>Amsterdam Hostel Leidseplein</u> at 07:30 AM via <u>GVB Tram 5</u> south to <u>Amsterdam Zuid</u> (12 min), direct <u>NS Intercity</u> to <u>Den Haag Laan van NOI</u> (35 min), then <u>RandstadRail 4/3</u> to <u>Zoetermeer, Palenstein</u> (18 min + 8-min flat walk).",
      "• <u>The Hague Netherlands Temple</u> arrival by 09:10 AM; Sacred Endowment Session (09:30 AM – 11:30 AM).",
      "• <u>RandstadRail 4/3</u> + <u>HTM Tram Line 1</u> to <u>Binnenhof</u>, <u>Mauritshuis</u> & <u>Peace Palace (Vredespaleis)</u> exterior.",
      "• Hop on <u>HTM Bus 20/28</u> (10 min; replaces 3.3 km walk) to the <u>International Criminal Court (ICC)</u> judicial campus, then <u>HTM Bus 20</u> back to <u>Den Haag Centraal</u>.",
      "• <u>NS Intercity</u> to <u>Amsterdam Zuid</u> + <u>Metro Line 52</u> to <u>De Pijp</u> for <u>Albert Cuyp Markt</u>.",
      "• <u>Metro Line 52</u> (to <u>Rokin</u>) + <u>GVB Tram 13/17</u> (replaces 3.0 km cross-town walk) to <u>Anne Frank House</u> exterior along <u>Prinsengracht</u> & <u>Westerkerk</u> docks."
    ],
    "stayTitle": "Amsterdam Hostel Leidseplein (Night 3 of 3)",
    "stayDesc": "Korte Leidsedwarsstraat 79, Amsterdam (Final night in Netherlands)",
    "transitInfo": "🚊 GVB Tram 5 + 🚆 NS Intercity (Zuid ➔ Laan van NOI) + 🚋 RandstadRail 4/3 (Palenstein) + HTM Bus 20/28 & Metro 52 (OVpay ~€18.50)",
    "walkInfo": "~5.5 km · Moderate (HTM Bus 20/28 & Metro 52 + Tram 13/17 bridge two 3+ km gaps)",
    "keyTip": "Use the 9292 app (full door-to-door route) + NS app (live train platforms) and Google Maps for the 8-min walk from Palenstein to Osylaan 2. Both RandstadRail 4 (faster) and 3 serve Palenstein (Line 4 skips Dorp). Arrive by 09:10 AM; pack Temple recommend & white attire in daypack.",
    "costs": {
      "sightseeing": "Temple, Peace Palace, ICC: Free ($0 AUD)",
      "transit": "€18.50 (NS + HTM Bus/Tram + Metro OVpay)",
      "stay": "€45.90 / night (Night 3 of 3)",
      "transitPay": {
        "mode": "tap",
        "badge": "✅ Direct Tap Nationwide (OVpay)",
        "apps": "9292 + NS App (Google Maps for 8m Palenstein walk)",
        "note": "Tap Apple Pay or card IN & OUT separately on each operator: GVB Tram 5 ➔ NS gates (Zuid to Laan van NOI) ➔ HTM RandstadRail 4/3 (Palenstein), HTM Bus 20/28, Metro 52 & GVB trams (1 separate card/device per person)."
      },
      "totalHighlight": "Free Sightseeing ($0 AUD)"
    }
  },
  {
    "day": "Day 5",
    "date": "19 Dec 2026 (Sat)",
    "city": "Amsterdam ➔ Düsseldorf ➔ Cologne",
    "country": "Germany",
    "weather": {
      "icon": "🌧️",
      "high": "10°",
      "low": "4°C",
      "cond": "Cloudy with light rain",
      "note": "07:45 coach · rain shell for markets",
      "tone": "rain",
      "city": "Düsseldorf",
      "url": "https://www.accuweather.com/en/de/dusseldorf/162483/december-weather/162483"
    },
    "badgeClass": "badge-de",
    "cardHighlight": "highlight-de",
    "title": "FlixBus 011 to Düsseldorf, Benrath Palace, Altstadt Markets & Little Tokyo ➔ Cologne",
    "locations": [
      {
        "name": "Amsterdam Hostel Leidseplein",
        "coords": [
          52.3638,
          4.8833
        ]
      },
      {
        "name": "Amsterdam Sloterdijk (FlixBus 011 · Zone 1)",
        "coords": [
          52.3889,
          4.8378
        ]
      },
      {
        "name": "Düsseldorf Central Bus Station (Worringer Str. 140) & Hbf Lockers",
        "coords": [
          51.2229,
          6.7945
        ]
      },
      {
        "name": "Schlosspark Benrath",
        "coords": [
          51.1581,
          6.86687
        ]
      },
      {
        "name": "Classic Remise Düsseldorf (Optional)",
        "coords": [
          51.19503,
          6.82381
        ]
      },
      {
        "name": "Rheinuferpromenade & Altstadt Markets",
        "coords": [
          51.22849,
          6.77056
        ]
      },
      {
        "name": "Little Tokyo Düsseldorf (Immermannstraße)",
        "coords": [
          51.22374,
          6.78803
        ]
      },
      {
        "name": "DB Regional Express (Düsseldorf Hbf ➔ Köln Hbf)",
        "coords": [
          51.2198,
          6.7944
        ]
      },
      {
        "name": "Room in Cologne (Brucknerstraße 3, Lindenthal)",
        "coords": [
          50.9348,
          6.9205
        ]
      }
    ],
    "activities": [
      "• Check out of <u>Amsterdam Hostel Leidseplein</u> by 06:55 AM; ride direct <u>GVB Tram 19</u> (~20 min, tap OVpay) to <u>Amsterdam Sloterdijk</u> and follow \"Hatostraat\" signs to <u>Platform Zone 1 (Piarcoplein)</u> by 07:30 AM.",
      "• Board confirmed <u>FlixBus Route 011</u> (07:45 AM – 10:55 AM · 3h 10m · Booking Ref: <b>340 359 5705</b> · Seats <b>11A &amp; 11B</b> · AUD $82.96 Paid) direct to <u>Düsseldorf Central Bus Station (Worringer Straße 140, Platform 1–8)</u>.",
      "• Flat 6-min walk (550m) to <u>Düsseldorf Hbf</u> to store suitcases in <u>DB station luggage lockers</u> (~€4–6/locker), focusing today on Düsseldorf while you're already here and eliminating a round-trip train tomorrow!",
      "• Hop on direct <u>DB RE 1 / RE 5</u> or <u>S-Bahn S6</u> from <u>Düsseldorf Hbf</u> (10–14 min) to <u>Düsseldorf-Benrath</u> for <u>Schlosspark Benrath</u> pink baroque palace &amp; mirror pond (11:45 AM; flat 200m walk in peak daylight).",
      "• Optional stop via <u>S-Bahn S6</u> (10 min): <u>Classic Remise Düsseldorf</u> historic locomotive roundhouse &amp; vintage cars (13:45 PM; skip if feet prefer extra rest).",
      "• <u>S-Bahn / U-Bahn</u> into central Düsseldorf for <u>Königsallee</u> canal &amp; <u>Rheinuferpromenade</u> / <u>7 Themed Altstadt Christmas Markets</u> at twilight (15:30 PM).",
      "• Ride <u>U-Bahn U78/U79</u> (2 stops from <u>Heinrich-Heine-Allee</u> to <u>Oststraße</u>) straight to <u>Little Tokyo Düsseldorf</u> along <u>Immermannstraße</u> for authentic ramen (17:45 PM), then 5-min walk to <u>Düsseldorf Hbf</u> to collect bags.",
      "• Board direct <u>DB Regional Express (RE 1 / RE 5)</u> from <u>Düsseldorf Hbf</u> (~19:15 PM, 30–35 min) to <u>Köln Hbf</u>, then <u>KVB Stadtbahn 1/7</u> to <u>Room in Cologne</u> (<u>Brucknerstraße 3</u>, Lindenthal) for evening check-in (notify host Ina ahead)."
    ],
    "stayTitle": "Airbnb: Room in Cologne (Hosted by Ina)",
    "stayDesc": "Brucknerstraße 3, 50931 Cologne (Lindenthal) · Evening check-in (from 13:00; notify host Ina) · Night 1 of 2",
    "transitInfo": "🚌 FlixBus 011 (07:45–10:55 · Ref 340 359 5705 · Paid) + 🚆 Düsseldorf S6/U78 + 🚆 DB RE 1/5 (Düsseldorf ➔ Köln) + 🚋 KVB 1/7",
    "walkInfo": "~5.8 km · Moderate (Zero backtracking! Drop bags at Düsseldorf Hbf lockers + U78/U79 to Little Tokyo)",
    "keyTip": "Follow \"Hatostraat\" signs to Sloterdijk Zone 1 by 07:30. Exploring Düsseldorf immediately upon arrival saves a full ~€30 Cologne ⇄ Düsseldorf rail round-trip tomorrow! Store bags in Düsseldorf Hbf lockers (~€4–6, card/coins) and message host Ina to confirm evening check-in at Brucknerstraße 3.",
    "costs": {
      "sightseeing": "Schlosspark Benrath, Classic Remise, Altstadt Markets, Little Tokyo: Free ($0 AUD)",
      "transit": "AUD $82.96 (FlixBus 011 Paid) + €3.40 (GVB Tram 19) + ~€15–18 (VRR + RE 1/5 to Köln) + ~€4–6 (Locker)",
      "stay": "€85.00 / night (€170.00 total 2N)",
      "transitPay": {
        "mode": "hybrid",
        "badge": "🔀 OVpay Tap (NL) + App/Machine (DE)",
        "apps": "FlixBus App + 9292 (Tram 19) + DB Navigator · Opt: eezy.nrw",
        "note": "Tap Apple Pay/card (OVpay) on GVB Tram 19 to Sloterdijk. FlixBus 011 is prepaid (show QR). In Germany, there are NO tap-in gates: buy Düsseldorf S6/U78 + RE 1/5 (Düsseldorf ➔ Köln) tickets BEFORE boarding in DB Navigator (Apple Pay), station machines, or eezy.nrw."
      },
      "totalHighlight": "Free Sightseeing ($0 AUD)"
    }
  },
  {
    "day": "Day 6",
    "date": "20 Dec 2026 (Sun)",
    "city": "Cologne (Full City Day)",
    "country": "Germany",
    "weather": {
      "icon": "🌥️",
      "high": "8°",
      "low": "4°C",
      "cond": "Mostly cloudy, stray shower",
      "note": "Warm inside Flora & Kölner Dom",
      "tone": "cloud",
      "city": "Cologne",
      "url": "https://www.accuweather.com/en/de/cologne/168538/december-weather/168538"
    },
    "badgeClass": "badge-de",
    "cardHighlight": "highlight-de",
    "title": "Sunday Worship, Flora Tropical Glasshouses, Kölner Dom & Rhine Christmas Markets",
    "locations": [
      {
        "name": "Sunday Worship (Cologne)",
        "coords": [
          50.938,
          6.955
        ]
      },
      {
        "name": "Flora und Botanischer Garten Köln",
        "coords": [
          50.95915,
          6.97235
        ]
      },
      {
        "name": "Cologne Cathedral (Kölner Dom)",
        "coords": [
          50.94128,
          6.95828
        ]
      },
      {
        "name": "Museum Ludwig",
        "coords": [
          50.94085,
          6.96023
        ]
      },
      {
        "name": "Hohenzollern Bridge",
        "coords": [
          50.94144,
          6.96578
        ]
      },
      {
        "name": "Cologne Triangle (KölnTriangle)",
        "coords": [
          50.94041,
          6.97181
        ]
      },
      {
        "name": "Rheinauhafen Waterfront Promenade",
        "coords": [
          50.93189,
          6.9644
        ]
      },
      {
        "name": "Old Town Cologne 1922 e.V.",
        "coords": [
          50.93829,
          6.96053
        ]
      }
    ],
    "activities": [
      "• Morning church worship services in central <u>Cologne</u> (09:30 AM).",
      "• <u>KVB Stadtbahn 18</u> to <u>Flora und Botanischer Garten Köln</u> year-round heated tropical glasshouses &amp; camellia house (10:45 AM; free), followed by relaxed lunch near central Cologne.",
      "• <u>Cologne Cathedral (Kölner Dom)</u> (13:30 PM · Sunday tourist hours 13:30–16:30, last entry 16:15 · Request shifting Ref <b>DZBKKWSTJ2CR</b> via <b>tickets@koelner-dom.de</b> or Mon 21 Dec AM backup 10:00–17:45): Gothic vaults &amp; Shrine of the Three Kings.",
      "• Adjacent <u>Museum Ludwig</u> exterior &amp; flat walk across <u>Hohenzollern Bridge</u> love locks (0.8 km) to <u>Cologne Triangle (KölnTriangle)</u> 103m sunset deck.",
      "• Ride <u>KVB Tram 1/7/9</u> (1 stop from <u>Bf Deutz/Messe</u> to <u>Heumarkt</u>; saves 2.0 km Rhine return walk) to <u>Rheinauhafen Waterfront Promenade</u> &amp; <u>Chocolate Museum peninsula</u> exterior.",
      "• Short stroll (400m) to <u>Old Town Cologne (Altstadt)</u> &amp; <u>Heinzels Wintermärchen Christmas Market</u> at <u>Alter Markt</u>, then <u>KVB Stadtbahn 1/7</u> back to <u>Room in Cologne</u> (Night 2 of 2)."
    ],
    "stayTitle": "Airbnb: Room in Cologne (Hosted by Ina)",
    "stayDesc": "Brucknerstraße 3, 50931 Cologne (Lindenthal) · Night 2 of 2",
    "transitInfo": "🚋 Cologne KVB 24h Ticket (€9.00 · Stadtbahn Lines 1, 7, 9 & 18 — zero inter-city rail today!)",
    "walkInfo": "~5.5 km · Moderate (100% Cologne local day; KVB Tram 1/7/9 Rhine return saves 2.0 km after KölnTriangle)",
    "keyTip": "Sunday tourist entry at Cologne Cathedral is 13:30–16:30 (last entry 16:15) after morning masses—email tickets@koelner-dom.de to ask about shifting Ref DZBKKWSTJ2CR (or buy €12 Sunday/Monday entry; Mon 21 Dec 10:00–17:45 before 13:00 checkout is also open). Skip the 533 spire stairs since KölnTriangle has a fast elevator to 103m.",
    "costs": {
      "sightseeing": "Cologne Cathedral: €12.00 (Ref DZBKKWSTJ2CR — request shift to 20 Dec) · KölnTriangle: €5.00 · Flora & Rheinauhafen: Free",
      "transit": "€9.00 (Cologne KVB 24h Ticket — saves €15+ regional rail!)",
      "stay": "€85.00 / night (Night 2 of 2)",
      "transitPay": {
        "mode": "app",
        "badge": "📱 No Gate Tap · App / Machine",
        "apps": "DB Navigator (KVB tickets) + KVB App",
        "note": "100% local Cologne transit today (zero regional train to Düsseldorf needed!). Cologne KVB trams have NO tap-in card gates (proof-of-payment): buy a KVB/VRS 24h ticket (€9.00) BEFORE boarding via DB Navigator or KVB app (Apple Pay) or station machines."
      },
      "totalHighlight": "Paid Sightseeing: ~A$29 AUD (€17 · Cathedral €12 + Triangle €5)"
    }
  },
  {
    "day": "Day 7",
    "date": "21 Dec 2026 (Mon)",
    "city": "Cologne ➔ Frankfurt",
    "country": "Germany",
    "weather": {
      "icon": "🌧️",
      "high": "7°",
      "low": "3°C",
      "cond": "Periods of rain, overcast",
      "note": "16:15 CGN coach · umbrella for market",
      "tone": "rain",
      "city": "Frankfurt",
      "url": "https://www.accuweather.com/en/de/frankfurt-am-main/184852/december-weather/184852"
    },
    "badgeClass": "badge-de",
    "cardHighlight": "highlight-de",
    "title": "Relaxed Cologne Morning, FlixBus X68 to Frankfurt & Evening Römerberg Market",
    "locations": [
      {
        "name": "Room in Cologne (Brucknerstraße 3, Lindenthal)",
        "coords": [
          50.9348,
          6.9205
        ]
      },
      {
        "name": "Cologne Airport CGN (Terminal 2 · FlixBus X68)",
        "coords": [
          50.8784,
          7.1222
        ]
      },
      {
        "name": "Frankfurt Central Station (FlixBus X68 · Stuttgarter Str. 26)",
        "coords": [
          50.1045,
          8.6626
        ]
      },
      {
        "name": "Premier Inn Frankfurt City Centre",
        "coords": [
          50.1068,
          8.6653
        ]
      },
      {
        "name": "Römerberg",
        "coords": [
          50.11029,
          8.68215
        ]
      },
      {
        "name": "New Old Town (Neue Altstadt)",
        "coords": [
          50.11066,
          8.68371
        ]
      },
      {
        "name": "Frankfurt Cathedral (Kaiserdom)",
        "coords": [
          50.11066,
          8.68542
        ]
      },
      {
        "name": "Eiserner Steg",
        "coords": [
          50.10811,
          8.68213
        ]
      }
    ],
    "activities": [
      "• Relaxed morning & slow pack in Cologne; check out of <u>Room in Cologne (Brucknerstraße 3, Lindenthal)</u> at 13:00 PM (1:00 PM).",
      "• Ride <u>KVB Stadtbahn 1/7</u> to central Cologne for lunch, then take direct <u>S-Bahn S19</u> / <u>RE 6</u> / <u>RB 27</u> from <u>Köln Hbf</u> (13–15 min) to <u>Köln/Bonn Flughafen</u> + 4-min covered walk to <u>Cologne Airport CGN (Terminal 2) Busbahnhof</u> (Bus platforms 1, 3, 5, 7, 9; arrive by 15:45 PM).",
      "• Board confirmed <u>FlixBus Route X68</u> (16:15 – 18:25 · 2h 10m direct · Booking Ref: <b>340 359 9422</b> · Seats <b>11C &amp; 11D</b> · AUD $50.96 Paid) to <u>Frankfurt Central Train Station (Stuttgarter Straße 26)</u>.",
      "• Flat 6-min walk straight to <u>Premier Inn Frankfurt City Centre</u> (Conf: 6320.027.566) for immediate 18:35 PM room check-in (no bag-drop wait).",
      "• Ride <u>Tram 11/12</u> or <u>U-Bahn U4/U5</u> (4 min to <u>Dom/Römer</u>) for festive evening lights at <u>Römerberg</u> &amp; <u>Paulsplatz Frankfurt Christmas Market</u> (open until 21:00 — penultimate night!), strolling through <u>New Old Town (Neue Altstadt)</u>, <u>Kaiserdom</u> (open until 20:00) &amp; illuminated <u>Eiserner Steg</u> skyline bridge, then <u>Tram 11/12</u> back to <u>Frankfurt Hbf</u>."
    ],
    "stayTitle": "Premier Inn Frankfurt City Centre (Confirmed: 6320.027.566)",
    "stayDesc": "Near Frankfurt Central Station · Direct Check-in ~18:35 PM (Stuttgarter Str. 26 is 6-min walk) · Night 1 of 2",
    "transitInfo": "🚆 KVB + S19/RE6 to CGN Airport + 🚌 FlixBus X68 (16:15–18:25 · Ref 340 359 9422 · AUD $50.96 Paid) + 🚋 Tram 11/12",
    "walkInfo": "~3.4 km · Easy (Same-evening market loop ~1.2 km after Tram 11/12 to Dom/Römer)",
    "keyTip": "FlixBus X68 departs Cologne Airport CGN Terminal 2 (Bus platforms 1, 3, 5, 7, 9) at 16:15 and drops you at Frankfurt Hbf (Stuttgarter Str. 26)—also your Day 9 N13 departure stop, 6 min from Premier Inn! Palmengarten is shifted to Day 8 morning since winter daytime box offices close at 14:00.",
    "costs": {
      "sightseeing": "Römerberg, Paulsplatz Market, Neue Altstadt, Kaiserdom, Eiserner Steg: Free ($0 AUD)",
      "transit": "AUD $50.96 (FlixBus X68 Paid) + ~€3.50 (VRS to CGN) + €6.65 (RMV Day Ticket)",
      "stay": "€78.00 / night (€156.00 total 2N)",
      "transitPay": {
        "mode": "app",
        "badge": "📱 No Gate Tap · App / Machine",
        "apps": "FlixBus App + DB Navigator (VRS/S19 + RMV) + RMVgo",
        "note": "FlixBus X68 is prepaid (show app QR). Buy Cologne VRS ticket to Köln/Bonn Flughafen (KVB + S19/RE6) and your Frankfurt RMV ticket BEFORE boarding via DB Navigator (Apple Pay), RMVgo app, or station machines."
      },
      "totalHighlight": "Free Sightseeing ($0 AUD)"
    }
  },
  {
    "day": "Day 8",
    "date": "22 Dec 2026 (Tue)",
    "city": "Frankfurt & Friedrichsdorf",
    "country": "Germany",
    "weather": {
      "icon": "☁️",
      "high": "7°",
      "low": "3°C",
      "cond": "Remaining cloudy & chilly",
      "note": "Crisp & dark after 16:25 sunset",
      "tone": "cloud",
      "city": "Frankfurt",
      "url": "https://www.accuweather.com/en/de/frankfurt-am-main/184852/december-weather/184852"
    },
    "badgeClass": "badge-de",
    "cardHighlight": "highlight-de",
    "title": "Palmengarten Biomes, Museumsufer, Zeil & Sacred Frankfurt Temple Session",
    "locations": [
      {
        "name": "Palmengarten Frankfurt",
        "coords": [
          50.12321,
          8.65783
        ]
      },
      {
        "name": "Museumsufer & Main Riverside",
        "coords": [
          50.1065,
          8.678
        ]
      },
      {
        "name": "Zeil & Frankfurt City Center",
        "coords": [
          50.1147,
          8.6853
        ]
      },
      {
        "name": "S-Bahn Line S5 (Taunus hills)",
        "coords": [
          50.16,
          8.65
        ]
      },
      {
        "name": "Frankfurt Germany Temple (Talstraße 10, 61381 Friedrichsdorf)",
        "badge": "✨ Sacred LDS Temple Appointment",
        "badgeClass": "badge-temple",
        "coords": [
          50.2583,
          8.6412
        ]
      },
      {
        "name": "Premier Inn Frankfurt",
        "coords": [
          50.1068,
          8.6653
        ]
      }
    ],
    "activities": [
      "• Ride <u>U-Bahn U4</u> (1 stop from <u>Frankfurt Hbf</u> to <u>Bockenheimer Warte</u>, 09:30 AM) to <u>Palmengarten Frankfurt</u> heated tropical palm house &amp; winter botanical glasshouses (daytime entry 09:00–14:00 during Dec Winterlichter; covered by today's RMV Day Pass).",
      "• Take <u>U-Bahn U6/U7</u> (<u>Westend</u> ➔ <u>Dom/Römer</u>, 5 min; saves 3.1 km walk) for daylight views along <u>Museumsufer</u> flat River Main promenade &amp; banking skyline reflections.",
      "• <u>Zeil</u> pedestrian shopping boulevard &amp; <u>MyZeil</u> glass wave facade (plus final-day afternoon stroll past <u>Römerberg</u> if desired), then <u>S-Bahn</u> from <u>Hauptwache</u> to <u>Frankfurt Hbf</u> (2 stops).",
      "• Board <u>S-Bahn Line S5</u> from underground <u>Frankfurt Hbf (tief)</u> (tracks 101–104; target ~16:20–16:30 train, or board directly at <u>Hauptwache</u>): confirm headsign says <u>Friedrichsdorf</u> (29 min; every 30 min, skip trains ending at Bad Homburg; backup <u>RB15</u> from surface tracks).",
      "• <u>Frankfurt Germany Temple</u> arrival by 05:15 PM (10–12 min uphill walk from <u>Friedrichsdorf Bahnhof</u> via Google Maps in the dark, or local <u>Bus 53/56</u> to <u>Wachthaus</u>); Sacred Endowment Session (06:00 PM – 08:00 PM).",
      "• Check <u>DB Navigator</u> inside the temple foyer before walking out; return to <u>Premier Inn Frankfurt</u> via southbound <u>S-Bahn S5</u> for early rest before 03:30 AM departure."
    ],
    "stayTitle": "Premier Inn Frankfurt City Centre (Night 2 of 2)",
    "stayDesc": "Near Frankfurt Central Station (Night 2 of 2)",
    "transitInfo": "🚇 RMV Price Level 4 Day Pass (€12.50 · covers U4 Palmengarten, U6/U7 & S-Bahn S5 to Friedrichsdorf)",
    "walkInfo": "~5.0 km · Easy-Moderate (U6/U7 cuts 3.1 km Palmengarten gap + flat River Main promenade + S5)",
    "keyTip": "One RMV Price Level 4 Day Pass (€12.50) covers morning U4 to Palmengarten, U6/U7 to Dom/Römer, AND evening S-Bahn S5 to Friedrichsdorf! Use DB Navigator for live underground S5 tracks and RMVgo for Bus 53/56. Tomorrow's FlixBus N13 stop (Stuttgarter Str. 26) is a 6-min walk from Premier Inn.",
    "costs": {
      "sightseeing": "Palmengarten: €7.00 · Temple, Main River, Zeil: Free",
      "transit": "€12.50 (RMV Day Pass Level 4 — covers U4/U6/U7 & S-Bahn S5)",
      "stay": "€78.00 / night (Night 2 of 2)",
      "transitPay": {
        "mode": "app",
        "badge": "📱 No Gate Tap · App / Machine",
        "apps": "DB Navigator (live S5 + RMV Day Pass) + RMVgo",
        "note": "No tap-in gates on Frankfurt U-Bahn or S-Bahn S5. Buy an RMV Day Pass (Price Level 4 covering Frankfurt + Friedrichsdorf) BEFORE boarding U4 in the morning via DB Navigator (Apple Pay), RMVgo app, or Frankfurt Hbf ticket machines (Apple Pay/card)."
      },
      "totalHighlight": "Paid Sightseeing: ~A$12 AUD (€7)"
    }
  },
  {
    "day": "Day 9",
    "date": "23 Dec 2026 (Wed)",
    "city": "Frankfurt ➔ Strasbourg & Kehl",
    "country": "France",
    "weather": {
      "icon": "🌧️",
      "high": "7°",
      "low": "3°C",
      "cond": "Breezy with spells of rain",
      "note": "Waterproof layer for Petite-France",
      "tone": "rain",
      "city": "Strasbourg",
      "url": "https://www.accuweather.com/en/fr/strasbourg/137542/december-weather/137542"
    },
    "badgeClass": "badge-fr",
    "cardHighlight": "highlight-fr",
    "title": "Cross-Border Coach to Alsace, Petite-France & Strasbourg Great Tree",
    "locations": [
      {
        "name": "Premier Inn Frankfurt",
        "coords": [
          50.1068,
          8.6653
        ]
      },
      {
        "name": "FlixBus Route N13 (Frankfurt ➔ Strasbourg)",
        "coords": [
          49.34,
          8.19
        ]
      },
      {
        "name": "B&B Hotel Kehl (Allensteiner Str. 15, Kehl)",
        "coords": [
          48.5683,
          7.8202
        ]
      },
      {
        "name": "Place Kléber (Strasbourg)",
        "coords": [
          48.58354,
          7.74575
        ]
      },
      {
        "name": "Cathédrale Notre-Dame-de-Strasbourg",
        "coords": [
          48.58188,
          7.75103
        ]
      },
      {
        "name": "Palais Rohan",
        "coords": [
          48.58084,
          7.75253
        ]
      },
      {
        "name": "Petite-France (Strasbourg)",
        "badge": "🥀 Beauty and the Beast: Disney Storybook Village",
        "badgeClass": "badge-disney",
        "coords": [
          48.58111,
          7.74151
        ]
      },
      {
        "name": "Barrage Vauban",
        "coords": [
          48.57957,
          7.73798
        ]
      },
      {
        "name": "Christkindelsmärik (Place Broglie)",
        "coords": [
          48.585,
          7.7495
        ]
      }
    ],
    "activities": [
      "• <u>FlixBus Route N13</u> from <u>Frankfurt Central Station (Stuttgarter Str. 26)</u> (04:35 AM) to <u>Strasbourg Place de l'Étoile</u> (08:35 AM · Booking Ref: <b>339 153 0857</b> · Seats <b>3A &amp; 3B</b>).",
      "• <u>B&B Hotel Kehl</u> luggage drop at 09:30 AM via cross-border <u>CTS Tram Line D</u> (Conf: 5159.618.641; quick coffee/rest after dawn coach).",
      "• <u>Place Kléber</u> 30-meter Great Christmas Tree (<i>Grand Sapin</i>) & <u>Cathédrale Notre-Dame-de-Strasbourg</u> pink sandstone spire.",
      "• Flat stroll past <u>Palais Rohan</u> into <u>Petite-France</u> half-timbered canals (Disney <i>Beauty and the Beast</i> inspiration).",
      "• <u>Barrage Vauban</u> rooftop terrace & <u>Ponts Couverts</u> panoramic lock views.",
      "• Hop on <u>CTS Tram B/F</u> from <u>Alt Winmärik</u> to <u>Broglie</u> (2 stops, covered by 24h Tram pass) for <u>Christkindelsmärik</u> at <u>Place Broglie</u>, then <u>Tram Line D</u> direct back to <u>Kehl</u>."
    ],
    "stayTitle": "B&B Hotel Kehl (Confirmed: 5159.618.641)",
    "stayDesc": "15 Allensteiner Str., 77694 Kehl, Germany (Base for Alsace · Tram Line D direct to Strasbourg) · Night 1 of 2",
    "transitInfo": "🚌 FlixBus N13 (04:35–08:35 · AUD $79.96 Paid) + 🚋 CTS 24h Tram Pass (€4.60 · Lines D, B/F)",
    "walkInfo": "~5.0 km · Easy-Moderate (Flat Grande Île loop + CTS Tram B/F hop to Broglie)",
    "keyTip": "Tram Line D runs frequently between Kehl station and central Strasbourg (Place Kléber). Buy 24h Tram card (€4.60) so you can hop on Tram B/F from Alt Winmärik to Broglie.",
    "costs": {
      "sightseeing": "Cathedral, Petite-France, Place Kléber: Free ($0 AUD)",
      "transit": "AUD $79.96 (FlixBus Paid) + €4.60 (CTS 24h) or €2.10/tap",
      "stay": "€75.00 / night (€226.90 total 2N for 2)",
      "transitPay": {
        "mode": "tap",
        "badge": "✅ Direct Tap (CTS Open Payment)",
        "apps": "FlixBus App + CTS Strasbourg App",
        "note": "FlixBus N13 is prepaid. On CTS Trams (incl. cross-border Line D to/from Kehl & Lines B/F), tap Apple Pay or card on purple platform validators BEFORE boarding (€2.10/ride, 1h transfers; 1 card taps up to 4 people). For 3+ rides, buy a 24h ticket at platform machines (Apple Pay)."
      },
      "totalHighlight": "Free Sightseeing ($0 AUD)"
    }
  },
  {
    "day": "Day 10",
    "date": "24 Dec 2026 (Thu)",
    "city": "Colmar (Alsace)",
    "country": "France",
    "weather": {
      "icon": "☁️",
      "high": "6°",
      "low": "2°C",
      "cond": "Cloudy & cold (slight mix)",
      "note": "Warm scarf & gloves for canals",
      "tone": "cloud",
      "city": "Colmar",
      "url": "https://www.accuweather.com/en/fr/colmar/138215/december-weather/138215"
    },
    "badgeClass": "badge-fr",
    "cardHighlight": "highlight-fr",
    "title": "Colmar Fairytale Day: Real-Life Beauty and the Beast Village",
    "locations": [
      {
        "name": "SNCF TER Train (Strasbourg ➔ Colmar)",
        "coords": [
          48.33,
          7.55
        ]
      },
      {
        "name": "Vieille Ville de Colmar",
        "badge": "🥀 Beauty and the Beast: Belle's 'Little Town'",
        "badgeClass": "badge-disney",
        "coords": [
          48.07527,
          7.35958
        ]
      },
      {
        "name": "La Maison des Têtes",
        "badge": "🥀 Beauty and the Beast: Renaissance Facade",
        "badgeClass": "badge-disney",
        "coords": [
          48.07849,
          7.35563
        ]
      },
      {
        "name": "Maison Pfister",
        "badge": "🥀 Beauty and the Beast: Iconic Gallery in Disney Sketches",
        "badgeClass": "badge-disney",
        "coords": [
          48.07672,
          7.35816
        ]
      },
      {
        "name": "Rue des Marchands",
        "badge": "🥀 Beauty and the Beast: Belle's Village Street",
        "badgeClass": "badge-disney",
        "coords": [
          48.07687,
          7.35759
        ]
      },
      {
        "name": "Collégiale Saint-Martin de Colmar",
        "badge": "🥀 Beauty and the Beast: Parish Church",
        "badgeClass": "badge-disney",
        "coords": [
          48.07752,
          7.35783
        ]
      },
      {
        "name": "Fontaine Schwendi",
        "badge": "🥀 Beauty and the Beast: The Exact Fountain Belle Sits On!",
        "badgeClass": "badge-disney",
        "coords": [
          48.07585,
          7.35952
        ]
      },
      {
        "name": "Marché Couvert Colmar",
        "badge": "🥀 Beauty and the Beast: Real-Life Food Market",
        "badgeClass": "badge-disney",
        "coords": [
          48.07466,
          7.35983
        ]
      },
      {
        "name": "Quai de la Poissonnerie",
        "badge": "🥀 Beauty and the Beast: Pastel Canal Row",
        "badgeClass": "badge-disney",
        "coords": [
          48.07426,
          7.35983
        ]
      },
      {
        "name": "La Petite Venise",
        "badge": "🥀 Beauty and the Beast: Fairytale Canal Quarter",
        "badgeClass": "badge-disney",
        "coords": [
          48.07398,
          7.35729
        ]
      },
      {
        "name": "B&B Hotel Kehl",
        "coords": [
          48.5683,
          7.8202
        ]
      }
    ],
    "activities": [
      "• <u>SNCF TER Train</u> from <u>Strasbourg</u> to <u>Colmar</u> (30 min, 08:45 AM – 09:25 AM).",
      "• Hop on <u>Trace Bus A/B</u> from <u>Gare de Colmar</u> (5 min; skips 1.3 km suburban walk each way) straight into <u>Old Town Colmar (Vieille Ville)</u>.",
      "• Compact 1.4 km fairytale loop: <u>La Maison des Têtes</u> Renaissance facade, <u>Maison Pfister</u> 1537 wooden turret & <u>Rue des Marchands</u> cobblestones.",
      "• <u>Collégiale Saint-Martin</u> tiled roof & <u>Fontaine Schwendi</u> at <u>Place de l'Ancienne Douane</u> (exact fountain Belle sits on).",
      "• <u>Marché Couvert</u> 1865 covered food market (indoor seated lunch for kougelhopf & Munster cheese) & <u>Quai de la Poissonnerie</u>.",
      "• <u>La Petite Venise</u> pastel half-timbered canal bridges, then <u>Trace Bus A/B</u> back to <u>Gare de Colmar</u> before 16:30 PM early Christmas Eve close for TER return to <u>B&B Hotel Kehl</u>."
    ],
    "stayTitle": "B&B Hotel Kehl (Night 2 of 2)",
    "stayDesc": "15 Allensteiner Str., Kehl (Base for Alsace · Night 2 of 2)",
    "transitInfo": "🚆 SNCF TER Fluo Train (€16.00 Return) + 🚌 Colmar Trace Bus A/B (€3.00) + 🚋 Tram Line D",
    "walkInfo": "~4.2 km · Easy (Trace Bus A/B from Colmar Gare + compact 1.4 km Old Town loop)",
    "keyTip": "Alsace Christmas markets close early (~16:00–17:00 PM) on 24 Dec. Pre-book a 03:15 AM taxi/Uber from B&B Hotel Kehl to Strasbourg Place de l'Étoile for tomorrow's 04:05 AM FlixBus N846 (Tram D pauses ~00:30–04:30 AM).",
    "costs": {
      "sightseeing": "All Beauty & the Beast sites, markets & old town: Free ($0 AUD)",
      "transit": "€16.00 (SNCF TER Return) + €3.00 (Trace Bus)",
      "stay": "€75.00 / night (Night 2 of 2)",
      "transitPay": {
        "mode": "hybrid",
        "badge": "🔀 CTS Tap + App/Machine (TER & Bus)",
        "apps": "SNCF Connect (TER) + Trace Colmar + CTS App",
        "note": "CTS Tram D: direct Apple Pay tap on purple platform validator. SNCF TER (Strasbourg ➔ Colmar): NO gate tap; buy in SNCF Connect app (Apple Pay) or station machines. Colmar Trace Bus A/B: buy QR e-ticket in Trace Colmar app (Apple Pay/card) or pay driver cash."
      },
      "totalHighlight": "Free Sightseeing ($0 AUD)"
    }
  },
  {
    "day": "Day 11",
    "date": "25 Dec 2026 (Fri)",
    "city": "Lucerne ➔ Lauterbrunnen (No Zurich)",
    "country": "Switzerland",
    "weather": {
      "icon": "⛅",
      "high": "2°",
      "low": "-3°C",
      "cond": "Partly sunny, freezing night",
      "note": "Sub-zero Alps arrival · thermals",
      "tone": "snow",
      "city": "Lucerne / Lauterbrunnen",
      "url": "https://www.accuweather.com/en/ch/lucerne/313524/december-weather/313524"
    },
    "badgeClass": "badge-ch",
    "cardHighlight": "highlight-ch",
    "title": "Optimized Christmas Day: Lucerne Morning (1 Locker) & Midday Daylight Express ➔ Lauterbrunnen",
    "locations": [
      {
        "name": "FlixBus Route N846 (Strasbourg ➔ Lucerne)",
        "coords": [47.81, 7.91]
      },
      {
        "name": "Bahnhof Luzern (SBB Luggage Lockers · ONLY 1 Locker)",
        "coords": [47.0502, 8.3103]
      },
      {
        "name": "Chapel Bridge (Kapellbrücke & Water Tower, Lucerne)",
        "coords": [47.0516, 8.3075]
      },
      {
        "name": "Old Town Lucerne (Weinmarkt, Hirschenplatz, Kornmarkt & Kapellplatz)",
        "coords": [47.0526, 8.3045]
      },
      {
        "name": "Lion Monument (Löwendenkmal, Lucerne)",
        "coords": [47.0583, 8.3108]
      },
      {
        "name": "Luzern-Interlaken Express (11:06 Midday Daylight · Lake Lungern)",
        "badge": "🎬 CLOY: Finale Lakeside Cottage Scene",
        "badgeClass": "badge-cloy",
        "coords": [46.7865, 8.156]
      },
      {
        "name": "Interlaken Ost (13:05 BOB Lauterbrunnen Carriage)",
        "coords": [46.69043, 7.86905]
      },
      {
        "name": "Valley Hostel (Fuhren 423, Lauterbrunnen) & Staubbach Falls",
        "coords": [46.5956, 7.9079]
      }
    ],
    "activities": [
      "• <u>FlixBus Route N846</u> departs <u>Strasbourg Place de l'Étoile</u> (04:05 AM) &amp; arrives <u>Luzern (Landenberg)</u> at <b>07:10 AM</b> (Booking Ref: <b>339 152 8020</b> · Seats <b>11C &amp; 11D</b>); short walk/hop to <u>Bahnhof Luzern</u> and lock bags <b>ONCE</b> (~CHF 9–12, Apple Pay) — <i>Zurich dropped to save CHF 54, double lockers &amp; 4+ hours!</i>",
      "• Calm flat Christmas morning stroll (<b>08:00 – 11:00 AM</b>): <u>Chapel Bridge (Kapellbrücke)</u>, <u>Weinmarkt</u>, <u>Hirschenplatz</u>, <u>Kornmarkt</u>, <u>Kapellplatz</u> &amp; <u>Lion Monument</u> (optionally ride VBL Bus 1/19, 4 min).",
      "• Retrieve bags &amp; board the <b>11:06 AM</b> <u>Luzern–Interlaken Express</u> (Track 4, 1h 48m direct) over <u>Brünig Pass</u> in <b>FULL MIDDAY DAYLIGHT</b> — sit on the <b>RIGHT side</b> for <u>Lake Lungern (CLOY)</u> &amp; <u>Lake Brienz</u> views!",
      "• Quick transfer at <u>Interlaken Ost</u> (12:54 → <b>13:05 BOB</b> — board the front carriage clearly labeled <b>\"Lauterbrunnen\"</b>!) arriving <u>Lauterbrunnen</u> at <b>13:25 PM</b>.",
      "• Drop bags FREE at <u>Valley Hostel</u> (Conf: <b>5275.904.352</b>), grab your free digital <b>Lauterbrunnen Guest Card</b> (makes PostBus 141 FREE!), nap after your 3 AM wake-up &amp; enjoy an unhurried flat walk to <u>Staubbach Falls</u>."
    ],
    "stayTitle": "Valley Hostel, Lauterbrunnen (Confirmed: 5275.904.352)",
    "stayDesc": "Fuhren 423, 3822 Lauterbrunnen · Early 13:25 PM Arrival & Rest · Night 1 of 4",
    "transitInfo": "🚌 FlixBus N846 (Paid) + 🚆 11:06 Luzern–Interlaken Express + 🚆 13:05 BOB Mountain Train (Half Fare 1/2)",
    "walkInfo": "~3.5 km · Easy & Flat (No Zurich sprint; full afternoon recovery at Valley Hostel)",
    "keyTip": "Skipping Zurich saves CHF 54 for 2 people, avoids paying for 2 lockers, and lets you ride the panoramic Luzern–Interlaken Express past Lake Lungern (CLOY) in midday sunlight instead of pitch darkness!",
    "costs": {
      "sightseeing": "Chapel Bridge, Old Town, Lion Monument, Staubbach Falls: Free ($0)",
      "transit": "~CHF 51–54 TOTAL for 2 (CHF 42 Half-Fare trains + CHF 9–12 single locker) · FlixBus Paid",
      "stay": "CHF 48.00 – CHF 55.00 / night (Night 1 of 4)",
      "transitPay": {
        "mode": "card",
        "badge": "💳 No App Needed · Station Machine + Apple Pay",
        "apps": "No app required · Show Half Fare Card PDF (Valid 25 Dec – 24 Jan)",
        "note": "At Bahnhof Luzern red SBB ticket machine (or staffed counter): enter Lauterbrunnen → select Half Fare (1/2) → 2 tickets (~CHF 21 × 2 = CHF 42) & pay via Apple Pay! Lockers also accept Apple Pay (~CHF 9–12)."
      },
      "totalHighlight": "~CHF 51–54 Total (2 Travelers · Half Fare)"
    }
  },
  {
    "day": "Day 12",
    "date": "26 Dec 2026 (Sat)",
    "city": "Wengen, Jungfraujoch & Grindelwald First (Flex Day A)",
    "country": "Switzerland",
    "weather": {
      "icon": "❄️",
      "high": "1°",
      "low": "-6°C",
      "cond": "Flex Day A · Target Clearest Sky #1",
      "note": "Jungfraujoch 3,454m: -9 to -16°C · Sunset 16:38",
      "tone": "alpine",
      "city": "Lauterbrunnen",
      "url": "https://www.accuweather.com/en/ch/lauterbrunnen/313468/december-weather/313468"
    },
    "badgeClass": "badge-ch",
    "cardHighlight": "highlight-ch",
    "title": "Flexible Day A (Clearest Sky #1): Jungfraujoch 'Top of Europe' + Eiger Express + Grindelwald First Loop",
    "locations": [
      {
        "name": "Valley Hostel / Lauterbrunnen Station (07:55 AM Start)",
        "coords": [46.5956, 7.9079]
      },
      {
        "name": "Wengen Village & Reformed Church Overlook",
        "coords": [46.60543, 7.92154]
      },
      {
        "name": "Kleine Scheidegg (2,061m)",
        "badge": "🎬 CLOY: Where Ri & Se-ri Watched Paragliders!",
        "badgeClass": "badge-cloy",
        "coords": [46.58502, 7.96123]
      },
      {
        "name": "Jungfraujoch ('Top of Europe', 3,454m) & Ice Palace",
        "badge": "🏔️ High Alpine Glacial Station",
        "badgeClass": "badge-cloy",
        "coords": [46.54828, 7.98064]
      },
      {
        "name": "Eiger Express 3S Cable Car ➔ Grindelwald Terminal",
        "coords": [46.6203, 8.0218]
      },
      {
        "name": "Grindelwald First (2,168m) & First Cliff Walk by Tissot",
        "badge": "🎬 CLOY: Bort Ep. 16 Reunion Slopes",
        "badgeClass": "badge-cloy",
        "coords": [46.6608, 8.0536]
      },
      {
        "name": "Zweilütschinen Station (BOB Return ➔ Valley Hostel)",
        "coords": [46.6331, 7.9016]
      }
    ],
    "activities": [
      "• <b>Weather-Swappable Mountain Peaks Loop (Days 12–14):</b> Check live webcams at <u>jungfrau.ch</u> at 07:30 AM — take Day A on your <b>clearest blue-sky morning</b>! Depart <u>Lauterbrunnen</u> by <b>07:55 AM</b> (or 07:25 AM) on <u>Wengernalpbahn</u> cogwheel via car-free <u>Wengen</u> (optional flat 300m overlook stroll, CHF 0 extra) &amp; <u>Kleine Scheidegg (2,061m)</u> (real <i>CLOY</i> paraglider viewpoint right at the station!).",
      "• Red <u>Jungfraubahn</u> tunnel train up to <u>Jungfraujoch ('Top of Europe', 3,454m)</u>: indoor elevators to <u>Sphinx Observatory</u>, <u>Aletsch Glacier</u> &amp; <u>Ice Palace</u> — walk slowly at altitude and <b>begin descending by 13:00–13:30 PM</b>!",
      "• Ride down to <u>Eigergletscher (2,320m)</u> → board the <b>15-min Eiger Express 3S cable car</b> directly to <u>Grindelwald Terminal</u> (same loop ticket price as going back via Wengen!).",
      "• Hop on <u>Grindelwald Bus 121/122</u> (5 min — <b>pay driver at front door w/ Apple Pay ~CHF 1.50–2 each Half Fare</b>; Lauterbrunnen Guest Card does NOT cover Grindelwald buses! Alt: 1-stop BOB + 8-min flat walk) to <u>Firstbahn</u> valley station.",
      "• <b>~14:15 PM:</b> Ride <u>Firstbahn</u> gondola over the <u>Bort</u> <i>CLOY</i> Ep. 16 reunion slopes up to <u>Grindelwald First (2,168m)</u> for the flat <u>First Cliff Walk by Tissot</u> <i>(skip snowy winter Bachalpsee hike; verify exact ~15:30–16:00 last winter ascent sign — sunset ~16:38!)</i>.",
      "• Return via <u>BOB train</u> from <u>Grindelwald</u> → quick cross-platform transfer at <u>Zweilütschinen</u> → <u>Lauterbrunnen</u> &amp; <u>Valley Hostel</u>."
    ],
    "stayTitle": "Valley Hostel, Lauterbrunnen (Night 2 of 4)",
    "stayDesc": "Fuhren 423, Lauterbrunnen (Steps to station)",
    "transitInfo": "🚂 Wengernalpbahn + 🚂 Jungfraubahn + 🚠 Eiger Express 3S + 🚌 Bus 121/122 + 🚠 Firstbahn + 🚆 BOB (Half Fare 1/2)",
    "walkInfo": "~2.6 km · Easy / Zero Hiking (Cogwheel trains, Eiger Express 3S & Firstbahn gondolas; slow pace at 3,454m)",
    "keyTip": "CRITICAL WINTER TIMING: Depart Lauterbrunnen by 07:55 AM so you descend Eigergletscher by 13:00–13:30 and board Firstbahn by ~14:15 (last ascent ~15:30–16:00, sunset ~16:38). Buy the Half-Fare Jungfraujoch ONE-WAY LOOP at Lauterbrunnen counter (same price as same-way-back!), then buy Grindelwald First separately only if skies stay clear!",
    "costs": {
      "sightseeing": "Kleine Scheidegg, Sphinx, Ice Palace & First Cliff Walk: Included with tickets",
      "transit": "~CHF 290–308 TOTAL for 2 (Jungfraujoch loop ~CHF 212–226 + First CHF 76 + Bus 121/122 & BOB ~CHF 12–16 w/ Half Fare)",
      "stay": "CHF 48.00 – CHF 55.00 / night (Night 2 of 4)",
      "transitPay": {
        "mode": "card",
        "badge": "💳 NO Tap-In Gates · Counter, Machine & Bus Front Door (Apple Pay)",
        "apps": "No app needed · Check jungfrau.ch webcams at 07:30 AM · Show Half Fare PDFs",
        "note": "Lauterbrunnen counter: buy 2× Half-Fare Jungfraujoch loop (up via Wengen, down via Eiger Express to Grindelwald) w/ Apple Pay. Grindelwald Bus 121/122 (NOT covered by Guest Card): board front door & pay driver w/ Apple Pay ('Two Half-Fare to Firstbahn', ~CHF 1.50–2 each). Buy Firstbahn (CHF 38×2 = CHF 76) at Firstbahn counter only if clear + BOB return at Grindelwald red machine."
      },
      "totalHighlight": "~CHF 290–308 Total (2 Travelers · Both Peaks · Half Fare)"
    }
  },
  {
    "day": "Day 13",
    "date": "27 Dec 2026 (Sun)",
    "city": "CLOY Lakes, Interlaken, Sigriswil Bridge & Thun (Flex Day C)",
    "country": "Switzerland",
    "weather": {
      "icon": "🌨️",
      "high": "1°",
      "low": "-5°C",
      "cond": "Flex Day C · Dedicated CLOY Lakes & Bridge Day",
      "note": "Interlaken / Lake Thun milder (5–7°C)",
      "tone": "snow",
      "city": "Interlaken / Lake Thun",
      "url": "https://www.accuweather.com/en/ch/interlaken/313271/december-weather/313271"
    },
    "badgeClass": "badge-ch",
    "cardHighlight": "highlight-ch",
    "title": "Flexible Day C: Ultimate CLOY Lakes & Panoramabrücke Sigriswil — East ➔ West Loop (Zero Backtracking)",
    "locations": [
      {
        "name": "Valley Hostel / Lauterbrunnen (08:33 / 09:03 AM)",
        "coords": [46.5956, 7.9079]
      },
      {
        "name": "Iseltwald Pier / Landing Stage (PostBus 103)",
        "badge": "🎬 CLOY #1: Captain Ri's Piano Jetty!",
        "badgeClass": "badge-cloy",
        "coords": [46.71142, 7.9626]
      },
      {
        "name": "Victoria-Jungfrau Grand Hotel & Höhematte Park (Interlaken)",
        "badge": "🎬 CLOY #2: Ep. 16 Hotel & Paraglider Meadow",
        "badgeClass": "badge-cloy",
        "coords": [46.6863, 7.8632]
      },
      {
        "name": "Lake Thun North Shore (STI Bus 21 Interlaken West ➔ Gunten)",
        "badge": "🎬 CLOY #3: Lake Thun Montage Shoreline",
        "badgeClass": "badge-cloy",
        "coords": [46.7130, 7.7025]
      },
      {
        "name": "Panoramabrücke Sigriswil (340m Suspension Bridge)",
        "badge": "🎬 CLOY #4: Bridge Where Ri Saves Se-ri!",
        "badgeClass": "badge-cloy",
        "coords": [46.71797, 7.70789]
      },
      {
        "name": "Oberhofen Castle & Thun Old Town / Castle (STI Bus 25)",
        "coords": [46.7594, 7.6288]
      },
      {
        "name": "Valley Hostel (Fast SBB + BOB Return ~17:30–18:00)",
        "coords": [46.5956, 7.9079]
      }
    ],
    "activities": [
      "• <b>08:33 / 09:03 AM — CLOY #1 Iseltwald Pier (beats morning tour buses!):</b> BOB train <u>Lauterbrunnen → Interlaken Ost</u> + 20m <u>PostBus 103</u> along turquoise <u>Lake Brienz</u> to <u>Iseltwald Pier</u> (Captain Ri's piano jetty; CHF 5 turnstile via Apple Pay/card or coin).",
      "• <b>~10:45–11:15 AM — CLOY #2 Interlaken + Warm Sit-Down Lunch:</b> <u>PostBus 103</u> back to <u>Interlaken Ost</u> → quick bus / 12-min flat walk to <u>Victoria-Jungfrau Grand Hotel</u> (Ep. 16 concert/hotel scene) &amp; <u>Höhematte Park</u> paraglider meadow + relaxed sit-down lunch.",
      "• <b>~12:45–13:15 PM — CLOY #3 Lake Thun Shore &amp; CLOY #4 Panoramabrücke Sigriswil:</b> From <u>Interlaken West</u> (or Kursaal), ride <u>STI Bus 21</u> hugging the <u>Lake Thun</u> north shore (~35m; optional limited BLS winter ferry if timing aligns) to <u>Gunten, Dorf</u> → connect onto <u>STI Bus 25</u> (~10m uphill) → <u>Sigriswil, Dorf</u> (3-min walk) to the 340m / 182m-high <u>Panoramabrücke Sigriswil</u> (where Ri saves Se-ri; CHF 8 entry via Apple Pay/card or coin; ~14:00 golden afternoon light!).",
      "• <b>~15:15 PM — Zero-Backtracking Exit via Oberhofen &amp; Thun:</b> Continue west downhill on <u>STI Bus 25</u> (~25m past fairytale <u>Oberhofen Castle</u> on the water) to <u>Thun</u> → stroll wooden <u>Scherzligschleuse</u> lock bridges &amp; free <u>Schlossberg Lift</u> inside the cliff to <u>Thun Castle</u> (optional if daylight/energy allows).",
      "• <b>Return Home (~17:30–18:00 PM):</b> Fast direct <u>SBB train</u> <u>Thun → Interlaken Ost</u> (~30m) + 20m <u>BOB train</u> (always board front carriage labeled <b>\"Lauterbrunnen\"</b>!) back to <u>Valley Hostel</u>."
    ],
    "stayTitle": "Valley Hostel, Lauterbrunnen (Night 3 of 4)",
    "stayDesc": "Fuhren 423, Lauterbrunnen · Zero-Backtracking Lakes & Bridge Loop",
    "transitInfo": "🚆 BOB + 🚌 PostBus 103 + 🚌 STI Bus 21/25 + 🛗 Free Schlossberg Lift + 🚆 Fast SBB Train (Half Fare 1/2)",
    "walkInfo": "~3.8 km · Easy & Flat (All seated buses/trains + free Schlossberg cliff lift in Thun)",
    "keyTip": "SWISS BUS PRO TIPS: Always board PostBus/STI at the FRONT DOOR when buying from the driver with Apple Pay + Half Fare PDFs, and carry CHF 10–20 small cash backup in case of mountain terminal dropouts! (Optional CLOY note: Grandhotel Giessbach — Swiss Music School — is ~6 km east of Iseltwald, but Lake Brienz boats & Giessbachbahn are closed in Dec, requiring train to Brienz + ~10m taxi.)",
    "costs": {
      "sightseeing": "Iseltwald Pier: CHF 5 × 2 = CHF 10 · Sigriswil Bridge: CHF 8 × 2 = CHF 16 (CHF 26 total)",
      "transit": "~CHF 48–56 TOTAL for 2 (BOB, PostBus 103, STI Bus 21/25 & Thun→Lauterbrunnen SBB w/ Half Fare)",
      "stay": "CHF 48.00 – CHF 55.00 / night (Night 3 of 4)",
      "transitPay": {
        "mode": "card",
        "badge": "💳 NO Tap-In Gates · Red Machine + Bus Front Door (Apple Pay)",
        "apps": "No app needed (or optional SBB Mobile EasyRide per person w/ 1/2 toggled on!)",
        "note": "1) Lauterbrunnen red machine: enter 'Iseltwald, Dorfplatz' → Half Fare (1/2) → 2 adults w/ Apple Pay (1 ticket covers BOTH BOB + PostBus 103!). 2) Iseltwald → Interlaken: PostBus 103 front door driver w/ Apple Pay. 3) Interlaken → Sigriswil: Interlaken West machine or Bus 21 front door for 'Sigriswil, Dorf' (1 ticket covers BOTH Bus 21 + Bus 25 at Gunten!). 4) Sigriswil → Thun: Bus 25 front door w/ Apple Pay; Thun → Lauterbrunnen at Thun red SBB machine. Carry CHF 10–20 cash backup!"
      },
      "totalHighlight": "~CHF 74–82 Total (2 Travelers · 4 CLOY Sites · Half Fare)"
    }
  },
  {
    "day": "Day 14",
    "date": "28 Dec 2026 (Mon)",
    "city": "Lauterbrunnen, Mürren & Schilthorn (Flex Day B)",
    "country": "Switzerland",
    "weather": {
      "icon": "⛅",
      "high": "0°",
      "low": "-5°C",
      "cond": "Flex Day B · Target Clearest Sky #2",
      "note": "Schilthorn 2,970m: -5 to -12°C",
      "tone": "alpine",
      "city": "Lauterbrunnen",
      "url": "https://www.accuweather.com/en/ch/lauterbrunnen/313468/december-weather/313468"
    },
    "badgeClass": "badge-ch",
    "cardHighlight": "highlight-ch",
    "title": "Flexible Day B (Clearest Sky #2): Schilthorn (2,970m) & Mürren Loop — Free PostBus 141",
    "locations": [
      {
        "name": "Valley Hostel ➔ Grütschalp Cable Car Station (5m walk)",
        "coords": [46.5956, 7.9079]
      },
      {
        "name": "Grütschalp Cable Car & BLM Cliff Train",
        "coords": [46.5916, 7.9001]
      },
      {
        "name": "Mürren Car-Free Alpine Village (1,638m)",
        "coords": [46.55944, 7.89267]
      },
      {
        "name": "Birg (2,677m) & Cliffside Glass Thrill Walk",
        "coords": [46.5583, 7.8608]
      },
      {
        "name": "Schilthorn / Piz Gloria (2,970m · 007 Summit)",
        "badge": "🎬 James Bond 007 & 360° Alps Summit",
        "badgeClass": "badge-cloy",
        "coords": [46.55748, 7.83528]
      },
      {
        "name": "Stechelberg Direct Cable Car (<4 min · Least Tiring!)",
        "coords": [46.5535, 7.9022]
      },
      {
        "name": "PostBus 141 (FREE w/ Guest Card · past Staubbach Falls)",
        "coords": [46.58963, 7.90529]
      }
    ],
    "activities": [
      "• <b>Weather-Swappable (Days 12–14):</b> Check live webcams at <u>schilthorn.ch</u> at 07:30 AM — take Day B on your <b>2nd clearest morning</b>! Walk 5 min north from <u>Valley Hostel</u> straight to the <u>Grütschalp</u> cable car (zero morning backtrack to Staubbach Falls).",
      "• 4-min cable car up to <u>Grütschalp</u> + 14-min cliffside <u>BLM mountain train</u> (sit on the <b>LEFT side</b> for Eiger, Mönch &amp; Jungfrau views!) to car-free snowy <u>Mürren (1,638m)</u> <i>(scenic alpine village — note: not a CLOY site)</i>.",
      "• Mostly flat 10–15 min walk south through <u>Mürren</u> to the <u>Schilthornbahn</u> (if summit is fogged in, stop here to save money!).",
      "• Ride Funifor cableway to <u>Birg (2,677m)</u> (optional flat glass <u>Thrill Walk</u>, weather permitting) &amp; <u>Schilthorn / Piz Gloria (2,970m)</u> 360° summit terrace &amp; 007 exhibition, then return to Mürren Fork.",
      "• <b>2 Cable Car Options Down from Mürren:</b> Take the <b>NEW steepest Direct Cable Car (&lt;4 min)</b> straight to <u>Stechelberg</u> (least tiring — saves 45–60 min waiting in the cold vs. older hourly Gimmelwald line!).",
      "• Hop on <u>PostBus 141</u> (12 min straight north past <u>Staubbach Falls</u> directly to <u>Valley Hostel</u>) — <b>100% FREE in winter</b> with your digital Valley Hostel <b>Lauterbrunnen Guest Card</b>!"
    ],
    "stayTitle": "Valley Hostel, Lauterbrunnen (Night 4 of 4)",
    "stayDesc": "Fuhren 423, Lauterbrunnen (Final night in Swiss Alps · pack for 06:20 AM checkout)",
    "transitInfo": "🚠 Grütschalp Cable Car + 🚂 BLM Cliff Train + 🚠 Schilthornbahn Direct (<4m) + 🚌 FREE PostBus 141",
    "walkInfo": "~2.4 km · Easy & Flat (No morning backtrack; <4-min direct descent saves cold waiting time)",
    "keyTip": "Show your digital Valley Hostel Lauterbrunnen Guest Card to the PostBus 141 driver for a FREE ride back! Schilthornbahn 20XX direct cable car (<4 min) from Mürren to Stechelberg is open daily and avoids waiting an hour in Gimmelwald.",
    "costs": {
      "sightseeing": "Mürren, Birg Thrill Walk & 007 Spy World: Included w/ Schilthorn ticket",
      "transit": "CHF 115 TOTAL for 2 (CHF 57.50 × 2 Half-Fare loop) · PostBus 141 FREE!",
      "stay": "CHF 48.00 – CHF 55.00 / night (Night 4 of 4)",
      "transitPay": {
        "mode": "card",
        "badge": "💳 Grütschalp Counter (Apple Pay) + FREE Guest Card",
        "apps": "No app needed · Check schilthorn.ch webcams at 07:30 AM first!",
        "note": "At the Lauterbrunnen Grütschalp/BLM counter, show both Half Fare Card PDFs & ask for '2× Half-Fare Schilthorn round-trip via Grütschalp & Stechelberg' (CHF 115 total via Apple Pay). Show digital Guest Card for FREE PostBus 141!"
      },
      "totalHighlight": "CHF 115 Total (2 Travelers · Half Fare)"
    }
  },
  {
    "day": "Day 15",
    "date": "29 Dec 2026 (Tue)",
    "city": "Lauterbrunnen ➔ Bern Temple ➔ Genève ➔ Paris",
    "country": "France",
    "weather": {
      "icon": "🌦️",
      "high": "8°",
      "low": "3°C",
      "cond": "Cloudy, stray rain/snow mix",
      "note": "Covered Bern arcades keep you dry",
      "tone": "rain",
      "city": "Bern",
      "url": "https://www.accuweather.com/en/ch/bern/314336/december-weather/314336"
    },
    "badgeClass": "badge-fr",
    "cardHighlight": "highlight-fr",
    "title": "Bern Temple, UNESCO Old Town & STRICT 16:04 IR 2526 + 18:23 TGV Lyria 9780 ➔ Paris",
    "locations": [
      {
        "name": "Valley Hostel (06:20 AM Checkout)",
        "coords": [46.5956, 7.9079]
      },
      {
        "name": "Bern Hauptbahnhof (Lockers & CHF 6 Libero Day Pass)",
        "coords": [46.949, 7.4395]
      },
      {
        "name": "Bern Switzerland Temple (Zollikofen)",
        "badge": "✨ Confirmed 09:00–11:00 AM Endowment",
        "badgeClass": "badge-temple",
        "coords": [46.9881, 7.4619]
      },
      {
        "name": "Altstadt Bern UNESCO-Weltkulturerbe & Zytglogge",
        "coords": [46.94811, 7.44753]
      },
      {
        "name": "Berner Münster, Bear Park & Rosengarten (Bus 10)",
        "coords": [46.94719, 7.45951]
      },
      {
        "name": "SBB IR 2526 (STRICT 16:04 Bern Plat 7 ➔ Genève 18:05)",
        "badge": "🎟️ Prepaid · Strictly Train-Bound!",
        "badgeClass": "badge-cloy",
        "coords": [46.2102, 6.1424]
      },
      {
        "name": "TGV Lyria 9780 (18:23 Genève Plat 7 ➔ Paris 21:42)",
        "badge": "🚄 Ref LQWENR · Coach 17 · Seats 780/781",
        "badgeClass": "badge-cloy",
        "coords": [48.8443, 2.3744]
      },
      {
        "name": "Break & Home Paris Italie (~22:15 PM Arrival)",
        "coords": [48.8207, 2.3615]
      }
    ],
    "activities": [
      "• <b>06:20 AM</b> checkout <u>Valley Hostel</u> → <b>06:33 AM</b> <u>BOB + SBB IC train</u> to <u>Bern Hbf</u> (arr. <b>07:52 AM</b>). Lock bags (~CHF 9–20, Apple Pay) &amp; buy <b>Libero Day Pass Zones 100/101</b> (enter destination <i>Zollikofen</i> → Day Pass → 1/2 = <b>CHF 6 × 2 = CHF 12</b> w/ Apple Pay — covers BOTH Temple S-Bahn AND afternoon Bus 10!).",
      "• Take SBB/BLS <u>S-Bahn S3/S31/S4/S44</u> (7–8 min) to <u>Zollikofen</u> + flat 4-min walk to <u>Bern Switzerland Temple</u> (arrive 08:30 AM for confirmed <b>09:00 – 11:00 AM Endowment Session</b>; return ~11:30 AM).",
      "• Covered stroll through <u>Bern UNESCO Old Town</u> arcades, <u>Zytglogge</u>, <u>Berner Münster</u> &amp; <u>Bear Park</u>, ride <u>Bernmobil Bus 10</u> up to <u>Rosengarten</u> &amp; back to <u>Bern Hbf</u> — <b>LEAVE Rosengarten by 15:15–15:25 PM!</b> (Great time to stock up on cheap Swiss chocolate at Denner/Aldi/Migros/Coop in Bern Hbf.)",
      "• <b>⚠️ STRICT 16:04 PM Departure (DO NOT MISS!):</b> Retrieve bags &amp; board <u>SBB IR 2526</u> (Bern <b>Plat 7</b> → <u>Genève</u> <b>Plat 3</b>, 18:05; non-refundable/train-bound — show <b>bern-paris.pdf + Half Fare PDF + passports</b>).",
      "• 18-min transfer at <u>Genève</u> (Plat 3 → <b>Plat 7</b>; label suitcases!) → board <b>18:23 PM</b> <u>TGV Lyria 9780</u> (Ref: <b>LQWENR</b> · Coach <b>17</b> · Seats <b>780 &amp; 781</b> Upper Deck) arriving <u>Paris Gare de Lyon</u> at <b>21:42 PM</b>.",
      "• On each iPhone, open built-in <b>Apple Wallet → + → Transit Card → Navigo</b> (€2.55 × 2 = €5.10, saves €4 card fee!) → <u>Metro Line 14</u> → <u>Maison Blanche</u> → free <u>Line 7</u> transfer → <u>Porte de Choisy</u> → <u>Break &amp; Home Paris Italie</u> (~22:15 PM; Conf: 5135.300.413)."
    ],
    "stayTitle": "Break & Home Paris Italie (Confirmed: 5135.300.413)",
    "stayDesc": "Porte d'Italie, Paris (Metro Line 14 → Maison Blanche → Line 7 Porte de Choisy) · Night 1 of 5",
    "transitInfo": "🚆 06:33 BOB+IC + 🎫 CHF 6 Libero Day Pass + 🚆 16:04 IR 2526 + 🚄 18:23 TGV Lyria 9780 (Paid) + 🚇 Paris Metro 14/7",
    "walkInfo": "~4.0 km · Easy & Covered (4-min walk from Zollikofen + Bus 10 Rosengarten; 18m Genève transfer)",
    "keyTip": "CRITICAL TIME CHECK: Your confirmed Bern→Paris ticket (Order 151548761853, CHF 175 paid) departs Bern at STRICT 16:04 on IR 2526 (NOT 17:34)! Leave Rosengarten by 15:15–15:25 PM, label suitcases before TGV 9780 (Coach 17, Seats 780/781), and keep both Half Fare Card PDFs + passports ready.",
    "costs": {
      "sightseeing": "Bern Temple, Old Town & Rosengarten: Free ($0)",
      "transit": "Bern→Paris PAID (CHF 175) · Remaining: ~CHF 55–70 (Lauterbrunnen→Bern + CHF 12 Libero + locker) + €5.10 Paris Metro",
      "stay": "€83.06 / night (€415.30 total 5N)",
      "transitPay": {
        "mode": "card",
        "badge": "💳 Station Machine Apple Pay (CH) + Apple Wallet Navigo (Paris)",
        "apps": "No app needed · Show bern-paris.pdf + Half Fare Card PDF + Passports",
        "note": "Buy Lauterbrunnen→Bern Half-Fare (~CHF 34–38 for 2) & Bern Libero Day Pass Zones 100/101 (enter 'Zollikofen' → Day Pass → 1/2 = CHF 6 × 2) at red SBB machines w/ Apple Pay — covers BOTH Temple S-Bahn AND afternoon Bus 10 (Bern city buses do NOT sell tickets onboard!). Bern→Genève→Paris ALREADY PAID! In Paris: built-in iPhone Apple Wallet Navigo (€2.55 × 2)."
      },
      "totalHighlight": "~CHF 55–70 + €5.10 Remaining (TGV Paid)"
    }
  },
  {
    "day": "Day 16",
    "date": "30 Dec 2026 (Wed)",
    "city": "Le Chesnay & Versailles",
    "country": "France",
    "weather": {
      "icon": "🌧️",
      "high": "10°",
      "low": "4°C",
      "cond": "Morning showers / rain",
      "note": "Compact umbrella for palace terrace",
      "tone": "rain",
      "city": "Paris / Versailles",
      "url": "https://www.accuweather.com/en/fr/paris/623/december-weather/623"
    },
    "badgeClass": "badge-fr",
    "cardHighlight": "highlight-fr",
    "title": "Palace of Versailles Opening Wave & Paris France Temple Sacred Session",
    "locations": [
      {
        "name": "Break & Home Paris Italie (08:00 AM Departure)",
        "coords": [
          48.8207,
          2.3615
        ]
      },
      {
        "name": "Palace of Versailles (Château de Versailles)",
        "coords": [
          48.80486,
          2.12036
        ]
      },
      {
        "name": "Hall of Mirrors (Galerie des Glaces)",
        "coords": [
          48.8049,
          2.1204
        ]
      },
      {
        "name": "Gardens of Versailles & Grand Canal",
        "coords": [
          48.807,
          2.11
        ]
      },
      {
        "name": "Paris France Temple (46 Bd Saint-Antoine, Le Chesnay)",
        "badge": "✨ Sacred LDS Temple Appointment",
        "badgeClass": "badge-temple",
        "coords": [
          48.8208,
          2.1331
        ]
      },
      {
        "name": "Temple Reflection Gardens & Patron Courtyard",
        "coords": [
          48.8215,
          2.1345
        ]
      },
      {
        "name": "Versailles Château Rive Gauche (RER C Return)",
        "coords": [
          48.8,
          2.1285
        ]
      }
    ],
    "activities": [
      "• <u>Paris Metro Line 14</u> + <u>RER Line C</u> (verify overhead board says <u>Versailles Château - Rive Gauche</u>; depart 08:00 AM; 600m flat approach).",
      "• <u>Palace of Versailles (Château de Versailles)</u> 09:00 AM opening wave timed entry (near-empty <u>Hall of Mirrors</u> & King's Grand Apartments).",
      "• View the <u>Gardens of Versailles</u>, <u>Orangerie</u> & <u>Grand Canal</u> from the elevated <u>Parterre d'Eau & Latona Terrace</u> (400m behind palace; skips 4 km downhill/uphill Grand Canal basin trek, or take optional Petit Train).",
      "• Seated lunch in historic <u>Versailles</u> town, then board <u>Bus 6202</u> (renumbered from old Phébus Bus 2; dir. La Celle-Saint-Cloud; alt: <u>Bus 7826</u>) to <u>Place de la Loi</u> or <u>Berthier</u> (~8–10 mins).",
      "• <u>Paris France Temple</u> arrival by 14:00 PM; <b>Sacred Proxy Endowment Session (2:30 PM – 4:30 PM)</b>.",
      "• <u>Temple Reflection Gardens</u> & courtyard stroll, then <u>Bus 6202</u> + <u>RER Line C</u> back to <u>Break & Home Paris Italie</u>."
    ],
    "stayTitle": "Break & Home Paris Italie (Night 2 of 5)",
    "stayDesc": "Porte d'Italie, Paris",
    "transitInfo": "🚆 Metro 14 + RER Line C (€2.55 flat × 2) + 🚌 Bus 6202 (former Phébus Bus 2 · €2.05 × 2)",
    "walkInfo": "~5.2 km · Moderate (Elevated Parterre d'Eau & Latona Terrace vista saves 4 km Grand Canal hike)",
    "keyTip": "Use Citymapper + Bonjour RATP / IDFM (not Google Maps alone) for RER C branch checks ('Versailles Château - Rive Gauche') and live Bus 6202 times (note: old Phébus Bus 2 is now numbered 6202!). Viewing the gardens from Parterre d'Eau & Latona Terrace saves 4 km before your 2:30 PM temple session.",
    "costs": {
      "sightseeing": "Paris France Temple: Free ($0 AUD) · Palace of Versailles: €25.00",
      "transit": "€5.10 (2 × €2.55 RER C flat fare) + €4.10 (2 × €2.05 Bus 6202)",
      "stay": "€83.06 / night (Night 2 of 5)",
      "transitPay": {
        "mode": "wallet",
        "badge": "📲 Apple Wallet Navigo (Not Raw Card)",
        "apps": "Citymapper + Bonjour RATP / IDFM (RER C + Bus 6202)",
        "note": "Raw credit cards do NOT open Metro/RER gates. Load €2.55 flat-fare Metro-Train-RER tickets (covers all the way to Versailles!) & €2.05 Bus-Tram tickets onto virtual Navigo in Apple Wallet via Apple Pay. Bus 6202 also accepts direct card tap onboard (€2.55, no transfer)."
      },
      "totalHighlight": "Paid Sightseeing: ~A$42 AUD (€25)"
    }
  },
  {
    "day": "Day 17",
    "date": "31 Dec 2026 (Thu)",
    "city": "Paris (New Year's Eve)",
    "country": "France",
    "weather": {
      "icon": "🌦️",
      "high": "10°",
      "low": "4°C",
      "cond": "Cloudy, light AM/PM showers",
      "note": "Warm windproof coat for midnight",
      "tone": "rain",
      "city": "Paris",
      "url": "https://www.accuweather.com/en/fr/paris/623/december-weather/623"
    },
    "badgeClass": "badge-fr",
    "cardHighlight": "highlight-fr",
    "title": "Île de la Cité, Latin Quarter Panthéon & Champs-Élysées NYE",
    "locations": [
      {
        "name": "Île de la Cité & Square du Vert-Galant",
        "badge": "🎶 Taylor Swift: 'Begin Again' Island Tip",
        "badgeClass": "badge-swift",
        "coords": [
          48.85488,
          2.34749
        ]
      },
      {
        "name": "Notre-Dame Cathedral of Paris",
        "coords": [
          48.85297,
          2.3499
        ]
      },
      {
        "name": "Panthéon",
        "coords": [
          48.84622,
          2.34641
        ]
      },
      {
        "name": "Jardin du Luxembourg & Luxembourg Palace",
        "coords": [
          48.84827,
          2.33729
        ]
      },
      {
        "name": "Break & Home Paris Italie (Afternoon Rest & Prep)",
        "coords": [
          48.8207,
          2.3615
        ]
      },
      {
        "name": "Espl. du Trocadéro",
        "coords": [
          48.86215,
          2.28845
        ]
      },
      {
        "name": "Champs-Élysées NYE Countdown",
        "coords": [
          48.8718,
          2.3026
        ]
      }
    ],
    "activities": [
      "• <u>Paris Metro Line 7/4</u> to <u>Île de la Cité</u> & <u>Square du Vert-Galant</u> Seine cobblestone tip (Taylor Swift <i>Begin Again</i>).",
      "• <u>Notre-Dame Cathedral</u> restored Gothic towers, facade portals & parvis, then 800m walk south to <u>Panthéon</u> in the <u>Latin Quarter</u> (12:00 PM; closes 17:00 NYE).",
      "• Adjacent <u>Jardin du Luxembourg</u>, <u>Medici Fountain</u> & <u>Luxembourg Palace</u> gardens (600m).",
      "• Return via <u>RER B / Metro Line 7</u> to <u>Break & Home Paris Italie</u> (16:00 PM – 19:30 PM) for warm feet-up afternoon rest & NYE dinner prep.",
      "• Free NYE <u>Metro Line 6</u> to <u>Esplanade du Trocadéro</u> (20:30 PM) for sparkling <u>Eiffel Tower</u> views, then <u>Metro Line 9</u> (<u>Trocadéro</u> ➔ <u>Franklin D. Roosevelt</u>, 5 min; saves 2.2 km walk) to <u>Av. des Champs-Élysées</u> NYE countdown & <u>Arc de Triomphe</u> 3D laser show."
    ],
    "stayTitle": "Break & Home Paris Italie (Night 3 of 5)",
    "stayDesc": "Porte d'Italie, Paris (Free all-night Metro on NYE)",
    "transitInfo": "🚇 Paris Metro Lines 4, 6, 7, 9 & 14 (100% FREE All-Night Transit on NYE)",
    "walkInfo": "~5.5 km · Moderate (16:00–19:30 hotel rest + free NYE Metro 9 to Champs-Élysées)",
    "keyTip": "Use the 16:00–19:30 hotel rest so your feet are fresh for standing at Champs-Élysées. Arrive by 22:30; Metro Lines 1, 4, 6, 9 & 14 run all night free on NYE.",
    "costs": {
      "sightseeing": "Panthéon: €13.00 · Notre-Dame, Trocadéro, NYE Countdown: Free",
      "transit": "€5.10 (2 × €2.55 daytime rides) · FREE after 17:00 NYE",
      "stay": "€83.06 / night (Night 3 of 5)",
      "transitPay": {
        "mode": "wallet",
        "badge": "📲 Apple Wallet Navigo (Free After 17:00)",
        "apps": "Citymapper + Bonjour RATP / IDFM (live NYE Metro)",
        "note": "Before 17:00 (Île de la Cité, Panthéon & return to hotel): tap virtual Navigo in Apple Wallet (€2.55/ride; no raw bank card tap). From 17:00 Dec 31 to 12:00 Jan 1: Paris Metro & RER are 100% FREE (no ticket or tap required)."
      },
      "totalHighlight": "Paid Sightseeing: ~A$22 AUD (€13)"
    }
  },
  {
    "day": "Day 18",
    "date": "01 Jan 2027 (Fri)",
    "city": "Paris (New Year's Day)",
    "country": "France",
    "weather": {
      "icon": "🌧️",
      "high": "10°",
      "low": "4°C",
      "cond": "Windy with periods of rain",
      "note": "Waterproof shoes & warm café stops",
      "tone": "rain",
      "city": "Paris",
      "url": "https://www.accuweather.com/en/fr/paris/623/january-weather/623"
    },
    "badgeClass": "badge-fr",
    "cardHighlight": "highlight-fr",
    "title": "Le Marais Historic Mansions, Place des Vosges & Saint-Germain",
    "locations": [
      {
        "name": "Le Marais",
        "badge": "🎶 Taylor Swift: 'Begin Again' Cobblestone Lanes",
        "badgeClass": "badge-swift",
        "coords": [
          48.86123,
          2.35819
        ]
      },
      {
        "name": "Place des Vosges",
        "badge": "🎶 Taylor Swift: 'Begin Again' Arcaded Square",
        "badgeClass": "badge-swift",
        "coords": [
          48.85561,
          2.36553
        ]
      },
      {
        "name": "Musée d'Orsay / Left Bank Quays (Quai de Conti)",
        "badge": "🎶 Taylor Swift: 'Begin Again' Seine Quays",
        "badgeClass": "badge-swift",
        "coords": [
          48.86,
          2.3266
        ]
      },
      {
        "name": "Saint-Germain-des-Prés (Place de Furstemberg & Café La Palette)",
        "badge": "🎶 Taylor Swift: 'Begin Again' Bike & Café Scene!",
        "badgeClass": "badge-swift",
        "coords": [
          48.854,
          2.336
        ]
      }
    ],
    "activities": [
      "• Late New Year's Day start via <u>Metro Line 7/1</u> to <u>Le Marais</u> historic aristocratic mansions, open bakeries & cobblestone lanes.",
      "• <u>Place des Vosges</u> 17th-century symmetrical red-brick arcaded pavilions (Taylor Swift <i>Begin Again</i>).",
      "• Ride <u>Paris Metro Line 1</u> (<u>Saint-Paul</u> ➔ <u>Louvre - Rivoli</u>, 3 stops / 5 min; replaces 3.8 km cross-city walk) and cross flat 300m <u>Pont des Arts</u>.",
      "• Short scenic stroll along <u>Seine riverbank quays</u> (<u>Quai de Conti</u> & <u>Quai Voltaire</u>) into <u>Saint-Germain-des-Prés</u> & <u>Place de Furstemberg</u>.",
      "• Unhurried seated coffee at <u>Café La Palette</u> on <u>Rue de Seine</u> (exact terrace from Taylor Swift's <i>Begin Again</i>), then <u>Metro Line 4/7</u> back to hotel."
    ],
    "stayTitle": "Break & Home Paris Italie (Night 4 of 5)",
    "stayDesc": "Porte d'Italie, Paris",
    "transitInfo": "🚇 Paris Metro Line 1 / 4 / 7 (€2.55 / ride · Free until 12:00)",
    "walkInfo": "~4.2 km · Easy (Metro Line 1 Saint-Paul ➔ Louvre-Rivoli cuts 3.8 km cross-city walk)",
    "keyTip": "Most shops are closed on New Year's Day, but Le Marais and Saint-Germain bakeries and cafes remain open and lively. Taking Metro 1 between Saint-Paul and Louvre-Rivoli keeps New Year's Day truly restful.",
    "costs": {
      "sightseeing": "Marais, Place des Vosges, Saint-Germain: Free ($0 AUD)",
      "transit": "€5.10 – €7.65 (2–3 × €2.55 Metro rides · Free pre-noon)",
      "stay": "€83.06 / night (Night 4 of 5)",
      "transitPay": {
        "mode": "wallet",
        "badge": "📲 Apple Wallet Navigo (Free Until 12:00)",
        "apps": "Citymapper + Bonjour RATP / IDFM",
        "note": "Metro is free until 12:00 noon on 01 Jan. After noon, tap virtual Navigo in Apple Wallet (load €2.55 Metro-RER tickets via Apple Pay; raw bank cards do NOT open Metro gates). Non-iPhone users: buy a €2 Navigo Easy card at machines with card/Apple Pay."
      },
      "totalHighlight": "Free Sightseeing ($0 AUD)"
    }
  },
  {
    "day": "Day 19",
    "date": "02 Jan 2027 (Sat)",
    "city": "Paris (Louvre, Champs-Élysées & Arc)",
    "country": "France",
    "weather": {
      "icon": "🌧️",
      "high": "9°",
      "low": "4°C",
      "cond": "Morning showers, PM rain",
      "note": "Enter Louvre dry via Carrousel",
      "tone": "rain",
      "city": "Paris",
      "url": "https://www.accuweather.com/en/fr/paris/623/january-weather/623"
    },
    "badgeClass": "badge-fr",
    "cardHighlight": "highlight-fr",
    "title": "Musée du Louvre (Booked 09:30), Historic Axis, Arc de Triomphe Vista & Farewell Dinner",
    "locations": [
      {
        "name": "Musée du Louvre (Cour Napoléon Glass Pyramid)",
        "coords": [
          48.86061,
          2.33764
        ]
      },
      {
        "name": "Jardin des Tuileries",
        "badge": "🎶 Taylor Swift: 'Begin Again' Site",
        "badgeClass": "badge-swift",
        "coords": [
          48.8638,
          2.3275
        ]
      },
      {
        "name": "Place de la Concorde (Luxor Obelisk)",
        "coords": [
          48.8656,
          2.3212
        ]
      },
      {
        "name": "Grand Palais & Pont Alexandre III",
        "badge": "🎶 Taylor Swift: 'Begin Again' Site",
        "badgeClass": "badge-swift",
        "coords": [
          48.86611,
          2.31245
        ]
      },
      {
        "name": "Av. des Champs-Élysées",
        "coords": [
          48.87181,
          2.30266
        ]
      },
      {
        "name": "Arc de Triomphe (Place Charles de Gaulle & Eternal Flame)",
        "coords": [
          48.87379,
          2.29503
        ]
      },
      {
        "name": "Galeries Lafayette Haussmann",
        "badge": "🎶 Taylor Swift: 'Begin Again' Rooftop Scene!",
        "badgeClass": "badge-swift",
        "coords": [
          48.87362,
          2.33211
        ]
      },
      {
        "name": "Parisian Farewell Dinner (Central Paris)",
        "coords": [
          48.852,
          2.342
        ]
      }
    ],
    "activities": [
      "• <u>Paris Metro Line 7</u> direct from <u>Porte d'Italie</u> to <u>Palais Royal - Musée du Louvre</u> (20 min; enter indoors via <u>Carrousel du Louvre</u> underground gallery or <u>Pyramid</u>).",
      "• <u>Musée du Louvre</u> (<b>Confirmed Ticket · 02/01/2027 @ 09:30 AM · €32.00 Paid</b>): focused 2.5h masterpiece loop (<i>Mona Lisa</i>, <i>Winged Victory</i> & <i>Venus de Milo</i>, with elevator shortcuts & bench breaks on marble floors).",
      "• Seated lunch near <u>Rue de Rivoli</u>, then flat 1.0 km Historic Axis walk through <u>Jardin des Tuileries</u> & <u>Place de la Concorde</u> Luxor Obelisk (Taylor Swift <i>Begin Again</i>) to <u>Pont Alexandre III</u> & <u>Grand Palais</u>.",
      "• Ride <u>Paris Metro Line 1</u> (<u>Champs-Élysées - Clemenceau</u> ➔ <u>Charles de Gaulle - Étoile</u>, 5 min; replaces exhausting 2.1 km uphill Champs-Élysées trek) for twilight <u>Av. des Champs-Élysées</u> & <u>Arc de Triomphe</u> vista & eternal flame (16:15 PM).",
      "• Take <u>RER Line A</u> (1 stop / 4 min from <u>Charles de Gaulle - Étoile</u> directly to <u>Auber</u> right beneath <u>Galeries Lafayette Haussmann</u>; cuts 3.5 km walk) for stained-glass tree & rooftop terrace (Taylor Swift <i>Begin Again</i>).",
      "• Celebratory Parisian farewell dinner in central <u>Paris</u>, then step-free <u>Metro Line 14</u> back to hotel."
    ],
    "stayTitle": "Break & Home Paris Italie (Night 5 of 5)",
    "stayDesc": "Porte d'Italie, Paris (Final night in France)",
    "transitInfo": "🚇 Paris Metro Line 7 / Line 1 / RER A / Line 14 (€2.55 / ride)",
    "walkInfo": "~6.5 km · Moderate (2.5h focused Louvre loop + Metro 1 uphill + RER A 1-stop; cut from ~16+ km)",
    "keyTip": "Confirmed Louvre ticket (02/01/2027 @ 09:30 AM · €32.00 non-EEA · Jean Aristide Belleza Aquino) allows entry via Carrousel, Pyramid, or Porte des Lions (until 17:15); Metro 14 Pyramides is step-free. Riding Metro 1 uphill to Étoile and 1-stop RER A to Auber slashes ~10 km off your hardest foot day while keeping every landmark intact.",
    "costs": {
      "sightseeing": "Musée du Louvre: €32.00 (Booked · 09:30 AM) · Arc de Triomphe: Exterior (Free) · Galeries Lafayette: Free",
      "transit": "€10.20 (4 × €2.55 Metro/RER rides)",
      "stay": "€83.06 / night (Night 5 of 5)",
      "transitPay": {
        "mode": "wallet",
        "badge": "📲 Apple Wallet Navigo (Not Raw Card)",
        "apps": "Citymapper + Bonjour RATP / IDFM (Metro 1 & RER A)",
        "note": "Tap virtual Navigo in Apple Wallet with Express Mode (load 4 × €2.55 Metro-Train-RER tickets via Apple Pay; works on Metro 7, Metro 1, RER A & Metro 14). Raw credit cards do NOT open Metro/RER gates (each traveler needs their own phone/Navigo card)."
      },
      "totalHighlight": "Paid Sightseeing: ~A$54 AUD (€32 Prepaid)"
    }
  },
  {
    "day": "Day 20",
    "date": "03 Jan 2027 (Sun)",
    "city": "Paris ➔ London",
    "country": "Transit",
    "weather": {
      "icon": "🌦️",
      "high": "10°",
      "low": "3°C",
      "cond": "Light morning rain, cloudy",
      "note": "Dry coat for 21:00 Bercy coach",
      "tone": "cloud",
      "city": "Paris",
      "url": "https://www.accuweather.com/en/fr/paris/623/january-weather/623"
    },
    "badgeClass": "badge-transit",
    "cardHighlight": "highlight-transit",
    "title": "Final Seine River Promenade & Overnight FlixBus N700 to UK",
    "locations": [
      {
        "name": "Break & Home Paris Italie (Check-out & Bag Storage)",
        "coords": [
          48.8207,
          2.3615
        ]
      },
      {
        "name": "Pont Alexandre III & Invalides Esplanade",
        "badge": "🎶 Taylor Swift: 'Begin Again' Seine Promenade",
        "badgeClass": "badge-swift",
        "coords": [
          48.8639,
          2.31356
        ]
      },
      {
        "name": "Latin Quarter & Boulevard Saint-Michel",
        "coords": [
          48.851,
          2.344
        ]
      },
      {
        "name": "Paris Bercy Seine Coach Terminal (210 Quai de Bercy)",
        "coords": [
          48.8355,
          2.3813
        ]
      },
      {
        "name": "FlixBus Route N700 (Direct Sleeper via Eurotunnel)",
        "coords": [
          50.93,
          1.81
        ]
      }
    ],
    "activities": [
      "• <u>Break & Home Paris Italie</u> check-out by 09:30 AM (official check-out 11:00 AM); store bags at front desk first.",
      "• Metro to <u>Invalides</u> for relaxed morning Seine walk across <u>Pont Alexandre III</u> & <u>Esplanade des Invalides</u> (10:15 AM).",
      "• Hop on <u>RER Line C</u> (<u>Invalides</u> ➔ <u>Saint-Michel Notre-Dame</u>, 2 stops / 5 min; replaces 3.4 km riverside walk) into <u>Latin Quarter</u> along <u>Boulevard Saint-Michel</u> & <u>Shakespeare and Company</u> for crêpes and souvenirs.",
      "• Collect stored bags (19:15 PM) & ride step-free automated <u>Metro Line 14</u> (with elevators for suitcases) to <u>Paris Bercy Seine Coach Terminal</u> (arrive 20:00 PM).",
      "• <u>FlixBus Route N700</u> sleeper departing at 21:00 (9:00 PM · Booking Ref: <b>338 920 9866</b> · Seats <b>20C &amp; 20E</b> · AUD $166.98 Paid) via <u>Eurotunnel</u> to <u>London Victoria Coach Station</u> (arr 05:25 AM)."
    ],
    "stayTitle": "Transit: FlixBus Route N700 Sleeper (Confirmed)",
    "stayDesc": "Paris Bercy Seine ➔ London Victoria Coach Station (21:00 ➔ 05:25+1d · Ref: 338 920 9866 · Seats 20C & 20E)",
    "transitInfo": "🚆 RER Line C + 🚇 Step-Free Metro 14 + 🚌 FlixBus N700 (21:00–05:25+1d · Ref 338 920 9866 · AUD $166.98 Paid)",
    "walkInfo": "~4.0 km · Easy (RER C Invalides ➔ Saint-Michel + step-free Metro 14 with luggage)",
    "keyTip": "Arrive at Bercy terminal by 20:15 (45 min prior). Metro Line 14 is 100% elevator-equipped for suitcases; have passports & UK entry/ETA documentation ready for French exit & UK Border Force at Calais/Eurotunnel.",
    "costs": {
      "sightseeing": "Free ($0 AUD)",
      "transit": "€7.65 (3 × €2.55 Metro/RER) + AUD $166.98 (FlixBus N700 Paid)",
      "stay": "Included on Sleeper Coach",
      "transitPay": {
        "mode": "wallet",
        "badge": "📲 Apple Wallet Navigo + Prepaid Coach",
        "apps": "Citymapper + Bonjour RATP / IDFM + FlixBus App",
        "note": "Tap virtual Navigo in Apple Wallet (€2.55/ride via Apple Pay; no raw card tap) for Metro, RER C & step-free Metro 14 to Bercy. FlixBus N700 to London is already prepaid (show app QR)."
      },
      "totalHighlight": "Free Sightseeing ($0 AUD)"
    }
  },
  {
    "day": "Day 21",
    "date": "04 Jan 2027 (Mon)",
    "city": "London ➔ Southampton",
    "country": "United Kingdom",
    "weather": {
      "icon": "🌥️",
      "high": "8°",
      "low": "2°C",
      "cond": "Cloudy & crisp winter AM",
      "note": "05:25 arr · 13:00 coach to Soton",
      "tone": "cloud",
      "city": "London / Soton",
      "url": "https://www.accuweather.com/en/gb/london/ec4a-2/january-weather/328328"
    },
    "badgeClass": "badge-uk",
    "cardHighlight": "highlight-uk",
    "title": "Arrival at London Victoria & National Express 032 Return to Southampton (Confirmed)",
    "locations": [
      {
        "name": "London Victoria Coach Station (164 Buckingham Palace Rd)",
        "coords": [
          51.4925,
          -0.1481
        ]
      },
      {
        "name": "Victoria Station & Eccleston Yards (Breakfast & Left Luggage)",
        "coords": [
          51.4952,
          -0.1441
        ]
      },
      {
        "name": "Southampton Coach Station (Harbour Parade, SO15 1BA)",
        "coords": [
          50.9060,
          -1.4089
        ]
      },
      {
        "name": "Southampton Residence",
        "coords": [
          50.9076,
          -1.4137
        ]
      }
    ],
    "activities": [
      "• <u>FlixBus Route N700</u> arrives at <u>London Victoria Coach Station</u> at 05:25 AM (same terminal complex as your Southampton coach, zero Tube transfer to Waterloo needed!).",
      "• Relaxed seated English breakfast & hot tea at <u>Victoria Station</u> (400m flat walk) or <u>Eccleston Yards</u>; optionally drop bags at <u>Victoria Rail Station Excess Baggage</u> (opens 07:00) or <u>Victoria Coach Station Left Luggage</u> (opens 08:00) for a hands-free stroll past Westminster / Buckingham Palace.",
      "• Return to <u>London Victoria Coach Station (Departures Hall)</u> by 12:45–12:50 (10+ min early) to board confirmed <u>National Express Service 032</u> (Trip AOZQ · Ticket: QTZBK0EX · 2x Adult Standard Fare).",
      "• Depart 13:00 ➔ Arrive <u>Southampton Coach Station (Harbour Parade)</u> at 15:55 (2h 55m direct); return safely to <u>Southampton residence</u>. Tour complete!"
    ],
    "stayTitle": "UK Family Residence",
    "stayDesc": "Southampton, United Kingdom (Home sweet home!)",
    "transitInfo": "🚌 FlixBus N700 (Arr 05:25) + 🚌 National Express 032 Direct (13:00–15:55 · Prepaid · Ref: QTZBK0EX)",
    "walkInfo": "~0.8 km · Very Light (Same-terminal transfer at Victoria Coach Station; optional morning stroll)",
    "keyTip": "Zero Waterloo Tube transfer or SWR train ticket needed! Track National Express 032 live 2 hours prior (11:00 AM) via Coach Tracker, arrive at Departures Hall by 12:50 PM, and finish hot food/coffee before boarding (hot food & alcohol are not permitted onboard).",
    "costs": {
      "sightseeing": "Free ($0 AUD)",
      "transit": "Prepaid (FlixBus N700 + National Express 032)",
      "stay": "Free (Family Home)",
      "transitPay": {
        "mode": "tap",
        "badge": "✅ Prepaid Return Coach (Zero Extra Rail)",
        "apps": "National Express App (Coach Tracker) + Citymapper / TfL Go",
        "note": "National Express 032 (13:00 Victoria ➔ 15:55 Southampton, Ref QTZBK0EX) is already prepaid (show offline QR ticket), skipping the Waterloo Tube transfer and saving separate rail fares. If you use optional London Tube/Bus during the 05:25–12:50 morning wait, tap Apple Pay or contactless card directly."
      },
      "totalHighlight": "Prepaid Return · Tour Complete!"
    }
  }
];

let currentItineraryView = 'table';
let currentItineraryFilter = 'all';

// Focus on a specific day stop on the map
function focusDayOnMap(item) {
  const mapElem = document.getElementById('interactiveMap');
  if (mapElem) {
    mapElem.scrollIntoView({ behavior: 'smooth' });
  }
  if (typeof map !== 'undefined' && map && typeof map.flyTo === 'function') {
    isProgrammaticZoom = true;
    map.flyTo(item.coords, DETAIL_ZOOM, { duration: 1.0 });

    // Find matching destination marker (strictly following master itinerary flow)
    let destIndex = -1;
    if (item.day) {
      const dayNum = parseInt(item.day.replace(/\D+/g, ''), 10);
      if (dayNum === 1) destIndex = 0; // London & Southampton
      else if (dayNum >= 2 && dayNum <= 4) destIndex = 1; // Amsterdam & The Hague
      else if (dayNum >= 5 && dayNum <= 6) destIndex = 2; // Cologne & Düsseldorf
      else if (dayNum >= 7 && dayNum <= 8) destIndex = 3; // Frankfurt am Main & Temple
      else if (dayNum >= 9 && dayNum <= 10) destIndex = 4; // Strasbourg & Colmar (Kehl Base)
      else if (dayNum === 11) destIndex = 5; // Lucerne & Lauterbrunnen Base (No Zurich)
      else if (dayNum === 12) destIndex = 6; // Wengen & Jungfraujoch (Flex Day A)
      else if (dayNum === 13) destIndex = 7; // Grindelwald First & Iseltwald (Flex Day C)
      else if (dayNum === 14) destIndex = 8; // Mürren & Schilthorn (Flex Day B)
      else if (dayNum === 15) destIndex = 9; // Bern Temple, Old Town & TGV 9780 to Paris
      else if (dayNum >= 16 && dayNum <= 19) destIndex = 10; // Paris & Versailles
      else if (dayNum >= 20 && dayNum <= 21) destIndex = 11; // London & Southampton Return
    }
    if (destIndex === -1) {
      destIndex = destinationData.findIndex(d => 
        item.city.toLowerCase().includes(d.name.toLowerCase().split(' ')[0]) || 
        d.name.toLowerCase().includes(item.city.toLowerCase())
      );
    }
    if (destIndex !== -1) {
      setActiveItineraryStop(destIndex);
      setTimeout(() => {
        if (markers && markers[destIndex]) {
          markers[destIndex].openPopup();
        }
        isProgrammaticZoom = false;
      }, 800);
    } else {
      setTimeout(() => {
        isProgrammaticZoom = false;
      }, 800);
    }
  }
}

// Helper for Day Route Map Thumbnail in Location Column (Unified Interactive Step-by-Step Maps — All 21 Days)
const dayMapConfigs = {
  'Day 1': {
    url: 'public/maps/trip_interactive_map.html?day=day1',
    title: 'Day 1 (Dec 15) · Southampton ➔ London Victoria ➔ Eurotunnel Step Map',
    key: 'day1',
    img: 'public/img/step_day1_map.png',
    badge: '🗺️ Interactive Step Map (① ➔ ③)'
  },
  'Day 2': {
    url: 'public/maps/trip_interactive_map.html?day=day2',
    title: 'Day 2 (Dec 16) · Amsterdam Canal Ring &amp; Light Festival Step Map',
    key: 'day2',
    img: 'public/img/step_day2_map.png',
    badge: '🗺️ Interactive Step Map (① ➔ ⑤)'
  },
  'Day 3': {
    url: 'public/maps/trip_interactive_map.html?day=day3',
    title: 'Day 3 (Dec 17) · Zaanse Schans, Museumplein &amp; Jordaan Step Map',
    key: 'day3',
    img: 'public/img/step_day3_map.png',
    badge: '🗺️ Interactive Step Map (① ➔ ⑤)'
  },
  'Day 4': {
    url: 'public/maps/trip_interactive_map.html?day=day4',
    title: 'Day 4 (Dec 18) · The Hague Temple, Peace Palace &amp; ICC Step Map',
    key: 'day4',
    img: 'public/img/step_day4_map.png',
    badge: '🗺️ Interactive Step Map (① ➔ ⑤)'
  },
  'Day 5': {
    url: 'public/maps/trip_interactive_map.html?day=day5',
    title: 'Day 5 (Dec 19) · Düsseldorf (Benrath, Altstadt &amp; Little Tokyo) ➔ Cologne Step Map',
    key: 'day5',
    img: 'public/img/step_day5_map.png',
    badge: '🗺️ Interactive Step Map (① ➔ ④)'
  },
  'Day 6': {
    url: 'public/maps/trip_interactive_map.html?day=day6',
    title: 'Day 6 (Dec 20) · Cologne Flora, Kölner Dom, Bridge &amp; Markets Step Map',
    key: 'day6',
    img: 'public/img/step_day6_map.png',
    badge: '🗺️ Interactive Step Map (① ➔ ⑦)'
  },
  'Day 7': {
    url: 'public/maps/trip_interactive_map.html?day=day7',
    title: 'Day 7 (Dec 21) · Cologne CGN ➔ Frankfurt FlixBus X68 &amp; Markets Step Map',
    key: 'day7',
    img: 'public/img/step_day7_map.png',
    badge: '🗺️ Interactive Step Map (① ➔ ③)'
  },
  'Day 8': {
    url: 'public/maps/trip_interactive_map.html?day=day8',
    title: 'Day 8 (Dec 22) · Frankfurt Palmengarten, Zeil &amp; Temple Step Map',
    key: 'day8',
    img: 'public/img/step_day8_map.png',
    badge: '🗺️ Interactive Step Map (① ➔ ④)'
  },
  'Day 9': {
    url: 'public/maps/trip_interactive_map.html?day=day9',
    title: 'Day 9 (Dec 23) · Kehl, Strasbourg Cathedral &amp; Petite-France Step Map',
    key: 'day9',
    img: 'public/img/step_day9_map.png',
    badge: '🗺️ Interactive Step Map (① ➔ ⑥)'
  },
  'Day 10': {
    url: 'public/maps/trip_interactive_map.html?day=day10',
    title: 'Day 10 (Dec 24) · Colmar Beauty &amp; the Beast Fairytale Step Map',
    key: 'day10',
    img: 'public/img/step_day10_map.png',
    badge: '🗺️ Interactive Step Map (① ➔ ⑤)'
  },
  'Day 11': {
    url: 'public/maps/trip_interactive_map.html?day=day11',
    title: 'Day 11 (Dec 25) · Lucerne &amp; Midday Brünig Express Swisstopo Map',
    key: 'day11',
    img: 'public/img/step_day11_map.png',
    badge: '🗺️ Swisstopo Step Map (① ➔ ④)'
  },
  'Day 12': {
    url: 'public/maps/trip_interactive_map.html?day=day12',
    title: 'Day 12 (Flex Day A) · Jungfraujoch &amp; Grindelwald First Loop Swisstopo Map',
    key: 'day12',
    img: 'public/img/step_day12_map.png',
    badge: '🗺️ Swisstopo Step Map (① ➔ ⑦)'
  },
  'Day 13': {
    url: 'public/maps/trip_interactive_map.html?day=day13',
    title: 'Day 13 (Flex Day C) · CLOY Lakes, Iseltwald &amp; Sigriswil Bridge Swisstopo Map',
    key: 'day13',
    img: 'public/img/step_day13_map.png',
    badge: '🗺️ Swisstopo Step Map (① ➔ ⑤)'
  },
  'Day 14': {
    url: 'public/maps/trip_interactive_map.html?day=day14',
    title: 'Day 14 (Flex Day B) · Mürren &amp; Schilthorn 2,970m Loop Swisstopo Map',
    key: 'day14',
    img: 'public/img/step_day14_map.png',
    badge: '🗺️ Swisstopo Step Map (① ➔ ⑦)'
  },
  'Day 15': {
    url: 'public/maps/trip_interactive_map.html?day=day15',
    title: 'Day 15 (Dec 29) · Bern Temple, Genève IR 2526 &amp; TGV 9780 Swisstopo Map',
    key: 'day15',
    img: 'public/img/step_day15_map.png',
    badge: '🗺️ Swisstopo Step Map (① ➔ ④)'
  },
  'Day 16': {
    url: 'public/maps/trip_interactive_map.html?day=day16',
    title: 'Day 16 (Dec 30) · Palace of Versailles &amp; Paris France Temple Step Map',
    key: 'day16',
    img: 'public/img/step_day16_map.png',
    badge: '🗺️ Interactive Step Map (① ➔ ⑤)'
  },
  'Day 17': {
    url: 'public/maps/trip_interactive_map.html?day=day17',
    title: 'Day 17 (Dec 31) · Île de la Cité, Panthéon &amp; Champs-Élysées NYE Step Map',
    key: 'day17',
    img: 'public/img/step_day17_map.png',
    badge: '🗺️ Interactive Step Map (① ➔ ⑥)'
  },
  'Day 18': {
    url: 'public/maps/trip_interactive_map.html?day=day18',
    title: 'Day 18 (Jan 1) · Le Marais, Place des Vosges &amp; Saint-Germain Step Map',
    key: 'day18',
    img: 'public/img/step_day18_map.png',
    badge: '🗺️ Interactive Step Map (① ➔ ⑤)'
  },
  'Day 19': {
    url: 'public/maps/trip_interactive_map.html?day=day19',
    title: 'Day 19 (Jan 2) · Louvre, Historic Axis, Arc &amp; Galeries Lafayette Step Map',
    key: 'day19',
    img: 'public/img/step_day19_map.png',
    badge: '🗺️ Interactive Step Map (① ➔ ⑥)'
  },
  'Day 20': {
    url: 'public/maps/trip_interactive_map.html?day=day20',
    title: 'Day 20 (Jan 3) · Final Seine Walk, Latin Quarter &amp; FlixBus N700 Step Map',
    key: 'day20',
    img: 'public/img/step_day20_map.png',
    badge: '🗺️ Interactive Step Map (① ➔ ④)'
  },
  'Day 21': {
    url: 'public/maps/trip_interactive_map.html?day=day21',
    title: 'Day 21 (Jan 4) · London Victoria ➔ Southampton Return Coach Step Map',
    key: 'day21',
    img: 'public/img/step_day21_map.png',
    badge: '🗺️ Interactive Step Map (① ➔ ②)'
  }
};

// Exact Google Maps deep-link query overrides for transit legs, hotels, temples, and multi-site pins
const locationMapsOverrides = {
  'Southampton Coach Station (Harbour Parade, SO15 1BA)': 'Southampton Coach Station, Harbour Parade, Southampton SO15 1BA, United Kingdom',
  'London Victoria Coach Station (164 Buckingham Palace Rd)': 'London Victoria Coach Station, 164 Buckingham Palace Rd, London',
  'London Victoria Coach Station': 'London Victoria Coach Station, 164 Buckingham Palace Rd, London',
  'Victoria Station & Eccleston Yards (Breakfast & Left Luggage)': 'Eccleston Yards, London Victoria, United Kingdom',
  'FlixBus Route N824 (Eurotunnel / Dover)': 'Port of Dover, United Kingdom',
  'Amsterdam Central Station (De Ruijterkade 153)': 'De Ruijterkade 153, Amsterdam, Netherlands',
  'Amsterdam Hostel Leidseplein (Korte Leidsedwarsstraat 79)': 'Amsterdam Hostel Leidseplein, Korte Leidsedwarsstraat 79, Amsterdam',
  'Amsterdam Hostel Leidseplein': 'Amsterdam Hostel Leidseplein, Korte Leidsedwarsstraat 79, Amsterdam',
  'Dam': 'Dam Square, Amsterdam, Netherlands',
  'Vondelpark Pavilion & Entrance': 'Vondelpark, Amsterdam, Netherlands',
  'Zaanse Schans (Zaandam)': 'Zaanse Schans, Zaandam, Netherlands',
  'De Gooyer Windmill & Brouwerij \'t IJ': 'De Gooyer Windmill, Amsterdam, Netherlands',
  'Museumplein': 'Museumplein, Amsterdam, Netherlands',
  'Rijksmuseum (Exterior Architecture & Gardens)': 'Rijksmuseum, Amsterdam, Netherlands',
  'Van Gogh Museum (Exterior & Museumplein Grounds)': 'Van Gogh Museum, Amsterdam, Netherlands',
  'Jordaan': 'Jordaan, Amsterdam, Netherlands',
  'Albert Cuyp Markt (Amsterdam)': 'Albert Cuyp Markt, Amsterdam, Netherlands',
  'Anne Frank House (Amsterdam)': 'Anne Frank House, Amsterdam, Netherlands',
  'The Hague Netherlands Temple (Osylaan 2, Zoetermeer)': 'The Hague Netherlands Temple, Osylaan 2, 2722 CV Zoetermeer, Netherlands',
  'Amsterdam Sloterdijk (FlixBus 011 · Zone 1)': 'Amsterdam Sloterdijk, Piarcoplein, 1043 DW Amsterdam, Netherlands',
  'Düsseldorf Central Bus Station (Worringer Str. 140) & Hbf Lockers': 'Worringer Straße 140, 40210 Düsseldorf, Germany',
  'DB Regional Express (Düsseldorf Hbf ➔ Köln Hbf)': 'Düsseldorf Hauptbahnhof, Düsseldorf, Germany',
  'Room in Cologne (Brucknerstraße 3, Lindenthal)': 'Brucknerstraße 3, 50931 Cologne, Germany',
  'Old Town Cologne 1922 e.V.': 'Alter Markt, Cologne, Germany',
  'Sunday Worship (Cologne)': 'The Church of Jesus Christ of Latter-day Saints, Cologne, Germany',
  'Flora und Botanischer Garten Köln': 'Flora und Botanischer Garten Köln, Cologne, Germany',
  'DB Regional Express (Köln Hbf ➔ Düsseldorf-Benrath)': 'Düsseldorf-Benrath Bahnhof, Düsseldorf, Germany',
  'Schlosspark Benrath': 'Schlosspark Benrath, Düsseldorf, Germany',
  'Classic Remise Düsseldorf (Optional)': 'Classic Remise Düsseldorf, Germany',
  'Rheinuferpromenade & Altstadt Markets': 'Rheinuferpromenade, Düsseldorf, Germany',
  'Little Tokyo Düsseldorf (Immermannstraße)': 'Immermannstraße, Düsseldorf, Germany',
  'Cologne Airport CGN (Terminal 2 · FlixBus X68)': 'Busbahnhof Flughafen Köln Bonn Terminal 2, 51147 Cologne, Germany',
  'Frankfurt Central Station (FlixBus X68 · Stuttgarter Str. 26)': 'Stuttgarter Straße 26, 60329 Frankfurt am Main, Germany',
  'Premier Inn Frankfurt City Centre': 'Premier Inn Frankfurt City Centre, Frankfurt am Main, Germany',
  'Premier Inn Frankfurt': 'Premier Inn Frankfurt City Centre, Frankfurt am Main, Germany',
  'New Old Town (Neue Altstadt)': 'Neue Altstadt, Frankfurt am Main, Germany',
  'Römerberg': 'Römerberg, Frankfurt am Main, Germany',
  'Museumsufer & Main Riverside': 'Museumsufer, Frankfurt am Main, Germany',
  'Zeil & Frankfurt City Center': 'MyZeil, Zeil, Frankfurt am Main, Germany',
  'S-Bahn Line S5 (Taunus hills)': 'Bahnhof Friedrichsdorf, Germany',
  'Frankfurt Germany Temple (Talstraße 10, 61381 Friedrichsdorf)': 'Frankfurt Germany Temple, Talstraße 10, 61381 Friedrichsdorf, Germany',
  'FlixBus Route N13 (Frankfurt ➔ Strasbourg)': 'Strasbourg Place de l\'Étoile, France',
  'B&B Hotel Kehl (Allensteiner Str. 15, Kehl)': 'B&B HOTEL Kehl, Allensteiner Str. 15, 77694 Kehl, Germany',
  'B&B Hotel Kehl': 'B&B HOTEL Kehl, Allensteiner Str. 15, 77694 Kehl, Germany',
  'Palais Rohan': 'Palais Rohan, Strasbourg, France',
  'Barrage Vauban': 'Barrage Vauban, Strasbourg, France',
  'Christkindelsmärik (Place Broglie)': 'Place Broglie, Strasbourg, France',
  'SNCF TER Train (Strasbourg ➔ Colmar)': 'Gare de Colmar, France',
  'FlixBus Route N846 (Strasbourg ➔ Lucerne)': 'Luzern Landenberg, Lucerne, Switzerland',
  'Bahnhof Luzern (SBB Luggage Lockers · ONLY 1 Locker)': 'Bahnhof Luzern, Lucerne, Switzerland',
  'Chapel Bridge (Kapellbrücke & Water Tower, Lucerne)': 'Kapellbrücke, Lucerne, Switzerland',
  'Old Town Lucerne (Weinmarkt, Hirschenplatz, Kornmarkt & Kapellplatz)': 'Weinmarkt, Lucerne, Switzerland',
  'Lion Monument (Löwendenkmal, Lucerne)': 'Lion Monument, Lucerne, Switzerland',
  'Luzern-Interlaken Express (11:06 Midday Daylight · Lake Lungern)': 'Lungerersee, Lungern, Switzerland',
  'Interlaken Ost (13:05 BOB Lauterbrunnen Carriage)': 'Interlaken Ost, Switzerland',
  'Valley Hostel (Fuhren 423, Lauterbrunnen) & Staubbach Falls': 'Valley Hostel, Fuhren 423, 3822 Lauterbrunnen, Switzerland',
  'Valley Hostel / Lauterbrunnen Station (07:55 AM Start)': 'Lauterbrunnen Bahnhof, Switzerland',
  'Jungfraujoch (\'Top of Europe\', 3,454m) & Ice Palace': 'Jungfraujoch, Switzerland',
  'Eiger Express 3S Cable Car ➔ Grindelwald Terminal': 'Grindelwald Terminal, Switzerland',
  'Zweilütschinen Station (BOB Return ➔ Valley Hostel)': 'Zweilütschinen Bahnhof, Switzerland',
  'Valley Hostel / Lauterbrunnen (08:33 / 09:03 AM)': 'Valley Hostel, Fuhren 423, 3822 Lauterbrunnen, Switzerland',
  'Iseltwald Pier / Landing Stage (PostBus 103)': 'Iseltwald Landing Stage, Switzerland',
  'Victoria-Jungfrau Grand Hotel & Höhematte Park (Interlaken)': 'Victoria-Jungfrau Grand Hotel, Höheweg 41, Interlaken, Switzerland',
  'Lake Thun North Shore (STI Bus 21 Interlaken West ➔ Gunten)': 'Gunten, Switzerland',
  'Panoramabrücke Sigriswil (340m Suspension Bridge)': 'Panoramabrücke Sigriswil, Switzerland',
  'Oberhofen Castle & Thun Old Town / Castle (STI Bus 25)': 'Schloss Thun, Thun, Switzerland',
  'Valley Hostel (Fast SBB + BOB Return ~17:30–18:00)': 'Valley Hostel, Fuhren 423, 3822 Lauterbrunnen, Switzerland',
  'Valley Hostel ➔ Grütschalp Cable Car Station (5m walk)': 'Bergbahn Lauterbrunnen-Mürren, Lauterbrunnen, Switzerland',
  'Grütschalp Cable Car & BLM Cliff Train': 'Grütschalp, Switzerland',
  'Mürren Car-Free Alpine Village (1,638m)': 'Mürren, Switzerland',
  'Birg (2,677m) & Cliffside Glass Thrill Walk': 'Thrill Walk Birg, Mürren, Switzerland',
  'Schilthorn / Piz Gloria (2,970m · 007 Summit)': 'Schilthorn Piz Gloria, Switzerland',
  'Stechelberg Direct Cable Car (<4 min · Least Tiring!)': 'Stechelberg Schilthornbahn, Switzerland',
  'PostBus 141 (FREE w/ Guest Card · past Staubbach Falls)': 'Staubbach Falls, Lauterbrunnen, Switzerland',
  'Wengen Village & Reformed Church Overlook': 'Reformierte Kirche Wengen, Switzerland',
  'Kleine Scheidegg (2,061m)': 'Kleine Scheidegg, Switzerland',
  'Jungfraujoch (\'Top of Europe\', 3,454m)': 'Jungfraujoch, Switzerland',
  'Aletsch Glacier & Sphinx Observatory': 'Sphinx Observatory, Jungfraujoch, Switzerland',
  'Ice Palace (Eispalast)': 'Ice Palace Jungfraujoch, Switzerland',
  'Grindelwald First (2,168m) & First Cliff Walk by Tissot': 'First Cliff Walk by Tissot, Grindelwald, Switzerland',
  'Valley Hostel (06:20 AM Checkout)': 'Valley Hostel, Fuhren 423, 3822 Lauterbrunnen, Switzerland',
  'Bern Hauptbahnhof (Lockers & CHF 6 Libero Day Pass)': 'Bern Hauptbahnhof, Switzerland',
  'Bern Switzerland Temple (Zollikofen)': 'Bern Switzerland Temple, Tempelstrasse 2, 3052 Zollikofen, Switzerland',
  'Altstadt Bern UNESCO-Weltkulturerbe & Zytglogge': 'Zytglogge, Bern, Switzerland',
  'Berner Münster, Bear Park & Rosengarten (Bus 10)': 'Rosengarten, Bern, Switzerland',
  'SBB IR 2526 (STRICT 16:04 Bern Plat 7 ➔ Genève 18:05)': 'Genève Cornavin, Switzerland',
  'TGV Lyria 9780 (18:23 Genève Plat 7 ➔ Paris 21:42)': 'Paris Gare de Lyon, France',
  'Break & Home Paris Italie (~22:15 PM Arrival)': 'Break & Home Paris Italie, Porte de Choisy, Paris, France',
  'Break & Home Paris Italie (08:00 AM Departure)': 'Break & Home Paris Italie, Porte de Choisy, Paris, France',
  'Break & Home Paris Italie (Afternoon Rest & Prep)': 'Break & Home Paris Italie, Porte de Choisy, Paris, France',
  'Break & Home Paris Italie (Check-out & Bag Storage)': 'Break & Home Paris Italie, Porte de Choisy, Paris, France',
  'Palace of Versailles (Château de Versailles)': 'Palace of Versailles, Versailles, France',
  'Hall of Mirrors (Galerie des Glaces)': 'Hall of Mirrors, Palace of Versailles, France',
  'Gardens of Versailles & Grand Canal': 'Gardens of Versailles, France',
  'Paris France Temple (46 Bd Saint-Antoine, Le Chesnay)': 'Paris France Temple, 46 Boulevard Saint-Antoine, 78150 Le Chesnay-Rocquencourt, France',
  'Temple Reflection Gardens & Patron Courtyard': 'Paris France Temple, 46 Boulevard Saint-Antoine, 78150 Le Chesnay-Rocquencourt, France',
  'Versailles Château Rive Gauche (RER C Return)': 'Gare de Versailles Château Rive Gauche, France',
  'Île de la Cité & Square du Vert-Galant': 'Square du Vert-Galant, Paris, France',
  'Panthéon': 'Panthéon, Paris, France',
  'Jardin du Luxembourg & Luxembourg Palace': 'Jardin du Luxembourg, Paris, France',
  'Espl. du Trocadéro': 'Esplanade du Trocadéro, Paris, France',
  'Champs-Élysées NYE Countdown': 'Avenue des Champs-Élysées, Paris, France',
  'Musée d\'Orsay / Left Bank Quays (Quai de Conti)': 'Quai de Conti, Paris, France',
  'Saint-Germain-des-Prés (Place de Furstemberg & Café La Palette)': 'Café La Palette, 43 Rue de Seine, Paris, France',
  'Musée du Louvre (Cour Napoléon Glass Pyramid)': 'Musée du Louvre, Paris, France',
  'Grand Palais & Pont Alexandre III': 'Pont Alexandre III, Paris, France',
  'Arc de Triomphe (Place Charles de Gaulle & Eternal Flame)': 'Arc de Triomphe, Paris, France',
  'Parisian Farewell Dinner (Central Paris)': 'Latin Quarter, Paris, France',
  'Pont Alexandre III & Invalides Esplanade': 'Pont Alexandre III, Paris, France',
  'Latin Quarter & Boulevard Saint-Michel': 'Boulevard Saint-Michel, Paris, France',
  'Paris Bercy Seine Coach Terminal (210 Quai de Bercy)': 'Gare Routière de Paris Bercy Seine, 210 Quai de Bercy, Paris, France',
  'FlixBus Route N700 (Direct Sleeper via Eurotunnel)': 'Eurotunnel Calais Terminal, France',
  'Southampton Residence': 'Southampton, United Kingdom'
};

function getLocationMapsUrl(loc, item) {
  if (!loc) return 'https://www.google.com/maps';
  if (loc.mapsUrl) return loc.mapsUrl;
  const rawName = (loc.name || '').trim();
  if (locationMapsOverrides[rawName]) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(locationMapsOverrides[rawName]);
  }
  const cleanName = rawName
    .replace(/\s*\((?:Exterior[^)]*|Optional|Check-out|Cathedral|[^)]*m)\)/gi, '')
    .trim();
  const cityRaw = (item && item.city ? item.city : '').split('➔').pop().replace(/\([^)]*\)/g, '').trim();
  const countryRaw = item && item.country && item.country !== 'Transit' ? item.country : '';
  const parts = [cleanName];
  if (cityRaw && !cleanName.toLowerCase().includes(cityRaw.toLowerCase().split('&')[0].trim())) {
    parts.push(cityRaw);
  }
  if (countryRaw && !parts.join(' ').toLowerCase().includes(countryRaw.toLowerCase())) {
    parts.push(countryRaw);
  }
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(parts.join(', '));
}

function getMapThumbnailHtml(day) {
  const conf = dayMapConfigs[day];
  if (!conf) return '';
  return `
    <div class="loc-map-thumb-card" onclick="openRouteMapModal('${conf.url}', '${conf.title}', '${conf.key}')" title="Click to open interactive route map">
      <div class="loc-map-thumb-img-wrap">
        <img src="${conf.img}" alt="${conf.title}" loading="lazy" class="loc-map-thumb-img" />
        <div class="loc-map-thumb-overlay">
          <span class="loc-map-expand-btn">🔍 Interactive Map</span>
        </div>
      </div>
      <div class="loc-map-thumb-caption">
        <span class="loc-map-thumb-badge">${conf.badge}</span>
        <span class="loc-map-thumb-sub">Tap to explore ➔</span>
      </div>
    </div>`;
}

// Render Master Itinerary Table
function renderItineraryTable(filter = 'all') {
  const tbody = document.getElementById('itineraryTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';

  itineraryData.forEach((item) => {
    if (filter !== 'all') {
      if (filter === 'France' && item.country !== 'France') return;
      if (filter === 'Switzerland' && item.country !== 'Switzerland') return;
      if (filter === 'Netherlands' && item.country !== 'Netherlands') return;
      if (filter === 'Germany' && item.country !== 'Germany') return;
      if (filter === 'Transit' && item.country !== 'Transit') return;
    }

    const tr = document.createElement('tr');
    tr.className = `itinerary-table-row row-${item.badgeClass}`;
    tr.setAttribute('data-country', item.country);
    tr.id = 'tableRow-' + (item.day || '').replace(/\s+/g, '-');
    tr.setAttribute('data-day', item.day || '');

    const pinsHtml = (item.locations || []).map(loc => {
      const mapsUrl = getLocationMapsUrl(loc, item);
      const safeTitle = (loc.name || '').replace(/"/g, '&quot;');
      const badgeHtml = loc.badge ? `<span class="table-pin-culture-badge ${loc.badgeClass || ''}">${loc.badge}</span>` : '';
      return `<li class="table-pin-item"><span class="pin-name-text"><a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="pin-maps-link" title="Open ${safeTitle} in Google Maps"><strong>${loc.name}</strong><span class="pin-maps-ext" aria-hidden="true">↗</span></a></span>${badgeHtml}</li>`;
    }).join('');

    const activitiesHtml = Array.isArray(item.activities)
      ? `<div class="table-activities-list">
          ${item.activities.map(act => `<div class="table-activity-item">${act}</div>`).join('')}
        </div>`
      : `<p class="table-activity-item">${item.activities}</p>`;

    const subcardHtml = `
      <div class="table-meta-subcard">
        <div class="meta-subcard-item">
          <span class="meta-subcard-icon">🏨</span>
          <div class="meta-subcard-content">
            <strong>${item.stayTitle || ''}</strong>
            <div class="meta-subcard-desc">${item.stayDesc || ''}</div>
          </div>
        </div>
        ${item.transitInfo ? `
        <div class="meta-subcard-item">
          <span class="meta-subcard-icon">🚌</span>
          <div class="meta-subcard-content">
            <em>${item.transitInfo}</em>
          </div>
        </div>` : ''}
        ${item.walkInfo ? `
        <div class="meta-subcard-item">
          <span class="meta-subcard-icon">👟</span>
          <div class="meta-subcard-content">
            <span class="walk-pace-text">${item.walkInfo}</span>
          </div>
        </div>` : ''}
      </div>`;

    const tipHtml = item.keyTip ? `<div class="table-day-tip">💡 <strong>Day Tip:</strong> ${item.keyTip}</div>` : '';

    const costs = item.costs || { sightseeing: 'Free', transit: '-', stay: '-' };
    const transitPayHtml = costs.transitPay ? `
        <div class="transit-pay-box pay-mode-${costs.transitPay.mode || 'app'}">
          <div class="transit-pay-head">
            <span class="transit-pay-lbl">💳 How to Pay Transit</span>
            <span class="transit-pay-badge">${costs.transitPay.badge}</span>
          </div>
          ${costs.transitPay.apps ? `<div class="transit-pay-apps"><strong>📱 Live App:</strong> ${costs.transitPay.apps}</div>` : ''}
          <div class="transit-pay-note">${costs.transitPay.note}</div>
        </div>` : '';
    const costBoxHtml = `
      <div class="table-cost-box">
        <div class="cost-line"><span class="cost-lbl">🎟️ Sightseeing:</span> <span class="cost-val">${costs.sightseeing}</span></div>
        <div class="cost-line"><span class="cost-lbl">🚆 Transit:</span> <span class="cost-val">${costs.transit}</span></div>
        <div class="cost-line"><span class="cost-lbl">🏨 Lodging:</span> <span class="cost-val">${costs.stay}</span></div>
        ${transitPayHtml}
        ${costs.totalHighlight ? `<div class="cost-highlight-badge">${costs.totalHighlight}</div>` : ''}
      </div>`;

    const w = item.weather;
    const weatherCardHtml = w ? `
      <a href="${w.url}" target="_blank" rel="noopener noreferrer" class="day-weather-card weather-tone-${w.tone || 'cloud'}" title="Open live AccuWeather forecast for ${w.city}">
        <div class="weather-top-row">
          <span class="weather-icon">${w.icon}</span>
          <span class="weather-temp">${w.high} / ${w.low}</span>
        </div>
        <div class="weather-cond">${w.cond}</div>
        ${w.note ? `<div class="weather-note">${w.note}</div>` : ''}
        <div class="weather-source">AccuWeather · ${w.city} ↗</div>
      </a>` : '';

    tr.innerHTML = `
      <td class="col-table-day">
        <div class="day-cell-top">
          <div class="table-day-badge">${item.day}</div>
          <div class="table-date-str">${item.date}</div>
          <span class="badge-country ${item.badgeClass}">${item.country}</span>
        </div>
        ${weatherCardHtml}
      </td>
      <td class="col-table-loc">
        <div class="table-loc-city">📍 ${item.city}</div>
        <ul class="table-pins-list">
          ${pinsHtml}
        </ul>
        ${getMapThumbnailHtml(item.day)}
      </td>
      <td class="col-table-plan">
        <div class="table-plan-title">${item.title}</div>
        ${activitiesHtml}
        ${subcardHtml}
        ${tipHtml}
        ${item.day === 'Day 17' ? `<details class="nye-details-accordion" style="margin-top: 10px; background: #faf5ff; border: 1px solid #d8b4fe; border-radius: 8px; padding: 8px 12px;">
  <summary style="font-weight: 700; color: #7e22ce; font-size: 12.5px; cursor: pointer; user-select: none;">
    🎆 Arc de Triomphe NYE Fireworks Guide (Sweet Spot No. 100–110 &amp; Free Metro) ▾
  </summary>
  <div class="nye-fireworks-guide-card" style="margin-top: 10px;">
    <div class="nye-sweet-spot-box">
      <div class="nye-sweet-spot-title">
        <span>📍</span>
        <span>The "Goldilocks" Sweet Spot: No. 100–110 Avenue des Champs-Élysées</span>
      </div>
      <p style="margin: 0; font-size: 0.84rem; color: #e2e8f0; line-height: 1.5;">
        Position yourself mid-avenue between <b>Avenue George V</b> and <b>Rue Pierre Charron / Rue de Berri</b> (approx. 350 to 450 meters from the monument).
      </p>
      <div class="nye-perks-grid">
        <div class="nye-perk-item">
          <strong>👁️ Perfect Eye-Level Framing:</strong>
          Avoids the painful 75° neck crane of standing right under the 50m Arc. Fits the entire facade and high-altitude fireworks in your photo frame.
        </div>
        <div class="nye-perk-item">
          <strong>🎬 Direct 3D Video Mapping:</strong>
          The official musical projection show (starts 23:40) faces directly down the Champs-Élysées onto this eastern facade.
        </div>
        <div class="nye-perk-item">
          <strong>💨 Fast Midnight Escape Route:</strong>
          When the show finishes, slip immediately down side streets (Rue Pierre Charron) without being trapped in the 500,000-person bottleneck at the roundabout.
        </div>
      </div>
    </div>
    <div class="nye-mistakes-row">
      <div class="nye-mistake-pill">
        <strong>🚫 Avoid Place de l'Étoile Roundabout:</strong> Fenced off by police barricades; heavy crowd crush and blocked visibility of fireworks bursts.
      </div>
      <div class="nye-mistake-pill">
        <strong>🚫 Avoid Rear/Side Avenues:</strong> You will completely miss the famous 3D projection show and countdown.
      </div>
    </div>
    <div class="nye-transit-footer">
      <strong>🚇 Inbound &amp; Return Transit Strategy (100% Free All Night):</strong><br>
      • <b>Inbound (Arrive 21:30–22:15):</b> Take Metro Line 1/9 to <i>Franklin D. Roosevelt</i> or Line 9 to <i>Saint-Philippe-du-Roule</i>.<br>
      • <b>Outbound (Post-Midnight):</b> Walk east to <i>Franklin D. Roosevelt</i> or 15 mins to <i>Madeleine</i> for <b>automated Metro Line 14</b> direct to <i>Porte de Choisy / Maison Blanche</i>!
    </div>
  </div>
</details>` : ''}
      </td>
      <td class="col-table-cost">
        ${costBoxHtml}
      </td>
    `;

    tbody.appendChild(tr);
  });
}

function getHotelGmapsBtn(item) {
  if (!item.stayTitle || item.stayTitle.includes('FlixBus') || item.stayTitle.includes('Transit') || item.stayTitle.includes('Overnight Sleeper') || item.stayTitle.includes('UK Family Residence')) {
    return '';
  }
  let query;
  if (item.stayTitle.toLowerCase().includes('airbnb') && item.stayDesc) {
    const addr = item.stayDesc.split('·')[0].trim();
    query = encodeURIComponent(addr);
  } else {
    const cleanName = item.stayTitle.replace(/\(.*?\)/g, '').trim();
    query = encodeURIComponent(`${cleanName}, ${item.city}`);
  }
  return `
    <a href="https://www.google.com/maps/search/?api=1&query=${query}" target="_blank" rel="noopener noreferrer" class="btn-card-gmaps" title="Check Google reviews, ratings & nearby places" onclick="event.stopPropagation();">
      ⭐ Google Reviews & Nearby ↗
    </a>
  `;
}

function getTransitVlogBtn(item) {
  const dayNum = parseInt((item.day || '').replace(/\D+/g, ''), 10) || 1;
  const vlogs = window.youtubeTransitVlogs || [];
  const vlog = vlogs.find(v => v.dayNum === dayNum);
  if (!vlog) return '';
  return `
    <a href="${vlog.videoUrl}" target="_blank" rel="noopener noreferrer" class="btn-card-video" title="${vlog.channelName}: ${vlog.videoTitle}" onclick="event.stopPropagation();">
      🎥 Transit Vlog (${vlog.channelName}) ↗
    </a>
  `;
}

function getNyeFireworksGuideHtml() {
  return `
    <div class="nye-fireworks-guide-card">
      <div class="nye-guide-header">
        <div class="nye-guide-title">
          <span style="font-size: 1.4rem;">🎆</span>
          <h4>Arc de Triomphe New Year's Eve Midnight Fireworks Guide</h4>
        </div>
        <span style="background: #eab308; color: #000; font-size: 0.75rem; font-weight: 800; padding: 3px 10px; border-radius: 9999px;">✨ Verified Local Intel</span>
      </div>

      <div class="nye-sweet-spot-box">
        <div class="nye-sweet-spot-title">
          <span>📍</span>
          <span>The "Goldilocks" Sweet Spot: No. 100–110 Avenue des Champs-Élysées</span>
        </div>
        <p style="margin: 0; font-size: 0.84rem; color: #e2e8f0; line-height: 1.5;">
          Position yourself mid-avenue between <b>Avenue George V</b> and <b>Rue Pierre Charron / Rue de Berri</b> (approx. 350 to 450 meters from the monument).
        </p>

        <div class="nye-perks-grid">
          <div class="nye-perk-item">
            <strong>👁️ Perfect Eye-Level Framing:</strong>
            Avoids the painful 75° neck crane of standing right under the 50m Arc. Fits the entire facade and high-altitude fireworks in your photo frame.
          </div>
          <div class="nye-perk-item">
            <strong>🎬 Direct 3D Video Mapping:</strong>
            The official musical projection show (starts 23:40) faces directly down the Champs-Élysées onto this eastern facade.
          </div>
          <div class="nye-perk-item">
            <strong>💨 Fast Midnight Escape Route:</strong>
            When the show finishes, slip immediately down side streets (Rue Pierre Charron) without being trapped in the 500,000-person bottleneck at the roundabout.
          </div>
        </div>
      </div>

      <div class="nye-mistakes-row">
        <div class="nye-mistake-pill">
          <strong>🚫 Avoid Place de l'Étoile Roundabout:</strong> Fenced off by police barricades; heavy crowd crush and blocked visibility of fireworks bursts.
        </div>
        <div class="nye-mistake-pill">
          <strong>🚫 Avoid Rear/Side Avenues (Grande Armée / Kléber):</strong> You will completely miss the famous 3D projection show and countdown.
        </div>
      </div>

      <div class="nye-transit-footer">
        <strong>🚇 Inbound &amp; Return Transit Strategy (100% Free All Night):</strong><br>
        • <b>Inbound (Arrive 21:30–22:15):</b> Take Metro Line 1/9 to <i>Franklin D. Roosevelt</i> or Line 9 to <i>Saint-Philippe-du-Roule</i> (stations near the Arc close early).<br>
        • <b>Outbound (Post-Midnight):</b> Walk east away from the crowd to <i>Franklin D. Roosevelt</i> or walk 15 mins to <i>Madeleine</i> for <b>automated Metro Line 14</b> direct to <i>Porte de Choisy</i> (Break &amp; Home Paris Italie)!
      </div>
    </div>
  `;
}

// ==========================================================================
// Itinerary View Switcher (Table vs Cards vs Visual Photo Gallery)
// ==========================================================================
let currentMainLightboxIndex = 0;

function switchItineraryView(view) {
  currentItineraryView = view;
  const tableWrapper = document.getElementById('itineraryTableWrapper');
  const cardsContainer = document.getElementById('timelineContainer');
  const galleryContainer = document.getElementById('galleryViewContainer');
  const tableBtn = document.getElementById('viewTableBtn');
  const galleryBtn = document.getElementById('viewGalleryBtn');

  if (view === 'table') {
    if (tableWrapper) tableWrapper.style.display = 'block';
    if (cardsContainer) cardsContainer.style.display = 'none';
    if (galleryContainer) galleryContainer.style.display = 'none';
    if (tableBtn) tableBtn.classList.add('active');
    if (galleryBtn) galleryBtn.classList.remove('active');
    renderItineraryTable(currentItineraryFilter);
  } else if (view === 'gallery') {
    if (tableWrapper) tableWrapper.style.display = 'none';
    if (cardsContainer) cardsContainer.style.display = 'none';
    if (galleryContainer) galleryContainer.style.display = 'block';
    if (tableBtn) tableBtn.classList.remove('active');
    if (cardsBtn) cardsBtn.classList.remove('active');
    if (galleryBtn) galleryBtn.classList.add('active');
    renderGalleryView(currentItineraryFilter);
  }
}

// Render Integrated Visual Day-by-Day Photo Gallery
function renderGalleryView(filter = 'all') {
  const data = window.galleryData || [];
  const quickNav = document.getElementById('mainDayQuickNav');
  const cardsContainer = document.getElementById('mainGalleryCards');
  if (!cardsContainer) return;

  // Render Day Quick Jump Nav (if not already rendered)
  if (quickNav && quickNav.children.length === 0) {
    quickNav.innerHTML = data.map(day => `
      <a href="#gallery-day-${day.dayNum}" class="day-pill" data-day="${day.dayNum}">
        <span>${getDayFlagEmoji(day.countryFilter)}</span>
        <span>${day.day}</span>
      </a>
    `).join('');

    quickNav.querySelectorAll('.day-pill').forEach(pill => {
      pill.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = pill.getAttribute('href');
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          targetEl.classList.add('highlight-active');
          setTimeout(() => targetEl.classList.remove('highlight-active'), 1800);
        }
      });
    });
  }

  // Filter days
  const filteredDays = data.filter(day => {
    if (filter === 'all') return true;
    if (filter === 'France' && day.country !== 'France') return false;
    if (filter === 'Switzerland' && day.country !== 'Switzerland') return false;
    if (filter === 'Netherlands' && day.country !== 'Netherlands') return false;
    if (filter === 'Germany' && day.country !== 'Germany') return false;
    if (filter === 'Transit' && day.country !== 'Transit') return false;
    return true;
  });

  const flatSights = window.allSightsFlat || [];

  if (filteredDays.length === 0) {
    cardsContainer.innerHTML = `
      <div style="text-align: center; padding: 50px 20px; background: rgba(255,255,255,0.03); border-radius: 14px; border: 1px dashed rgba(255,255,255,0.15);">
        <p style="color: #cbd5e1; font-size: 1.1rem;">No sites found matching the selected country filter.</p>
      </div>
    `;
    return;
  }

  cardsContainer.innerHTML = filteredDays.map(day => `
    <article class="day-section" id="gallery-day-${day.dayNum}" style="margin-bottom: 32px;">
      <header class="day-header">
        <div>
          <div class="day-title-meta">
            <span class="day-number-badge ${day.badgeClass}">${day.day}</span>
            <span class="day-date-text">📅 ${day.date}</span>
            <span class="day-city-flag">${getDayFlagEmoji(day.countryFilter)} ${day.city}</span>
          </div>
          <h3 class="day-theme-title">${day.title}</h3>
        </div>
        <div class="day-info-pills">
          <div class="day-stay-badge">
            <span>🏨</span>
            <span><strong>Stay:</strong> ${day.stay}</span>
          </div>
          <div class="day-transit-badge">
            <span>${day.transit}</span>
          </div>
        </div>
      </header>

      <div class="sights-grid">
        ${day.sights.map(sight => {
          const globalIdx = flatSights.findIndex(s => s.name === sight.name && s.dayNum === day.dayNum);
          const photos = sight.photos || [{ url: sight.image, caption: sight.name }];
          return `
            <div class="sight-photo-card" data-global-index="${globalIdx}" id="sight-card-${globalIdx}">
              <div class="sight-img-wrapper" onclick="openDayPhotosModal(${day.dayNum}, ${day.sights.indexOf(sight)}, 0)" title="Click to open 5-photo full-resolution gallery">
                <img src="${photos[0].url}" alt="${sight.name}" loading="lazy" class="card-hero-img">
                <span class="sight-category-tag">${sight.category}</span>
                <span class="card-multi-photo-count-badge">📸 ${photos.length} Photos</span>
                <div class="sight-expand-overlay">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
                  <span>View All ${photos.length} Photos</span>
                </div>
              </div>

              <div class="sight-card-body">
                <!-- 5-Photo Interactive Thumbnail Strip -->
                <div class="card-photo-thumbnails-strip" title="Browse all 5 perspectives of ${sight.name}">
                  ${photos.map((p, pIdx) => `
                    <button type="button" class="card-perspective-thumb ${pIdx === 0 ? 'active' : ''}" 
                            data-photo-idx="${pIdx}" 
                            title="${p.caption}"
                            onclick="swapCardActivePhoto(${globalIdx}, ${pIdx})">
                      <img src="${p.url}" alt="${p.caption}">
                      <span class="thumb-step-num">${pIdx + 1}</span>
                    </button>
                  `).join('')}
                </div>
                <div class="card-active-caption-row">
                  <span class="card-caption-icon">🔍</span>
                  <span class="card-active-caption-text" id="card-caption-${globalIdx}">${photos[0].caption}</span>
                </div>

                <div class="sight-time-loc" style="margin-top: 8px;">
                  <span class="sight-time">⏰ ${sight.time}</span>
                  <span>📍 ${sight.location.split(',')[0]}</span>
                </div>
                <h4 class="sight-name" style="font-size: 1.15rem; margin-bottom: 8px;">${sight.name}</h4>
                ${sight.admission ? `<div class="sight-admission-badge ${sight.isPaid ? 'paid' : 'free'}">${sight.isPaid ? '🎟️ Admission: ' : '✨ Entry: '}${sight.admission}</div>` : ''}
                ${sight.hours ? `<div class="sight-hours-badge">🕒 <strong>Hours:</strong> ${sight.hours}</div>` : ''}
                <p class="sight-desc" style="font-size: 0.88rem; line-height: 1.55; margin-bottom: 14px; margin-top: 8px;">${sight.desc}</p>
                
                <div class="sight-actions-row">
                  <button type="button" class="btn-sight-action" onclick="openDayPhotosModal(${day.dayNum}, ${day.sights.indexOf(sight)}, 0)">
                    📸 View ${photos.length} Photos
                  </button>
                  <button type="button" class="btn-sight-action" onclick="focusSightOnMapByIndex(${globalIdx})">
                    📍 Focus on Map
                  </button>
                  <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sight.mapsQuery || sight.name)}" 
                     target="_blank" rel="noopener noreferrer" class="btn-sight-action">
                    ⭐ Reviews ↗
                  </a>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </article>
  `).join('');
}

function getDayFlagEmoji(country) {
  switch (country) {
    case 'france': return '🇫🇷';
    case 'switzerland': return '🇨🇭';
    case 'netherlands': return '🇳🇱';
    case 'germany': return '🇩🇪';
    case 'uk': return '🇬🇧';
    default: return '🚌';
  }
}

function focusSightOnMapByIndex(idx) {
  const flatSights = window.allSightsFlat || [];
  const sight = flatSights[idx];
  if (!sight) return;
  const mapElem = document.getElementById('interactiveMap');
  if (mapElem) {
    mapElem.scrollIntoView({ behavior: 'smooth' });
  }
  if (typeof map !== 'undefined' && map && sight.coords) {
    isProgrammaticZoom = true;
    map.flyTo(sight.coords, DETAIL_ZOOM, { duration: 1.2 });
    setTimeout(() => {
      isProgrammaticZoom = false;
    }, 1200);
  } else if (typeof map !== 'undefined' && map && sight.dayCoords) {
    isProgrammaticZoom = true;
    map.flyTo(sight.dayCoords, DETAIL_ZOOM, { duration: 1.2 });
    setTimeout(() => {
      isProgrammaticZoom = false;
    }, 1200);
  }
}

// Lightbox Modal Logic
function openMainLightbox(index) {
  const flatSights = window.allSightsFlat || [];
  if (index < 0 || index >= flatSights.length) return;
  currentMainLightboxIndex = index;
  updateMainLightboxContent();
  const modal = document.getElementById('lightboxModal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeMainLightbox() {
  const modal = document.getElementById('lightboxModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function stepMainLightbox(delta) {
  const flatSights = window.allSightsFlat || [];
  currentMainLightboxIndex = (currentMainLightboxIndex + delta + flatSights.length) % flatSights.length;
  updateMainLightboxContent();
}

function updateMainLightboxContent() {
  const flatSights = window.allSightsFlat || [];
  const sight = flatSights[currentMainLightboxIndex];
  if (!sight) return;

  const modal = document.getElementById('lightboxModal');
  if (!modal) return;

  const imgEl = modal.querySelector('.lightbox-img');
  const dayBadgeEl = modal.querySelector('.lightbox-day-badge');
  const titleEl = modal.querySelector('.lightbox-title');
  const descEl = modal.querySelector('.lightbox-desc');
  const mapsBtnEl = modal.querySelector('.lightbox-maps-btn');
  const counterEl = modal.querySelector('.lightbox-counter');

  if (imgEl) {
    imgEl.src = sight.image;
    imgEl.alt = sight.name;
  }
  if (dayBadgeEl) dayBadgeEl.innerHTML = `${sight.dayTitle} · ${sight.date} · <strong>${sight.category}</strong>${sight.admission ? ` · <span style="font-weight:700; color:${sight.isPaid ? '#ef4444' : '#22c55e'};">${sight.isPaid ? '🎟️ ' : '✨ '}${sight.admission}</span>` : ''}${sight.hours ? ` · <span style="font-weight:600; color:#15803d; background:#dcfce7; padding:2px 6px; border-radius:4px;">🕒 ${sight.hours}</span>` : ''}`;
  if (titleEl) titleEl.textContent = sight.name;
  if (descEl) descEl.textContent = sight.desc;
  if (counterEl) counterEl.textContent = `Photo ${currentMainLightboxIndex + 1} of ${flatSights.length} · 📍 ${sight.location}`;

  if (mapsBtnEl) {
    const query = sight.mapsQuery || sight.name;
    mapsBtnEl.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }
}

function setupMainLightbox() {
  const modal = document.getElementById('lightboxModal');
  if (!modal) return;

  const closeBtn = modal.querySelector('.lightbox-close-btn');
  if (closeBtn) closeBtn.addEventListener('click', closeMainLightbox);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeMainLightbox();
  });

  const prevBtn = modal.querySelector('.lightbox-nav-prev');
  const nextBtn = modal.querySelector('.lightbox-nav-next');
  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      stepMainLightbox(-1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      stepMainLightbox(1);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeMainLightbox();
    if (e.key === 'ArrowLeft') stepMainLightbox(-1);
    if (e.key === 'ArrowRight') stepMainLightbox(1);
  });
}

window.openMainLightbox = openMainLightbox;
window.closeMainLightbox = closeMainLightbox;
window.focusSightOnMapByIndex = focusSightOnMapByIndex;

// Interactive Route Map Modal Logic
function openRouteMapModal(mapUrl, title, dayKey) {
  const modal = document.getElementById('routeMapModal');
  const iframe = document.getElementById('routeMapIframe');
  const titleEl = document.getElementById('routeMapModalTitle');
  const subtitleEl = document.getElementById('routeMapModalSubtitle');
  const newTabBtn = document.getElementById('routeMapNewTabBtn');

  if (!modal || !iframe) return;

  if (titleEl) titleEl.textContent = title || 'Itinerary Route Map';
  if (subtitleEl) {
    const isSwissStepMap = ['day11', 'day12', 'day13', 'day14', 'day15'].includes(dayKey);
    subtitleEl.textContent = isSwissStepMap
      ? 'Official Swisstopo Interactive Step-by-Step Map (Use ◀ / ▶ / Play or Switch Any Day & Region)'
      : 'Interactive True-GPS Step-by-Step Map (Use ◀ / ▶ / Play or Switch Any Day & Region)';
  }
  if (newTabBtn) newTabBtn.href = mapUrl;

  iframe.src = mapUrl;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeRouteMapModal() {
  const modal = document.getElementById('routeMapModal');
  const iframe = document.getElementById('routeMapIframe');
  if (!modal) return;

  modal.classList.remove('active');
  document.body.style.overflow = '';
  setTimeout(() => {
    if (!modal.classList.contains('active') && iframe) {
      iframe.src = '';
    }
  }, 250);
}

window.openRouteMapModal = openRouteMapModal;
window.closeRouteMapModal = closeRouteMapModal;

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modal = document.getElementById('routeMapModal');
    if (modal && modal.classList.contains('active')) {
      closeRouteMapModal();
    }
  }
});

// Resilient Application Initialization
function initApp() {
  try {
    renderItineraryTable(currentItineraryFilter);
  } catch (e) {
    console.error('Error rendering itinerary table:', e);
  }

  try {
    renderTimeline(currentItineraryFilter);
  } catch (e) {
    console.error('Error rendering timeline:', e);
  }

  try {
    switchItineraryView('table');
  } catch (e) {
    console.error('Error switching itinerary view:', e);
  }

  try {
    renderDestinationsGrid();
  } catch (e) {
    console.error('Error rendering destinations grid:', e);
  }

  try {
    renderTemplesGrid();
  } catch (e) {
    console.error('Error rendering temples grid:', e);
  }

  try {
    initMap();
    renderTripCalendar();
  } catch (e) {
    console.error('Error initializing map:', e);
  }

  // Map Layer Switcher (Google Roadmap, Terrain, Satellite)
  try {
    const layerBtns = document.querySelectorAll('.layer-btn');
    layerBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.id === 'templeToggleBtn') {
          toggleTemplesLayer();
          return;
        }

        const layerType = btn.getAttribute('data-layer');
        if (layerType === currentLayer || !googleLayers[layerType]) return;

        if (map && googleLayers[currentLayer]) {
          map.removeLayer(googleLayers[currentLayer]);
          googleLayers[layerType].addTo(map);
        }
        currentLayer = layerType;

        document.querySelectorAll('.layer-btn[data-layer]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    const templeBtn = document.getElementById('templeToggleBtn');
    if (templeBtn) {
      templeBtn.addEventListener('click', () => {
        toggleTemplesLayer();
      });
    }
  } catch (e) {
    console.error('Error setting up layer buttons:', e);
  }

  // Itinerary View Toggle buttons
  try {
    const viewTableBtn = document.getElementById('viewTableBtn');
    const viewGalleryBtn = document.getElementById('viewGalleryBtn');
    if (viewTableBtn) {
      viewTableBtn.addEventListener('click', () => switchItineraryView('table'));
    }
    if (viewGalleryBtn) {
      viewGalleryBtn.addEventListener('click', () => switchItineraryView('gallery'));
    }
  } catch (e) {
    console.error('Error setting up view toggle buttons:', e);
  }

    // Hero Gallery CTA Button
    const heroGalleryBtn = document.getElementById('heroGalleryBtn');
    if (heroGalleryBtn) {
      heroGalleryBtn.addEventListener('click', () => {
        const itSection = document.getElementById('itinerarySection');
        if (itSection) itSection.scrollIntoView({ behavior: 'smooth' });
        switchItineraryView('gallery');
      });
    }

    setupMainLightbox();

  // Itinerary Filter buttons
  try {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterVal = btn.getAttribute('data-filter');
        currentItineraryFilter = filterVal;
        renderItineraryTable(currentItineraryFilter);
        renderTimeline(currentItineraryFilter);
        if (currentItineraryView === 'gallery') {
          renderGalleryView(currentItineraryFilter);
        }
      });
    });
  } catch (e) {
    console.error('Error setting up filter buttons:', e);
  }

  // Render Free Paris Bonus Options (28 Verified Free Spots)
  try {
    initParisFreeOptions();
  } catch (e) {
    console.error('Error initializing Free Paris Bonus Options:', e);
  }

  // Page Outline Navigation (Desktop Sidebar & Mobile Bottom Sheet)
  try {
    initPageOutline();
  } catch (e) {
    console.error('Error setting up page outline navigation:', e);
  }

  // Mobile Device & Viewport Detection + Controls
  try {
    initMobileDetection();
  } catch (e) {
    console.error('Error setting up mobile detection:', e);
  }
}

/**
 * Mobile Device & Viewport Detection Controller
 * Detects mobile phones/tablets via User Agent, viewport width, and touch capabilities.
 * Manages responsive table cards vs full table layout toggling.
 */
function initMobileDetection() {
  const table = document.getElementById('masterItineraryTable');
  const wrapper = document.getElementById('itineraryTableWrapper');
  const tableResponsive = wrapper ? wrapper.querySelector('.table-responsive') : null;
  const deviceLabel = document.getElementById('mobileDeviceLabel');
  const btnCards = document.getElementById('btnModeCards');
  const btnTable = document.getElementById('btnModeTable');
  const hint = document.getElementById('mobileTableHint');

  function updateMobileState() {
    const ua = navigator.userAgent || navigator.vendor || window.opera || '';
    const isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
    const isAndroid = /Android/.test(ua);
    const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    const isSmallScreen = window.innerWidth <= 768;
    const isMobile = isMobileUA || (isSmallScreen && isTouch) || isSmallScreen;

    if (isMobile) {
      document.body.classList.add('is-mobile');
      document.documentElement.classList.add('is-mobile-device');

      if (deviceLabel) {
        if (isIOS) {
          deviceLabel.textContent = 'iPhone / iOS Mobile Active';
        } else if (isAndroid) {
          deviceLabel.textContent = 'Android Mobile Active';
        } else if (isSmallScreen) {
          deviceLabel.textContent = 'Mobile Screen Active';
        } else {
          deviceLabel.textContent = 'Touch Mobile Active';
        }
      }
    } else {
      document.body.classList.remove('is-mobile');
      document.documentElement.classList.remove('is-mobile-device');
    }
  }

  // Initial detection
  updateMobileState();

  // Dynamic listener for orientation and window resize
  window.addEventListener('resize', () => {
    updateMobileState();
  });
  window.addEventListener('orientationchange', () => {
    setTimeout(updateMobileState, 200);
  });

  // Mobile layout mode switcher buttons
  if (btnCards && btnTable && table) {
    btnCards.addEventListener('click', () => {
      btnCards.classList.add('active');
      btnTable.classList.remove('active');
      table.classList.remove('mode-force-table');
      if (tableResponsive) tableResponsive.classList.remove('mode-scrollable');
      if (hint) hint.style.display = 'none';
      try {
        sessionStorage.setItem('schengen_itinerary_mobile_view', 'cards');
      } catch (e) {}
    });

    btnTable.addEventListener('click', () => {
      btnTable.classList.add('active');
      btnCards.classList.remove('active');
      table.classList.add('mode-force-table');
      if (tableResponsive) tableResponsive.classList.add('mode-scrollable');
      if (hint) hint.style.display = 'block';
      try {
        sessionStorage.setItem('schengen_itinerary_mobile_view', 'table');
      } catch (e) {}
    });

    // Restore user preference
    try {
      const savedView = sessionStorage.getItem('schengen_itinerary_mobile_view');
      if (savedView === 'table') {
        btnTable.click();
      }
    } catch (e) {}
  }
}

/**
 * Free Paris Bonus Options & Walkable Add-Ons (28 Verified Free Spots)
 * Interactive category filtering + direct Google Maps links for every spot
 */
const parisFreeOptionsData = [
  // Museums, Bookshop & Churches (7)
  {
    name: "Musée d'Art Moderne de Paris (Permanent Collection)",
    icon: "🏛️",
    category: "museums-churches",
    categoryLabel: "Museum",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 17 (near Trocadéro) or Day 19/20",
    metro: "Metro 9 (Iéna / Alma-Marceau)",
    note: "Permanent collection is 100% free year-round (no booking). Temporary shows are paid. Closed Mondays & Fri 01 Jan (New Year's Day), so go on 30 Dec, 31 Dec, 02 Jan, or 03 Jan.",
    mapsQuery: "Musée d'Art Moderne de Paris, 11 Avenue du Président Wilson, 75116 Paris, France"
  },
  {
    name: "Fragonard Perfume Museum (Musée du Parfum)",
    icon: "🌿",
    category: "museums-churches",
    categoryLabel: "Museum",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 19 (2 min from Galeries Lafayette!)",
    metro: "Metro 3/7/8 (Opéra) · RER A (Auber)",
    note: "Free walk-in entry for individuals with free QR audio guide/tour (30–45 min, open daily ~09:00–17:30). Only hands-on perfume workshops cost extra (€29–€95).",
    mapsQuery: "Musée du Parfum Fragonard, 9 Rue Scribe, 75009 Paris, France"
  },
  {
    name: "Cathédrale Notre-Dame de Paris",
    icon: "⛪",
    category: "museums-churches",
    categoryLabel: "Cathedral",
    status: "in-plan",
    statusLabel: "✅ In Day 17",
    bestPair: "Day 17 (NYE morning)",
    metro: "Metro 4 (Cité) · RER B/C (Saint-Michel)",
    note: "Main cathedral interior is free via free 2-day advance time slot (book midnight 29 Dec) or free standby queue. Towers (€16) & Treasury (€12) are separate paid add-ons.",
    mapsQuery: "Cathédrale Notre-Dame de Paris, 6 Parvis Notre-Dame, 75004 Paris, France"
  },
  {
    name: "Shakespeare and Company",
    icon: "📚",
    category: "museums-churches",
    categoryLabel: "Bookshop",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 17 (2 min across bridge from Notre-Dame) or Day 20",
    metro: "Metro 4 / RER B (Saint-Michel)",
    note: "Free to browse this legendary English bookshop on the Left Bank (short queue outside is normal; no interior photography; café next door is paid if ordering).",
    mapsQuery: "Shakespeare and Company, 37 Rue de la Bûcherie, 75005 Paris, France"
  },
  {
    name: "Église Saint-Sulpice",
    icon: "⛪",
    category: "museums-churches",
    categoryLabel: "Church",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 17 (beside Luxembourg Gardens) or Day 18 (Saint-Germain)",
    metro: "Metro 4 (Saint-Sulpice) · Metro 10 (Mabillon)",
    note: "Free entry to one of Paris's grandest churches, featuring Eugène Delacroix frescoes, the monumental pipe organ, and the astronomical brass gnomon line.",
    mapsQuery: "Église Saint-Sulpice, 2 Rue Palatine, 75006 Paris, France"
  },
  {
    name: "Église Saint-Eustache",
    icon: "⛪",
    category: "museums-churches",
    categoryLabel: "Church",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 18 or Day 19 (right beside Rue Montorgueil)",
    metro: "Metro 4 / RER A/B (Les Halles / Châtelet)",
    note: "Free admission to this soaring Gothic-Renaissance masterpiece at Les Halles, famous for its acoustics and massive pipe organ.",
    mapsQuery: "Église Saint-Eustache, 2 Impasse Saint-Eustache, 75001 Paris, France"
  },
  {
    name: "La Madeleine Church (Église de la Madeleine)",
    icon: "🕯️",
    category: "museums-churches",
    categoryLabel: "Church",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 19 (5 min from Concorde & Metro 14 Madeleine)",
    metro: "Metro 8/12/14 (Madeleine, direct to hotel!)",
    note: "Free main sanctuary inside the neoclassical Greek-temple colonnade (only ticketed evening classical concerts carry a fee).",
    mapsQuery: "Église de la Madeleine, Place de la Madeleine, 75008 Paris, France"
  },

  // Parks & Gardens (8)
  {
    name: "Jardin des Tuileries",
    icon: "🌿",
    category: "parks",
    categoryLabel: "Park",
    status: "in-plan",
    statusLabel: "✅ In Day 19",
    bestPair: "Day 19 (flat walk right after Louvre)",
    metro: "Metro 1 (Tuileries / Concorde)",
    note: "Free historic royal gardens linking the Louvre to Place de la Concorde; winter holiday stalls along the edge are free to stroll (food & rides paid).",
    mapsQuery: "Jardin des Tuileries, 75001 Paris, France"
  },
  {
    name: "Jardin du Luxembourg",
    icon: "🌸",
    category: "parks",
    categoryLabel: "Park",
    status: "in-plan",
    statusLabel: "✅ In Day 17",
    bestPair: "Day 17 (right after Panthéon)",
    metro: "RER B (Luxembourg) · Metro 4 (Saint-Sulpice)",
    note: "Free French Senate palace gardens featuring the Medici Fountain, tree-lined promenades, and iconic green metal chairs.",
    mapsQuery: "Jardin du Luxembourg, 75006 Paris, France"
  },
  {
    name: "Palais-Royal Gardens & Colonnes de Buren",
    icon: "🎭",
    category: "parks",
    categoryLabel: "Garden & Courtyard",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 19 (2 min north of Louvre exit!)",
    metro: "Metro 1/7 (Palais Royal - Musée du Louvre)",
    note: "Free quiet arcaded royal garden plus Daniel Buren's famous black-and-white striped courtyard columns right across from the Louvre.",
    mapsQuery: "Jardin du Palais-Royal, 8 Rue de Montpensier, 75001 Paris, France"
  },
  {
    name: "Parc des Buttes-Chaumont",
    icon: "🌳",
    category: "parks",
    categoryLabel: "Park",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 18 or Day 20 (pair with Belleville & Canal Saint-Martin)",
    metro: "Metro 7bis (Buttes Chaumont) · Metro 5 (Laumière)",
    note: "Free hilly 19th-century park with rocky cliffs, a suspension footbridge, waterfall grotto, and Temple de la Sibylle lookout (note: closes during high-wind alerts).",
    mapsQuery: "Parc des Buttes-Chaumont, 1 Rue Botzaris, 75019 Paris, France"
  },
  {
    name: "Parc Monceau",
    icon: "🌺",
    category: "parks",
    categoryLabel: "Park",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 19 (15 min walk from Arc de Triomphe)",
    metro: "Metro 2 (Monceau)",
    note: "Free romantic 18th-century neighborhood park ringed by gilded wrought-iron gates, classical Corinthian columns, and a stone bridge.",
    mapsQuery: "Parc Monceau, 35 Boulevard de Courcelles, 75008 Paris, France"
  },
  {
    name: "Parc de la Villette",
    icon: "🌼",
    category: "parks",
    categoryLabel: "Park",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 18 or Day 20 (direct Metro 7 from hotel!)",
    metro: "Metro 7 (Porte de la Villette) · Metro 5 (Porte de Pantin)",
    note: "Free expansive modern urban park, Canal de l'Ourcq walkways, and bright red architectural follies (indoor museums like Cité des Sciences & Philharmonie are paid).",
    mapsQuery: "Parc de la Villette, 211 Avenue Jean Jaurès, 75019 Paris, France"
  },
  {
    name: "Promenade Plantée (Coulée Verte René-Dumont)",
    icon: "🌾",
    category: "parks",
    categoryLabel: "Elevated Walk",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 18 (near Le Marais) or Day 20 (en route to Bercy!)",
    metro: "Metro 1/5/8 (Bastille) · Metro 8 (Ledru-Rollin)",
    note: "Free 4.7 km elevated garden promenade built atop a 19th-century railway viaduct (Paris's original High Line) right near Rue Crémieux and Gare de Lyon.",
    mapsQuery: "Coulée Verte René-Dumont, 1 Coulée Verte René-Dumont, 75012 Paris, France"
  },
  {
    name: "Bois de Boulogne",
    icon: "🌳",
    category: "parks",
    categoryLabel: "Woodland Park",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 18 or Day 20 (daytime only)",
    metro: "Metro 1 (Les Sablons / Porte Maillot)",
    note: "Free vast western woods, lakes, and walking trails (attractions inside like Fondation Louis Vuitton & Jardin d'Acclimatation are paid). Best visited in daylight only (sunset ~17:00).",
    mapsQuery: "Bois de Boulogne, 75016 Paris, France"
  },

  // Streets, Bridges, Squares & Street Art (13)
  {
    name: "13th Arrondissement Street Art Murals",
    icon: "🖌️",
    category: "streets-art",
    categoryLabel: "Street Art",
    status: "near-hotel",
    statusLabel: "🏨 Near Your Hotel (13th)",
    bestPair: "Any morning/afternoon (Steps from Break & Home Paris Italie!)",
    metro: "Metro 6 (Nationale / Place d'Italie) · Metro 7 (Porte de Choisy)",
    note: "Free open-air 'Street Art 13' trail featuring towering international murals along Boulevard Vincent-Auriol and charming village lanes in Butte-aux-Cailles right in your hotel district.",
    mapsQuery: "Boulevard Vincent-Auriol Street Art, 75013 Paris, France"
  },
  {
    name: "Belleville Colorful Street Art (Rue Dénoyez)",
    icon: "🎨",
    category: "streets-art",
    categoryLabel: "Street Art",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 18 or Day 20 (pair with Buttes-Chaumont)",
    metro: "Metro 2/11 (Belleville)",
    note: "Free ever-changing graffiti murals covering Rue Dénoyez, plus a free panoramic skyline view of the Eiffel Tower from nearby Parc de Belleville.",
    mapsQuery: "Rue Dénoyez, 75020 Paris, France"
  },
  {
    name: "Louvre Courtyard & Glass Pyramid (Cour Napoléon)",
    icon: "🏛️",
    category: "streets-art",
    categoryLabel: "Landmark Courtyard",
    status: "in-plan",
    statusLabel: "✅ In Day 19",
    bestPair: "Day 19 (booked 09:30 inside) or dusk photo walk",
    metro: "Metro 1/7 (Palais Royal - Musée du Louvre)",
    note: "Walking through Cour Napoléon to photograph I.M. Pei's glass pyramid is 100% free (especially striking lit up after dark; inside galleries require your Day 19 ticket).",
    mapsQuery: "Cour Napoléon, Musée du Louvre, 75001 Paris, France"
  },
  {
    name: "Seine River Banks & Quays Walk (Rives de Seine)",
    icon: "🌊",
    category: "streets-art",
    categoryLabel: "Riverfront Walk",
    status: "in-plan",
    statusLabel: "✅ In Days 17–20",
    bestPair: "Days 17, 18, 19 & 20 (golden hour / evening)",
    metro: "Central Seine bridges (Pont Neuf to Pont Alexandre III)",
    note: "Free UNESCO-listed pedestrian riverbanks, historic green bouquinistes bookstalls, and illuminated bridge vistas along both the Left and Right Banks.",
    mapsQuery: "Parc Rives de Seine, Quai de l'Hôtel de Ville, 75004 Paris, France"
  },
  {
    name: "Pont Alexandre III",
    icon: "🚶",
    category: "streets-art",
    categoryLabel: "Iconic Bridge",
    status: "in-plan",
    statusLabel: "✅ In Days 19 & 20",
    bestPair: "Day 19 or Day 20 (Eiffel Tower framing)",
    metro: "Metro 8/13 / RER C (Invalides)",
    note: "Free crossing of Paris's most ornate Beaux-Arts bridge with gilded Pegasus columns and classic Eiffel Tower photo angles.",
    mapsQuery: "Pont Alexandre III, 75008 Paris, France"
  },
  {
    name: "Pont des Arts",
    icon: "🌉",
    category: "streets-art",
    categoryLabel: "Footbridge",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 18 (Saint-Germain) or Day 19 (Louvre)",
    metro: "Metro 1 (Louvre-Rivoli) · Metro 7 (Pont Neuf)",
    note: "Free pedestrian iron footbridge linking the Louvre directly to Institut de France and Saint-Germain-des-Prés with open views toward Île de la Cité.",
    mapsQuery: "Pont des Arts, 75006 Paris, France"
  },
  {
    name: "Rue Crémieux",
    icon: "📸",
    category: "streets-art",
    categoryLabel: "Photo Street",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 15 arrival (5 min from Gare de Lyon) or Day 20 near Bercy",
    metro: "Metro 1/14 (Gare de Lyon)",
    note: "Free pastel-painted cobblestone lane 5 minutes from Gare de Lyon. Please note it is a quiet residential street: keep voices low and avoid blocking doors or steps.",
    mapsQuery: "Rue Crémieux, 75012 Paris, France"
  },
  {
    name: "Hôtel de Ville Exterior",
    icon: "🏰",
    category: "streets-art",
    categoryLabel: "Historic Plaza",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 17 (5 min from Notre-Dame) or Day 18 (Le Marais)",
    metro: "Metro 1/11 (Hôtel de Ville)",
    note: "Free grand Neo-Renaissance Paris City Hall facade and spacious pedestrian plaza, decorated festively for the winter holiday season.",
    mapsQuery: "Hôtel de Ville, Place de l'Hôtel de Ville, 75004 Paris, France"
  },
  {
    name: "Place de la Concorde",
    icon: "⛲",
    category: "streets-art",
    categoryLabel: "Grand Square",
    status: "in-plan",
    statusLabel: "✅ In Day 19",
    bestPair: "Day 19 (between Tuileries & Champs-Élysées)",
    metro: "Metro 1/8/12 (Concorde)",
    note: "Free monumental square anchoring the Historic Axis with the 3,300-year-old Luxor Obelisk and grand maritime fountains.",
    mapsQuery: "Place de la Concorde, 75008 Paris, France"
  },
  {
    name: "Canal Saint-Martin",
    icon: "🕊️",
    category: "streets-art",
    categoryLabel: "Waterfront",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 18 or Day 20 (pair with Belleville / Buttes-Chaumont)",
    metro: "Metro 5 (Jacques Bonsergent) · Metro 3/5/8/9/11 (République)",
    note: "Free tree-lined canal walkways, arching Venetian-style iron footbridges, historic water locks, and local Parisian cafés along Quai de Valmy.",
    mapsQuery: "Canal Saint-Martin, Quai de Valmy, 75010 Paris, France"
  },
  {
    name: "Latin Quarter on Foot",
    icon: "🚴",
    category: "streets-art",
    categoryLabel: "Neighborhood",
    status: "in-plan",
    statusLabel: "✅ In Days 17 & 20",
    bestPair: "Day 17 (Panthéon) or Day 20 farewell afternoon",
    metro: "Metro 10 (Cluny - La Sorbonne) · RER B (Saint-Michel)",
    note: "Free medieval lanes around the Sorbonne, Rue Mouffetard, historic bookshops, and student cafés in Paris's 5th arrondissement.",
    mapsQuery: "Quartier Latin, Boulevard Saint-Michel, 75005 Paris, France"
  },
  {
    name: "Wander Le Marais",
    icon: "🏘️",
    category: "streets-art",
    categoryLabel: "Neighborhood",
    status: "in-plan",
    statusLabel: "✅ In Day 18",
    bestPair: "Day 18 (New Year's Day stroll)",
    metro: "Metro 1 (Saint-Paul) · Metro 8 (Chemin Vert)",
    note: "Free historic district filled with Place des Vosges arcades, hidden aristocratic mansion courtyards, and lively pedestrian boutiques.",
    mapsQuery: "Le Marais, Place des Vosges, 75004 Paris, France"
  },
  {
    name: "Rue Montorgueil",
    icon: "🥐",
    category: "streets-art",
    categoryLabel: "Market Street",
    status: "bonus",
    statusLabel: "✨ Bonus Add-On",
    bestPair: "Day 18 or Day 19 (steps from Église Saint-Eustache)",
    metro: "Metro 3 (Sentier) · Metro 4 (Étienne Marcel)",
    note: "Free lively cobbled pedestrian market street lined with classic patisseries (including Stohrer, est. 1730), cheese shops, and cafés (food paid).",
    mapsQuery: "Rue Montorgueil, 75002 Paris, France"
  }
];

function renderParisFreeOptions(filter = 'all') {
  const grid = document.getElementById('parisFreeOptionsGrid');
  if (!grid) return;

  const filtered = parisFreeOptionsData.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'bonus') return item.status !== 'in-plan';
    return item.category === filter;
  });

  grid.innerHTML = filtered.map(item => {
    const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(item.mapsQuery);
    const statusClass = item.status === 'near-hotel'
      ? 'paris-opt-status-hotel'
      : (item.status === 'in-plan' ? 'paris-opt-status-plan' : 'paris-opt-status-bonus');
    return `
      <article class="paris-opt-card" data-category="${item.category}" data-status="${item.status}">
        <div class="paris-opt-card-top">
          <span class="paris-opt-cat-pill">${item.icon} ${item.categoryLabel} · €0</span>
          <span class="paris-opt-status-pill ${statusClass}">${item.statusLabel}</span>
        </div>
        <h4 class="paris-opt-title">
          <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="paris-opt-title-link" title="Open ${item.name.replace(/"/g, '&quot;')} in Google Maps">
            ${item.name}
          </a>
        </h4>
        <p class="paris-opt-note">${item.note}</p>
        <div class="paris-opt-meta">
          <div><strong>📅 Best Pair:</strong> ${item.bestPair}</div>
          <div><strong>🚇 Nearest Transit:</strong> ${item.metro}</div>
        </div>
        <div class="paris-opt-footer">
          <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="paris-opt-maps-btn">
            <span>📍 Open in Google Maps</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>`;
  }).join('');
}

function initParisFreeOptions() {
  renderParisFreeOptions('all');
  const filterBtns = document.querySelectorAll('#parisFreeFilterTabs .paris-opt-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderParisFreeOptions(btn.getAttribute('data-paris-filter') || 'all');
    });
  });
}

/**
 * Page Outline Navigation Controller
 * Manages Desktop floating outline sidebar and Mobile Bottom Sheet drawer with active ScrollSpy
 */
function initPageOutline() {
  const sectionTargets = [
    { id: 'interactiveMap', name: 'Route & Map', icon: '🗺️' },
    { id: 'itinerarySection', name: '21-Day Itinerary', icon: '📅' },
    { id: 'parisFreeOptionsSection', name: 'Free Paris Options', icon: '🗼' },
    { id: 'nationalExpressDossier', name: 'Coach Bookings', icon: '🚌' },
    { id: 'ldsTemplesSection', name: 'LDS Temples', icon: '🏛️' },
    { id: 'borderComplianceSection', name: 'Border Compliance', icon: '🛂' },
    { id: 'dossierBreakdownSection', name: 'Country Breakdown', icon: '📍' },
    { id: 'restroomGuideSection', name: 'Restroom Guide', icon: '🚻' }
  ];

  const desktopSidebar = document.getElementById('desktopOutlineSidebar');
  const outlineToggleBtn = document.getElementById('outlineToggleBtn');
  const desktopItems = document.querySelectorAll('.desktop-outline-sidebar .outline-item');
  const btnScrollTop = document.getElementById('btnScrollTop');

  const mobileContainer = document.getElementById('mobileOutlineContainer');
  const mobileFab = document.getElementById('mobileOutlineFab');
  const mobileBackdrop = document.getElementById('mobileOutlineBackdrop');
  const sheetCloseBtn = document.getElementById('sheetCloseBtn');
  const sheetNavItems = document.querySelectorAll('.sheet-nav-item');
  const sheetScrollTopBtn = document.getElementById('sheetScrollTopBtn');
  const fabActiveIndicator = document.getElementById('fabActiveIndicator');

  let isAutoScrolling = false;

  // Set tooltip attribute for collapsed desktop sidebar
  desktopItems.forEach(item => {
    const targetId = item.getAttribute('data-target');
    const targetObj = sectionTargets.find(t => t.id === targetId);
    if (targetObj) {
      item.setAttribute('data-tooltip', targetObj.name);
    }
  });

  // Desktop collapse/expand toggle button
  if (outlineToggleBtn && desktopSidebar) {
    if (window.innerWidth >= 1141 && window.innerWidth < 1440) {
      desktopSidebar.classList.add('collapsed');
      const toggleIcon = outlineToggleBtn.querySelector('.toggle-icon');
      if (toggleIcon) toggleIcon.textContent = '⇤';
    }

    outlineToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      desktopSidebar.classList.toggle('collapsed');
      const isCollapsed = desktopSidebar.classList.contains('collapsed');
      const toggleIcon = outlineToggleBtn.querySelector('.toggle-icon');
      if (toggleIcon) {
        toggleIcon.textContent = isCollapsed ? '⇤' : '⇥';
      }
    });
  }

  // Smooth scroll handler
  function scrollToTarget(targetId) {
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;
    isAutoScrolling = true;
    setActiveHighlight(targetId);
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      isAutoScrolling = false;
    }, 700);
  }

  // Desktop outline clicks
  desktopItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = item.getAttribute('data-target') || item.getAttribute('href').replace('#', '');
      scrollToTarget(targetId);
    });
  });

  if (btnScrollTop) {
    btnScrollTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile Bottom Sheet controls
  function openMobileSheet() {
    if (mobileContainer) {
      mobileContainer.classList.add('open');
      if (mobileFab) mobileFab.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeMobileSheet() {
    if (mobileContainer) {
      mobileContainer.classList.remove('open');
      if (mobileFab) mobileFab.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  }

  if (mobileFab) {
    mobileFab.addEventListener('click', () => {
      if (mobileContainer && mobileContainer.classList.contains('open')) {
        closeMobileSheet();
      } else {
        openMobileSheet();
      }
    });
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', closeMobileSheet);
  }

  if (sheetCloseBtn) {
    sheetCloseBtn.addEventListener('click', closeMobileSheet);
  }

  sheetNavItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = item.getAttribute('data-target') || item.getAttribute('href').replace('#', '');
      closeMobileSheet();
      setTimeout(() => {
        scrollToTarget(targetId);
      }, 150);
    });
  });

  if (sheetScrollTopBtn) {
    sheetScrollTopBtn.addEventListener('click', () => {
      closeMobileSheet();
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 150);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileContainer && mobileContainer.classList.contains('open')) {
      closeMobileSheet();
    }
  });

  // Active state updater for ScrollSpy
  function setActiveHighlight(activeId) {
    desktopItems.forEach(item => {
      const target = item.getAttribute('data-target') || item.getAttribute('href').replace('#', '');
      if (target === activeId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    sheetNavItems.forEach(item => {
      const target = item.getAttribute('data-target') || item.getAttribute('href').replace('#', '');
      if (target === activeId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    const activeObj = sectionTargets.find(t => t.id === activeId);
    if (activeObj && fabActiveIndicator) {
      fabActiveIndicator.textContent = activeObj.icon;
    }
  }

  // ScrollSpy listener
  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking && !isAutoScrolling) {
      window.requestAnimationFrame(() => {
        const scrollPos = window.scrollY + 180;
        let currentActiveId = sectionTargets[0].id;

        for (let i = 0; i < sectionTargets.length; i++) {
          const el = document.getElementById(sectionTargets[i].id);
          if (el) {
            const top = el.offsetTop;
            if (scrollPos >= top) {
              currentActiveId = sectionTargets[i].id;
            }
          }
        }

        setActiveHighlight(currentActiveId);
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });

  // Initial highlight on load
  setActiveHighlight(sectionTargets[0].id);
}

// Guarantee execution whether DOM is loading or already interactive/complete
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}


// =========================================================================
// MULTI-PHOTO GALLERY & INSTANT HOVER POPOVER SYSTEM
// =========================================================================
let currentPhotoDayNum = 1;
let currentPhotoSightIndex = 0;

function isTravelOrReflectionText(text) {
  if (!text) return true;
  const t = text.trim();
  const lower = t.toLowerCase();
  if (t.includes("➔") || t.includes("->") || t.includes("→") || t.includes("&rarr;") || t.includes("&#10140;")) return true;
  if (lower.includes("sunday church") || lower.includes("sunday reflection") || lower.includes("church worship") || lower.includes("sacrament meeting") || lower.includes("worship & reflection")) return true;
  if (lower.includes("rer line c return") || lower.includes("return to paris") || lower.includes("celebration dinner")) return true;
  if (lower.includes("eurotunnel") || lower.includes("leshuttle") || lower.includes("flixbus") || lower.includes("terminal")) return true;
  if (lower.includes("café rest") || lower.includes("cafe rest") || lower.includes("warm drinks") || lower.includes("early rest") || lower.includes("rest & recovery") || lower.includes("sleep in real hotel bed") || lower.includes("relaxing evening")) return true;
  if (lower.includes("check-in") || lower.includes("check in") || lower.includes("check-out") || lower.includes("check out") || lower.includes("luggage drop") || lower.includes("leave luggage") || lower.includes("baggage check-in") || lower.includes("pack bags")) return true;
  if (lower.includes("hotel cristall") || lower.includes("amsterdam base") || lower.includes("alpenblick coliving") || lower.includes("valley hostel") || lower.includes("break & home") || lower.includes("premier inn") || lower.includes("cologne base") || lower.includes("hotel innception") || lower.includes("brucknerstraße") || lower.includes("airbnb") || lower.includes("b&b hotel kehl")) return true;
  if (lower.includes("dinner") || lower.includes("fondue dinner") || lower.includes("roesti dinner") || lower.includes("bistro dinner") || lower.includes("swiss dinner") || lower.includes("lunch in old town") || lower.includes("breakfast at victoria")) return true;
  if (lower.includes("return ns train") || lower.includes("ns intercity train back") || lower.includes("scenic train to spiez") || lower.includes("train return to bern")) return true;
  if (lower.includes("sbb train") || lower.includes("sbb intercity") || lower.includes("db ice") || lower.includes("sncf ter") || lower.includes("sncf tgv") || lower.includes("high-speed tgv") || lower.includes("tgv lyria")) return true;
  if ((lower.includes("postbus") && !lower.includes("lake brienz")) || lower.includes("sti bus") || lower.includes("bus 230") || lower.includes("s-bahn") || lower.includes("u-bahn") || lower.includes("rer line") || lower.includes("metro line") || lower.includes("automated metro") || lower.includes("tram line") || lower.includes("phébus bus")) return true;
  if (lower.includes("arrive amsterdam") || lower.includes("arrive paris") || lower.includes("arrive london") || lower.includes("descend to valley") || lower.includes("overnight coach")) return true;
  return false;
}

function findSightForText(dayNum, text) {
  const day = (window.galleryData || []).find(d => d.dayNum === dayNum);
  if (!day || !day.sights || !day.sights.length) return { day: null, sight: null, index: -1 };
  const lower = (text || '').toLowerCase().trim();

  // If text is transit or logistics, strictly return null
  if (isTravelOrReflectionText(lower)) {
    return { day: null, sight: null, index: -1 };
  }

  let bestSight = null;
  let bestScore = 0;
  let bestIndex = -1;

  day.sights.forEach((s, idx) => {
    let score = 0;
    const sNameLower = s.name.toLowerCase();

    if (lower.includes(sNameLower)) {
      score += 100;
    } else if (sNameLower.includes(lower)) {
      score += 80;
    }

    if (s.aliases && Array.isArray(s.aliases)) {
      for (const alias of s.aliases) {
        const aLower = alias.toLowerCase();
        if (lower.includes(aLower)) {
          const aliasScore = 40 + (aLower.length * 5);
          if (aliasScore > score) score = aliasScore;
        }
      }
    }

    const words = sNameLower.split(/[\s,()&-]+/).filter(w => w.length > 3);
    let wordMatches = 0;
    words.forEach(w => {
      if (lower.includes(w)) wordMatches++;
    });
    if (wordMatches > 0) {
      score += wordMatches * 10;
    }

    if (score > bestScore) {
      bestScore = score;
      bestSight = s;
      bestIndex = idx;
    }
  });

  if (bestScore <= 0 || !bestSight) {
    return { day: null, sight: null, index: -1 };
  }

  return { day, sight: bestSight, index: bestIndex };
}

let currentPhotoIndex = 0; // Current photo of the active sight (0 to 4)

function openDayPhotosModal(dayNum, sightIndex = 0, photoIndex = 0) {
  const day = (window.galleryData || []).find(d => d.dayNum === dayNum);
  if (!day || !day.sights || !day.sights.length) return;

  currentPhotoDayNum = dayNum;
  currentPhotoSightIndex = (sightIndex >= 0 && sightIndex < day.sights.length) ? sightIndex : 0;
  currentPhotoIndex = (photoIndex >= 0) ? photoIndex : 0;

  renderDayPhotoInModal();

  const modal = document.getElementById('lightboxModal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function renderDayPhotoInModal() {
  const day = (window.galleryData || []).find(d => d.dayNum === currentPhotoDayNum);
  if (!day || !day.sights || !day.sights.length) return;

  const sight = day.sights[currentPhotoSightIndex] || day.sights[0];
  const photos = sight.photos && sight.photos.length ? sight.photos : [{ url: sight.image, caption: sight.name }];

  if (currentPhotoIndex < 0 || currentPhotoIndex >= photos.length) {
    currentPhotoIndex = 0;
  }
  const currentPhoto = photos[currentPhotoIndex];

  const modal = document.getElementById('lightboxModal');
  if (!modal) return;

  const imgEl = modal.querySelector('.lightbox-img');
  const dayBadgeEl = modal.querySelector('.lightbox-day-badge');
  const titleEl = modal.querySelector('.lightbox-title');
  const descEl = modal.querySelector('.lightbox-desc');
  const mapsBtnEl = modal.querySelector('.lightbox-maps-btn');
  const counterEl = modal.querySelector('.lightbox-counter');

  if (imgEl) {
    imgEl.src = currentPhoto.url;
    imgEl.alt = currentPhoto.caption;
  }
  if (dayBadgeEl) {
    dayBadgeEl.innerHTML = `<span class="badge-country ${day.badgeClass}">${day.day}</span> <strong>${day.city}</strong> · ${sight.category}${sight.admission ? ` · <span style="font-weight:700; color:${sight.isPaid ? '#ef4444' : '#22c55e'};">${sight.isPaid ? '🎟️ ' : '✨ '}${sight.admission}</span>` : ''}`;
  }
  if (titleEl) {
    titleEl.innerHTML = `${sight.name} <span class="lightbox-perspective-indicator">Perspective ${currentPhotoIndex + 1} of ${photos.length}</span>`;
  }
  if (descEl) {
    descEl.innerHTML = `
      <div class="lightbox-caption-box">
        <span class="caption-tag">📸 Perspective ${currentPhotoIndex + 1} of ${photos.length}:</span>
        <strong class="caption-text">${currentPhoto.caption}</strong>
      </div>
      <p class="sight-main-desc" style="margin-top: 10px; color: #94a3b8; font-size: 0.92rem; line-height: 1.55;">${sight.desc}</p>
    `;
  }
  if (counterEl) {
    counterEl.textContent = `Photo ${currentPhotoIndex + 1} of ${photos.length} · Stop ${currentPhotoSightIndex + 1} of ${day.sights.length} on ${day.day} · 📍 ${sight.location}`;
  }

  if (mapsBtnEl) {
    const query = sight.mapsQuery || sight.name;
    mapsBtnEl.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  const videoBtnEl = modal.querySelector('.lightbox-video-btn');
  if (videoBtnEl) {
    const vlogs = window.youtubeTransitVlogs || [];
    const vlog = vlogs.find(v => v.dayNum === currentPhotoDayNum);
    if (vlog) {
      videoBtnEl.href = vlog.videoUrl;
      videoBtnEl.title = `Watch Transit Vlog: ${vlog.channelName} - ${vlog.videoTitle}`;
      videoBtnEl.innerHTML = `🎥 Watch Transit Vlog (${vlog.channelName}) ↗`;
      videoBtnEl.style.display = 'inline-flex';
    } else {
      videoBtnEl.style.display = 'none';
    }
  }

  // Render Day Sights Switcher Bar (if more than 1 sight in the day)
  let placeBar = modal.querySelector('#lightboxPlaceBar');
  if (!placeBar) {
    placeBar = document.createElement('div');
    placeBar.id = 'lightboxPlaceBar';
    placeBar.className = 'lightbox-place-bar';
    const mediaContainer = modal.querySelector('.lightbox-media-container');
    if (mediaContainer && mediaContainer.parentNode) {
      mediaContainer.parentNode.insertBefore(placeBar, mediaContainer);
    }
  }

  if (day.sights.length > 1) {
    placeBar.style.display = 'flex';
    placeBar.innerHTML = day.sights.map((s, idx) => `
      <button type="button" class="lightbox-place-chip ${idx === currentPhotoSightIndex ? 'active' : ''}" data-sight-idx="${idx}" title="${s.name}">
        <span class="place-chip-flag">${s.location ? '📍' : '⭐'}</span>
        <span class="place-chip-name">${s.name}</span>
        <span class="place-chip-count">(${(s.photos ? s.photos.length : 1)})</span>
      </button>
    `).join('');

    placeBar.querySelectorAll('.lightbox-place-chip').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-sight-idx'), 10);
        currentPhotoSightIndex = idx;
        currentPhotoIndex = 0;
        renderDayPhotoInModal();
      });
    });
  } else {
    placeBar.style.display = 'none';
  }

  // Render 5-Photo Perspective Thumbnails Bar for THIS SIGHT
  let thumbsBar = modal.querySelector('#lightboxThumbsBar');
  if (!thumbsBar) {
    thumbsBar = document.createElement('div');
    thumbsBar.id = 'lightboxThumbsBar';
    thumbsBar.className = 'lightbox-thumbs-bar';
    const details = modal.querySelector('.lightbox-details');
    if (details && details.parentNode) {
      details.parentNode.insertBefore(thumbsBar, details);
    }
  }

  thumbsBar.innerHTML = `
    <div class="thumbs-label-strip">
      <span class="thumbs-label-title">📸 ${sight.name} (${photos.length} Angles &amp; Views):</span>
      <span class="thumbs-label-hint">Tap any thumbnail to view</span>
    </div>
    <div class="thumbs-items-row">
      ${photos.map((p, idx) => `
        <button type="button" class="lightbox-thumb-item ${idx === currentPhotoIndex ? 'active' : ''}" data-idx="${idx}" title="${p.caption}">
          <img src="${p.url}" alt="${p.caption}">
          <span class="thumb-badge-num">${idx + 1}</span>
          <div class="thumb-info">
            <span class="thumb-name">${p.caption}</span>
          </div>
        </button>
      `).join('')}
    </div>
  `;

  thumbsBar.querySelectorAll('.lightbox-thumb-item').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.getAttribute('data-idx'), 10);
      currentPhotoIndex = idx;
      renderDayPhotoInModal();
    });
  });
}

function stepDayPhoto(delta) {
  const day = (window.galleryData || []).find(d => d.dayNum === currentPhotoDayNum);
  if (!day || !day.sights || !day.sights.length) return;

  const sight = day.sights[currentPhotoSightIndex] || day.sights[0];
  const photos = sight.photos && sight.photos.length ? sight.photos : [{ url: sight.image, caption: sight.name }];

  currentPhotoIndex += delta;

  // Seamless transition: forward wraps or steps to next sight
  if (currentPhotoIndex >= photos.length) {
    if (day.sights.length > 1) {
      currentPhotoSightIndex = (currentPhotoSightIndex + 1) % day.sights.length;
      currentPhotoIndex = 0;
    } else {
      currentPhotoIndex = 0;
    }
  } else if (currentPhotoIndex < 0) {
    if (day.sights.length > 1) {
      currentPhotoSightIndex = (currentPhotoSightIndex - 1 + day.sights.length) % day.sights.length;
      const prevSight = day.sights[currentPhotoSightIndex];
      currentPhotoIndex = (prevSight.photos && prevSight.photos.length) ? prevSight.photos.length - 1 : 0;
    } else {
      currentPhotoIndex = photos.length - 1;
    }
  }

  renderDayPhotoInModal();
}

// Attach hover popover and click listeners
function setupPlacePhotoInteractions() {
  // Disabled per user request - photo popover and photo modal removed
  return;
}

// Global helper to swap active photo in sight card
function swapCardActivePhoto(globalIdx, photoIdx) {
  const card = document.getElementById(`sight-card-${globalIdx}`);
  if (!card) return;

  const flatSights = window.allSightsFlat || [];
  const sight = flatSights[globalIdx];
  if (!sight || !sight.photos || !sight.photos[photoIdx]) return;

  const photo = sight.photos[photoIdx];

  // Update Hero Image
  const heroImg = card.querySelector('.card-hero-img');
  if (heroImg) {
    heroImg.src = photo.url;
    heroImg.alt = photo.caption;
  }

  // Update Caption
  const capEl = document.getElementById(`card-caption-${globalIdx}`);
  if (capEl) {
    capEl.textContent = photo.caption;
  }

  // Update Active Thumbnail
  card.querySelectorAll('.card-perspective-thumb').forEach(btn => {
    const idx = parseInt(btn.getAttribute('data-photo-idx'), 10);
    if (idx === photoIdx) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}
window.swapCardActivePhoto = swapCardActivePhoto;
window.openDayPhotosModal = openDayPhotosModal;
window.stepDayPhoto = stepDayPhoto;
// Mobile Touch Swipe & Keyboard Arrow navigation for Lightbox
let touchStartX = 0;
let touchEndX = 0;

function setupLightboxSwipeListeners() {
  const modal = document.getElementById('lightboxModal');
  if (!modal || modal.__swipeBound) return;
  modal.__swipeBound = true;

  const media = modal.querySelector('.lightbox-media-container');
  if (media) {
    media.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    media.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });
  }

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepDayPhoto(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepDayPhoto(1);
    }
  });
}

function handleSwipe() {
  const diff = touchEndX - touchStartX;
  if (Math.abs(diff) > 45) {
    if (diff < 0) {
      // Swipe left -> Next photo
      stepDayPhoto(1);
    } else {
      // Swipe right -> Prev photo
      stepDayPhoto(-1);
    }
  }
}

// =========================================================================
// AUTO-INITIALIZE: Ensure hover popover + lightbox listeners are always active
// =========================================================================
(function autoInitPhotoInteractions() {
  // Use a short delay to ensure DOM is ready and galleryData is loaded
  setTimeout(function() {
    try {
      setupPlacePhotoInteractions();
      setupLightboxSwipeListeners();
    } catch(e) {
      console.warn('[Photo Interactions] Auto-init error:', e);
    }
  }, 300);
})();

