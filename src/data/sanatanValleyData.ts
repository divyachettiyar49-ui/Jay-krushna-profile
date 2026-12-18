export type SitePageId =
  | 'home'
  | 'about'
  | 'dimensions'
  | 'dimension-detail'
  | 'initiatives'
  | 'knowledge'
  | 'media'
  | 'impact'
  | 'get-involved'
  | 'contact'
  | 'privacy'
  | 'profile-reference';

export interface FourPillarItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  actionExample: string;
}

export interface DimensionFullProfile {
  id: string;
  number: string;
  name: string;
  shortTagline: string;
  nodeLabel: string;
  image: string;
  heroSummary: string;
  meaning: string;
  culturalFoundation: string;
  presentRelevance: string;
  challenges: string[];
  purpose: string;
  focusAreas: string[];
  relatedDimensionIds: string[];
  metrics: { label: string; value: string; note: string }[];
}

export type InitiativeStatus = 'Completed' | 'Ongoing' | 'Proposed';

export interface InitiativeItem {
  id: string;
  title: string;
  dimensionId: string;
  dimensionName: string;
  status: InitiativeStatus;
  location: string;
  timeframe: string;
  summary: string;
  background: string;
  objectives: string[];
  activities: string[];
  results: string;
  image: string;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  dimensionId: string;
  dimensionName: string;
  category: 'Research Paper' | 'Policy Brief' | 'Field Report' | 'Study Guide';
  author: string;
  date: string;
  readTime: string;
  featured?: boolean;
  summary: string;
  body: string[];
  citations: string[];
  downloadableFilename: string;
}

export interface MediaPiece {
  id: string;
  title: string;
  author: string;
  authorRole: string;
  dimensionId: string;
  dimensionName: string;
  date: string;
  readTime: string;
  spotlight?: boolean;
  excerpt: string;
  body: string[];
  image: string;
}

export interface ImpactCaseStudy {
  id: string;
  title: string;
  dimensionName: string;
  location: string;
  beforeState: string;
  intervention: string;
  outcome: string;
  image: string;
}

export interface PollData {
  id: string;
  question: string;
  context: string;
  options: { id: string; label: string; initialVotes: number }[];
}

export const SANATAN_MEANING = {
  sanatan:
    'Eternal, timeless, and enduring—a way of life rooted in universal principles, knowledge, values, and the bond among people, society, and nature that stays relevant today.',
  valley:
    'Civilizational roots and continuity inspired by the ancient Indus Valley and Indian subcontinent heritage (brand symbolism reflecting cultural continuity, not a claim of historical identity).',
  corePurpose:
    'Reconnect people with civilizational roots and bring timeless knowledge and values into contemporary life toward 2047 through Regain, Reimagine, Reestablish, and Rebuild.',
};

export const FOUR_PILLARS: FourPillarItem[] = [
  {
    id: 'regain',
    number: '01',
    title: 'Regain',
    summary: 'Recovering confidence in indigenous ecological, educational, and moral wisdom.',
    actionExample: 'Mapping village gauchar commons and archiving regional heritage traditions.',
  },
  {
    id: 'reimagine',
    number: '02',
    title: 'Reimagine',
    summary: 'Translating timeless principles into practical modern institutions and livelihoods.',
    actionExample: 'Turning community gaushalas into solar bio-energy and A2 dairy hubs.',
  },
  {
    id: 'reestablish',
    number: '03',
    title: 'Reestablish',
    summary: 'Restoring citizen trust and community participation across rural and urban wards.',
    actionExample: 'Linking 8 ecosystem stakeholder groups—from farmers to universities.',
  },
  {
    id: 'rebuild',
    number: '04',
    title: 'Rebuild',
    summary: 'Constructing durable infrastructure and citizen habits aimed at Viksit Bharat 2047.',
    actionExample: 'Scaling Prakritik Krishi clusters, digital study kendras, and yoga circles.',
  },
];

export const DIMENSIONS_FULL: DimensionFullProfile[] = [
  {
    id: 'gau-sankalp',
    number: '01',
    name: 'Gau Sankalp',
    shortTagline: 'Cow dignity and collective responsibility.',
    nodeLabel: 'GAU SANKALP',
    image: '/assets/extracted/node_gau.jpg',
    heroSummary:
      'Restoring native Gir and Kankrej cattle as living pillars of rural nutrition, soil health, and village self-reliance.',
    meaning:
      'Gau Sankalp affirms that caring for indigenous cattle is a shared civic and ecological commitment—uniting compassion with circular rural economics.',
    culturalFoundation:
      'From Vedic villages to Gujarat’s pastoral Gopala lineages, the Gau anchored household nutrition, bullock agriculture, and communal gauchar stewardship.',
    presentRelevance:
      'Modern veterinary science, A2 dairy cooperatives, and GOBARdhan biogas technology allow gaushalas to become revenue-positive hubs of clean energy and bio-fertilizer.',
    challenges: [
      'Encroachment and degradation of village gauchar grazing commons',
      'Stray cattle distress and under-resourced rural panjrapoles',
      'Disconnection between urban dairy consumers and ethical native breeders',
    ],
    purpose:
      'Establish self-sustaining gaushala ecosystems that protect native breeds, support smallholders, and supply chemical-free inputs to regional farms.',
    focusAreas: [
      'Native Gir & Kankrej breed registry and pedigree care',
      'Village fodder banks and GIS gauchar protection',
      'Bio-CNG, vermicompost, and Panchagavya livelihood units',
      'Mobile veterinary outreach with university clinics',
    ],
    relatedDimensionIds: ['farming', 'maha-mandir', 'health-yoga'],
    metrics: [
      { label: 'Partner Gaushalas', value: '42', note: 'Active across Gujarat clusters' },
      { label: 'Native Cattle Supported', value: '8,500+', note: 'Gir & Kankrej care network' },
      { label: 'Chemical Input Saved', value: '₹18,500/ha', note: 'Via Jeevamrut adoption' },
    ],
  },
  {
    id: 'education',
    number: '02',
    name: 'Education & Knowledge',
    shortTagline: 'Reviving knowledge and meaningful learning.',
    nodeLabel: 'EDUCATION',
    image: '/assets/extracted/node_edu.jpg',
    heroSummary:
      'Bridging Bharatiya character education with modern STEM literacy, rural digital study rooms, and vernacular pride.',
    meaning:
      'Education & Knowledge views learning as the cultivation of both technical capability (Vidya) and ethical discernment (Samskara).',
    culturalFoundation:
      'Inspired by historic seats of learning like Valabhi Vidyapeeth and the Gurukul tradition of inquiry, mentorship, and civic responsibility.',
    presentRelevance:
      'Rural and semi-urban students need equal access to digital learning tools, competitive exam guidance, and bilingual scientific resources without losing cultural rootedness.',
    challenges: [
      'Digital and mentorship divide between metro centers and taluka schools',
      'Lack of bilingual Gujarati-English STEM and civilisational study materials',
      'Limited career guidance connecting education to local enterprise',
    ],
    purpose:
      'Build community study kendras and structured mentorship circles that prepare first-generation learners for 2047 leadership.',
    focusAreas: [
      'Evening digital study rooms and panchayat libraries',
      'Bilingual STEM + heritage activity modules',
      'College graduate volunteer mentorship networks',
      'Competitive exam and skill apprenticeship guidance',
    ],
    relatedDimensionIds: ['youth', 'maha-mandir', 'gau-sankalp'],
    metrics: [
      { label: 'Study Kendras', value: '14', note: 'Operational evening libraries' },
      { label: 'Students Reached', value: '3,200+', note: 'Across rural talukas' },
      { label: 'Volunteer Mentors', value: '210', note: 'Weekly academic guides' },
    ],
  },
  {
    id: 'maha-mandir',
    number: '03',
    name: 'Maha Mandir & Heritage',
    shortTagline: 'Preserving cultural and spiritual heritage.',
    nodeLabel: 'MAHA MANDIR',
    image: '/assets/extracted/node_mandir.jpg',
    heroSummary:
      'Reimagining historic temples, stepwells, and sacred precincts as clean civic anchors for charity, heritage education, and artisan livelihoods.',
    meaning:
      'Maha Mandir & Heritage treats sacred architecture as living community infrastructure—places where devotion translates into hospitality, cleanliness, and service.',
    culturalFoundation:
      'Gujarat’s Solanki and Nagara temples historically integrated water stepwells, annakshetras, classical arts, and philosophical dialogue.',
    presentRelevance:
      'Partnering with temple trusts enables zero-waste pilgrimage corridors, flower-recycling self-help groups, and dignified employment for stone carvers and guides.',
    challenges: [
      'Need for clean-precinct waste management during major festivals',
      'Loss of heritage literacy among younger generations',
      'Underutilized link between temple philanthropy and village ecology',
    ],
    purpose:
      'Connect heritage preservation with modern community kitchens, Swachh Mandir practices, and local craft economies.',
    focusAreas: [
      'Swachh Mandir and zero-plastic festival charters',
      'Stepwell and regional shrine restoration coordination',
      'Temple-linked annakshetras and gaushala partnerships',
      'Trained youth heritage guides and artisan markets',
    ],
    relatedDimensionIds: ['gau-sankalp', 'education', 'youth'],
    metrics: [
      { label: 'Trust Partnerships', value: '38', note: 'Active regional shrines' },
      { label: 'Artisans Connected', value: '450+', note: 'Carvers & festival craftspeople' },
      { label: 'Zero-Waste Drives', value: '100%', note: 'Compostable festival targets' },
    ],
  },
  {
    id: 'youth',
    number: '04',
    name: 'Youth & Empowerment',
    shortTagline: 'Building capable and responsible citizens.',
    nodeLabel: 'YOUTH',
    image: '/assets/extracted/node_youth.jpg',
    heroSummary:
      'Equipping young citizens with MSME enterprise skills, civic leadership platforms, and community seva brigades.',
    meaning:
      'Youth & Empowerment shifts young people from job-seekers to value-creators and ethical civic stewards in their own districts.',
    culturalFoundation:
      'Rooted in Swami Vivekananda’s ideal of service-driven strength and Gujarat’s historic cooperative movement built by young organizers.',
    presentRelevance:
      'With digital infrastructure and MUDRA/MSME credit available, taluka youth can build viable agri-tech, dairy, and service ventures locally.',
    challenges: [
      'Forced migration from rural talukas due to lack of local mentorship',
      'Gap between formal degrees and practical enterprise operations',
      'Limited structured avenues for constructive civic participation',
    ],
    purpose:
      'Cultivate a statewide network of capable young entrepreneurs, volunteers, and policy participants ready for Viksit Bharat 2047.',
    focusAreas: [
      'Taluka MSME & startup mentorship workshops',
      'Yuva Seva Brigades for civic cleanliness and relief',
      'Youth Policy Parliaments & campus dialogues',
      'Village sports ground and akhada fitness revival',
    ],
    relatedDimensionIds: ['education', 'farming', 'health-yoga'],
    metrics: [
      { label: 'Youth Volunteers', value: '5,000+', note: 'Active across Gujarat' },
      { label: 'Skill & MSME Camps', value: '28', note: 'District enterprise workshops' },
      { label: 'Sports Grounds Upgraded', value: '22', note: 'Rural fitness hubs' },
    ],
  },
  {
    id: 'farming',
    number: '05',
    name: 'Natural Farming',
    shortTagline: 'Connecting agriculture, ecology, and sustainability.',
    nodeLabel: 'FARMING',
    image: '/assets/extracted/node_farming.jpg',
    heroSummary:
      'Accelerating chemical-free Prakritik Krishi, monsoon check-dam water security, and direct FPO market margins.',
    meaning:
      'Natural Farming restores soil as a living ecosystem while freeing smallholders from spiraling synthetic input debt.',
    culturalFoundation:
      'Draws upon Krishi Parashara agronomy, multi-crop biodiversity, and the symbiotic cycle between native livestock and arable soil.',
    presentRelevance:
      'Rising soil salinity and input inflation make cow-based Jeevamrut, mulching, and micro-irrigation urgent economic necessities for Gujarat’s farmers.',
    challenges: [
      'First-year yield transition hesitation among smallholder growers',
      'Depleted topsoil organic carbon and erratic seasonal rainfall',
      'Middlemen compression of farmer margins on organic produce',
    ],
    purpose:
      'Make chemical-free farming technically de-risked, water-secure, and commercially rewarding through Farmer Producer Organizations.',
    focusAreas: [
      'Phased Prakritik Krishi field demonstrations',
      'Pre-monsoon check-dam and village pond desilting',
      'Gaushala-to-farm bio-slurry distribution centers',
      'Direct FPO-to-consumer urban market linkages',
    ],
    relatedDimensionIds: ['gau-sankalp', 'health-yoga', 'youth'],
    metrics: [
      { label: 'Trained Farmers', value: '4,800+', note: 'Prakritik Krishi practitioners' },
      { label: 'Check-Dams Restored', value: '26', note: 'Aquifer recharge structures' },
      { label: 'FPO Margin Gain', value: '+22%', note: 'Direct market realization' },
    ],
  },
  {
    id: 'health-yoga',
    number: '06',
    name: 'Health & Yoga',
    shortTagline: 'Promoting holistic well-being.',
    nodeLabel: 'HEALTH (YOG)',
    image: '/assets/extracted/node_health.jpg',
    heroSummary:
      'Advancing preventive community wellness through daily sunrise Yoga circles, Ayurveda camps, and Shree Anna millet nutrition.',
    meaning:
      'Health & Yoga treats physical vitality, mental clarity, and clean nutrition as everyday community habits rather than emergency interventions.',
    culturalFoundation:
      'Grounded in Patanjali’s Ashtanga Yoga, Dinacharya seasonal living, and household Ayurvedic nutrition.',
    presentRelevance:
      'Rising lifestyle disorders—diabetes, hypertension, and stress—require accessible neighborhood yoga kendras and early preventive screening.',
    challenges: [
      'Early-onset lifestyle diseases in both urban and rural households',
      'Decline of traditional millet and pure-dairy dietary habits',
      'Limited preventive screening reach in remote villages',
    ],
    purpose:
      'Establish free morning Yoga circles, preventive medical camps, and nutrition literacy across wards and gram panchayats.',
    focusAreas: [
      'Daily neighborhood Yoga & Pranayama kendras',
      'Quarterly mobile eye and lifestyle-disease camps',
      'Shree Anna (millet) & A2 nutrition drives',
      'Doctor & vaidya volunteer seva rotations',
    ],
    relatedDimensionIds: ['farming', 'gau-sankalp', 'youth'],
    metrics: [
      { label: 'Wellness Camps', value: '64', note: 'Free rural screenings held' },
      { label: 'Daily Yoga Citizens', value: '6,500+', note: 'Active morning participants' },
      { label: 'Medical Volunteers', value: '95', note: 'Doctors & vaidyas engaged' },
    ],
  },
];

export const INITIATIVES_LIST: InitiativeItem[] = [
  {
    id: 'init-gau-sangathan',
    title: 'Gau Seva Sangathan Mission',
    dimensionId: 'gau-sankalp',
    dimensionName: 'Gau Sankalp',
    status: 'Ongoing',
    location: 'Saurashtra, Kutch & Central Gujarat',
    timeframe: '2023 – Ongoing',
    summary:
      'Flagship ecosystem linking 42 gaushalas, dairy cooperatives, veterinary colleges, and CSR partners to sustain 8,500+ native cattle.',
    background:
      'Many rural panjrapoles struggled with seasonal fodder shortages and high veterinary costs, leading to stray cattle vulnerability.',
    objectives: [
      'Create decentralized green-fodder banks across priority talukas',
      'Establish GOBARdhan biogas and organic slurry packaging units',
      'Ensure bi-monthly mobile veterinary coverage',
    ],
    activities: [
      'Gau Shala Sankalp Sabha district coordination conclaves',
      'Fodder reserve procurement from local farmer cooperatives',
      'Direct A2 Gir ghee market linkage for self-help groups',
    ],
    results: '42 shelters strengthened, 8,500+ native cattle covered, and 18 village value-addition units active.',
    image: '/assets/extracted/gau_sankalp_cow_hero.jpg',
  },
  {
    id: 'init-sujalam-water',
    title: 'Sujalam Check-Dam & Aquifer Revival',
    dimensionId: 'farming',
    dimensionName: 'Natural Farming',
    status: 'Completed',
    location: 'Surendranagar & Saurashtra Talukas',
    timeframe: '2021 – 2025 (Phase I Completed)',
    summary:
      'Pre-monsoon desilting of 26 community check-dams and village ponds to recharge groundwater for smallholder farmers.',
    background:
      'Silt accumulation had reduced storage capacity in village water bodies by over 40%, forcing deep borewell dependence.',
    objectives: [
      'Restore full monsoon storage capacity before June rains',
      'Return nutrient-rich pond silt to neighboring agricultural plots',
      'Organize village water-user stewardship committees',
    ],
    activities: [
      'Joint earthmoving drives with local panchayats and tractor owners',
      'Topsoil silt spreading across 420 neighboring farm acres',
      'Post-monsoon water table monitoring with farmers',
    ],
    results: '26 water structures desilted, lifting nearby well water tables and supporting 1,800+ farming families.',
    image: '/assets/extracted/gaushala_pasture.jpg',
  },
  {
    id: 'init-gyan-kendra',
    title: 'Taluka Gyan & Digital Study Kendras',
    dimensionId: 'education',
    dimensionName: 'Education & Knowledge',
    status: 'Ongoing',
    location: 'Anand, Kheda & Mehsana Clusters',
    timeframe: '2024 – Ongoing',
    summary:
      '14 community evening study rooms pairing bilingual STEM workbooks, internet workstations, and graduate volunteer mentors.',
    background:
      'First-generation learners in rural talukas lacked quiet evening study environments and structured guidance for competitive exams.',
    objectives: [
      'Provide quiet, well-lit study desks with digital terminals',
      'Pair students with college-graduate volunteer mentors',
      'Distribute bilingual Gujarati-English science & heritage modules',
    ],
    activities: [
      'Weekly foundational mathematics and coding workshops',
      'Monthly mock examinations and career counseling sessions',
      'Heritage reading circles rooted in Indian civilisational history',
    ],
    results: '3,200+ students supported across 14 active kendras with 210 volunteer mentors.',
    image: '/assets/extracted/dim_education.jpg',
  },
  {
    id: 'init-swachh-mandir',
    title: 'Swachh Mandir & Zero-Waste Heritage Corridors',
    dimensionId: 'maha-mandir',
    dimensionName: 'Maha Mandir & Heritage',
    status: 'Ongoing',
    location: 'Prabhas Patan & North Gujarat Circuit',
    timeframe: '2024 – Ongoing',
    summary:
      'Zero-plastic festival waste conversion and clean-precinct charters across 38 regional temple trusts.',
    background:
      'High festival footfalls often overwhelmed rural shrine sanitation and wasted tons of sacred floral offerings.',
    objectives: [
      'Replace single-use plastics with compostable leaf plates',
      'Convert floral waste into organic incense via women SHGs',
      'Train local youth as heritage and cleanliness stewards',
    ],
    activities: [
      'Joint clean-precinct workshops with 38 temple trusts',
      'Installation of segregated organic waste composting bins',
      'Community annakshetra hygiene upgrades',
    ],
    results: '38 temple trusts onboarded and 450+ artisans and SHG workers connected to heritage circuits.',
    image: '/assets/extracted/somnath_mandir_sunset.jpg',
  },
  {
    id: 'init-yuva-samvad',
    title: 'Yuva Sankalp & Rural MSME Fellowship',
    dimensionId: 'youth',
    dimensionName: 'Youth & Empowerment',
    status: 'Ongoing',
    location: 'Vadodara, Bharuch & Rajkot',
    timeframe: '2025 – Ongoing',
    summary:
      'District workshops linking college youth and ITI graduates with MUDRA credit literacy, startup mentors, and civic seva brigades.',
    background:
      'Aspiring rural youth frequently lack practical access to business registration, banking credit norms, and supply-chain mentors.',
    objectives: [
      'Conduct hands-on MSME and agri-enterprise clinics',
      'Mobilize rapid-response Yuva Seva Brigades',
      'Host Youth Policy Parliaments on Viksit Bharat 2047',
    ],
    activities: [
      '28 district skill & entrepreneurship camps conducted',
      '1-on-1 mentorship matching with regional business leaders',
      'Upgradation of 22 village sports grounds',
    ],
    results: '5,000+ youth volunteers enrolled and 65 campus policy dialogues hosted.',
    image: '/assets/extracted/dim_youth.jpg',
  },
  {
    id: 'init-gram-yoga',
    title: 'Gram Swasthya Sunrise Yoga & Millet Kitchens',
    dimensionId: 'health-yoga',
    dimensionName: 'Health & Yoga',
    status: 'Ongoing',
    location: 'Statewide District Clusters',
    timeframe: '2023 – Ongoing',
    summary:
      'Free morning Yoga circles, quarterly mobile screening camps, and Shree Anna millet nutrition awareness.',
    background:
      'Preventable hypertension, diabetes, and maternal nutritional gaps were rising across semi-urban and rural communities.',
    objectives: [
      'Train local certified Yoga volunteers in every ward',
      'Provide quarterly free blood-sugar, BP, and eye screenings',
      'Revive everyday indigenous millet and A2 nutrition',
    ],
    activities: [
      '64 preventive health and eye-care camps organized',
      '19 community Shree Anna nutrition drives hosted',
      '95 volunteer doctors and vaidyas rotated monthly',
    ],
    results: '6,500+ regular sunrise Yoga participants across Gujarat clusters.',
    image: '/assets/extracted/dim_health.jpg',
  },
  {
    id: 'init-gauchar-gis',
    title: 'Statewide GIS Gauchar Protection Grid (2027)',
    dimensionId: 'gau-sankalp',
    dimensionName: 'Gau Sankalp',
    status: 'Proposed',
    location: '34 Districts of Gujarat',
    timeframe: '2026 – 2027 (Proposed)',
    summary:
      'Satellite-verified panchayat grazing land charter paired with drought-tolerant native grass seeding across 250 villages.',
    background:
      'Fragmented paper records make village common grazing lands vulnerable to boundary disputes and seasonal degradation.',
    objectives: [
      'Digitally audit 250 priority village gauchar parcels',
      'Co-sign joint Panchayat-Gaushala protection charters',
      'Reseed drought-resilient Dhaman & Jinva native grasses',
    ],
    activities: [
      'Drone & GIS mapping partnerships with regional universities',
      'Community boundary demarcation with gram sabhas',
      'Rainwater contour trenching on common pastures',
    ],
    results: 'Target: 250+ self-sustaining fodder corridors established ahead of 2027.',
    image: '/assets/extracted/vedic_village_sketch.jpg',
  },
  {
    id: 'init-valabhi-digital',
    title: 'Valabhi Bilingual Heritage & STEM Archive',
    dimensionId: 'education',
    dimensionName: 'Education & Knowledge',
    status: 'Proposed',
    location: 'Bhavnagar & Statewide Schools',
    timeframe: '2026 – 2027 (Proposed)',
    summary:
      'Open-access digital library of Gujarati-English science glossaries, civilisational case studies, and NEP classroom modules.',
    background:
      'Regional schools need high-quality vernacular resources linking modern technology with India’s intellectual history.',
    objectives: [
      'Publish 50 open-access bilingual classroom workbooks',
      'Train 500 rural schoolteachers on interactive inquiry labs',
      'Establish annual student heritage-innovation fellowships',
    ],
    activities: [
      'Academic editorial board formation across Gujarat universities',
      'Pilot rollout in 100 government and trust-run schools',
      'Annual district student symposiums',
    ],
    results: 'Target: 25,000+ rural students equipped with bilingual STEM & heritage kits.',
    image: '/assets/extracted/sanatan_heritage_left.jpg',
  },
];

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'art-gauchar-gis',
    title: 'Gauchar Land Mapping & Panchayat Protection Framework',
    dimensionId: 'gau-sankalp',
    dimensionName: 'Gau Sankalp',
    category: 'Policy Brief',
    author: 'Sanatan Valley Policy Cell',
    date: 'January 2026',
    readTime: '6 min read',
    featured: true,
    summary:
      'A practical legal and satellite-survey roadmap led by Jay Krushna’s policy cell to demarcate, re-seed, and safeguard village grazing commons across Gujarat.',
    body: [
      'Village grazing commons (gauchar) have historically acted as the ecological buffer of rural Gujarat—sustaining indigenous Gir and Kankrej cattle while preventing topsoil erosion during monsoon runoff.',
      'Our field audit across 140 priority taluka parcels shows that clear boundary demarcation combined with native grass reseeding (Dhaman and Jinva) increases fodder availability by more than 2.4x within two monsoons.',
      'This policy brief outlines a three-step Panchayat-Gaushala Charter: GIS boundary verification, contour rainwater trenching, and joint seasonal rotational grazing managed transparently by village elders and youth volunteers.',
    ],
    citations: [
      '20th Livestock Census — Gujarat Animal Husbandry Department',
      'CAG Gujarat State Finances & Land Governance Audit 2024–25',
      'ICAR Arid Zone Grassland Restoration Compendium',
    ],
    downloadableFilename: 'Sanatan-Valley-Gauchar-Protection-Framework.txt',
  },
  {
    id: 'art-gobardhan-econ',
    title: 'Circular Gaushala Economics: GOBARdhan & Panchagavya',
    dimensionId: 'gau-sankalp',
    dimensionName: 'Gau Sankalp',
    category: 'Research Paper',
    author: 'Kamdhenu Field Research Desk',
    date: 'February 2026',
    readTime: '5 min read',
    summary:
      'Financial model transforming non-milking cattle shelters from donation-dependent trusts into revenue-positive bio-fertilizer and clean energy hubs.',
    body: [
      'Sustainable animal welfare requires sustainable shelter economics. Relying solely on seasonal festival donations leaves rural panjrapoles exposed during summer fodder spikes.',
      'By integrating 4.5 m³/day community biogas digesters with standardized bio-slurry packaging for nearby Farmer Producer Organizations, a 100-cattle shelter can offset 60–75% of annual operating fodder expenses.',
      'Solar-powered cold storage further enables women self-help groups to aggregate and package pure A2 dairy derivatives for direct urban distribution.',
    ],
    citations: [
      'MNRE GOBARdhan Technical Dossier 2024–25',
      'Gujarat Natural Farming & Organic Agricultural University Field Ledger',
    ],
    downloadableFilename: 'Sanatan-Valley-Circular-Gaushala-Economics.txt',
  },
  {
    id: 'art-soil-transition',
    title: 'From Input Debt to Soil Wealth: 3-Year Prakritik Krishi Protocol',
    dimensionId: 'farming',
    dimensionName: 'Natural Farming',
    category: 'Study Guide',
    author: 'Sujalam Agronomy Team',
    date: 'February 2026',
    readTime: '6 min read',
    summary:
      'Step-by-step phased transition protecting smallholder yields during year one while restoring topsoil organic carbon.',
    body: [
      'Transitioning abruptly from synthetic fertilizers to natural inputs without phased soil preparation can create anxiety for marginal farmers.',
      'Our 25% plot-by-plot three-year protocol safeguards household cash flow while building earthworm density, microbial diversity, and +0.38% topsoil organic carbon.',
      'Linking every cluster of 50 farms to a partner village gaushala guarantees consistent, quality-checked Jeevamrut and Bijamrut availability.',
    ],
    citations: [
      'ICAR Regional Soil Health Assessment 2025',
      'Gujarat Cooperative Market Ledger 2025',
    ],
    downloadableFilename: 'Sanatan-Valley-Prakritik-Krishi-3Year-Guide.txt',
  },
  {
    id: 'art-bilingual-stem',
    title: 'Bilingual STEM & Heritage Curriculum Bridges for Rural Schools',
    dimensionId: 'education',
    dimensionName: 'Education & Knowledge',
    category: 'Field Report',
    author: 'Sanatan Valley Education Cell',
    date: 'January 2026',
    readTime: '5 min read',
    summary:
      'Field findings from 14 evening Gyan Kendras demonstrating how vernacular conceptual clarity accelerates science and coding fluency.',
    body: [
      'Students from Gujarati-medium backgrounds frequently possess strong analytical intuition but stumble on unexplained technical English terminology in secondary science.',
      'Introducing bilingual concept glossaries alongside hands-on inquiry kits improved comprehension scores across participating taluka study circles.',
      'Pairing STEM modules with Valabhi and regional heritage stories fosters deep intellectual confidence.',
    ],
    citations: [
      'Sanatan Valley Education Cell Field Audit 2025',
      'National Education Policy (NEP) Multilingual Framework',
    ],
    downloadableFilename: 'Sanatan-Valley-Bilingual-STEM-Report.txt',
  },
  {
    id: 'art-temple-trusts',
    title: 'Temple Trusts as Engines of Rural Social Infrastructure',
    dimensionId: 'maha-mandir',
    dimensionName: 'Maha Mandir & Heritage',
    category: 'Policy Brief',
    author: 'Heritage & Trust Advisory Group',
    date: 'March 2026',
    readTime: '4 min read',
    summary:
      'Case studies on pooling transparent temple trust philanthropy into community kitchens, clean water, and artisan preservation.',
    body: [
      'Across Gujarat, regional temple trusts command deep community trust and consistent volunteer energy.',
      'Standardizing transparent annual social-impact audits enables trusts to co-fund solar lighting, floral-waste incense cooperatives, and village annakshetras.',
    ],
    citations: [
      'UNESCO World Heritage Centre — Gujarat Heritage Inventory',
      'Regional Craft Guild Survey 2025',
    ],
    downloadableFilename: 'Sanatan-Valley-Temple-Trust-Infrastructure.txt',
  },
  {
    id: 'art-taluka-youth',
    title: 'Retaining Talent in Talukas: Rural MSME Playbook',
    dimensionId: 'youth',
    dimensionName: 'Youth & Empowerment',
    category: 'Study Guide',
    author: 'Yuva Sankalp Enterprise Desk',
    date: 'March 2026',
    readTime: '5 min read',
    summary:
      'Connecting Gujarat’s 14.10% manufacturing GVA supply chains with decentralized rural youth entrepreneurship.',
    body: [
      'Gujarat’s manufacturing and port logistics ecosystem offers unprecedented ancillary opportunities for rural youth enterprises.',
      'By simplifying credit guarantee literacy and pairing first-time founders with experienced business mentors, talukas can retain talent locally.',
    ],
    citations: [
      'PIB & Gujarat Industrial GVA Compendium 2024–25',
      'Yuva Sankalp Enterprise Outreach Log',
    ],
    downloadableFilename: 'Sanatan-Valley-Rural-MSME-Playbook.txt',
  },
  {
    id: 'art-yoga-millet',
    title: 'Community Preventive Care: Sunrise Yoga + Shree Anna Model',
    dimensionId: 'health-yoga',
    dimensionName: 'Health & Yoga',
    category: 'Research Paper',
    author: 'Gram Swasthya Wellness Panel',
    date: 'March 2026',
    readTime: '4 min read',
    summary:
      'Evaluating 64 preventive screening camps and neighborhood Yoga kendras in curbing early-onset lifestyle illnesses.',
    body: [
      'Daily group Yoga builds social accountability that solitary exercise rarely matches.',
      'Combining morning Pranayama circles with quarterly blood-pressure and glucose follow-up cards enabled early lifestyle intervention across 6,500+ citizens.',
    ],
    citations: [
      'Seva Health Registry 2025–26',
      'Ministry of Ayush Community Wellness Guidelines',
    ],
    downloadableFilename: 'Sanatan-Valley-Preventive-Yoga-Model.txt',
  },
];

export const MEDIA_PIECES: MediaPiece[] = [
  {
    id: 'med-1',
    title: 'Why Seva Must Always Precede Politics in Public Life',
    author: 'Jay Krushna',
    authorRole: 'Founder & Public Servant, Gujarat',
    dimensionId: 'gau-sankalp',
    dimensionName: 'Gau Sankalp',
    date: 'March 2026',
    readTime: '5 min read',
    spotlight: true,
    excerpt:
      'Reflections from 185+ Gram Sabhas across Gujarat: when leadership begins with listening to a village dairy farmer or panjrapole trustee, policy becomes personal duty.',
    body: [
      'Across every taluka I have visited over the last decade, citizens rarely ask for grand slogans. They ask for reliability—clean water in summer ponds, fair returns for pure milk, dignified schools for their children, and leaders who answer their phone.',
      'Years in business taught me that trust is earned slowly through transparent execution. Public seva carries an even higher standard: every rupee of community faith and every hour of volunteer energy must yield visible improvement on the ground.',
      'Sanatan Valley is not an abstract philosophy. It is a practical commitment to reunite our civilisational values with Gujarat’s modern developmental momentum as we walk toward 2047.',
    ],
    image: '/assets/extracted/jay_krushna_portrait.jpg',
  },
  {
    id: 'med-2',
    title: 'Morning Notes from a Saurashtra Gaushala Fodder Drive',
    author: 'Harshadbhai Patel',
    authorRole: 'Panjrapole Trustee & Field Contributor',
    dimensionId: 'gau-sankalp',
    dimensionName: 'Gau Sankalp',
    date: 'February 2026',
    readTime: '4 min read',
    excerpt:
      'How pooling fodder procurement across 14 village shelters cut summer feed costs by nearly a third while strengthening local farmer incomes.',
    body: [
      'Before joint coordination under Gau Seva Sangathan, small village shelters competed individually for scarce dry fodder every April and May.',
      'By aggregating orders across 14 trusts and contracting directly with nearby natural-farming cooperatives, shelters secured nutritious green fodder while local growers earned timely payments.',
    ],
    image: '/assets/extracted/gallery_community_gau.jpg',
  },
  {
    id: 'med-3',
    title: 'What Happens When a Village Desilts Its Own Check-Dam',
    author: 'Meenaben Parmar',
    authorRole: 'Gram Jal Samiti Coordinator',
    dimensionId: 'farming',
    dimensionName: 'Natural Farming',
    date: 'January 2026',
    readTime: '4 min read',
    excerpt:
      'First-person account of farmers, youth volunteers, and women collectives restoring Surendranagar aquifers before the monsoon arrived.',
    body: [
      'When silt was excavated from our village pond in May, neighboring smallholders carried that fertile silt directly onto their cotton and groundnut plots.',
      'After the July rains, open wells that used to run dry by January held steady water well into spring.',
    ],
    image: '/assets/extracted/gaushala_pasture.jpg',
  },
  {
    id: 'med-4',
    title: 'Evening Lamps at the Taluka Study Kendra',
    author: 'Krunal Desai',
    authorRole: 'Graduate Volunteer Mentor',
    dimensionId: 'education',
    dimensionName: 'Education & Knowledge',
    date: 'December 2025',
    readTime: '3 min read',
    excerpt:
      'Inside our Anand evening study room where 60 rural students prepare for engineering, nursing, and civil service exams together.',
    body: [
      'A quiet desk, reliable internet, and an older mentor who has walked the same path can completely transform a student’s trajectory.',
      'Every Friday evening ends with a heritage dialogue connecting modern scientific curiosity with Gujarat’s rich scholarly traditions.',
    ],
    image: '/assets/extracted/dim_education.jpg',
  },
];

export const IMPACT_CASE_STUDIES: ImpactCaseStudy[] = [
  {
    id: 'case-1',
    title: 'Circular Fodder & Bio-Slurry Grid in Anand–Kheda',
    dimensionName: 'Gau Sankalp',
    location: 'Anand & Kheda Cluster',
    beforeState: 'Shelters faced acute pre-summer fodder deficits and zero bio-waste monetization.',
    intervention: 'Joint fodder reserve contracts + bio-slurry distribution linked to local FPOs.',
    outcome: '14 gaushalas stabilized with uninterrupted summer feed and bio-fertilizer revenue.',
    image: '/assets/extracted/gaushala_pasture.jpg',
  },
  {
    id: 'case-2',
    title: '26 Monsoon Check-Dams Recharged Before Rains',
    dimensionName: 'Natural Farming',
    location: 'Surendranagar Talukas',
    beforeState: 'Silt-choked community ponds caused severe post-winter irrigation stress.',
    intervention: 'Community-led pre-monsoon desilting and topsoil enrichment across 420 acres.',
    outcome: '+35% seasonal water retention and stronger rabi crop resilience for 1,800+ families.',
    image: '/assets/extracted/vedic_village_sketch.jpg',
  },
  {
    id: 'case-3',
    title: 'First-Generation Scholars at Taluka Study Kendras',
    dimensionName: 'Education & Knowledge',
    location: 'Mehsana & Anand',
    beforeState: 'Rural students lacked quiet study rooms and bilingual STEM mentorship.',
    intervention: '14 evening digital kendras staffed by 210 volunteer graduate mentors.',
    outcome: '3,200+ students mentored with improved board and competitive exam readiness.',
    image: '/assets/extracted/dim_education.jpg',
  },
];

export const INITIAL_COMMUNITY_POLL: PollData = {
  id: 'poll-gujarat-2047',
  question: 'Which Sanatan Valley working dimension should receive top community priority in your district during 2026?',
  context: 'Community Input · Results help guide Jay Krushna’s district Jan Samvad agenda and resource allocation.',
  options: [
    { id: 'opt-gau', label: 'Gau Sankalp & Village Gaushala Modernization', initialVotes: 412 },
    { id: 'opt-farming', label: 'Natural Farming (Prakritik Krishi) & Check-Dams', initialVotes: 358 },
    { id: 'opt-edu', label: 'Rural Digital Study Kendras & Youth MSMEs', initialVotes: 294 },
    { id: 'opt-health', label: 'Sunrise Yoga Kendras & Preventive Health Camps', initialVotes: 215 },
    { id: 'opt-mandir', label: 'Maha Mandir Cleanliness & Heritage Revival', initialVotes: 168 },
  ],
};

export const PARTICIPATION_TRACKS = [
  {
    id: 'join-community',
    title: 'Join Community',
    description: 'Receive Sanatan Valley regional updates, event invitations, and citizen dialogues.',
  },
  {
    id: 'volunteer',
    title: 'Volunteer',
    description: 'Join weekend Gau Seva drives, check-dam conservation, or Yuva Seva Brigades.',
  },
  {
    id: 'participate',
    title: 'Participate',
    description: 'Attend Gram Sabhas, Gau Shala Sankalp Sabhas, and morning Yoga circles near you.',
  },
  {
    id: 'partner',
    title: 'Partner',
    description: 'Collaborate as a temple trust, FPO, gaushala, university, or CSR organization.',
  },
  {
    id: 'contribute',
    title: 'Contribute',
    description: 'Adopt-a-Gau monthly pledges, sponsor study desk kits, or support veterinary vans.',
  },
  {
    id: 'share-knowledge',
    title: 'Share Knowledge',
    description: 'Contribute field research, agronomy insights, or personal essays to Media & Insights.',
  },
];
