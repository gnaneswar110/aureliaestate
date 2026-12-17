export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface FloorZone {
  title: string;
  detail: string;
}

export interface FloorPlanLevel {
  id: 'ground' | 'first';
  label: string;
  zones: FloorZone[];
}

export interface PropertySpec {
  label: string;
  value: string;
  isMono?: boolean;
  tabular?: boolean;
}

export interface PropertyAmenity {
  icon: string;
  label: string;
}

export interface NeighborhoodPoint {
  name: string;
  distance: string;
}

export interface Property {
  slug: string;
  name: string;
  location: string;
  locationDisplay: string;
  enclaveAddress: string;
  type: 'Villa' | 'Penthouse' | 'Sky Residence' | 'Duplex';
  typeDisplay: string;
  priceCrores: number;
  priceFormatted: string;
  beds: number;
  bedsLabel: string;
  baths: number;
  bathsLabel: string;
  builtUpArea: string;
  plotAreaLabel: string;
  plotAreaValue: string;
  status: string;
  image: string;
  imageAlt: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  gallery: GalleryImage[];
  specifications: PropertySpec[];
  amenities: PropertyAmenity[];
  floorPlanImage: string;
  floorPlanAlt: string;
  floorLevels: FloorPlanLevel[];
  enclaveTitle: string;
  enclaveDescription: string;
  neighborhood: NeighborhoodPoint[];
  similarSlugs: string[];
}

export interface JournalArticle {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  paragraphs: string[];
}

export const HERO_VILLA_IMAGE = '/src/assets/images/hero_cantilever_villa_1797444551976.jpg';

export const ABOUT_ATRIUM_IMAGE = '/src/assets/images/about_travertine_atrium_1797444551849.jpg';

export const IMG_VERANDAH_EXTERIOR = '/src/assets/images/prop_verandah_estate_1797444552893.jpg';

export const IMG_BANJARA_PENTHOUSE = '/src/assets/images/prop_sky_penthouse_1797444552479.jpg';

export const IMG_FINANCIAL_SKYHOME = '/src/assets/images/prop_sky_penthouse_1797444552479.jpg';

export const IMG_JUBILEE_MANOR = '/src/assets/images/prop_banyan_manor_1797444552787.jpg';

export const IMG_TRAVERTINE_PAVILION = '/src/assets/images/prop_verandah_estate_1797444552893.jpg';

export const IMG_MERIDIAN_DUPLEX = '/src/assets/images/interior_living_kitchen_1797444551966.jpg';

export const IMG_VERANDAH_LIVING = '/src/assets/images/interior_living_kitchen_1797444551966.jpg';

export const IMG_GALLERY_POOL = '/src/assets/images/hero_cantilever_villa_1797444551976.jpg';

export const IMG_GALLERY_FACADE = '/src/assets/images/prop_banyan_manor_1797444552787.jpg';

export const IMG_GALLERY_KITCHEN = '/src/assets/images/interior_living_kitchen_1797444551966.jpg';

export const IMG_GALLERY_SUITE = '/src/assets/images/about_travertine_atrium_1797444551849.jpg';

export const IMG_VERANDAH_FLOORPLAN = '/src/assets/images/prop_verandah_estate_1797444552893.jpg';

export const PROPERTIES: Property[] = [
  {
    slug: 'the-verandah-estate',
    name: 'The Verandah Estate',
    location: 'Jubilee Hills',
    locationDisplay: 'Jubilee Hills, Hyderabad',
    enclaveAddress: 'Jubilee Hills · Road No. 45, Hyderabad',
    type: 'Villa',
    typeDisplay: 'Luxury Villa',
    priceCrores: 24.5,
    priceFormatted: '₹ 24.50 Cr',
    beds: 5,
    bedsLabel: '5 Suites',
    baths: 6,
    bathsLabel: '6 Baths',
    builtUpArea: '9,200 sq. ft.',
    plotAreaLabel: 'Plot Area',
    plotAreaValue: '1,450 sq. yd.',
    status: 'Ready to Move',
    image: IMG_VERANDAH_EXTERIOR,
    imageAlt: 'The Verandah Estate in Jubilee Hills',
    overviewHeading: 'Quiet Craftsmanship Behind Mature Canopy',
    overviewParagraphs: [
      'Set along a tree-lined avenue in Jubilee Hills, The Verandah Estate is conceived as a series of sunlit pavilions anchored around a central travertine water court. Cantilevered Burma teak soffits shade full-height glazing, allowing the living spaces to open effortlessly to manicured tropical lawns.',
      'The ground level hosts formal and family reception rooms, a bespoke dry and wet culinary wing, and a guest suite with private garden access. Upstairs, four bedroom suites—including a sweeping primary wing with dual dressing rooms and a private terrace—overlook the infinity lap pool.',
    ],
    gallery: [
      {
        src: IMG_VERANDAH_EXTERIOR,
        alt: 'The Verandah Estate exterior facade and landscaped courtyard',
        caption: 'South-West Courtyard Elevation',
      },
      {
        src: IMG_VERANDAH_LIVING,
        alt: 'Double-height living pavilion interior',
        caption: 'Double-Height Living Pavilion',
      },
      {
        src: IMG_GALLERY_KITCHEN,
        alt: 'Calacatta marble and forest green cabinetry kitchen',
        caption: 'Calacatta Marble & Forest Joinery Kitchen',
      },
      {
        src: IMG_GALLERY_SUITE,
        alt: 'Garden-facing primary bedroom suite',
        caption: 'Garden-Facing Primary Suite',
      },
      {
        src: IMG_GALLERY_POOL,
        alt: 'Twilight basalt infinity lap pool',
        caption: 'Twilight Basalt Lap Pool',
      },
    ],
    specifications: [
      { label: 'Orientation', value: 'North-East Facing' },
      { label: 'Flooring', value: 'Honed Italian Travertine' },
      { label: 'Ceiling Height', value: '12.5 ft. (22 ft. Atrium)', tabular: true },
      { label: 'Glazing', value: 'Acoustic Double-Glazed' },
      { label: 'Parking', value: '4 Covered Bays (EV Ready)', tabular: true },
      { label: 'Reference ID', value: 'AUR-JH-045', isMono: true },
    ],
    amenities: [
      { icon: 'pool', label: '45-ft Basalt Lap Pool' },
      { icon: 'elevator', label: 'Private Hydraulic Lift' },
      { icon: 'theaters', label: 'Acoustic Screening Room' },
      { icon: 'yard', label: 'Central Water Courtyard' },
      { icon: 'solar_power', label: '15 kW Solar & Rainwater' },
      { icon: 'shield', label: '24/7 Perimeter Security' },
    ],
    floorPlanImage: IMG_VERANDAH_FLOORPLAN,
    floorPlanAlt: 'Architectural floor plan drawing of The Verandah Estate',
    floorLevels: [
      {
        id: 'ground',
        label: 'Ground Level',
        zones: [
          { title: 'Living & Dining Pavilion', detail: "38' × 24' · Double-Height" },
          { title: 'Culinary & Service Wing', detail: "22' × 16' · Dry + Wet Kitchen" },
          { title: 'Garden Guest Suite', detail: "18' × 16' · Private Verandah" },
        ],
      },
      {
        id: 'first',
        label: 'First Level',
        zones: [
          { title: 'Primary Suite Wing', detail: "28' × 20' · Terrace & Study" },
          { title: 'Three Family Suites', detail: "17' × 15' avg. · En-suite" },
          { title: 'Upper Lounge & Library', detail: "20' × 16' · Overlooking Atrium" },
        ],
      },
    ],
    enclaveTitle: 'Jubilee Hills Enclave',
    enclaveDescription:
      "Positioned in one of Hyderabad's most established residential pockets, balancing quiet privacy with effortless access to cultural, medical, and business hubs.",
    neighborhood: [
      { name: 'KBR National Park', distance: '5 min' },
      { name: 'Jubilee Hills Checkpost', distance: '6 min' },
      { name: 'Banjara Hills', distance: '10 min' },
      { name: 'Financial District', distance: '20 min' },
    ],
    similarSlugs: ['banyan-court-manor', 'the-travertine-pavilion', 'sovereign-sky-penthouse'],
  },
  {
    slug: 'sovereign-sky-penthouse',
    name: 'Sovereign Sky Penthouse',
    location: 'Banjara Hills',
    locationDisplay: 'Banjara Hills, Hyderabad',
    enclaveAddress: 'Banjara Hills · Road No. 12, Hyderabad',
    type: 'Penthouse',
    typeDisplay: 'Penthouse',
    priceCrores: 16.8,
    priceFormatted: '₹ 16.80 Cr',
    beds: 4,
    bedsLabel: '4 Suites',
    baths: 5,
    bathsLabel: '5 Baths',
    builtUpArea: '6,450 sq. ft.',
    plotAreaLabel: 'Private Terrace',
    plotAreaValue: '1,800 sq. ft.',
    status: 'Ready to Move',
    image: IMG_BANJARA_PENTHOUSE,
    imageAlt: 'Sovereign Sky Penthouse in Banjara Hills',
    overviewHeading: 'Panoramic Elevation Above Banjara Hills',
    overviewParagraphs: [
      'Occupying the crown of an intimate 14-residence tower on Road No. 12, Sovereign Sky Penthouse pairs sweeping 270-degree views over KBR Park with museum-grade interior proportions. Private key-card elevator lobbies open directly into a gallery foyer clad in fluted limestone.',
      'A wraparound landscaped sky deck extends the main living salon outdoors, featuring a plunge pool, shaded dining pergola, and bespoke brass architectural screens engineered for sunset light.',
    ],
    gallery: [
      {
        src: IMG_BANJARA_PENTHOUSE,
        alt: 'Sovereign Sky Penthouse wraparound terrace and skyline view',
        caption: 'Panoramic Terrace & Living Salon',
      },
      {
        src: IMG_VERANDAH_LIVING,
        alt: 'Double-height reception salon',
        caption: 'Gallery Living & Dining Hall',
      },
      {
        src: IMG_GALLERY_KITCHEN,
        alt: 'Calacatta marble kitchen island',
        caption: 'Show Kitchen & Wine Pantry',
      },
      {
        src: IMG_GALLERY_SUITE,
        alt: 'Skyline primary suite',
        caption: 'Corner Primary Bedroom Suite',
      },
      {
        src: IMG_GALLERY_FACADE,
        alt: 'Teak soffit and stone balcony detail',
        caption: 'Cantilevered Deck & Brise-Soleil',
      },
    ],
    specifications: [
      { label: 'Orientation', value: 'East & South Corner' },
      { label: 'Flooring', value: 'Statuario & Engineered Oak' },
      { label: 'Ceiling Height', value: '13.0 ft. Clear Height', tabular: true },
      { label: 'Glazing', value: 'Low-E Solar Acoustic Glass' },
      { label: 'Parking', value: '4 Private Basement Bays', tabular: true },
      { label: 'Reference ID', value: 'AUR-BH-012', isMono: true },
    ],
    amenities: [
      { icon: 'pool', label: 'Heated Sky Plunge Pool' },
      { icon: 'elevator', label: 'Direct Private Lift Lobby' },
      { icon: 'wine_bar', label: 'Climate-Controlled Cellar' },
      { icon: 'deck', label: '1,800 sq. ft. Landscaped Deck' },
      { icon: 'smart_toy', label: 'KNX Home Automation' },
      { icon: 'shield', label: 'Concierge & Valet Desk' },
    ],
    floorPlanImage: IMG_VERANDAH_FLOORPLAN,
    floorPlanAlt: 'Architectural floor plan of Sovereign Sky Penthouse',
    floorLevels: [
      {
        id: 'ground',
        label: 'Lower Sky Level',
        zones: [
          { title: 'Grand Salon & Sky Deck', detail: "34' × 22' · Wraparound Glass" },
          { title: 'Chef Kitchen & Pantry', detail: "20' × 14' · Service Elevator" },
          { title: 'Two Guest Bedroom Suites', detail: "16' × 15' · Park Views" },
        ],
      },
      {
        id: 'first',
        label: 'Upper Penthouse Level',
        zones: [
          { title: 'Primary Penthouse Suite', detail: "26' × 20' · Plunge Terrace" },
          { title: 'Executive Study & Lounge', detail: "18' × 15' · Acoustic Paneling" },
          { title: 'Sunset Roof Pavilion', detail: "24' × 18' · Outdoor Dining" },
        ],
      },
    ],
    enclaveTitle: 'Banjara Hills Enclave',
    enclaveDescription:
      'Set on a quiet ridge in Banjara Hills, offering immediate proximity to private clubs, diplomatic missions, and premier dining while retaining tranquil elevation.',
    neighborhood: [
      { name: 'KBR National Park', distance: '4 min' },
      { name: 'GVK One / Panjagutta', distance: '8 min' },
      { name: 'Jubilee Hills Road 36', distance: '9 min' },
      { name: 'Begumpet Aviation', distance: '16 min' },
    ],
    similarSlugs: ['the-verandah-estate', 'aurelia-horizon-residence', 'the-travertine-pavilion'],
  },
  {
    slug: 'aurelia-horizon-residence',
    name: 'Aurelia Horizon Residence',
    location: 'Financial District',
    locationDisplay: 'Financial District, Hyderabad',
    enclaveAddress: 'Financial District · Nanakramguda, Hyderabad',
    type: 'Sky Residence',
    typeDisplay: 'Sky Residence',
    priceCrores: 11.4,
    priceFormatted: '₹ 11.40 Cr',
    beds: 4,
    bedsLabel: '4 Suites',
    baths: 4,
    bathsLabel: '4 Baths',
    builtUpArea: '4,800 sq. ft.',
    plotAreaLabel: 'Sky Verandah',
    plotAreaValue: '620 sq. ft.',
    status: 'Ready to Move',
    image: IMG_FINANCIAL_SKYHOME,
    imageAlt: 'Aurelia Horizon Residence in Financial District',
    overviewHeading: 'Minimalist Glass & Warm Stone High Above the Skyline',
    overviewParagraphs: [
      'Designed for effortless contemporary living in the Financial District, Aurelia Horizon Residence occupies an entire 32nd-floor wing with unobstructed sunset views toward Osman Sagar lake. Floor-to-ceiling low-iron glass walls frame the horizon while deep recessed balconies buffer afternoon glare.',
      'Warm walnut millwork, matte champagne hardware, and honed travertine floors bring residential tactility to an elevated high-rise footprint.',
    ],
    gallery: [
      {
        src: IMG_FINANCIAL_SKYHOME,
        alt: 'Aurelia Horizon Residence panoramic interior',
        caption: '32nd-Floor Horizon Living Room',
      },
      {
        src: IMG_GALLERY_KITCHEN,
        alt: 'Bespoke marble island kitchen',
        caption: 'Minimalist Culinary Island',
      },
      {
        src: IMG_GALLERY_SUITE,
        alt: 'Primary suite with balcony access',
        caption: 'West-Facing Primary Suite',
      },
      {
        src: IMG_VERANDAH_LIVING,
        alt: 'Formal dining and lounge area',
        caption: 'Formal Dining & Art Wall',
      },
      {
        src: IMG_GALLERY_POOL,
        alt: 'Residents infinity lap pool deck',
        caption: 'Clubhouse Horizon Pool',
      },
    ],
    specifications: [
      { label: 'Orientation', value: 'East Entrance · West View' },
      { label: 'Flooring', value: 'Honed Travertine & Walnut' },
      { label: 'Ceiling Height', value: '11.8 ft. Floor-to-Ceiling', tabular: true },
      { label: 'Glazing', value: 'Double-Glazed Acoustic' },
      { label: 'Parking', value: '3 Covered Bays (EV Ready)', tabular: true },
      { label: 'Reference ID', value: 'AUR-FD-032', isMono: true },
    ],
    amenities: [
      { icon: 'elevator', label: 'Biometric Private Foyer' },
      { icon: 'air', label: 'Central Fresh-Air Filtration' },
      { icon: 'fitness_center', label: 'Private Residents Club' },
      { icon: 'deck', label: '620 sq. ft. Sky Verandah' },
      { icon: 'ev_station', label: 'Dedicated Fast EV Charger' },
      { icon: 'shield', label: 'Concierge & Parcel Vault' },
    ],
    floorPlanImage: IMG_VERANDAH_FLOORPLAN,
    floorPlanAlt: 'Floor plan of Aurelia Horizon Residence',
    floorLevels: [
      {
        id: 'ground',
        label: 'Main Residence Wing',
        zones: [
          { title: 'Horizon Salon & Verandah', detail: "32' × 20' · Lake-Facing" },
          { title: 'Island Kitchen & Utility', detail: "18' × 14' · Service Entry" },
          { title: 'Primary & Junior Suites', detail: "4 En-Suite Bedrooms · 4,800 sq. ft." },
        ],
      },
      {
        id: 'first',
        label: 'Private Study & Wing',
        zones: [
          { title: 'Executive Home Office', detail: "15' × 12' · Acoustic Glass" },
          { title: 'Family Media Den', detail: "18' × 14' · Integrated Audio" },
          { title: 'Staff & Utility Quarters', detail: 'Separate Service Corridor' },
        ],
      },
    ],
    enclaveTitle: 'Financial District Enclave',
    enclaveDescription:
      'Direct access to the Outer Ring Road, international schools, and Hyderabad’s technology and financial headquarters.',
    neighborhood: [
      { name: 'Outer Ring Road Exit', distance: '3 min' },
      { name: 'ISB & Oakridge Corridor', distance: '7 min' },
      { name: 'Jubilee Hills', distance: '18 min' },
      { name: 'RGIA International Airport', distance: '28 min' },
    ],
    similarSlugs: ['the-meridian-duplex', 'sovereign-sky-penthouse', 'the-verandah-estate'],
  },
  {
    slug: 'banyan-court-manor',
    name: 'Banyan Court Manor',
    location: 'Jubilee Hills',
    locationDisplay: 'Jubilee Hills, Hyderabad',
    enclaveAddress: 'Jubilee Hills · Road No. 63, Hyderabad',
    type: 'Villa',
    typeDisplay: 'Estate Manor',
    priceCrores: 31.0,
    priceFormatted: '₹ 31.00 Cr',
    beds: 6,
    bedsLabel: '6 Suites',
    baths: 7,
    bathsLabel: '7 Baths',
    builtUpArea: '11,500 sq. ft.',
    plotAreaLabel: 'Plot Area',
    plotAreaValue: '1,900 sq. yd.',
    status: 'Private Off-Market',
    image: IMG_JUBILEE_MANOR,
    imageAlt: 'Banyan Court Manor in Jubilee Hills',
    overviewHeading: 'A Generational Sanctuary Around a Heritage Banyan',
    overviewParagraphs: [
      'Built around a sixty-year-old banyan tree on one of Jubilee Hills’ largest single residential plots, Banyan Court Manor blends monumental Deccan basalt masonry with serene Japanese-inspired timber courtyards.',
      'Across 11,500 sq. ft. of impeccably proportioned living space, the residence offers formal entertaining halls for forty guests, a private wellness pavilion with cold plunge, and six secluded bedroom suites.',
    ],
    gallery: [
      {
        src: IMG_JUBILEE_MANOR,
        alt: 'Banyan Court Manor architectural stone facade',
        caption: 'Basalt & Teak Courtyard Manor',
      },
      {
        src: IMG_GALLERY_POOL,
        alt: 'Infinity lap pool surrounded by tropical palms',
        caption: 'Garden Lap Pool & Pavilion',
      },
      {
        src: IMG_VERANDAH_LIVING,
        alt: 'Double-height formal salon',
        caption: 'Formal Reception Hall',
      },
      {
        src: IMG_GALLERY_KITCHEN,
        alt: 'Architectural marble kitchen',
        caption: 'Culinary Atelier',
      },
      {
        src: IMG_GALLERY_SUITE,
        alt: 'Primary suite overlooking garden',
        caption: 'Canopy Primary Suite',
      },
    ],
    specifications: [
      { label: 'Orientation', value: 'East Facing Plot' },
      { label: 'Flooring', value: 'Deccan Basalt & Teak' },
      { label: 'Ceiling Height', value: '13.5 ft. (24 ft. Foyer)', tabular: true },
      { label: 'Glazing', value: 'Schüco Minimal Frame' },
      { label: 'Parking', value: '6 Covered Bays + Motor Court', tabular: true },
      { label: 'Reference ID', value: 'AUR-JH-063', isMono: true },
    ],
    amenities: [
      { icon: 'pool', label: '55-ft Heated Garden Pool' },
      { icon: 'spa', label: 'Wellness Spa & Sauna' },
      { icon: 'elevator', label: '3-Stop Schindler Lift' },
      { icon: 'yard', label: 'Heritage Banyan Courtyard' },
      { icon: 'theaters', label: 'Dolby Atmos Cinema' },
      { icon: 'shield', label: 'Guardhouse & Security Suite' },
    ],
    floorPlanImage: IMG_VERANDAH_FLOORPLAN,
    floorPlanAlt: 'Floor plan of Banyan Court Manor',
    floorLevels: [
      {
        id: 'ground',
        label: 'Ground Level',
        zones: [
          { title: 'Grand Banquet & Living Wing', detail: "44' × 26' · Garden Verandah" },
          { title: 'Banyan Tea Courtyard', detail: "24' × 24' · Reflecting Pool" },
          { title: 'Two Ground Guest Suites', detail: "20' × 18' · Private Decks" },
        ],
      },
      {
        id: 'first',
        label: 'First Level',
        zones: [
          { title: 'Owner’s Private Wing', detail: "34' × 24' · Dual Dressing" },
          { title: 'Three Children & Family Suites', detail: "18' × 16' · Study Alcoves" },
          { title: 'Library & Screening Mezzanine', detail: "24' × 18' · Acoustic Timber" },
        ],
      },
    ],
    enclaveTitle: 'Jubilee Hills Enclave',
    enclaveDescription:
      'Set within a serene cul-de-sac off Road No. 63, surrounded by mature granite ridges and low-density heritage plots.',
    neighborhood: [
      { name: 'KBR National Park', distance: '6 min' },
      { name: 'Apollo Health City', distance: '5 min' },
      { name: 'Banjara Hills', distance: '12 min' },
      { name: 'Financial District', distance: '19 min' },
    ],
    similarSlugs: ['the-verandah-estate', 'the-travertine-pavilion', 'sovereign-sky-penthouse'],
  },
  {
    slug: 'the-travertine-pavilion',
    name: 'The Travertine Pavilion',
    location: 'Banjara Hills',
    locationDisplay: 'Banjara Hills, Hyderabad',
    enclaveAddress: 'Banjara Hills · Road No. 2, Hyderabad',
    type: 'Villa',
    typeDisplay: 'Courtyard Villa',
    priceCrores: 19.25,
    priceFormatted: '₹ 19.25 Cr',
    beds: 5,
    bedsLabel: '5 Suites',
    baths: 5,
    bathsLabel: '5 Baths',
    builtUpArea: '7,600 sq. ft.',
    plotAreaLabel: 'Plot Area',
    plotAreaValue: '1,100 sq. yd.',
    status: 'Ready to Move',
    image: IMG_TRAVERTINE_PAVILION,
    imageAlt: 'The Travertine Pavilion in Banjara Hills',
    overviewHeading: 'Sculptural Stone Geometry & Framed Daylight',
    overviewParagraphs: [
      'A study in monolithic Roman travertine and warm Burmese teak, The Travertine Pavilion turns inward toward a tranquil koi and lotus court. Every primary room opens onto shaded colonnades, creating natural cross-ventilation throughout the year.',
      'Crafted with understated bespoke joinery, recessed linear lighting, and an open-plan show kitchen overlooking the pool terrace, it offers rare quietude in central Banjara Hills.',
    ],
    gallery: [
      {
        src: IMG_TRAVERTINE_PAVILION,
        alt: 'The Travertine Pavilion courtyard facade',
        caption: 'Travertine Courtyard Elevation',
      },
      {
        src: IMG_GALLERY_FACADE,
        alt: 'Cantilevered travertine and teak soffits',
        caption: 'Stone & Teak Colonnade',
      },
      {
        src: IMG_GALLERY_KITCHEN,
        alt: 'Calacatta marble kitchen',
        caption: 'Forest Joinery Kitchen',
      },
      {
        src: IMG_GALLERY_SUITE,
        alt: 'Primary suite opening to garden',
        caption: 'Courtyard Primary Suite',
      },
      {
        src: IMG_GALLERY_POOL,
        alt: 'Lap pool at twilight',
        caption: 'Evening Poolside Terrace',
      },
    ],
    specifications: [
      { label: 'Orientation', value: 'North Facing' },
      { label: 'Flooring', value: 'Vein-Cut Italian Travertine' },
      { label: 'Ceiling Height', value: '12.0 ft. Clear Height', tabular: true },
      { label: 'Glazing', value: 'Floor-to-Ceiling Slimline' },
      { label: 'Parking', value: '4 Covered Bays', tabular: true },
      { label: 'Reference ID', value: 'AUR-BH-002', isMono: true },
    ],
    amenities: [
      { icon: 'pool', label: '38-ft Courtyard Lap Pool' },
      { icon: 'yard', label: 'Lotus & Granite Water Court' },
      { icon: 'elevator', label: 'Private Internal Lift' },
      { icon: 'kitchen', label: 'Bespoke Gaggenau Kitchen' },
      { icon: 'solar_power', label: 'Solar & Greywater System' },
      { icon: 'shield', label: 'Biometric Access Gate' },
    ],
    floorPlanImage: IMG_VERANDAH_FLOORPLAN,
    floorPlanAlt: 'Floor plan of The Travertine Pavilion',
    floorLevels: [
      {
        id: 'ground',
        label: 'Ground Level',
        zones: [
          { title: 'Pavilion Living & Court', detail: "35' × 22' · Sliding Glass" },
          { title: 'Dining & Dry Kitchen', detail: "24' × 16' · Travertine Island" },
          { title: 'Ground Courtyard Suite', detail: "18' × 15' · Garden Verandah" },
        ],
      },
      {
        id: 'first',
        label: 'First Level',
        zones: [
          { title: 'Primary Courtyard Suite', detail: "26' × 19' · Private Loggia" },
          { title: 'Three Upper Suites', detail: "16' × 15' avg. · En-suite" },
          { title: 'Reading Gallery', detail: "18' × 12' · Skylit Corridor" },
        ],
      },
    ],
    enclaveTitle: 'Banjara Hills Enclave',
    enclaveDescription:
      'Located in a quiet lane off Road No. 2, moments from KBR Park and Hyderabad’s cultural and culinary institutions.',
    neighborhood: [
      { name: 'KBR National Park', distance: '3 min' },
      { name: 'Park Hyatt & Road No. 2', distance: '4 min' },
      { name: 'Jubilee Hills Checkpost', distance: '6 min' },
      { name: 'Financial District', distance: '22 min' },
    ],
    similarSlugs: ['the-verandah-estate', 'banyan-court-manor', 'sovereign-sky-penthouse'],
  },
  {
    slug: 'the-meridian-duplex',
    name: 'The Meridian Duplex',
    location: 'Financial District',
    locationDisplay: 'Financial District, Hyderabad',
    enclaveAddress: 'Financial District · Kokapet Ridge, Hyderabad',
    type: 'Duplex',
    typeDisplay: 'Sky Duplex',
    priceCrores: 9.6,
    priceFormatted: '₹ 9.60 Cr',
    beds: 3,
    bedsLabel: '3 Suites',
    baths: 4,
    bathsLabel: '4 Baths',
    builtUpArea: '4,150 sq. ft.',
    plotAreaLabel: 'Double-Height Void',
    plotAreaValue: '21 ft. Atrium',
    status: 'Ready to Move',
    image: IMG_MERIDIAN_DUPLEX,
    imageAlt: 'The Meridian Duplex in Financial District',
    overviewHeading: 'Sculptural Two-Level Sky Living with Private Terrace',
    overviewParagraphs: [
      'A refined two-level residence featuring a dramatic 21-foot double-height living gallery and a cantilevered floating staircase in oak and brushed brass. Designed for executives and collectors seeking architectural drama within a full-service residential tower.',
      'The upper level forms a secluded private sanctuary with a generous primary suite, secondary family bedrooms, and an atrium study overlooking the main salon.',
    ],
    gallery: [
      {
        src: IMG_MERIDIAN_DUPLEX,
        alt: 'The Meridian Duplex double-height living room',
        caption: 'Double-Height Duplex Salon',
      },
      {
        src: IMG_FINANCIAL_SKYHOME,
        alt: 'Panoramic sky view dining lounge',
        caption: 'Sunset Dining Terrace',
      },
      {
        src: IMG_GALLERY_KITCHEN,
        alt: 'Modern marble kitchen',
        caption: 'Bespoke Culinary Wing',
      },
      {
        src: IMG_GALLERY_SUITE,
        alt: 'Upper level primary suite',
        caption: 'Upper Primary Sanctuary',
      },
      {
        src: IMG_VERANDAH_LIVING,
        alt: 'Staircase and gallery mezzanine',
        caption: 'Atrium & Mezzanine Lounge',
      },
    ],
    specifications: [
      { label: 'Orientation', value: 'North-East Corner' },
      { label: 'Flooring', value: 'Italian Marble & Oak' },
      { label: 'Ceiling Height', value: '21 ft. Double-Height Salon', tabular: true },
      { label: 'Glazing', value: 'Acoustic Double-Glazed' },
      { label: 'Parking', value: '3 Covered Bays', tabular: true },
      { label: 'Reference ID', value: 'AUR-FD-018', isMono: true },
    ],
    amenities: [
      { icon: 'stairs', label: 'Floating Timber Staircase' },
      { icon: 'elevator', label: 'Private Keyed Lift Access' },
      { icon: 'deck', label: 'Double-Height Sky Loggia' },
      { icon: 'fitness_center', label: 'Residents Wellness Club' },
      { icon: 'ev_station', label: 'EV Charging Provision' },
      { icon: 'shield', label: '24/7 Concierge Security' },
    ],
    floorPlanImage: IMG_VERANDAH_FLOORPLAN,
    floorPlanAlt: 'Floor plan of The Meridian Duplex',
    floorLevels: [
      {
        id: 'ground',
        label: 'Lower Duplex Level',
        zones: [
          { title: 'Double-Height Living Gallery', detail: "28' × 20' · 21 ft. Void" },
          { title: 'Kitchen & Dining Salon', detail: "22' × 14' · Sky Loggia" },
          { title: 'Lower Guest Suite', detail: "16' × 14' · En-suite" },
        ],
      },
      {
        id: 'first',
        label: 'Upper Mezzanine Level',
        zones: [
          { title: 'Primary Mezzanine Suite', detail: "24' × 18' · Walk-in Closet" },
          { title: 'Family Bedroom Suite', detail: "16' × 14' · City Views" },
          { title: 'Atrium Library Study', detail: "14' × 12' · Overlooking Salon" },
        ],
      },
    ],
    enclaveTitle: 'Financial District Enclave',
    enclaveDescription:
      'Set along the Kokapet ridge with effortless connectivity to the Financial District, HITEC City, and the Outer Ring Road.',
    neighborhood: [
      { name: 'ORR Kokapet Interchange', distance: '4 min' },
      { name: 'Financial District Core', distance: '6 min' },
      { name: 'Jubilee Hills', distance: '18 min' },
      { name: 'RGIA International Airport', distance: '26 min' },
    ],
    similarSlugs: ['aurelia-horizon-residence', 'sovereign-sky-penthouse', 'the-travertine-pavilion'],
  },
];

export const SERVICES = [
  {
    icon: 'key',
    title: 'Buying Properties',
    description:
      'Discreet search, private tours, and acquisition guidance for signature homes and off-market residences.',
    ctaLabel: 'Discuss Acquisition',
    interestContext: 'General Advisory',
  },
  {
    icon: 'real_estate_agent',
    title: 'Selling Properties',
    description:
      'Editorial presentation, bespoke architectural photography, and qualified buyer introductions for discerning owners.',
    ctaLabel: 'Request Valuation',
    interestContext: 'General Advisory',
  },
  {
    icon: 'apartment',
    title: 'Renting Properties',
    description:
      'Executive and diplomatic long-term leasing for furnished villas, penthouses, and serviced residences.',
    ctaLabel: 'Explore Leasing',
    interestContext: 'General Advisory',
  },
  {
    icon: 'architecture',
    title: 'Property Consultation',
    description:
      'Neighbourhood intelligence, portfolio planning, and architectural due diligence tailored to your long-term goals.',
    ctaLabel: 'Book Consultation',
    interestContext: 'General Advisory',
  },
];

export const WHY_CHOOSE_US = [
  {
    icon: 'support_agent',
    title: 'Personalized Assistance',
    description:
      'Dedicated senior advisors who tailor every shortlist and private viewing to your exact architectural preferences.',
  },
  {
    icon: 'diamond',
    title: 'Curated Property Collections',
    description:
      'We represent a focused portfolio of residences chosen for design integrity, privacy, and enduring neighbourhood appeal.',
  },
  {
    icon: 'verified',
    title: 'Transparent Communication',
    description:
      'Straightforward documentation, clear pricing perspectives, and honest counsel at every stage of the conversation.',
  },
  {
    icon: 'handshake',
    title: 'Professional Support',
    description:
      'Coordinated assistance across legal review, property inspection, and seamless transition into your new residence.',
  },
];

export const GALLERY_STUDIES = [
  {
    src: IMG_GALLERY_POOL,
    alt: 'Minimalist infinity lap pool at twilight',
    title: 'Twilight Infinity Court',
    tag: 'Villa Exterior',
    colSpan: 'md:col-span-8',
    aspectClass: 'aspect-[16/9]',
  },
  {
    src: IMG_GALLERY_FACADE,
    alt: 'Cantilevered stone and teakwood architectural detail',
    title: 'Travertine & Teak Soffits',
    tag: 'Detail',
    colSpan: 'md:col-span-4',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-64 lg:h-80',
  },
  {
    src: IMG_GALLERY_KITCHEN,
    alt: 'Bespoke marble and forest green cabinetry kitchen',
    title: 'Calacatta & Forest Joinery',
    tag: 'Culinary Space',
    colSpan: 'md:col-span-6',
    aspectClass: 'aspect-[4/3]',
  },
  {
    src: IMG_GALLERY_SUITE,
    alt: 'Primary bedroom suite opening onto private garden terrace',
    title: 'Garden-Facing Primary Suite',
    tag: 'Interior',
    colSpan: 'md:col-span-6',
    aspectClass: 'aspect-[4/3]',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'tropical-light',
    category: 'Architecture',
    title: "Designing for Hyderabad's Tropical Light",
    excerpt:
      'How deep verandahs, shaded water courts, and natural stone keep contemporary villas cool year-round.',
    readTime: '4 min read',
    paragraphs: [
      'Across the Deccan plateau, intense summer sun demands architecture that works with climate rather than relying exclusively on mechanical cooling. The most enduring residences in Jubilee Hills and Banjara Hills borrow freely from regional wisdom: deep cantilevered eaves, permeable courtyard plans, and high-thermal-mass stone floors.',
      'By orienting living pavilions along a north-south axis and placing reflective water courts on the windward side, indoor ambient temperatures drop noticeably before dusk. Full-height sliding glazing remains shaded throughout midday while framing uninterrupted views of mature frangipani and neem canopies.',
    ],
  },
  {
    id: 'jubilee-lanes',
    category: 'Enclaves',
    title: "Inside Jubilee Hills' Quietest Lanes",
    excerpt:
      'Exploring the enduring appeal of mature tree canopies, granite outcrops, and low-density estate plots.',
    readTime: '5 min read',
    paragraphs: [
      'While Hyderabad’s western skyline continues to rise rapidly, the interior lanes of Jubilee Hills retain a rare sense of permanence. Generous setbacks, natural Deccan granite boulders integrated into boundary walls, and decades-old avenue trees establish a tranquil microclimate.',
      'Discerning buyers increasingly prioritize plot geometry, natural elevation, and street quietness over sheer square footage—seeking residences that feel secluded yet remain ten minutes from cultural and business centres.',
    ],
  },
  {
    id: 'honed-travertine',
    category: 'Materials',
    title: 'The Quiet Permanence of Honed Travertine',
    excerpt:
      'Why tactile, unpolished natural surfaces age with grace in modern Indian residences.',
    readTime: '3 min read',
    paragraphs: [
      'High-gloss polished marble can often feel austere and unforgiving in bright tropical daylight. Honed and brushed Italian travertine, by contrast, absorbs glare and introduces subtle mineral warmth underfoot.',
      'Paired with oiled Burma teak soffits and patinated bronze hardware, matte natural stone develops character over decades—anchoring both expansive reception halls and intimate garden terraces in quiet architectural honesty.',
    ],
  },
];
