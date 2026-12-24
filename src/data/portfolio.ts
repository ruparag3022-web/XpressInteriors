export type PageId = 'home' | 'services' | 'projects' | 'contact';

export type ProjectCategory = 'all' | 'interiors' | 'civil' | 'renovations' | 'craft';

export interface ResidentialProject {
  id: string;
  title: string;
  locality: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  scopeSummary: string;
  areaSqFt: string;
  duration: string;
  image: string;
  aspectRatio: '16:9' | '4:3';
  featured?: boolean;
  materials: string[];
  executionDetails: string;
  scopeItems: string[];
}

export interface ServicePillar {
  id: string;
  index: string;
  title: string;
  tag: string;
  tagline: string;
  description: string;
  image: string;
  secondaryImage?: string;
  trades: {heading: string; detail: string}[];
  items: string[];
  whatsappLabel: string;
  whatsappMessage: string;
}

export interface MaterialStandard {
  category: string;
  specification: string;
  note: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  duration: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const STUDIO_INFO = {
  name: 'Xpress Interiors',
  logo: '/assets/aistudio/logo_thumb.webp',
  logoFallback: '/assets/aistudio/IMG-20261222-WA0008_7fe92871.jpg',
  servicesBackdrop: '/assets/aistudio/services_backdrop.webp',
  servicesBackdropFallback: '/assets/aistudio/Screenshot_20261221-124713_Chrome_f60f3444.jpg',
  homeHeroImage: '/src/assets/images/home_hero_double_height_1798010845866.jpg',
  studioTableImage: '/src/assets/images/luxury_studio_workspace_1798010852014.jpg',
  homeProcessImage: '/src/assets/images/home_process_site_blueprint_1798011360496.jpg',
  servicesMoodBoardImage: '/src/assets/images/services_flexible_pinterest_1798011360432.jpg',
  projectsHeroImage: '/src/assets/images/projects_hero_panorama_1798011361212.jpg',
  contactHeroImage: '/src/assets/images/contact_hero_entry_clean_1798011385092.jpg',
  contactMeetingImage: '/src/assets/images/contact_studio_meeting_1798011361499.jpg',
  craftStagePrepImage: '/src/assets/images/craft_stage_waterproofing_prep_1798011362488.jpg',
  craftStageJoineryImage: '/src/assets/images/craft_stage_carpentry_joinery_1798011364341.jpg',
  craftStageHandoverImage: '/src/assets/images/craft_stage_final_handover_1798011363331.jpg',
  established: '2015',
  city: 'Bengaluru',
  addressLine1: '19th Cross Road, MTS Layout',
  addressLine2: 'Gnanabharathi Stage II, Kengeri, Bengaluru 560060',
  phoneDisplay: '+91 98802 74572',
  phoneHref: 'tel:+919880274572',
  whatsappNumber: '919880274572',
  hours: 'Monday – Sunday, 9:00 AM – 9:00 PM',
  serviceAreas: [
    'Kengeri',
    'Rajarajeshwari Nagar',
    'Jayanagar',
    'JP Nagar',
    'Indiranagar',
    'Koramangala',
    'Sadashivanagar',
    'Malleshwaram',
    'HSR Layout',
    'Banashankari',
    'Whitefield',
    'Mysore Road Corridor',
  ],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hi Xpress Interiors, I would like to discuss a Interior Project.';

export const MARQUEE_ITEMS = [
  'Complete Interior House Work',
  'Civil Construction for New Houses',
  'Full Apartment Renovations',
  'Electrical & Plumbing Execution',
  'Custom Carpentry & Wardrobes',
  'Painting, Texture Paints & Wallpaper',
  'Bathroom & Tiling Revamps',
  'End-to-End Turnkey Handover',
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'complete-interiors',
    index: '01',
    title: 'Complete Interior House Work',
    tag: 'Turnkey Interiors',
    tagline: 'Every trade coordinated under one site supervisor.',
    description:
      'From bare-shell handover to moving day, our in-house crew executes every residential interior trade seamlessly—eliminating the stress of managing separate carpenters, electricians, plumbers, and painters.',
    image: '/src/assets/images/service_interiors_detail_1798010844978.jpg',
    secondaryImage: '/src/assets/images/work_master_bedroom_v2_1797925340590.jpg',
    trades: [
      {
        heading: 'Electrical & Plumbing',
        detail: 'Concealed copper wiring, DB panels, magnetic tracks, smart switches, sanitary lines & pressure-tested fixtures.',
      },
      {
        heading: 'Carpentry & Furniture',
        detail: 'Modular kitchens, floor-to-ceiling wardrobes, walnut/teak wall paneling, TV consoles, study desks & custom beds.',
      },
      {
        heading: 'Painting, Textures & Wallpaper',
        detail: 'Full putty leveling, royal emulsions, Venetian lime-wash & architectural texture paints, and curated wallpaper installation.',
      },
      {
        heading: 'False Ceilings & Lighting',
        detail: 'Moisture-resistant gypsum cove ceilings, wood slat soffits, linear profile LEDs, and chandelier suspension.',
      },
    ],
    items: [
      'Electrical wiring, panels & architectural lighting',
      'Plumbing lines & branded sanitary fittings',
      'Modular kitchens, wardrobes & bespoke carpentry',
      'Interior painting, texture paints & wallpaper',
      'Built-in storage & loose custom furniture',
      'Gypsum false ceilings & finishing details',
    ],
    whatsappLabel: 'WhatsApp for Interiors',
    whatsappMessage:
      'Hi Xpress Interiors, I need complete interior house work (electrical, plumbing, carpentry, painting/wallpaper, furniture). Can we arrange a site visit?',
  },
  {
    id: 'civil-construction',
    index: '02',
    title: 'Civil Construction for New Houses',
    tag: 'Ground-Up Build',
    tagline: 'Solid structural engineering built to last decades.',
    description:
      'Dependable turnkey contracting for independent homes and villas in Bengaluru. We manage site supervision, material procurement, masonry, waterproofing, stone laying, and full MEP rough-ins from plot to key handover.',
    image: '/src/assets/images/service_civil_architecture_1798010846643.jpg',
    secondaryImage: '/src/assets/images/work_civil_villa_facade_1797925340254.jpg',
    trades: [
      {
        heading: 'Structure & Masonry',
        detail: 'Excavation, RCC footing/columns/slabs, solid block or brick masonry, staircases & structural cantilevers.',
      },
      {
        heading: 'Plastering & Waterproofing',
        detail: 'Smooth internal & weather-shield external plastering, terrace/bath chemical waterproofing & drainage slopes.',
      },
      {
        heading: 'Flooring & Facade Cladding',
        detail: 'Italian marble, granite, large-format vitrified tiles, teak ceiling soffits & natural basalt stone exteriors.',
      },
      {
        heading: 'Turnkey MEP & Finishing',
        detail: 'Concealed plumbing stacks, electrical conduits, fabrication railings, windows & full exterior/interior painting.',
      },
    ],
    items: [
      'RCC structural work & precision masonry',
      'Plastering, waterproofing & terrace treatment',
      'Granite, marble & vitrified tile flooring',
      'Concealed electrical & plumbing rough-ins',
      'Stone facade cladding & wood soffits',
      'Complete interior & exterior handover',
    ],
    whatsappLabel: 'WhatsApp for Civil Build',
    whatsappMessage:
      'Hi Xpress Interiors, I am planning civil construction for a new house in Bengaluru and would like to share my plot dimensions.',
  },
  {
    id: 'renovation-projects',
    index: '03',
    title: 'Renovation Projects',
    tag: 'Full Revamps',
    tagline: 'Breathe crisp modern life into older homes and flats.',
    description:
      'Clean, well-sequenced renovations for dated apartments and independent houses. We specialize in full old-apartment revamps, complete floor and wall retiling, kitchen upgrades, seepage correction, and luxury bathroom rebuilds.',
    image: '/src/assets/images/service_renovation_kitchen_1798010845448.jpg',
    secondaryImage: '/src/assets/images/work_bathroom_renovation_1797925339738.jpg',
    trades: [
      {
        heading: 'Old-Apartment Revamps',
        detail: 'Safe dismantling, civil partition changes, complete electrical rewiring, fresh doors, shutters & contemporary finishes.',
      },
      {
        heading: 'Complete Tiling & Flooring',
        detail: 'Removal of old flooring, floor leveling, large-format porcelain/herringbone tile laying, epoxy grouting & skirting.',
      },
      {
        heading: 'Bathroom Renovations',
        detail: 'Full gut-and-rebuild bathrooms: new CPVC/UPVC lines, double-layer waterproofing, wall-to-floor tiling, glass partitions & vanities.',
      },
      {
        heading: 'Kitchen & Surface Upgrades',
        detail: 'New quartz/marble slabs, modular shutters, backsplash retiling, wall putty restoration, texture paint & wallpaper.',
      },
    ],
    items: [
      'Full old-apartment revamps & civil changes',
      'Complete floor & wall retiling with epoxy grout',
      'Bathroom dismantling, waterproofing & rebuilds',
      'Kitchen remodeling & plumbing modernization',
      'Seepage fixes, full rewiring & door upgrades',
      'Fresh putty, texture paint & wallpaper',
    ],
    whatsappLabel: 'WhatsApp for Renovation',
    whatsappMessage:
      'Hi Xpress Interiors, I have a renovation project (old apartment revamp / tiling / bathroom renovation) and would like a site estimate.',
  },
];

export const RESIDENTIAL_PROJECTS: ResidentialProject[] = [
  {
    id: 'sadashivanagar-double-height',
    title: 'Double-Height Twilight Residence',
    locality: 'Sadashivanagar',
    category: 'interiors',
    categoryLabel: 'Turnkey Interiors',
    scopeSummary: 'Walnut Paneling, Ceiling & Lighting',
    areaSqFt: '4,600 sq ft',
    duration: '14 Weeks',
    image: '/src/assets/images/home_hero_double_height_1798010845866.jpg',
    aspectRatio: '16:9',
    featured: true,
    materials: ['Smoked Walnut Paneling', 'Dark Marble Flooring', 'Glass Globe Chandelier'],
    executionDetails:
      'Full double-height living room execution featuring soaring smoked walnut paneling up to the mezzanine glass balcony, recessed linear track lighting, concealed electrical cabling, sculpted curved seating, and marble flooring finish.',
    scopeItems: [
      'Double-height walnut wall paneling & mezzanine carpentry',
      'Concealed electrical tracks, cove LED & suspended chandelier wiring',
      'Flooring finish, staircase balustrade integration & furniture fit-out',
    ],
  },
  {
    id: 'indiranagar-marble-dining-bar',
    title: 'Veined Marble Dining & Home Bar',
    locality: 'Indiranagar',
    category: 'interiors',
    categoryLabel: 'Turnkey Interiors',
    scopeSummary: 'Custom Millwork, Bar & Lighting',
    areaSqFt: '680 sq ft',
    duration: '7 Weeks',
    image: '/src/assets/images/luxury_dining_bar_1798010848328.jpg',
    aspectRatio: '4:3',
    materials: ['Green-Black Marble', 'Walnut Ceiling Panelling', 'Backlit Stone Bar'],
    executionDetails:
      'Moody formal dining and entertaining suite built from client reference boards: wood-paneled ceiling and walls, backlit stone bar counter with concealed plumbing, floating glass shelves, and clustered blown-glass globe pendants.',
    scopeItems: [
      'Timber wall & ceiling cladding with acoustic backing',
      'Backlit marble bar niche, concealed plumbing & glass shelving',
      'Dedicated electrical circuits for multi-pendant glass cluster',
    ],
  },
  {
    id: 'kengeri-concrete-villa',
    title: 'Cantilevered Concrete & Teak Villa',
    locality: 'Kengeri',
    category: 'civil',
    categoryLabel: 'Civil Build',
    scopeSummary: 'Ground-Up Civil Construction',
    areaSqFt: '5,100 sq ft',
    duration: '11 Months',
    image: '/src/assets/images/service_civil_architecture_1798010846643.jpg',
    aspectRatio: '4:3',
    materials: ['Board-Formed Concrete', 'Teak Wood Soffits', 'Hand-Dressed Basalt'],
    executionDetails:
      'End-to-end civil construction of an independent residence featuring bold cantilevered RCC slabs, hand-dressed basalt stone lower cladding, warm teak ceiling soffits with linear LED channels, and black steel window framing.',
    scopeItems: [
      'Complete RCC structure, cantilevers, masonry & waterproofing',
      'Teak ceiling soffits, basalt cladding & exterior electrical uplights',
      'Large-format courtyard paving, drainage & full turnkey handover',
    ],
  },
  {
    id: 'koramangala-dark-kitchen',
    title: 'Smoked Walnut & Marble Kitchen Revamp',
    locality: 'Koramangala',
    category: 'renovations',
    categoryLabel: 'Renovations',
    scopeSummary: 'Kitchen Remodel & Plumbing',
    areaSqFt: '390 sq ft',
    duration: '6 Weeks',
    image: '/src/assets/images/service_renovation_kitchen_1798010845448.jpg',
    aspectRatio: '4:3',
    materials: ['Black-Gold Marble', 'Bronze Fluted Glass', 'Smoked Walnut Veneer'],
    executionDetails:
      'Complete kitchen gut-and-renovation combining bookmatched black-and-gold marble waterfall island and backsplash, backlit bronze fluted-glass tall cabinetry, matte slate floor tiling, and brushed copper plumbing fixtures.',
    scopeItems: [
      'Old kitchen dismantling, electrical rewiring & concealed plumbing',
      'Dark marble waterfall island fabrication & slate floor retiling',
      'Smoked walnut tall units, fluted glass shutters & pendant lights',
    ],
  },
  {
    id: 'jayanagar-nero-powder-room',
    title: 'Nero Marquina Powder Room Rebuild',
    locality: 'Jayanagar',
    category: 'renovations',
    categoryLabel: 'Renovations',
    scopeSummary: 'Bathroom Gut, Tiling & Vanity',
    areaSqFt: '95 sq ft',
    duration: '3 Weeks',
    image: '/src/assets/images/luxury_powder_room_1798010847636.jpg',
    aspectRatio: '4:3',
    materials: ['Nero Marquina Marble', 'Fluted Walnut Cladding', 'Travertine Wall Tiles'],
    executionDetails:
      'High-impact guest powder room renovation with double-layer waterproofing, monolithic Nero Marquina marble floating basin, wall-mounted brushed copper faucet, backlit brass mirror, and floor-to-ceiling travertine wall tiles.',
    scopeItems: [
      'Full dismantling, waterproofing & concealed wall mixer plumbing',
      'Travertine wall tiling & custom carved marble basin counter',
      'Moisture-sealed fluted walnut cladding & backlit mirror wiring',
    ],
  },
  {
    id: 'rr-nagar-fluted-lounge',
    title: 'Walnut Slat Lounge & Track Lighting',
    locality: 'RR Nagar',
    category: 'craft',
    categoryLabel: 'Craft & Details',
    scopeSummary: 'Paneling, Marble & Lighting',
    areaSqFt: '540 sq ft',
    duration: '5 Weeks',
    image: '/src/assets/images/service_interiors_detail_1798010844978.jpg',
    aspectRatio: '4:3',
    materials: ['Fluted Walnut Slats', 'Brass Skirting Trim', 'Magnetic Track Lights'],
    executionDetails:
      'Intimate media and reading corner showcasing razor-sharp site carpentry: full-height fluted walnut slats floated over a warm-lit brass skirting reveal, matte black magnetic ceiling tracks, and dark veined marble flooring.',
    scopeItems: [
      'Precision fluted timber slat wall cladding & skirting reveal',
      'Recessed black magnetic lighting track & dimming circuits',
      'Dark marble floor laying, polish & custom velvet seating setup',
    ],
  },
  {
    id: 'jp-nagar-apartment-revamp',
    title: 'Full Old-Apartment Revamp',
    locality: 'JP Nagar',
    category: 'renovations',
    categoryLabel: 'Renovations',
    scopeSummary: 'Tiling, Painting & Crockery Unit',
    areaSqFt: '1,650 sq ft',
    duration: '10 Weeks',
    image: '/src/assets/images/work_apartment_revamp_1797925340545.jpg',
    aspectRatio: '4:3',
    materials: ['Herringbone Wood Tiles', 'Slate-Blue Cabinetry', 'Lime-Wash Plaster'],
    executionDetails:
      'Complete top-to-bottom renovation of a 15-year-old apartment featuring herringbone wood-look floor retiling, custom slate-blue crockery cabinetry with warm interior LED strips, textured warm sand plaster walls, and rewiring.',
    scopeItems: [
      'Complete floor removal & herringbone tile installation',
      'Custom slate-blue storage wall & brushed copper handles',
      'Electrical rewiring, wall putty, texture paint & chandelier wiring',
    ],
  },
  {
    id: 'hsr-villa-facade',
    title: 'Modern Stone & Concrete Residence',
    locality: 'HSR Layout',
    category: 'civil',
    categoryLabel: 'Civil Build',
    scopeSummary: 'Civil Build & Exterior Lighting',
    areaSqFt: '4,200 sq ft',
    duration: '10 Months',
    image: '/src/assets/images/work_civil_villa_facade_1797925340254.jpg',
    aspectRatio: '4:3',
    materials: ['Exposed Concrete', 'Teak Soffit Panels', 'Dark Stone Cladding'],
    executionDetails:
      'Turnkey new house civil construction combining board-formed concrete elevations, dark stone boundary and plinth cladding, recessed timber soffit ceilings, glass-and-steel railings, and exterior courtyard lighting.',
    scopeItems: [
      'RCC frame, block masonry, plastering & terrace waterproofing',
      'Stone cladding, wood ceiling soffits & toughened glass railings',
      'Exterior garden lighting, compound wall & final key handover',
    ],
  },
  {
    id: 'whitefield-navy-kitchen',
    title: 'Midnight Navy & Oak Modular Kitchen',
    locality: 'Whitefield',
    category: 'interiors',
    categoryLabel: 'Turnkey Interiors',
    scopeSummary: 'Modular Kitchen & Island',
    areaSqFt: '420 sq ft',
    duration: '5 Weeks',
    image: '/src/assets/images/work_modular_kitchen_v2_1797925338817.jpg',
    aspectRatio: '4:3',
    materials: ['Matte Navy Laminate', 'White Oak Veneer', 'Waterfall Marble'],
    executionDetails:
      'Sunlit modular kitchen build pairing handleless matte navy base and overhead cabinetry with floor-to-ceiling white oak pantry units, built-in appliance towers, a veined marble waterfall island, and copper faucet.',
    scopeItems: [
      'BWP ply modular carcasses, soft-close channels & tall pantry',
      'Marble waterfall island fabrication & plumbing integration',
      'Linear LED task lighting & dedicated appliance power lines',
    ],
  },
  {
    id: 'malleshwaram-master-suite',
    title: 'Fluted Teak & Lime-Wash Suite',
    locality: 'Malleshwaram',
    category: 'interiors',
    categoryLabel: 'Turnkey Interiors',
    scopeSummary: 'Carpentry, Cove Ceiling & Paint',
    areaSqFt: '520 sq ft',
    duration: '5 Weeks',
    image: '/src/assets/images/work_master_bedroom_v2_1797925340590.jpg',
    aspectRatio: '4:3',
    materials: ['Fluted Teak Wall', 'Gypsum Cove Ceiling', 'Lime-Wash Texture'],
    executionDetails:
      'Complete master bedroom finish including vertical fluted teak headboard wall, floating timber nightstands, stepped gypsum false ceiling with indirect warm glow, matte lime-wash wall painting, and custom drapery pelmets.',
    scopeItems: [
      'Fluted teak wall paneling & floating bedside carpentry',
      'Gypsum cove ceiling, electrical switches & bedside lighting',
      'Smooth putty, mineral lime-wash paint & custom upholstery bed',
    ],
  },
  {
    id: 'banashankari-bathroom-tiling',
    title: 'Travertine & Slate Shower Suite',
    locality: 'Banashankari',
    category: 'renovations',
    categoryLabel: 'Renovations',
    scopeSummary: 'Waterproofing, Tiling & Glass',
    areaSqFt: '130 sq ft',
    duration: '3 Weeks',
    image: '/src/assets/images/work_bathroom_renovation_1797925339738.jpg',
    aspectRatio: '4:3',
    materials: ['Travertine & Slate Tile', 'Floating Walnut Vanity', 'Copper Rain Shower'],
    executionDetails:
      'Full bathroom renovation upgrading an older wet room into a calm split-zone shower suite: concealed plumbing lines, double-coat waterproofing, contrasting travertine and slate porcelain tiling, backlit arch mirror, and frameless glass.',
    scopeItems: [
      'Old tile breaking, slope correction & chemical waterproofing',
      'Concealed shower mixer plumbing & rain shower installation',
      'Floating walnut vanity, backlit arch mirror & toughened glass',
    ],
  },
  {
    id: 'mysore-road-ceiling-detail',
    title: 'Ceiling Cove & Louver Junction Craft',
    locality: 'Mysore Road',
    category: 'craft',
    categoryLabel: 'Craft & Details',
    scopeSummary: 'False Ceiling, Electrical & Plaster',
    areaSqFt: '1,900 sq ft',
    duration: '4 Weeks',
    image: '/src/assets/images/craft_lighting_ceiling_1798010847101.jpg',
    aspectRatio: '4:3',
    materials: ['Gypsum Cove Board', 'Magnetic Track Channel', 'Textured Plaster'],
    executionDetails:
      'Clean architectural finishing where millwork meets electrical and ceiling work: razor-aligned recessed black magnetic tracks, seamless gypsum cove reveals, floating walnut louvers, and hand-troweled mineral texture walls.',
    scopeItems: [
      'Laser-leveled gypsum ceiling framing & shadow-gap channels',
      'Flush black magnetic track installation & concealed drivers',
      'Vertical walnut louvers & textured lime-wash wall coat',
    ],
  },
];

export const TURNKEY_PROCESS: ProcessStep[] = [
  {
    index: '01',
    title: 'WhatsApp Brief & Site Visit',
    duration: 'Day 1 – 3',
    description:
      'Send your floor plan, plot size, or saved references on WhatsApp. Our team visits the site in Bengaluru to inspect conditions and take real measurements.',
  },
  {
    index: '02',
    title: 'Itemized Scope & Material Lock',
    duration: 'Day 4 – 7',
    description:
      'Receive a clear trade-by-trade scope covering civil, electrical, plumbing, carpentry, tiling, and finishes—plus sample boards before work begins.',
  },
  {
    index: '03',
    title: 'Coordinated Site Execution',
    duration: 'Weeks 3 – 16+',
    description:
      'One accountable crew handles dismantling, civil prep, MEP rough-ins, carpentry, ceilings, tiling, painting, textures, and wallpaper with regular WhatsApp photo updates.',
  },
  {
    index: '04',
    title: 'Deep Clean & Key Handover',
    duration: 'Final Week',
    description:
      'Thorough snag-list walkthrough covering switches, plumbing pressure, shutter alignment, paint edges, and deep cleaning before handing over the keys.',
  },
];

export const MATERIAL_STANDARDS: MaterialStandard[] = [
  {
    category: 'Core Woodwork & Joinery',
    specification: 'BWP Marine Ply, HDHMR, Teak & Walnut Veneers',
    note: 'Moisture-resistant substrates specified for kitchens, wardrobes, and damp-zone vanities.',
  },
  {
    category: 'Civil & Structural',
    specification: 'Grade-Certified Cement, Fe-550D Steel & Solid Blocks',
    note: 'Supervised curing, plumb alignment, and double-coat waterproofing across wet areas and roofs.',
  },
  {
    category: 'Stone & Tiling',
    specification: 'Italian Marble, Quartzite, Granite & Large-Format Porcelain',
    note: 'Precision laser leveling with stain-resistant epoxy grouting inside bathrooms and kitchens.',
  },
  {
    category: 'Electrical & Plumbing',
    specification: 'FR Copper Wiring, Modular Switchgear & CPVC/UPVC Piping',
    note: 'Dedicated load-balanced appliance circuits and pressure-tested concealed plumbing lines.',
  },
  {
    category: 'Painting, Textures & Wallpaper',
    specification: 'Multi-Coat Putty, Low-VOC Emulsions & Mineral Lime-Wash',
    note: 'Clean sanding prep for flawless silk matte walls, metallic/stone textures, and seamless wallpaper.',
  },
  {
    category: 'Hardware & Architectural Glass',
    specification: 'Soft-Close Hinges, Telescopic Channels & Toughened Glass',
    note: 'Heavy-duty fittings built for daily residential wear across sliding doors, wardrobes, and showers.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do you charge design fees or require us to hire your designer?',
    answer:
      'No. We are primarily an execution and turnkey contracting team, not a design-fee agency. Most homeowners share references directly on WhatsApp and we build them on site. If a project needs formal drawings or 3D styling, we coordinate with specialized freelance designers only when needed.',
  },
  {
    question: 'What is included in complete interior house work?',
    answer:
      'Everything needed to make a home move-in ready under one roof: electrical wiring and lighting, plumbing and sanitary fittings, custom carpentry (kitchens, wardrobes, paneling), painting, texture paints, wallpaper, built-in and loose furniture, and false ceilings.',
  },
  {
    question: 'Do you construct new independent houses from scratch?',
    answer:
      'Yes. We handle end-to-end civil construction for new houses across Bengaluru—covering foundation, RCC structure, masonry, plastering, waterproofing, granite or tile flooring, exterior cladding, electrical/plumbing rough-ins, and final turnkey handover.',
  },
  {
    question: 'Can you renovate an older apartment or just redo bathrooms and tiling?',
    answer:
      'Yes. We take on full old-apartment revamps as well as targeted renovation projects such as complete floor retiling, bathroom dismantling and waterproofing, kitchen remodeling, electrical rewiring, seepage treatment, and fresh repainting or wallpaper.',
  },
  {
    question: 'What is the fastest way to reach the studio for a quote?',
    answer:
      'WhatsApp (+91 98802 74572) is by far the fastest way to reach Xpress Interiors. We rarely check email. Just send your area in Bengaluru, rough square footage, photos of the space, or references and our team will reply to coordinate a site visit.',
  },
  {
    question: 'Which areas of Bengaluru do you serve?',
    answer:
      'We are based in Kengeri (Gnanabharathi Stage II) and take on projects across RR Nagar, Jayanagar, JP Nagar, Banashankari, Indiranagar, Koramangala, Sadashivanagar, Malleshwaram, HSR Layout, Whitefield, and the Mysore Road corridor.',
  },
];

export const CLIENT_NOTES = [
  {
    quote:
      'We handed them a folder of references for our apartment revamp and never had to chase separate electricians or carpenters. Everything—from retiling to texture walls—finished cleanly on schedule.',
    author: 'Apartment Renovation · JP Nagar',
    scope: 'Full Revamp, Tiling & Electrical',
  },
  {
    quote:
      'What stood out was honesty about execution. Instead of inflating the bill with design retainers, the crew focused on solid plumbing, crisp bathroom waterproofing, and sharp woodwork.',
    author: 'Independent Home · Kengeri',
    scope: 'Turnkey Interiors & Bathrooms',
  },
  {
    quote:
      'Every milestone came with clear site photos on WhatsApp. From electrical routing to custom walnut paneling and painting, one accountable team handled it all.',
    author: 'Duplex Residence · RR Nagar',
    scope: 'Complete Interior House Work',
  },
];
