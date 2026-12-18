import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar as CalendarIcon,
  CheckCircle2,
  MapPin,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  WORKING_DIMENSIONS,
  ECOSYSTEM_STAKEHOLDERS,
  CAMPAIGN_CALENDAR_2026,
  PHOTO_GALLERY_ITEMS,
  type WorkingDimension,
  type GalleryItem,
} from '../data/politicalDossier';
import type { SitePageId } from '../data/sanatanValleyData';
import { TopNavAndRail } from './TopNavAndRail';

interface LayoutsPartTwoProps {
  visibleLayouts: Set<string>;
  onJumpToLayout: (id: string) => void;
  onOpenPledge: () => void;
  onNavigateToSite?: (page: SitePageId, dimensionId?: string) => void;
}

const SafeMedia: React.FC<{
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}> = ({ src, alt, className = '', fallbackTitle }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[#EFE9DF] border border-[#E2D9CB] text-[#57534E] p-6 text-center ${className}`}
      >
        <div>
          <p className="font-display text-base font-semibold text-[#1C1917]">{fallbackTitle}</p>
          <p className="text-xs mt-1 text-[#78716C]">{alt}</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

// Radial coordinates matching Page 10 concentric layout
const RADIAL_POSITIONS: Record<string, string> = {
  'health-yoga': 'left-[22%] top-[12%]',
  'gau-sankalp': 'left-[76%] top-[14%]',
  education: 'left-[88%] top-[49%]',
  'maha-mandir': 'left-[77%] top-[83%]',
  youth: 'left-[20%] top-[82%]',
  farming: 'left-[10%] top-[48%]',
};

const GAU_CHAPTERS = [
  {
    title: '01. VEDIC ERA',
    text: 'The gau revered as Aditi—mother of all, giver of nourishment and ecological balance.',
    left: 'left-[35.2%]',
    mobileLeft: 'max-md:left-[65%]',
    y: 30,
    side: 'right',
  },
  {
    title: '02. GOPALA TRADITION',
    text: 'Native breeds, village gaushalas and natural farming for the future.',
    left: 'left-[56.2%]',
    mobileLeft: 'max-md:left-[82%]',
    y: 11.5,
    side: 'right',
  },
  {
    title: '03. VILLAGE ECONOMY',
    text: 'Gauchar commons, community shelters and bullock-assisted farming sustained village life.',
    left: 'left-[60.8%]',
    mobileLeft: 'max-md:left-[65%]',
    y: 48.3,
    side: 'right',
  },
  {
    title: '04. TODAY’S SOLUTION',
    text: 'Veterinary science, A2 cooperatives and youth-led gaushalas renew this bond for 2047.',
    left: 'left-[92.8%]',
    mobileLeft: 'max-md:left-[82%]',
    y: 24.5,
    side: 'left',
  },
] as const;

const GAU_RESEARCH_DOTS = [
  [46.2, 19],
  [63.1, 30],
  [89.1, 17.8],
  [57.1, 38.6],
  [72, 37.5],
  [86.8, 44.2],
  [48.7, 49.1],
  [36.1, 53.8],
  [43.2, 58.5],
  [54, 63],
  [68.7, 61.9],
  [90.3, 55.9],
  [75.7, 69.5],
  [86.9, 68],
] as const;

const GauSankalpDossier: React.FC<{
  onOpenPledge: () => void;
}> = ({ onOpenPledge }) => {
  const [chapter, setChapter] = useState<number | null>(null);
  const [insight, setInsight] = useState<number | null>(null);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setChapter(null);
        setInsight(null);
      }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  return (
    <section
      id="layout-9"
      className="relative isolate bg-[#762407] border-b border-[#3A1004] overflow-hidden"
    >
      <header className="relative z-30 bg-white border-b border-[#E2D9CB]">
        <div className="px-6 sm:px-8 h-16 flex items-center justify-between gap-4">
          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-[#9A3412]">
            Individual Working Dimension Research · Me Sanatani Hu Community Dossier
          </p>
          <button
            type="button"
            onClick={onOpenPledge}
            className="px-3 py-1.5 text-[10px] sm:text-xs font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
          >
            Join the Campaign
          </button>
        </div>
      </header>

      <div
        role="region"
        className="relative h-[calc(100dvh-64px)] min-h-[620px] overflow-hidden bg-[#762407] bg-cover bg-center text-white"
        aria-label="Gau Sankalp interactive landscape"
        style={{ backgroundImage: "url('/assets/extracted/backgroun.png')" }}
      >
        <div className="absolute inset-0">
          {GAU_CHAPTERS.map((item, index) => (
            <div
              key={item.title}
              className={`absolute z-20 ${item.left} ${item.mobileLeft}`}
              style={{ top: `${item.y}%` }}
            >
              <button
                type="button"
                aria-label={`Explore ${item.title}`}
                aria-pressed={chapter === index}
                aria-controls={`gau-chapter-${index}`}
                onClick={() => setChapter(chapter === index ? null : index)}
                className={`group relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 bg-[#FAF7F2] p-1 shadow-xl transition-transform hover:scale-110 sm:h-20 sm:w-20 ${
                  chapter === index
                    ? 'border-[#F59E0B] ring-4 ring-[#F59E0B]/40'
                    : index === 2
                      ? 'border-[#FDE68A]'
                      : 'border-white'
                }`}
              >
                <SafeMedia
                  src="/assets/extracted/node_gau.jpg"
                  alt=""
                  fallbackTitle="Gau"
                  className="h-full w-full rounded-full object-cover"
                />
              </button>
              <span
                aria-hidden="true"
                className="absolute left-8 top-16 h-24 w-px bg-gradient-to-b from-[#FDE68A]/70 to-[#FDE68A]/10 sm:left-10 sm:top-20 sm:h-36"
              />
              <article
                id={`gau-chapter-${index}`}
                className={`absolute top-1/2 z-40 w-56 -translate-y-1/2 rounded-xl border border-[#A34A22] bg-[#451704]/90 p-4 text-white shadow-2xl backdrop-blur-sm sm:w-64 ${
                  chapter === index ? 'block' : 'hidden'
                } md:w-48 lg:w-56 max-md:left-auto max-md:right-0 max-md:top-full max-md:ml-0 max-md:mr-0 max-md:mt-2 max-md:translate-x-0 max-md:translate-y-0 ${
                  item.side === 'left' ? 'right-full mr-3' : 'left-full ml-3'
                }`}
              >
                <h2 className="text-xs font-bold tracking-wide text-[#FBBF24]">
                  {item.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-white/90">{item.text}</p>
              </article>
            </div>
          ))}

          {GAU_RESEARCH_DOTS.map(([x, y], index) => (
            <button
              key={`${x}-${y}`}
              type="button"
              aria-label={`Research insight ${index + 1}`}
              aria-pressed={insight === index}
              onClick={() => setInsight(insight === index ? null : index)}
              className={`absolute z-20 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#F59E0B] shadow-[0_0_16px_4px_rgba(245,158,11,0.65)] transition-transform hover:scale-150 ${
                insight === index ? 'scale-150 ring-4 ring-[#F59E0B]/40' : ''
              }`}
              style={{ left: `${x}%`, top: `${y}%` }}
            />
          ))}

        </div>

        <div className="dossier-fixed-content absolute bottom-16 left-5 z-30 w-[min(360px,calc(100%-2.5rem))] p-0 text-white sm:bottom-24 sm:left-10 max-sm:w-[min(280px,calc(100%-2.5rem))]">
          <SafeMedia
            src="/assets/extracted/kamdhenu_medallion.jpg"
            alt="Traditional illustration of Gau Mata"
            fallbackTitle="Gau Mata"
            className="h-36 w-36 rounded-full border-2 border-[#C2410C] object-cover sm:h-44 sm:w-44"
          />
          <h1 className="mt-4 font-display text-2xl font-bold text-white sm:text-4xl">
            GAU SANKALP
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-base">
            Since millennia, Gau Mata has been revered as the sacred foundation of ecological
            harmony, sustainable agriculture, and community nourishment. Her presence sustains
            living soil and balanced ecosystems.
          </p>
        </div>

        {insight !== null && (
          <aside
            aria-label="Research insight details"
            className="absolute bottom-20 right-4 z-40 w-[min(390px,calc(100%-2rem))] rounded-2xl border border-[#A34A22] bg-[#451704]/95 p-5 text-white shadow-2xl backdrop-blur-md sm:bottom-20 sm:right-8"
          >
            <button
              type="button"
              aria-label="Close research insight"
              onClick={() => setInsight(null)}
              className="absolute right-3 top-3 rounded-full p-1.5 text-white/80 hover:bg-white/10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#FBBF24]">
              Research Insight · {String(insight + 1).padStart(2, '0')}
            </p>
            <h2 className="mt-2 pr-7 font-display text-lg font-bold leading-snug text-[#FBBF24]">
              Gauchar Land Mapping &amp; Panchayat Protection Framework
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-white/90">
              A practical legal and satellite-survey roadmap to demarcate, re-seed, and safeguard
              village grazing commons across Gujarat.
            </p>
          </aside>
        )}

      </div>

    </section>
  );
};

export const LayoutsPartTwo: React.FC<LayoutsPartTwoProps> = ({
  visibleLayouts,
  onJumpToLayout,
  onOpenPledge,
  onNavigateToSite,
}) => {
  const [activeDimId, setActiveDimId] = useState<string>(WORKING_DIMENSIONS[0].id);
  const [activeStakeholderId, setActiveStakeholderId] = useState<string>(ECOSYSTEM_STAKEHOLDERS[1].id);
  const [selectedEventDay, setSelectedEventDay] = useState<number>(15);
  const [galleryCategory, setGalleryCategory] = useState<string>('All');
  const [openBrief, setOpenBrief] = useState<WorkingDimension['knowledgeBriefs'][number] | null>(
    null
  );
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [activeGauChapter, setActiveGauChapter] = useState<number | null>(null);
  const [activeResearchInsight, setActiveResearchInsight] = useState<number | null>(null);
  const [activeDossierSection, setActiveDossierSection] = useState<string | null>(null);
  const [landscapeScale, setLandscapeScale] = useState(1);
  const [landscapeOffset, setLandscapeOffset] = useState({ x: 0, y: 0 });
  const landscapeDrag = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    offsetX: number;
    offsetY: number;
  } | null>(null);

  useEffect(() => {
    const closeOverlays = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveGauChapter(null);
        setActiveResearchInsight(null);
        setActiveDossierSection(null);
      }
    };
    window.addEventListener('keydown', closeOverlays);
    return () => window.removeEventListener('keydown', closeOverlays);
  }, []);

  const activeDimension =
    WORKING_DIMENSIONS.find((d) => d.id === activeDimId) || WORKING_DIMENSIONS[0];

  const activeStakeholder =
    ECOSYSTEM_STAKEHOLDERS.find((s) => s.id === activeStakeholderId) || ECOSYSTEM_STAKEHOLDERS[0];

  const activeEvent =
    CAMPAIGN_CALENDAR_2026.find((e) => e.day === selectedEventDay) || CAMPAIGN_CALENDAR_2026[2];

  const eventDaysMap = new Map(CAMPAIGN_CALENDAR_2026.map((e) => [e.day, e]));

  const filteredGallery =
    galleryCategory === 'All'
      ? PHOTO_GALLERY_ITEMS
      : PHOTO_GALLERY_ITEMS.filter((item) => item.category === galleryCategory);

  return (
    <>
      {/* SECTION 07: IDEOLOGY LIBRARY — ANCIENT HISTORY TO CURRENT SOLUTION (FINALIZED PAGE 9) */}
      {visibleLayouts.has('layout-7') && (
        <section
          id="layout-7"
          className="bg-[#F5F0E7] border-b border-[#E2D9CB]"
        >
          <TopNavAndRail
            layoutId="layout-7"
            onSelectLayout={onJumpToLayout}
            onOpenPledge={onOpenPledge}
            headerClassName="bg-white"
          />
          <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-8 lg:py-10">
            <div className="grid lg:grid-cols-12 gap-10 items-stretch">
              {/* Left Split Visual Card */}
              <div className="lg:col-span-6 flex flex-col rounded-2xl overflow-hidden border border-[#D6CEBE] bg-white shadow-sm">
                <div className="relative flex-1 min-h-[260px]">
                  <SafeMedia
                    src="/assets/extracted/gaushala_pasture.jpg"
                    alt="Native Gir and Kankrej cattle grazing on lush green village pastureland"
                    fallbackTitle="Model Community Gaushalas"
                    className="w-full h-full object-cover min-h-[260px]"
                  />
                  <div className="absolute bottom-3 left-3 bg-[#1C1917]/85 text-[#FAF7F2] px-3 py-1.5 rounded-md text-xs font-medium">
                    Present Action · Model Community Gaushalas
                  </div>
                </div>

                <div className="border-t border-[#E2D9CB] bg-[#FAF7F2]">
                  <SafeMedia
                    src="/assets/extracted/vedic_village_sketch.jpg"
                    alt="Vedic village gauchar and cattle stewardship illustration"
                    fallbackTitle="Where Ancient Reverence Meets Modern Care"
                    className="w-full h-60 sm:h-68 object-cover"
                  />
                </div>
              </div>

              {/* Right Narrative Card matching Page 9 */}
              <div className="lg:col-span-6 bg-white border border-[#E2D9CB] rounded-2xl p-8 sm:p-10 flex flex-col justify-between shadow-sm">
                <div>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#991B1B] tracking-tight leading-none">
                    SANATAN VALLEY
                  </h2>
                  <p className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#1C1917] mt-4">
                    Gau Raksha: Ancient History to Current Solution
                  </p>

                  {/* Vertical Connector Timeline: Present -> Ancient Wisdom */}
                  <div className="mt-8 relative pl-6 space-y-8">
                    <div
                      aria-hidden="true"
                      className="absolute left-[7px] top-3 bottom-3 w-px bg-[#D6CEBE]"
                    />

                    <div className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-sm border-2 border-[#991B1B] bg-white"
                      />
                      <h3 className="text-base font-bold text-[#991B1B]">Present</h3>
                      <p className="text-sm sm:text-base text-[#44403C] leading-relaxed mt-1.5">
                        Stray cattle distress, shrinking village gauchar land, and chemical farming
                        have broken the historic bond between village prosperity and the Gau.
                      </p>
                    </div>

                    <div className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-sm border-2 border-[#166534] bg-white"
                      />
                      <h3 className="text-base font-bold text-[#166534]">Ancient Wisdom</h3>
                      <p className="text-sm sm:text-base text-[#44403C] leading-relaxed mt-1.5">
                        Vedic villages protected dedicated gauchar pastures, community gaushalas,
                        and cow-based farming—where Gau was wealth, soil health, and living dharma.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigateToSite ? onNavigateToSite('dimensions') : onJumpToLayout('layout-8')
                    }
                    className="px-6 py-3 text-xs font-semibold uppercase tracking-wider bg-[#991B1B] text-white hover:bg-[#7F1D1D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Explore Ideology
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigateToSite ? onNavigateToSite('about') : onJumpToLayout('layout-9')
                    }
                    className="px-6 py-3 text-xs font-semibold uppercase tracking-wider border border-[#991B1B] text-[#991B1B] hover:bg-[#991B1B]/5 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 08: SIX WORKING DIMENSIONS — CONCENTRIC WELFARE TREE (FINALIZED PAGE 10) */}
      {visibleLayouts.has('layout-8') && (
        <section
          id="layout-8"
          className="bg-[#FAF7F2] border-b border-[#E2D9CB]"
        >
          <TopNavAndRail
            layoutId="layout-8"
            onSelectLayout={onJumpToLayout}
            onOpenPledge={onOpenPledge}
          />

          <div className="min-h-[calc(100dvh-4rem)] max-w-[1360px] mx-auto px-4 py-5 sm:px-8 lg:py-6">
            <div className="grid lg:grid-cols-12 gap-5 lg:gap-6 items-center">
              {/* Left 7-col Concentric Radial Diagram (Desktop) + Grid (Mobile) */}
              <div className="lg:col-span-7">
                {/* Desktop Concentric Radial Ring */}
                <div className="hidden md:flex relative h-[540px] lg:h-[620px] items-center justify-center">
                  {/* Concentric Decorative Rings */}
                  <div
                    aria-hidden="true"
                    className="absolute w-[520px] h-[520px] rounded-full border border-[#D6CEBE]/70"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute w-[440px] h-[440px] rounded-full border border-[#D6CEBE]/60"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute w-[360px] h-[360px] rounded-full border border-[#D6CEBE]/50"
                  />

                  {/* Center Tree + 2047 + Shloka */}
                  <div className="relative z-10 flex flex-col items-center text-center max-w-[280px]">
                    <p className="font-mono-tabular text-xl font-bold tracking-[0.2em] text-[#1C1917] mb-1.5">
                      2047
                    </p>
                    <SafeMedia
                      src="/assets/extracted/welfare_tree_gujarat.jpg"
                      alt="Sanatan Welfare Tree rooted in Gujarat"
                      fallbackTitle="Sanatan Welfare Tree"
                      className="w-56 h-56 object-contain rounded-full mix-blend-multiply"
                    />
                    <p className="text-xs font-semibold text-[#9A3412] mt-2.5 leading-snug">
                      परोपकाराय फलन्ति वृक्षाः परोपकाराय वहन्ति नद्यः ।
                      <br />
                      परोपकाराय दुहन्ति गावः परोपकारार्थमिदं शरीरम् ॥
                    </p>
                  </div>

                  {/* 6 Radial Circular Photo Nodes */}
                  {WORKING_DIMENSIONS.map((dim) => {
                    const active = dim.id === activeDimension.id;
                    const posClass = RADIAL_POSITIONS[dim.id] || '';
                    return (
                      <button
                        key={dim.id}
                        type="button"
                        onClick={() => setActiveDimId(dim.id)}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C2410C] ${posClass}`}
                      >
                        <span
                          className={`w-22 h-22 rounded-full p-1 transition-transform duration-200 shadow-md overflow-hidden bg-white ${active
                            ? 'ring-3 ring-[#C2410C] scale-105'
                            : 'border border-[#D6CEBE] group-hover:scale-105'
                            }`}
                        >
                          <SafeMedia
                            src={dim.image}
                            alt={dim.name}
                            fallbackTitle={dim.name}
                            className="w-full h-full rounded-full object-cover"
                          />
                        </span>
                        <span
                          className={`mt-2 px-3 py-0.5 rounded text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-colors ${active
                            ? 'bg-[#EA580C] text-white'
                            : 'bg-[#EFE9DF] text-[#44403C] group-hover:bg-[#E2D9CB]'
                            }`}
                        >
                          {dim.nodeLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Mobile Grid Fallback */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:hidden">
                  {WORKING_DIMENSIONS.map((dim) => {
                    const active = dim.id === activeDimension.id;
                    return (
                      <button
                        key={dim.id}
                        type="button"
                        onClick={() => setActiveDimId(dim.id)}
                        className={`p-3 rounded-xl border text-center flex flex-col items-center gap-2 cursor-pointer ${active
                          ? 'bg-white border-[#C2410C]'
                          : 'bg-[#FAF7F2] border-[#E2D9CB]'
                          }`}
                      >
                        <SafeMedia
                          src={dim.image}
                          alt={dim.name}
                          fallbackTitle={dim.name}
                          className="w-16 h-16 rounded-full object-cover"
                        />
                        <span className="text-xs font-semibold text-[#1C1917]">{dim.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right 5-col Spotlight Card matching Page 10 */}
              <div className="lg:col-span-5 lg:min-h-[600px] bg-white border border-[#E2D9CB] rounded-2xl p-5 sm:p-6 lg:p-7 shadow-sm flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <p className="font-mono-tabular text-xs font-semibold text-[#9A3412]">
                      Domain {activeDimension.number} / 06
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#991B1B] mt-1">
                      {activeDimension.name}
                    </h3>
                  </div>
                  <SafeMedia
                    src={activeDimension.image}
                    alt={activeDimension.name}
                    fallbackTitle={activeDimension.name}
                    className="w-16 h-16 rounded-full object-cover border border-[#D6CEBE] shrink-0"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#991B1B] mb-1.5">
                      <span className="w-2.5 h-2.5 rounded-sm border border-[#991B1B]" aria-hidden="true" />
                      <span>Vision</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
                      {activeDimension.vision}
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#166534] mb-1.5">
                      <span className="w-2.5 h-2.5 rounded-sm border border-[#166534]" aria-hidden="true" />
                      <span>Perspective</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
                      {activeDimension.perspective}
                    </p>
                  </div>
                </div>

                {/* Jay Krushna's Public Leadership Box */}
                <div className="bg-[#EFE9DF] rounded-xl p-4 sm:p-5 flex items-start gap-3.5 mb-5">
                  <SafeMedia
                    src="/assets/extracted/jay_krushna_portrait.jpg"
                    alt="Jay Krushna"
                    fallbackTitle="Jay Krushna"
                    className="w-12 h-12 rounded-full object-cover border border-[#D97706] shrink-0"
                  />
                  <div>
                    <p className="font-display text-base font-bold text-[#991B1B]">
                      Jay Krushna’s Public Leadership
                    </p>
                    <p className="text-xs text-[#44403C] leading-relaxed mt-1">
                      {activeDimension.jayKrushnaRole}
                    </p>
                  </div>
                </div>

                <div className="mt-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-4 border-t border-[#E2D9CB]">
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#57534E]">
                      2047 Deliverables
                    </p>
                    <ul className="space-y-1.5">
                      {activeDimension.keyTargets2047.map((target) => (
                        <li
                          key={target}
                          className="flex items-start gap-2 text-xs text-[#1C1917]"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#166534] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{target}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex shrink-0 flex-col items-center gap-2 sm:items-end">
                    <SafeMedia
                      src="/assets/extracted/gujarat_img.jpg"
                      alt="Map of Gujarat"
                      fallbackTitle="Map of Gujarat"
                      className="h-20 w-28 object-contain mix-blend-multiply sm:h-24 sm:w-32"
                    />
                    <button
                      type="button"
                      className="px-3 py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider bg-[#991B1B] text-white hover:bg-[#7F1D1D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <span>Explore More</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 09: INDIVIDUAL WORKING DIMENSION RESEARCH & KNOWLEDGE CENTER (FINALIZED PAGE 11) */}
      {visibleLayouts.has('layout-9') && (
        <GauSankalpDossier onOpenPledge={onOpenPledge} />
      )}

      {/* SECTION 10: CENTRAL CAMPAIGN — GAU SEVA SANGATHAN MISSION (FINALIZED PAGE 12) */}
      {visibleLayouts.has('layout-10') && (
        <section
          id="layout-10"
          className="bg-[#421806] text-[#FAF7F2] border-b border-[#2D1003]"
        >
          <header className="bg-[#FAF7F2] border-b border-[#E2D9CB]">
            <div className="px-6 sm:px-8 h-16 flex items-center justify-between gap-4">
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-[#9A3412]">
                Initiative #1 · Central Campaign · Convener: Jay Krushna
              </p>
              <button
                type="button"
                onClick={onOpenPledge}
                className="px-3 py-1.5 text-[10px] sm:text-xs font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
              >
                Join the Campaign
              </button>
            </div>
          </header>

          <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 sm:py-14 lg:py-16 space-y-10">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FBBF24] mb-2">
                  Initiative #1
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                  ગૌ સેવા સંગઠન મિશન
                </h2>
              </div>
              <SafeMedia
                src="/assets/extracted/sanatan_valley_full.jpg"
                alt="Sanatan Valley emblem"
                fallbackTitle="Sanatan Valley"
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-contain bg-[#FAF7F2] p-2 shrink-0"
              />
            </div>

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#572108] border border-white/15">
                  <SafeMedia
                    src="/assets/extracted/gau_sankalp_cow_hero.jpg"
                    alt="Indigenous Gir cattle in a golden pasture at sunrise"
                    fallbackTitle="Gau Sankalp"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-7">
                <div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide text-white">
                    Gau Sankalp
                  </h3>
                  <p className="text-sm sm:text-base text-[#E7E5E4] leading-relaxed mt-3">
                    A statewide grassroots initiative mobilizing farmers, gaushalas, veterinarians,
                    and youth volunteers to protect indigenous cattle breeds and transform rural
                    livestock care into sustainable village prosperity.
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FDBA24]">
                    Main Objective
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-[#FDE68A] leading-snug">
                    ગૌનો વિકાસ, સૌની સાથ · ગૌનું ગૌરવ, સૌનો સંકલ્પ
                  </p>
                  <p className="text-sm font-semibold text-white">
                    Development of Gau. Dignity of Gau. Collective Commitment of All.
                  </p>
                  <p className="text-sm text-[#E7E5E4] leading-relaxed">
                    Gau Seva Sangathan is a collective mission dedicated to protecting, nurturing,
                    and restoring the dignity of Gau Mata while strengthening the relationship
                    between people, nature, and traditional Indian values.
                  </p>
                </div>

                <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FBBF24]">
                      A Greenprint for the Future
                    </p>
                    <p className="text-xs sm:text-sm text-[#FAF7F2]/90 mt-1">
                      42 Partner Gaushalas · GOBARdhan Bio-Energy · GIS Gauchar Protection
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={onOpenPledge}
                      className="px-4 py-2.5 text-xs font-semibold bg-[#FBBF24] text-[#1C1917] hover:bg-[#FDE68A] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Take the Gau Sankalp Pledge
                    </button>
                    {onNavigateToSite && (
                      <button
                        type="button"
                        onClick={() => onNavigateToSite('initiatives')}
                        className="px-4 py-2.5 text-xs font-semibold border border-[#FDBA74]/50 text-[#FDE68A] hover:bg-white/10 rounded-md transition-colors whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <span>All Initiatives</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Eight Eco-System Stakeholder Groups */}
            <div className="pt-10 border-t border-white/15">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    Eight Eco-System Stakeholder Groups
                  </h3>
                  <p className="text-sm text-white/75 mt-1">
                    Click any stakeholder group to see how Jay Krushna’s campaign coordinates action
                    with them.
                  </p>
                </div>
                <span className="text-xs font-medium text-[#FDBA74]">
                  Active Group: {activeStakeholder.number} · {activeStakeholder.name}
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                {ECOSYSTEM_STAKEHOLDERS.map((stk) => {
                  const active = stk.id === activeStakeholder.id;
                  return (
                    <button
                      key={stk.id}
                      type="button"
                      onClick={() => setActiveStakeholderId(stk.id)}
                      className={`p-4 rounded-xl text-left border transition-colors cursor-pointer ${active
                        ? 'bg-[#F59E0B] text-[#1C1917] border-[#FBBF24] font-semibold'
                        : 'bg-black/25 text-white border-white/15 hover:bg-white/10'
                        }`}
                    >
                      <span
                        className={`font-mono-tabular text-xs block mb-1 ${active ? 'text-[#421806]' : 'text-[#FDBA74]'
                          }`}
                      >
                        {stk.number})
                      </span>
                      <span className="text-sm leading-snug block">{stk.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#FAF7F2] text-[#1C1917] rounded-2xl p-6 sm:p-7 grid md:grid-cols-3 gap-6 items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                    Ecosystem Role
                  </p>
                  <h4 className="font-display text-xl font-bold mt-1">{activeStakeholder.name}</h4>
                  <p className="text-sm text-[#44403C] mt-2 leading-relaxed">
                    {activeStakeholder.roleInEcosystem}
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <SafeMedia
                    src="/assets/extracted/jay_krushna_portrait.jpg"
                    alt="Jay Krushna"
                    fallbackTitle="JK"
                    className="w-11 h-11 rounded-full object-cover border border-[#D97706] shrink-0 mt-0.5"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                      Jay Krushna’s Joint Coordination
                    </p>
                    <p className="text-sm text-[#1C1917] mt-1.5 leading-relaxed">
                      {activeStakeholder.jayKrushnaEngagement}
                    </p>
                  </div>
                </div>
                <div className="bg-[#EFE9DF] rounded-xl p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                    Shared Deliverable
                  </p>
                  <p className="font-display text-base font-bold text-[#1C1917] mt-1.5">
                    {activeStakeholder.deliverable}
                  </p>
                </div>
              </div>
            </div>

            {/* Gau Shala Sankalp Sabha 2026 Events Calendar */}
            <div className="pt-10 border-t border-white/15">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    Gau Shala Sankalp Sabha · 2026 Events Calendar
                  </h3>
                  <p className="text-sm text-white/75 mt-1">
                    Select highlighted dates in March 2026 to inspect Jay Krushna’s district outreach
                    schedule.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs text-[#FDE68A]">
                  <CalendarIcon className="w-4 h-4" aria-hidden="true" />
                  March 2026 · Public Outreach Schedule
                </span>
              </div>

              <div className="grid lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-7 bg-black/30 border border-white/15 rounded-2xl p-5 sm:p-6">
                  <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-[#FDBA74] pb-3">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                      <div key={d}>{d}</div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-2">
                    {Array.from({ length: 6 }).map((_, idx) => (
                      <div key={`blank-${idx}`} className="h-12 sm:h-14 rounded-lg bg-white/5 opacity-30" />
                    ))}
                    {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
                      const eventOnDay = eventDaysMap.get(day);
                      const isSelected = selectedEventDay === day;
                      return (
                        <button
                          key={day}
                          type="button"
                          disabled={!eventOnDay}
                          onClick={() => eventOnDay && setSelectedEventDay(day)}
                          className={`h-12 sm:h-14 rounded-lg flex flex-col items-center justify-center text-xs font-mono-tabular transition-colors ${eventOnDay
                            ? isSelected
                              ? 'bg-[#FBBF24] text-[#1C1917] font-bold cursor-pointer'
                              : 'bg-[#9A3412] text-white hover:bg-[#C2410C] cursor-pointer border border-[#FDBA74]/50'
                            : 'bg-white/10 text-white/55 cursor-default'
                            }`}
                        >
                          <span>{String(day).padStart(2, '0')}</span>
                          {eventOnDay && (
                            <span
                              className={`text-xs uppercase tracking-tight mt-0.5 ${isSelected ? 'text-[#421806]' : 'text-[#FDE68A]'
                                }`}
                            >
                              Sabha
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#FAF7F2] text-[#1C1917] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#9A3412] mb-2">
                      <span>{activeEvent.dateLabel}</span>
                      <span>{activeEvent.dimension}</span>
                    </div>
                    <h4 className="font-display text-2xl font-bold text-[#1C1917]">
                      {activeEvent.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#57534E] mt-3">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C2410C]" aria-hidden="true" />
                        {activeEvent.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#C2410C]" aria-hidden="true" />
                        {activeEvent.attendance}
                      </span>
                    </div>
                    <p className="text-sm text-[#44403C] leading-relaxed mt-4">
                      {activeEvent.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E2D9CB] flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#57534E]">
                      Host: Jay Krushna Public Office
                    </span>
                    <button
                      type="button"
                      onClick={onOpenPledge}
                      className="px-4 py-2 text-xs font-semibold bg-[#1C1917] text-[#FAF7F2] hover:bg-[#9A3412] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      RSVP / Join Sabha
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Photo Bank & Public Outreach Gallery (All real photos, zero blank squares) */}
            <div className="pt-10 border-t border-white/15">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    Photo Bank &amp; Public Outreach Gallery
                  </h3>
                  <p className="text-sm text-white/75 mt-1">
                    Field visits, Gau Seva drives, heritage conservation, and Jay Krushna’s public
                    engagements.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 bg-black/25 p-1 rounded-lg border border-white/15">
                  {(
                    ['All', 'Public Outreach', 'Gau Seva', 'Heritage & Culture', 'Youth & Policy'] as const
                  ).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setGalleryCategory(cat)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${galleryCategory === cat
                        ? 'bg-[#FBBF24] text-[#1C1917] font-semibold'
                        : 'text-white/80 hover:text-white'
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredGallery.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="group text-left bg-[#572108] border border-white/15 hover:border-[#FBBF24] rounded-xl overflow-hidden transition-colors cursor-pointer flex flex-col"
                  >
                    <div className="relative h-56 w-full overflow-hidden bg-black/30">
                      <SafeMedia
                        src={item.image}
                        alt={item.title}
                        fallbackTitle={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-3 right-3 p-2 rounded-md bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-medium text-[#FDBA74]">
                          {item.category} · {item.date}
                        </p>
                        <h4 className="font-display text-lg font-bold text-white mt-1">
                          {item.title}
                        </h4>
                        <p className="text-xs text-white/75 mt-1.5 line-clamp-2">{item.caption}</p>
                      </div>
                      <p className="text-xs text-[#FDE68A] mt-3 inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" aria-hidden="true" />
                        {item.location}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 11 (REDESIGNED NATIONAL FINALE): NATIONAL MOVEMENT OF SANATAN VALLEY */}
      {visibleLayouts.has('layout-11') && (
        <section
          id="layout-11"
          className="relative min-h-screen bg-[#FEFDFC] text-[#1C1917] overflow-hidden"
        >
          <TopNavAndRail
            layoutId="layout-11"
            onSelectLayout={onJumpToLayout}
            onOpenPledge={onOpenPledge}
          />

          <img
            src="/assets/extracted/india_map.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-1/2 z-0 hidden h-[90%] w-[min(48vw,620px)] -translate-y-1/2 object-contain opacity-20 mix-blend-multiply lg:block"
          />

          <div className="relative z-10 max-w-[1360px] mx-auto px-4 py-5 sm:px-8 lg:py-6">

            <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* Left Stage: National Call + 4 National Movement Pillars */}
              <div className="lg:col-span-7 flex flex-col items-center justify-center text-center">
                <h2
                  className="max-w-3xl text-center font-display font-bold uppercase text-[#991B1B] tracking-tight leading-[1.06]"
                  style={{ fontSize: 'clamp(2.1rem, 4vw, 3.5rem)', textWrap: 'balance' }}
                >
                  <span className="block">National Movement</span>
                  <span className="block">of Sanatan Valley</span>
                </h2>
                <div className="w-full max-w-[620px] mt-7 text-left">
                  <p className="font-display italic text-2xl sm:text-3xl text-[#1C1917]">
                    “A Strong, Self-Reliant &amp; Culturally Rooted India”
                  </p>
                  <p className="text-sm sm:text-base text-[#44403C] leading-relaxed mt-4">
                    Guided by the national vision of{' '}
                    <strong className="text-[#1C1917]">Rashtra Pratham</strong> and{' '}
                    <strong className="text-[#1C1917]">
                      Sabka Saath, Sabka Vikas, Sabka Vishwas, Sabka Prayas
                    </strong>
                    , Jay Krushna carries Gujarat’s proven grassroots seva and Sanatan cultural
                    stewardship onto the national Viksit Bharat 2047 horizon.
                  </p>
                </div>
              </div>

              {/* Right Stage: Leadership Alignment Showcase + Jay Krushna Bridge CTA */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-[#F3EDE3] border border-[#E2D9CB] rounded-2xl overflow-hidden shadow-sm">
                <div className="p-4 sm:p-5 pb-0 flex flex-col items-center text-center">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9A3412] mb-1">
                    State &amp; National Leadership Alignment
                  </p>
                  <p className="text-[11px] text-[#57534E] mb-3">
                    Hon. CM Shri Bhupendrabhai Patel · Hon. PM Shri Narendra Modi
                  </p>
                  <SafeMedia
                    src="/assets/extracted/leaders_modi_patel.jpg"
                    alt="Shri Bhupendrabhai Patel and Shri Narendra Modi"
                    fallbackTitle="National & State Leadership"
                    className="w-full max-w-[440px] h-[220px] sm:h-[250px] object-contain mix-blend-multiply"
                  />
                </div>

                {/* Jay Krushna Citizen Pledge Bridge Card */}
                <div className="bg-[#1C1917] text-[#FAF7F2] p-4 sm:p-5 space-y-3">
                  <div className="flex items-center gap-3.5">
                    <SafeMedia
                      src="/assets/extracted/jay_krushna_portrait.jpg"
                      alt="Jay Krushna"
                      fallbackTitle="Jay Krushna"
                      className="w-14 h-14 rounded-full object-cover border-2 border-[#FBBF24] shrink-0"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#FDBA74]">
                        Be Part of the National Resolve
                      </p>
                      <h3 className="font-display text-lg font-bold text-white">
                        Stand With Jay Krushna
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs text-[#D6CEBE] leading-relaxed">
                    Whether through Gau Seva, Prakritik Krishi, rural education, or youth
                    volunteering—every citizen’s Sankalp moves India closer to Viksit Bharat @ 2047.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenPledge}
                    className="w-full px-4 py-2.5 text-xs font-semibold bg-[#C2410C] text-white hover:bg-[#EA580C] rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <span>Join the National Movement</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* KNOWLEDGE BRIEF READER MODAL */}
      {openBrief && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-modal-title"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-[#FAF7F2] text-[#1C1917] max-w-2xl w-full rounded-2xl border border-[#D6CEBE] shadow-2xl overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E2D9CB] flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#9A3412]">
                  {openBrief.category} · {openBrief.date} · {openBrief.readTime}
                </p>
                <h3 id="brief-modal-title" className="font-display text-2xl font-bold mt-1">
                  {openBrief.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close brief"
                onClick={() => setOpenBrief(null)}
                className="p-2 rounded-md text-[#57534E] hover:text-[#1C1917] hover:bg-[#EFE9DF] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
              <p className="text-base text-[#44403C] leading-relaxed">{openBrief.summary}</p>
              <div className="bg-white border border-[#E2D9CB] rounded-xl p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412] mb-3">
                  Key Action Highlights
                </p>
                <ul className="space-y-2.5">
                  {openBrief.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-[#1C1917]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-[#78716C]">
                Published by the Sanatan Valley Research &amp; Public Policy Desk · Office of Jay
                Krushna, Gujarat.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* GALLERY LIGHTBOX MODAL */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-[#1C1917] text-[#FAF7F2] max-w-3xl w-full rounded-2xl overflow-hidden border border-white/15">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <p className="text-xs text-[#FDBA74]">
                {lightboxItem.category} · {lightboxItem.date} · {lightboxItem.location}
              </p>
              <button
                type="button"
                aria-label="Close photo preview"
                onClick={() => setLightboxItem(null)}
                className="p-1.5 rounded-md text-white/75 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[65vh]">
              <SafeMedia
                src={lightboxItem.image}
                alt={lightboxItem.title}
                fallbackTitle={lightboxItem.title}
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>
            <div className="p-5">
              <h4 id="lightbox-title" className="font-display text-xl font-bold text-white">
                {lightboxItem.title}
              </h4>
              <p className="text-sm text-white/80 mt-1">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
