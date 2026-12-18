export interface RegionalPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  stateFact: string;
  candidateAgendaTitle: string;
  candidateAgenda: string;
  focusDistricts: string;
}

export interface TimelineMilestone {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  impact: string;
  xPercent: number;
  yPercent: number;
}

export interface WorkingDimension {
  id: string;
  number: string;
  name: string;
  nodeLabel: string;
  shortDesc: string;
  image: string;
  vision: string;
  perspective: string;
  jayKrushnaRole: string;
  keyTargets2047: string[];
  researchFacts: {
    label: string;
    value: string;
    context: string;
    source: string;
  }[];
  timeline: {
    step: string;
    era: string;
    detail: string;
  }[];
  knowledgeBriefs: {
    id: string;
    title: string;
    category: string;
    readTime: string;
    date: string;
    summary: string;
    highlights: string[];
  }[];
}

export interface StakeholderGroup {
  id: string;
  number: string;
  name: string;
  roleInEcosystem: string;
  jayKrushnaEngagement: string;
  deliverable: string;
}

export interface CampaignEvent {
  day: number;
  dateLabel: string;
  title: string;
  location: string;
  dimension: string;
  attendance: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Public Outreach' | 'Gau Seva' | 'Heritage & Culture' | 'Youth & Policy';
  date: string;
  location: string;
  caption: string;
  image: string;
}

export interface IdeologyTabContent {
  id: 'about' | 'ideology' | 'philosophy';
  label: string;
  badgeTitle: string;
  badgeText: string;
  gujaratiHeading: string;
  englishHeading: string;
  description: string;
}

export interface NationalPillar {
  number: string;
  title: string;
  description: string;
}

export const LAYOUT_CHAPTERS = [
  { id: 'layout-1', index: '01', label: 'Inspiration' },
  { id: 'layout-2', index: '02', label: 'Gujarat Region' },
  { id: 'layout-3', index: '03', label: 'Persona' },
  { id: 'layout-4', index: '04', label: 'Business Journey' },
  { id: 'layout-5', index: '05', label: 'Seva & Politics' },
  { id: 'layout-6', index: '06', label: 'Ideology' },
  { id: 'layout-7', index: '07', label: 'Core Purpose' },
  { id: 'layout-8', index: '08', label: 'Welfare Tree' },
  { id: 'layout-9', index: '09', label: 'Research' },
  { id: 'layout-10', index: '10', label: 'Gau Sankalp' },
  { id: 'layout-11', index: '11', label: 'National Movement' },
] as const;

export const STATE_MACRO_METRICS = [
  { value: '7.32 Cr', label: 'Population', note: '2025 Projection' },
  { value: '34', label: 'Districts', note: 'Administrative count' },
  { value: '2,340 KM', label: 'Coastline', note: 'Geographical length' },
  { value: '50.29%', label: 'Urban', note: '2025 projection' },
];

export const REGIONAL_PILLARS: RegionalPillar[] = [
  {
    id: 'people',
    number: '01',
    title: 'People & Participation',
    subtitle: 'Every community is part of Gujarat’s progress.',
    stateFact:
      'With a projected population of 7.32 crore in 2025, strengthening citizen participation, community institutions, and opportunities for both rural and urban populations.',
    candidateAgendaTitle: 'Jay Krushna’s Jan Samvad & Gram Sabha Mandate',
    candidateAgenda:
      'Leading structured village chaupal hearings, booth-level youth and women committees, and transparent public grievance resolution across rural and semi-urban wards.',
    focusDistricts: 'Saurashtra, Central Gujarat & Rural Talukas',
  },
  {
    id: 'infrastructure',
    number: '02',
    title: 'Infrastructure & Development',
    subtitle: 'Connecting communities, creating opportunities.',
    stateFact:
      '2,764 km of railway tracks commissioned during 2014–25, strengthening connectivity, accessibility, and economic movement across Gujarat.',
    candidateAgendaTitle: 'Last-Mile Rural Roads & Cold-Chain Corridors',
    candidateAgenda:
      'Advocating farm-to-mandi paved links, milk collection route upgrades, and solar-powered community water tanks so village enterprises plug directly into Gujarat’s rail and highway grid.',
    focusDistricts: 'Agri-belts & Feeder Highway Corridors',
  },
  {
    id: 'innovation',
    number: '03',
    title: 'Innovation & Self-Reliance',
    subtitle: 'Where local enterprise strengthens the nation.',
    stateFact:
      'Gujarat contributes 14.10% of India’s manufacturing Gross Value Added, reflecting its industrial base and opportunities in MSMEs, entrepreneurship, skilled livelihoods, and local enterprise.',
    candidateAgendaTitle: 'Enterprise-to-Seva MSME & Dairy Cooperative Growth',
    candidateAgenda:
      'Channeling business leadership into district-level MSME mentoring, indigenous cow-product value addition, and artisan credit facilitation under Atmanirbhar Gujarat.',
    focusDistricts: 'Industrial Estates & Village Producer Clusters',
  },
  {
    id: 'culture',
    number: '04',
    title: 'Culture & Heritage',
    subtitle: 'Preserving our roots while inspiring the future.',
    stateFact:
      'From Dholavira to Champaner-Pavagadh and Ahmedabad’s historic city, Gujarat carries a rich civilisational legacy that informs cultural education, heritage conservation, and community identity.',
    candidateAgendaTitle: 'Sanatan Heritage Revival & Temple Eco-Hubs',
    candidateAgenda:
      'Restoring stepwells, community panjrapoles, and regional heritage festivals while connecting local youth to civilisational pride and cultural tourism livelihoods.',
    focusDistricts: 'Kutch, Patan, Pavagadh & Historic Talukas',
  },
  {
    id: 'environment',
    number: '05',
    title: 'Environment & Sustainability',
    subtitle: 'Protecting natural resources for generations.',
    stateFact:
      'With 33.39 GW of installed renewable energy capacity as of March 2025, Gujarat has a strong foundation for advancing water conservation, sustainable agriculture, animal welfare, and environmental responsibility.',
    candidateAgendaTitle: 'Gauchar Revival, Check-Dams & Prakritik Krishi',
    candidateAgenda:
      'Reclaiming village grazing commons, promoting solar-fed gaushalas and bio-CNG units, and scaling cow-based natural farming across drought-prone pockets.',
    focusDistricts: 'Kutch, Banaskantha & Saurashtra Watersheds',
  },
  {
    id: 'global',
    number: '06',
    title: 'Global Connectivity',
    subtitle: 'Rooted in heritage, connected to the world.',
    stateFact:
      'With US$116.35 billion in exports and 637.88 million tonnes of port cargo in 2024–25, Gujarat holds a pivotal role in global trade, logistics, investment, and economic exchange.',
    candidateAgendaTitle: 'Export-Ready Rural Produce & Diaspora Connect',
    candidateAgenda:
      'Helping A2 Gir dairy derivatives, organic spices, and GI-tagged handicrafts meet export quality standards while engaging the global Gujarati diaspora in hometown seva trusts.',
    focusDistricts: 'Coastal Ports & Diaspora-Linked Districts',
  },
];

export const PUBLIC_VISIBILITY_STATS = [
  { metric: '185+', label: 'Gram Sabhas & Jan Samvad Yatras Hosted' },
  { metric: '42', label: 'Gaushalas & Panjrapoles Connected' },
  { metric: '5,000+', label: 'Active Youth & Karyakarta Volunteers' },
  { metric: '6', label: 'Sanatan Welfare Dimensions Active' },
];

export const BUSINESS_MILESTONES: TimelineMilestone[] = [
  {
    id: 'bus-2000',
    year: '2000',
    title: 'Finding the purpose',
    subtitle: 'Early Enterprise Foundation',
    description:
      'A clear purpose gives work direction. Jay Krushna began by studying regional market gaps and committing to transparent, relationship-first trade ethics.',
    impact: 'First regional distribution desk established in Gujarat',
    xPercent: 4,
    yPercent: 86,
  },
  {
    id: 'bus-2003',
    year: '2003',
    title: 'Building Supply Trust',
    subtitle: 'Merchant & Farm Partnerships',
    description:
      'Forged direct procurement links with small suppliers and rural transporters, proving timely settlements build lifelong community credibility.',
    impact: '120+ local vendor families integrated',
    xPercent: 16,
    yPercent: 68,
  },
  {
    id: 'bus-2007',
    year: '2007',
    title: 'Scaling Agri-Logistics',
    subtitle: 'District Trade Expansion',
    description:
      'Expanded warehousing and regional agri-commodity operations across Central Gujarat and Saurashtra with strict quality accountability.',
    impact: '6 district trade hubs operational',
    xPercent: 29,
    yPercent: 60,
  },
  {
    id: 'bus-2011',
    year: '2011',
    title: 'MSME Employment Engine',
    subtitle: 'Youth Skill Integration',
    description:
      'Mentored first-generation rural graduates into operations, logistics, and bookkeeping roles—creating dignified employment close to home.',
    impact: '350+ direct and allied livelihoods generated',
    xPercent: 42,
    yPercent: 67,
  },
  {
    id: 'bus-2015',
    year: '2015',
    title: 'Dairy & Rural Value Chain',
    subtitle: 'Cooperative Alignment',
    description:
      'Channelled commercial expertise into clean dairy cold-chain linkages and fair farm-gate pricing for small livestock holders.',
    impact: '18 village producer collectives partnered',
    xPercent: 56,
    yPercent: 46,
  },
  {
    id: 'bus-2019',
    year: '2019',
    title: 'Sustainable Enterprise Model',
    subtitle: 'Bio-Inputs & A2 Markets',
    description:
      'Designed zero-middleman urban distribution channels for pure A2 Gir ghee, organic grains, and gaushala-sourced bio-fertilizers.',
    impact: '1,400+ rural & MSME vendor linkages active',
    xPercent: 70,
    yPercent: 32,
  },
  {
    id: 'bus-2023',
    year: '2023',
    title: 'CSR-to-Seva Framework',
    subtitle: 'Institutionalizing Social Capital',
    description:
      'Transitioned from commercial leadership to full-time public institutional building—bridging corporate CSR resources with audited rural infrastructure.',
    impact: '42 gaushalas & community trusts supported',
    xPercent: 86,
    yPercent: 42,
  },
];

export const SEVA_POLITICAL_MILESTONES: TimelineMilestone[] = [
  {
    id: 'seva-2005',
    year: '2005',
    title: 'First Steps in Grassroots Seva',
    subtitle: 'Community Youth Volunteer',
    description:
      'Organized local flood-relief collections, blood donation drives, and student book banks—learning public service from the booth and village ward level.',
    impact: '14 village youth volunteer circles formed',
    xPercent: 4,
    yPercent: 86,
  },
  {
    id: 'seva-2009',
    year: '2009',
    title: 'Sujalam Rural Water Care',
    subtitle: 'Check-Dam & Pond Desilting',
    description:
      'Mobilized farmers and tractor owners ahead of monsoons to desilt community ponds and recharge depleted village wells.',
    impact: '26 village check-dams & ponds restored',
    xPercent: 18,
    yPercent: 66,
  },
  {
    id: 'seva-2014',
    year: '2014',
    title: 'Booth Sashaktikaran & Outreach',
    subtitle: 'BJP Organization Karyakarta',
    description:
      'Worked shoulder-to-shoulder with mandal teams connecting households to Jan Dhan, Ujjwala, and Kisan welfare entitlements across Gujarat.',
    impact: '120+ booth & mandal coordination drives',
    xPercent: 33,
    yPercent: 60,
  },
  {
    id: 'seva-2017',
    year: '2017',
    title: 'Gau Seva Sangathan Inception',
    subtitle: 'Native Breed Rescue & Fodder',
    description:
      'Launched coordinated veterinary camps and green-fodder banks for struggling panjrapoles and Gir-Kankrej pastoralists.',
    impact: '8,500+ native cattle supported across 42 shelters',
    xPercent: 48,
    yPercent: 65,
  },
  {
    id: 'seva-2020',
    year: '2020',
    title: 'Pandemic Annakshetra & Medical Aid',
    subtitle: 'Crisis Public Relief',
    description:
      'Delivered daily ration kits, oxygen support coordination, and mobile wellness outreach across rural talukas during COVID-19.',
    impact: '18,000+ family ration kits distributed',
    xPercent: 63,
    yPercent: 42,
  },
  {
    id: 'seva-2023',
    year: '2023',
    title: 'Sanatan Valley Public Forum',
    subtitle: 'Ideology & Policy Architecture',
    description:
      'Founded Sanatan Valley to unite cultural heritage, Prakritik Krishi, education, and youth entrepreneurship under a 2047 roadmap.',
    impact: '34 district consultations & 6 working dimensions',
    xPercent: 77,
    yPercent: 34,
  },
  {
    id: 'seva-2026',
    year: '2026',
    title: 'Statewide Sankalp Sabha Movement',
    subtitle: 'Public Mandate & 2047 Action',
    description:
      'Convening Gram Sabhas, Gau Shala Sankalp Sabhas, and Youth Policy Parliaments across Gujarat in alignment with Viksit Bharat 2047.',
    impact: '185+ Jan Samvad yatras · 5,000+ active volunteers',
    xPercent: 91,
    yPercent: 44,
  },
];

export const IDEOLOGY_TABS: IdeologyTabContent[] = [
  {
    id: 'about',
    label: 'ABOUT',
    badgeTitle: 'Vision 2047',
    badgeText:
      'Progressively reinstating ancient Indian values and beliefs into society in a modern, meaningful way.',
    gujaratiHeading: 'મૂળ ઉદ્દેશ · Core Purpose',
    englishHeading: 'Sanatan Moral Foundation for Modern Progress',
    description:
      'Spearheaded by Jay Krushna, Sanatan Valley bridges timeless Bharatiya ethics with Gujarat’s industrial, clean-energy, and digital momentum.',
  },
  {
    id: 'ideology',
    label: 'IDEOLOGY',
    badgeTitle: 'Living Dharma & Duty',
    badgeText:
      'Uniting Naitik Jawabdari (ethical duty), environmental stewardship, and social harmony across all 34 districts.',
    gujaratiHeading: 'વિચારધારા · Living Ideology',
    englishHeading: 'Ancient Wisdom Reinterpreted for Today’s Challenges',
    description:
      'Rather than treating heritage as nostalgia, Sanatan Valley turns temple ecology, Gurukul character, and Gau stewardship into scalable rural and urban solutions.',
  },
  {
    id: 'philosophy',
    label: 'PHILOSOPHY',
    badgeTitle: 'Antyodaya to Amrit Kaal',
    badgeText:
      'Every policy is measured by whether it uplifts the last farmer, protects native ecology, and inspires youth.',
    gujaratiHeading: 'દર્શન · Action Philosophy',
    englishHeading: 'Where Reverence Meets Measurable Public Service',
    description:
      'Guided by "Me Sanatani Hu · Hum Sab Sanatani Hai", citizens shift from passive observers to active trustees of village water, soil, education, and culture.',
  },
];

export const WORKING_DIMENSIONS: WorkingDimension[] = [
  {
    id: 'gau-sankalp',
    number: '01',
    name: 'Gau-Sankalp',
    nodeLabel: 'GAU SANKALP',
    shortDesc: 'Reviving native Gir and Kankrej breeds through village gaushalas and cow-based natural farming.',
    image: '/assets/extracted/node_gau.jpg',
    vision:
      'A self-reliant Gujarat that protects, nurtures, and promotes native Gir and Kankrej breeds while anchoring rural prosperity around ethical livestock care.',
    perspective:
      'The Gau is the centre of a living rural economy, soil fertility, nutrition, and natural dharma—not merely a cultural symbol, but an actionable foundation for 2047 sustainability.',
    jayKrushnaRole:
      'Jay Krushna serves as Chief Convener of the Gau Seva Sangathan Mission, coordinating district gaushala modernization, A2 dairy farmer collectives, and veterinary university partnerships.',
    keyTargets2047: [
      'Protect and tag 100% of native Gir & Kankrej herds across partner talukas',
      'Establish self-sustaining fodder banks & biogas units in 250+ village gaushalas',
      'Transition 50,000 acres to Jeevamrut & cow-based Prakritik Krishi',
    ],
    researchFacts: [
      {
        label: 'Indigenous Cattle Share',
        value: '84.2%',
        context: 'Native Gir & Kankrej dominance in Saurashtra-Kutch pastoral heritage corridors',
        source: '20th Livestock Census · Gujarat Animal Husbandry Dept.',
      },
      {
        label: 'Chemical Input Savings',
        value: '₹18,500/ha',
        context: 'Average annual input cost reduction reported by Prakritik Krishi adopters using Jeevamrut',
        source: 'Gujarat Natural Farming & Organic Agricultural University',
      },
      {
        label: 'Biogas & Slurry Yield',
        value: '4.5 m³/day',
        context: 'Clean cooking gas & enriched bio-slurry generated per 10 adult cattle unit',
        source: 'MNRE GOBARdhan Technical Dossier 2024–25',
      },
      {
        label: 'Soil Organic Carbon Lift',
        value: '+0.38%',
        context: 'Measured topsoil organic matter recovery over 3 crop cycles with cow-dung formulations',
        source: 'ICAR Regional Soil Health Assessment',
      },
    ],
    timeline: [
      {
        step: '01',
        era: 'Vedic Era',
        detail: 'The Gau revered as Aditi—mother of all nourishment, ecological balance, and sacred village stewardship.',
      },
      {
        step: '02',
        era: 'Gopala Tradition',
        detail: 'Pastoral communities conserved distinct Gir and Kankrej lineages adapted to Gujarat’s semi-arid climate.',
      },
      {
        step: '03',
        era: 'Village Economy',
        detail: 'Dedicated gauchar commons, panchayat shelters, and bullock-assisted farming kept rural life circular and debt-free.',
      },
      {
        step: '04',
        era: 'Today’s Solution',
        detail: 'Modern veterinary science, A2 cooperatives, biogas circularity, and youth-led gaushalas rebuild that bond for 2047.',
      },
    ],
    knowledgeBriefs: [
      {
        id: 'brief-gau-1',
        title: 'Gauchar Land Mapping & Panchayat Protection Framework',
        category: 'Policy Whitepaper',
        readTime: '6 min read',
        date: 'January 2026',
        summary:
          'A practical legal and satellite-survey roadmap led by Jay Krushna’s policy cell to demarcate, re-seed, and safeguard village grazing commons across Gujarat.',
        highlights: [
          'GIS boundary audit for 140 village gauchar parcels in priority talukas',
          'Drought-resilient native grass seeding (Dhaman & Jinva)',
          'Joint Panchayat-Gaushala stewardship charters with zero encroachment tolerance',
        ],
      },
      {
        id: 'brief-gau-2',
        title: 'Circular Gaushala Economics: GOBARdhan & Panchagavya',
        category: 'Field Research',
        readTime: '5 min read',
        date: 'February 2026',
        summary:
          'Financial model transforming non-milking cattle shelters from donation-dependent trusts into revenue-positive bio-fertilizer and clean energy hubs.',
        highlights: [
          'Standardized bio-slurry packaging for regional FPO networks',
          'Solar cold-chain integration for village A2 milk collection',
          'CSR co-funding template under Schedule VII environmental & rural mandates',
        ],
      },
      {
        id: 'brief-gau-3',
        title: 'Gir & Kankrej Genetic Conservation & Veterinary Outreach',
        category: 'Technical Note',
        readTime: '4 min read',
        date: 'March 2026',
        summary:
          'Collaboration blueprint between Kamdhenu University clinics, mobile veterinary vans, and dairy cooperatives to eliminate stray cattle distress.',
        highlights: [
          'Bi-monthly mobile diagnostic camps across remote taluka clusters',
          'Heat-stress mitigation shelters and mineral nutrition kits',
          'Pedigree registry training for young pastoral entrepreneurs',
        ],
      },
    ],
  },
  {
    id: 'education',
    number: '02',
    name: 'Education',
    nodeLabel: 'EDUCATION',
    shortDesc: 'Blending Gurukul character formation with modern STEM, digital literacy, and civic readiness.',
    image: '/assets/extracted/node_edu.jpg',
    vision:
      'Every child in Gujarat anchored in Bharatiya moral values while equipped with world-class analytical, linguistic, and technological fluency.',
    perspective:
      'True education builds both competence and character—pairing Sanskrit and Gujarati cultural literacy with coding, science laboratories, and ethical leadership.',
    jayKrushnaRole:
      'Jay Krushna sponsors rural digital study rooms, scholarship mentorship circles, and heritage reading libraries across district schools.',
    keyTargets2047: [
      'Upgrade 100 rural community libraries with digital STEM & competitive exam desks',
      'Integrate value education and Gujarati civilisational history workshops',
      'Bridge school-to-industry apprenticeship pathways for first-generation learners',
    ],
    researchFacts: [
      {
        label: 'Community Study Kendras',
        value: '14',
        context: 'Active evening mentoring and digital learning rooms supported in rural talukas',
        source: 'Sanatan Valley Education Cell 2025',
      },
      {
        label: 'Student Beneficiaries',
        value: '3,200+',
        context: 'Rural and semi-urban students reached via exam prep and cultural literacy camps',
        source: 'Annual Seva Dossier 2025–26',
      },
      {
        label: 'NEP Alignment Modules',
        value: '12',
        context: 'Bilingual Gujarati-English heritage and STEM activity workbooks distributed',
        source: 'District School Outreach Audit',
      },
      {
        label: 'Youth Mentors Engaged',
        value: '210',
        context: 'College graduates volunteering weekly for foundational math and language coaching',
        source: 'Volunteer Registry 2026',
      },
    ],
    timeline: [
      {
        step: '01',
        era: 'Gurukul Lineage',
        detail: 'Holistic guru-shishya learning centered on ethics, astronomy, mathematics, and community duty.',
      },
      {
        step: '02',
        era: 'Valabhi Vidyapeeth',
        detail: 'Gujarat’s historic centers of scholarship attracted thinkers across disciplines and continents.',
      },
      {
        step: '03',
        era: 'Literacy Expansion',
        detail: 'Public schooling scaled literacy rapidly, creating a strong foundation for industrial talent.',
      },
      {
        step: '04',
        era: 'Viksit 2047 Classroom',
        detail: 'Hybrid digital labs united with Sanatan moral reasoning and vernacular pride.',
      },
    ],
    knowledgeBriefs: [
      {
        id: 'brief-edu-1',
        title: 'Bilingual STEM & Heritage Curriculum Bridges',
        category: 'Education Brief',
        readTime: '5 min read',
        date: 'January 2026',
        summary:
          'How rural Gujarati medium schools can accelerate science comprehension without disconnecting students from their cultural vocabulary.',
        highlights: [
          'Vernacular concept glossaries for science and computing',
          'Weekly panchayat library reading hours',
          'Parent-teacher civic engagement charters',
        ],
      },
    ],
  },
  {
    id: 'maha-mandir',
    number: '03',
    name: 'Maha Mandir',
    nodeLabel: 'MAHA MANDIR',
    shortDesc: 'Restoring sacred temples and stepwells as vibrant hubs of culture, charity, and community service.',
    image: '/assets/extracted/node_mandir.jpg',
    vision:
      'Transforming historic and neighborhood temples into living civic institutions—anchoring annakshetras, heritage tourism, and social harmony.',
    perspective:
      'Indian temples historically functioned as libraries, water reservoirs, art academies, and relief kitchens; reviving that holistic stewardship strengthens social cohesion.',
    jayKrushnaRole:
      'Jay Krushna collaborates with temple trusts and local artisans to restore heritage shrines, organize clean-premises drives, and link trusts with gaushala seva.',
    keyTargets2047: [
      'Conserve 50 regional heritage shrines, stepwells, and sacred groves',
      'Link temple trusts with village annakshetras and youth heritage guides',
      'Promote Swachh Mandir and zero-plastic pilgrimage corridors',
    ],
    researchFacts: [
      {
        label: 'Heritage Sites in Gujarat',
        value: '4 UNESCO',
        context: 'World Heritage landmarks anchor a wider network of thousands of living regional shrines',
        source: 'UNESCO World Heritage Centre & State Archaeology',
      },
      {
        label: 'Trust Partnerships',
        value: '38',
        context: 'Regional temple trusts actively collaborating on community food & cow-welfare drives',
        source: 'Sanatan Valley Heritage Registry',
      },
      {
        label: 'Artisan Livelihoods',
        value: '450+',
        context: 'Stone carvers, weavers, and festival craftsmen connected to heritage circuits',
        source: 'Regional Craft Guild Survey 2025',
      },
      {
        label: 'Zero-Waste Yatras',
        value: '100%',
        context: 'Compostable leaf-plate and organic flower recycling targets at partner festivals',
        source: 'Swachh Mandir Action Plan',
      },
    ],
    timeline: [
      {
        step: '01',
        era: 'Sacred Architecture',
        detail: 'Solanki and Nagara temple complexes embodied sacred geometry, rainwater harvesting, and sculpture.',
      },
      {
        step: '02',
        era: 'Civic Dharmashalas',
        detail: 'Pilgrim rests and annakshetras ensured no traveler or elder went hungry across Gujarat.',
      },
      {
        step: '03',
        era: 'Cultural Resilience',
        detail: 'Communities preserved bhajans, festivals, and architectural traditions across centuries.',
      },
      {
        step: '04',
        era: 'Modern Eco-Mandirs',
        detail: 'Solar-lit heritage precincts serving as clean, accessible hubs of education, culture, and seva.',
      },
    ],
    knowledgeBriefs: [
      {
        id: 'brief-man-1',
        title: 'Temple Trusts as Engines of Rural Social Infrastructure',
        category: 'Cultural Policy',
        readTime: '4 min read',
        date: 'February 2026',
        summary:
          'Case studies on pooling transparent temple trust resources into community gaushalas, water tanks, and artisan heritage tourism.',
        highlights: [
          'Flower-waste-to-incense women self-help collectives',
          'Heritage walking trails led by trained local youth',
          'Transparent annual social-impact audits for trust donors',
        ],
      },
    ],
  },
  {
    id: 'youth',
    number: '04',
    name: 'Youth',
    nodeLabel: 'YOUTH',
    shortDesc: 'Empowering young citizens with enterprise skills, civic leadership, and cultural confidence.',
    image: '/assets/extracted/node_youth.jpg',
    vision:
      'A generation of ethically grounded young leaders building startups, modernizing rural enterprises, and participating actively in democratic nation-building.',
    perspective:
      'India’s demographic dividend fulfills its promise when youth combine technical ambition with seva-bhav—seeing hometown development as an opportunity, not an obstacle.',
    jayKrushnaRole:
      'Jay Krushna leads Youth Samvad conclaves, startup-to-MSME mentoring desks, and rural sports & leadership fellowships across Gujarat.',
    keyTargets2047: [
      'Mentor 5,000 rural & semi-urban youth into MSME, agri-tech, and dairy entrepreneurship',
      'Establish taluka-level Yuva Seva Brigades for disaster relief & civic cleanliness',
      'Host annual Youth Policy Parliaments connecting students with elected governance',
    ],
    researchFacts: [
      {
        label: 'Youth Volunteers',
        value: '5,000+',
        context: 'Young citizens mobilized across cleanliness, blood donation, and gau-seva initiatives',
        source: 'Yuva Sankalp Network 2026',
      },
      {
        label: 'Startup & Skill Camps',
        value: '28',
        context: 'District workshops connecting rural graduates with MUDRA and state MSME schemes',
        source: 'Enterprise Outreach Log 2025',
      },
      {
        label: 'First-Time Voter Dialogues',
        value: '65',
        context: 'Campus and town-hall sessions focused on Viksit Bharat 2047 civic duties',
        source: 'Public Outreach Dossier',
      },
      {
        label: 'Sports & Akhada Revival',
        value: '22',
        context: 'Village sports grounds upgraded with community equipment and fitness coaches',
        source: 'Rural Youth Initiative',
      },
    ],
    timeline: [
      {
        step: '01',
        era: 'Swami Vivekananda Call',
        detail: 'Muscles of iron, nerves of steel—youth service as the highest form of spiritual nationalism.',
      },
      {
        step: '02',
        era: 'Cooperative Pioneers',
        detail: 'Young organizers across Gujarat built world-renowned dairy and textile cooperatives.',
      },
      {
        step: '03',
        era: 'Digital Decade',
        detail: 'Smartphone connectivity and UPI transformed rural youth into creators and micro-entrepreneurs.',
      },
      {
        step: '04',
        era: 'Amrit Kaal Leadership',
        detail: 'Youth stepping forward as policymakers, clean-tech founders, and cultural ambassadors.',
      },
    ],
    knowledgeBriefs: [
      {
        id: 'brief-yut-1',
        title: 'Retaining Talent in Talukas: Rural Enterprise Playbook',
        category: 'Youth & Economy',
        readTime: '5 min read',
        date: 'March 2026',
        summary:
          'Why agri-logistics, decentralized dairy processing, and digital services can create dignified local careers without forced urban migration.',
        highlights: [
          'Credit guarantee literacy for first-time rural founders',
          'Connecting ITI graduates with Gujarat’s 14.10% manufacturing GVA supply chains',
          'Mentorship pairing with established business leaders',
        ],
      },
    ],
  },
  {
    id: 'farming',
    number: '05',
    name: 'Farming',
    nodeLabel: 'FARMING',
    shortDesc: 'Transitioning farms toward chemical-free Prakritik Krishi, water security, and higher farmer incomes.',
    image: '/assets/extracted/node_farming.jpg',
    vision:
      'Restoring living soil, groundwater resilience, and dignified farmer profitability through cow-based natural farming and cooperative processing.',
    perspective:
      'Healthy soil and prosperous farmers are inseparable; reducing toxic chemical dependency lowers farm debt while producing healthier food for families.',
    jayKrushnaRole:
      'Jay Krushna bridges farmer producer organizations (FPOs) with urban retail markets, organizes Prakritik Krishi field demonstrations, and champions check-dam desilting.',
    keyTargets2047: [
      'Enable pesticide-free Prakritik Krishi certification for 25,000+ farming households',
      'Expand micro-irrigation and rainwater recharge ponds across semi-arid talukas',
      'Guarantee direct FPO-to-consumer cold-chain and fair price discovery',
    ],
    researchFacts: [
      {
        label: 'Trained Farmers',
        value: '4,800+',
        context: 'Smallholder farmers trained in Jeevamrut, Bijamrut, and multi-crop mulching',
        source: 'Sanatan Valley Agri-Seva Log',
      },
      {
        label: 'Check-Dams Restored',
        value: '26',
        context: 'Community water structures desilted to recharge village aquifers pre-monsoon',
        source: 'Sujalam Rural Trust Audit',
      },
      {
        label: 'Water Efficiency Gain',
        value: '+35%',
        context: 'Moisture retention improvement in organic-mulched plots during dry spells',
        source: 'Regional Agronomy Field Trial',
      },
      {
        label: 'FPO Premium Margin',
        value: '+22%',
        context: 'Higher net realization for direct-marketed natural grains and A2 dairy',
        source: 'Cooperative Market Ledger 2025',
      },
    ],
    timeline: [
      {
        step: '01',
        era: 'Krishi Parashara Wisdom',
        detail: 'Ancient Indian agronomy honored monsoon calendars, seed diversity, and organic soil microbes.',
      },
      {
        step: '02',
        era: 'Green Revolution Era',
        detail: 'Food security surged, though prolonged chemical intensification later strained topsoil and groundwater.',
      },
      {
        step: '03',
        era: 'Gujarat Water Turnaround',
        detail: 'Check-dams, Narmada canals, and Jyotigram rural power unlocked agricultural resilience.',
      },
      {
        step: '04',
        era: 'Prakritik Krishi Future',
        detail: 'Regenerative cow-based inputs paired with precision drip irrigation and direct export branding.',
      },
    ],
    knowledgeBriefs: [
      {
        id: 'brief-frm-1',
        title: 'From Input Debt to Soil Wealth: 3-Year Transition Guide',
        category: 'Agronomy Dossier',
        readTime: '6 min read',
        date: 'February 2026',
        summary:
          'Step-by-step transition protocol protecting farmer yields during year one while rebuilding soil earthworm and microbial populations.',
        highlights: [
          '25% plot-by-plot phased transition to eliminate yield risk',
          'Linking every 50 farms with a local Gaushala bio-input center',
          'Direct urban subscription baskets for certified natural produce',
        ],
      },
    ],
  },
  {
    id: 'health-yoga',
    number: '06',
    name: 'Health (Yog)',
    nodeLabel: 'HEALTH (YOG)',
    shortDesc: 'Preventive wellness through village Yoga kendras, Ayurveda nutrition, and maternal health camps.',
    image: '/assets/extracted/node_health.jpg',
    vision:
      'Preventive community health rooted in daily Yoga, clean nutrition, and accessible primary care across every ward and village.',
    perspective:
      'Healthcare begins in the kitchen, on the yoga mat, and in stress-free community bonds—long before a citizen ever needs a hospital bed.',
    jayKrushnaRole:
      'Jay Krushna organizes sunrise Yoga Shibirs, mobile rural eye and health screening camps, and A2 nutrition awareness drives for mothers and children.',
    keyTargets2047: [
      'Operate daily morning Yoga & Pranayama circles in 300+ neighborhoods and villages',
      'Conduct quarterly mobile diagnostic & Ayurvedic wellness camps',
      'Promote millet (Shree Anna) and pure dairy nutrition in community kitchens',
    ],
    researchFacts: [
      {
        label: 'Wellness Camps Held',
        value: '64',
        context: 'Free preventive health, eye-care, and blood-screening camps across district clusters',
        source: 'Seva Health Registry 2025–26',
      },
      {
        label: 'Daily Yoga Participants',
        value: '6,500+',
        context: 'Regular citizens attending sunrise community Yoga & Pranayama sessions',
        source: 'Sanatan Wellness Network',
      },
      {
        label: 'Shree Anna Kitchens',
        value: '19',
        context: 'Community nutrition drives promoting indigenous millets and pure A2 dairy',
        source: 'Maternal & Child Seva Report',
      },
      {
        label: 'Rural Medical Volunteers',
        value: '95',
        context: 'Doctors, vaidyas, and physiotherapists donating monthly seva hours',
        source: 'District Medical Volunteer Roll',
      },
    ],
    timeline: [
      {
        step: '01',
        era: 'Patanjali & Ayurveda',
        detail: 'Timeless mind-body science balancing Dinacharya (daily rhythm), breath, and seasonal diet.',
      },
      {
        step: '02',
        era: 'Household Remedies',
        detail: 'Kitchen spices, pure ghee, and herbal kadhas served as India’s first line of preventive immunity.',
      },
      {
        step: '03',
        era: 'Global Yoga Recognition',
        detail: 'International Yoga Day showcased India’s wellness heritage across every continent.',
      },
      {
        step: '04',
        era: 'Preventive Gram Swasthya',
        detail: 'Integrating Ayushman Bharat diagnostics with daily community yoga and toxin-free food.',
      },
    ],
    knowledgeBriefs: [
      {
        id: 'brief-hth-1',
        title: 'Community Preventive Care: Yoga + Millet Nutrition Model',
        category: 'Public Health Note',
        readTime: '4 min read',
        date: 'March 2026',
        summary:
          'Field blueprint combining village morning yoga circles with lifestyle-disease screening for hypertension and diabetes.',
        highlights: [
          'Certified community yoga instructors trained from local youth',
          'Preventive blood-sugar and blood-pressure follow-up cards',
          'Integration with state Ayush wellness centers',
        ],
      },
    ],
  },
];

export const ECOSYSTEM_STAKEHOLDERS: StakeholderGroup[] = [
  {
    id: 'stk-1',
    number: '01',
    name: 'Govt. Departments',
    roleInEcosystem: 'Policy alignment, veterinary infrastructure, GOBARdhan grants, and gauchar land protection.',
    jayKrushnaEngagement: 'Coordinates taluka administrative reviews and accelerates subsidy clearances for community gaushalas.',
    deliverable: 'Unified District Gau-Welfare & Natural Farming Nodal Desk',
  },
  {
    id: 'stk-2',
    number: '02',
    name: 'Gaushalas & Panjrapoles',
    roleInEcosystem: 'Frontline shelter, rescue, native breed preservation, and community fodder management.',
    jayKrushnaEngagement: 'Provides operational upgrades, solar lighting, fodder bank linkages, and sustainable revenue models.',
    deliverable: '42 Partner Shelters Connected to Fodder & Bio-Slurry Grid',
  },
  {
    id: 'stk-3',
    number: '03',
    name: 'Dairy Farmers & Co-Operatives',
    roleInEcosystem: 'Daily A2 milk production, breed stewardship, and rural household income generation.',
    jayKrushnaEngagement: 'Champions fair A2 procurement pricing, direct urban demand, and zero-middleman dairy logistics.',
    deliverable: 'Guaranteed Fair-Price A2 Collection & Cold-Chain Clusters',
  },
  {
    id: 'stk-4',
    number: '04',
    name: 'Veterinarians & Universities',
    roleInEcosystem: 'Preventive vaccination, breeding science, soil microbiology, and nutritional research.',
    jayKrushnaEngagement: 'Sponsors mobile veterinary outreach vans and joint research fellowships with Kamdhenu University.',
    deliverable: 'Bi-Monthly Mobile Vet Clinics & Pedigree Health Cards',
  },
  {
    id: 'stk-5',
    number: '05',
    name: 'Temples & Religious Trusts',
    roleInEcosystem: 'Cultural legitimacy, community philanthropy, festival gatherings, and ethical awareness.',
    jayKrushnaEngagement: 'Unites regional trustees to dedicate festival offerings toward village fodder and Prakritik Krishi.',
    deliverable: '38 Temple-Linked Gau Seva & Annakshetra Partnerships',
  },
  {
    id: 'stk-6',
    number: '06',
    name: 'NGOs & Volunteers',
    roleInEcosystem: 'Grassroots mobilization, rescue response, awareness camps, and field verification.',
    jayKrushnaEngagement: 'Equips volunteer squads with rescue logistics, medical kits, and real-time taluka coordination.',
    deliverable: '5,000+ Trained Youth & Sevadar Rapid-Response Network',
  },
  {
    id: 'stk-7',
    number: '07',
    name: 'CSR & Business (Non-Profit)',
    roleInEcosystem: 'Capital equipment, biogas plants, solar water pumps, and transparent impact governance.',
    jayKrushnaEngagement: 'Bridges corporate CSR boards with audited, measurable gaushala and rural water infrastructure projects.',
    deliverable: 'Audited CSR Greenprint Projects with Quarterly Impact Reports',
  },
  {
    id: 'stk-8',
    number: '08',
    name: 'Citizens & Youth',
    roleInEcosystem: 'Conscious consumption of A2 & natural foods, volunteer hours, and civic advocacy.',
    jayKrushnaEngagement: 'Invites families to Adopt-a-Gau monthly pledges, weekend farm visits, and Jan Samvad participation.',
    deliverable: 'Me Sanatani Hu Citizen Pledge & Weekend Seva Fellowships',
  },
];

export const CAMPAIGN_CALENDAR_2026: CampaignEvent[] = [
  {
    day: 3,
    dateLabel: 'March 3, 2026',
    title: 'Gau Shala Sankalp Sabha — Zone I',
    location: 'Anand & Kheda Cluster',
    dimension: 'Gau-Sankalp',
    attendance: '850+ Farmers & Trustees',
    description:
      'Jay Krushna chaired a joint dialogue with 14 Panjrapole trustees and dairy cooperative leaders to launch pre-summer green fodder reserves.',
  },
  {
    day: 8,
    dateLabel: 'March 8, 2026',
    title: 'Women Dairy & Panchagavya Enterprise Meet',
    location: 'Mehsana District Hall',
    dimension: 'Innovation & Seva',
    attendance: '420+ SHG Women Leaders',
    description:
      'Facilitated packaging, FSSAI hygiene training, and direct urban market contracts for women-led A2 ghee and bio-input collectives.',
  },
  {
    day: 15,
    dateLabel: 'March 15, 2026',
    title: 'Central Gau Seva Sangathan Conclave',
    location: 'Gandhinagar Convention Grounds',
    dimension: 'All 8 Stakeholders',
    attendance: '2,400+ Citizens, Vets & Youth',
    description:
      'Flagship statewide assembly unveiled the 2026 Greenprint Charter, pairing veterinary colleges, CSR partners, and 42 regional gaushalas.',
  },
  {
    day: 21,
    dateLabel: 'March 21, 2026',
    title: 'Prakritik Krishi & Check-Dam Inspection',
    location: 'Surendranagar Taluka Villages',
    dimension: 'Farming & Water',
    attendance: '600+ Villagers',
    description:
      'Field inspection of desilted village check-dams and live demonstration of Jeevamrut micro-drip irrigation with local sarpanchs.',
  },
  {
    day: 27,
    dateLabel: 'March 27, 2026',
    title: 'Yuva Sankalp & Sanatan Heritage Samvad',
    location: 'Vadodara & Bharuch Youth Forum',
    dimension: 'Youth & Education',
    attendance: '1,100+ College Youth',
    description:
      'Interactive town hall with Jay Krushna on blending career ambition, MSME entrepreneurship, and grassroots cultural stewardship.',
  },
];

export const PHOTO_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Jay Krushna — Public Leadership Portrait',
    category: 'Public Outreach',
    date: 'February 2026',
    location: 'Gujarat Pradesh',
    caption: '“Seva pehle, rajneeti baad mein” — carrying forward Gujarat’s ethos of humble public service and cultural pride.',
    image: '/assets/extracted/jay_krushna_portrait.jpg',
  },
  {
    id: 'gal-2',
    title: 'Community Gau Seva & Youth Connect',
    category: 'Gau Seva',
    date: 'January 2026',
    location: 'Saurashtra Gaushala Cluster',
    caption: 'Village children and families participating in morning gau-seva and green-fodder distribution drives.',
    image: '/assets/extracted/gallery_community_gau.jpg',
  },
  {
    id: 'gal-3',
    title: 'Model Pasture & Native Gir Herd Conservation',
    category: 'Gau Seva',
    date: 'December 2025',
    location: 'Kutch & Gir Pastoral Belt',
    caption: 'Open rotational grazing pastures and hygienic shelter infrastructure supported under Gau Seva Sangathan.',
    image: '/assets/extracted/gaushala_pasture.jpg',
  },
  {
    id: 'gal-4',
    title: 'Gujarat Development & Heritage Mapping',
    category: 'Youth & Policy',
    date: 'January 2026',
    location: 'Statewide Policy Desk',
    caption: 'District-by-district mapping linking infrastructure corridors, renewable hubs, and cultural heritage conservation.',
    image: '/assets/extracted/gujarat_map.jpg',
  },
  {
    id: 'gal-5',
    title: 'Somnath & Coastal Heritage Stewardship',
    category: 'Heritage & Culture',
    date: 'February 2026',
    location: 'Prabhas Patan, Gujarat',
    caption: 'Reimagining sacred temple corridors as living ecosystems of cleanliness, heritage pride, and rural charity.',
    image: '/assets/extracted/somnath_mandir_sunset.jpg',
  },
  {
    id: 'gal-6',
    title: 'Sanatan Valley Exhibition & Policy Forum',
    category: 'Heritage & Culture',
    date: 'November 2025',
    location: 'Ahmedabad Cultural Forum',
    caption: 'Visual exhibition showcasing India’s journey from Vedic Gurukul wisdom to clean energy and high-speed connectivity.',
    image: '/assets/extracted/sanatan_valley_emblem.jpg',
  },
];

export const NATIONAL_MOVEMENT_PILLARS: NationalPillar[] = [
  {
    number: '01',
    title: 'Cultural Self-Confidence',
    description:
      'Reclaiming India’s civilisational roots—from Somnath to Kashi—as an anchor for modern civic pride and social unity.',
  },
  {
    number: '02',
    title: 'Rural & Gau Economy',
    description:
      'Scaling Gujarat’s dairy cooperative and Prakritik Krishi model into a nationwide blueprint for farmer prosperity.',
  },
  {
    number: '03',
    title: 'Yuva Rashtra Nirman',
    description:
      'Equipping youth across districts with MSME entrepreneurship, digital skills, and a lifelong spirit of seva.',
  },
  {
    number: '04',
    title: 'Viksit Bharat @ 2047',
    description:
      'Aligning grassroots district accountability in Gujarat with the national vision of a strong, self-reliant India.',
  },
];
