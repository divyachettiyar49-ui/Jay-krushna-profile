import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, MapPin, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  REGIONAL_PILLARS,
  STATE_MACRO_METRICS,
  PUBLIC_VISIBILITY_STATS,
  BUSINESS_MILESTONES,
  SEVA_POLITICAL_MILESTONES,
  IDEOLOGY_TABS,
  type TimelineMilestone,
} from '../data/politicalDossier';
import type { SitePageId } from '../data/sanatanValleyData';
import { TopNavAndRail } from './TopNavAndRail';

interface LayoutsPartOneProps {
  visibleLayouts: Set<string>;
  onJumpToLayout: (id: string) => void;
  onOpenPledge: () => void;
  onNavigateToSite?: (page: SitePageId, dimensionId?: string) => void;
  onIntroGateChange?: (active: boolean) => void;
}

const SafeImage: React.FC<{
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
          <p className="font-display text-lg font-semibold text-[#1C1917]">{fallbackTitle}</p>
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

const PERSONA_QUOTES = [
  {
    quote: '“Seva pehle, rajneeti baad mein.”',
    detail:
      'Public service precedes politics—every village request is treated as a personal duty.',
  },
  {
    quote: '“Every Village, Every Voice.”',
    detail:
      'Direct Gram Sabha accountability ensuring last-mile citizens shape district priorities.',
  },
  {
    quote: '“Roots in Sanatan, eyes on tomorrow.”',
    detail:
      'Blending ancient dharmic stewardship with clean energy, digital schooling, and modern logistics.',
  },
  {
    quote: '“Business built trust, seva built purpose.”',
    detail:
      'Decades of enterprise discipline applied to transparent gaushala, water, and youth governance.',
  },
] as const;

const BusinessExperienceTimeline: React.FC<{
  onJumpToLayout: (id: string) => void;
  onOpenPledge: () => void;
}> = ({ onJumpToLayout, onOpenPledge }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMilestone = BUSINESS_MILESTONES[activeIndex];

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + BUSINESS_MILESTONES.length) % BUSINESS_MILESTONES.length);
  };
  const showNext = () => {
    setActiveIndex((index) => (index + 1) % BUSINESS_MILESTONES.length);
  };

  return (
    <section
      id="layout-4"
      className="relative min-h-screen overflow-hidden bg-[#F2EFE8] border-b border-[#D6D0C5] text-[#1C1917]"
    >
      <TopNavAndRail
        layoutId="layout-4"
        onSelectLayout={onJumpToLayout}
        onOpenPledge={onOpenPledge}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: 'radial-gradient(#D6D0C5 1px, transparent 1px)',
          backgroundSize: '14px 14px',
          maskImage: 'linear-gradient(90deg, transparent, black 12%, black 70%, transparent)',
        }}
      />
      <div className="relative max-w-[1480px] min-h-[calc(100dvh-4rem)] mx-auto px-6 sm:px-10 lg:px-16 pt-6 sm:pt-8 lg:pt-10 pb-12 sm:pb-14 lg:pb-16 flex flex-col justify-center">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-12 items-center">
          <div className="relative flex min-h-[290px] sm:min-h-[380px] lg:min-h-[540px] items-center justify-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 900 600"
              className="h-full w-full overflow-visible select-none drop-shadow-[0_8px_24px_rgba(68,64,60,0.16)]"
            >
              <defs>
                <clipPath id="business-year-clip">
                  <text
                    x="450"
                    y="515"
                    textAnchor="middle"
                    fontFamily="Arial, Helvetica, sans-serif"
                    fontSize="580"
                    fontWeight="700"
                    letterSpacing="-32"
                  >
                    25
                  </text>
                </clipPath>
              </defs>
              <g clipPath="url(#business-year-clip)">
                <image href="/assets/extracted/node_youth.jpg" x="0" y="0" width="300" height="300" preserveAspectRatio="xMidYMid slice" />
                <image href="/assets/extracted/node_mandir.jpg" x="300" y="0" width="300" height="300" preserveAspectRatio="xMidYMid slice" />
                <image href="/assets/extracted/node_health.jpg" x="600" y="0" width="300" height="300" preserveAspectRatio="xMidYMid slice" />
                <image href="/assets/extracted/node_gau.jpg" x="0" y="300" width="300" height="300" preserveAspectRatio="xMidYMid slice" />
                <image href="/assets/extracted/node_farming.jpg" x="300" y="300" width="300" height="300" preserveAspectRatio="xMidYMid slice" />
                <image href="/assets/extracted/node_edu.jpg" x="600" y="300" width="300" height="300" preserveAspectRatio="xMidYMid slice" />
              </g>
              <text
                x="450"
                y="515"
                textAnchor="middle"
                fontFamily="Arial, Helvetica, sans-serif"
                fontSize="580"
                fontWeight="700"
                letterSpacing="-32"
                fill="none"
                stroke="#FAF7F2"
                strokeWidth="14"
                strokeLinejoin="round"
              >
                25
              </text>
            </svg>
          </div>

          <div className="relative lg:px-2">
            <div className="bg-white/95 border border-white rounded-[1.75rem] p-5 sm:p-8 lg:p-10 shadow-[0_18px_60px_rgba(68,64,60,0.12)]">
              <SafeImage
                src="/assets/extracted/jay_early_thumb.jpg"
                alt="Jay Krushna at an early community event"
                fallbackTitle="Business Experience"
                className="w-full h-48 sm:h-64 object-cover rounded-sm"
              />
              <p className="font-display text-4xl sm:text-5xl font-normal text-[#991B1B] mt-4">
                {activeMilestone.year}
              </p>
              <p className="text-xs font-medium text-[#78716C] mt-1">
                {activeMilestone.subtitle}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-[#1C1917] mt-1">
                {activeMilestone.title}
              </h2>
              <p className="text-sm text-[#44403C] leading-relaxed mt-3">
                {activeMilestone.description}
              </p>
              <p className="text-xs font-semibold text-[#9A3412] leading-relaxed mt-3">
                Outcome · {activeMilestone.impact}
              </p>

              <div className="mt-5 pt-4 border-t border-[#E7E1D8] flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5" aria-label="Select a business milestone">
                  {BUSINESS_MILESTONES.map((milestone, index) => (
                    <button
                      key={milestone.id}
                      type="button"
                      aria-label={`Show ${milestone.year}: ${milestone.title}`}
                      aria-pressed={index === activeIndex}
                      onClick={() => setActiveIndex(index)}
                      className={`px-2 py-1 rounded text-[10px] font-mono-tabular font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#991B1B] ${
                        index === activeIndex
                          ? 'bg-[#991B1B] text-white'
                          : 'bg-[#F2EFE8] text-[#57534E] hover:bg-[#E7E1D8]'
                      }`}
                    >
                      {milestone.year}
                    </button>
                  ))}
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    aria-label="Previous business milestone"
                    onClick={showPrevious}
                    className="w-9 h-9 rounded-full border border-[#D6CEBE] text-[#991B1B] hover:bg-[#991B1B] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next business milestone"
                    onClick={showNext}
                    className="w-9 h-9 rounded-full border border-[#D6CEBE] text-[#991B1B] hover:bg-[#991B1B] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SEVA_FEATURE_IMAGE = '/assets/extracted/jay_early_thumb.jpg';

const SevaExperienceGallery: React.FC<{
  onJumpToLayout: (id: string) => void;
  onOpenPledge: () => void;
}> = ({ onJumpToLayout, onOpenPledge }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMilestone = SEVA_POLITICAL_MILESTONES[activeIndex];

  return (
    <section
      id="layout-5"
      className="relative min-h-screen overflow-hidden bg-[#F7F3EA] border-b border-[#D6CEBE] text-[#1C1917]"
    >
      <TopNavAndRail
        layoutId="layout-5"
        onSelectLayout={onJumpToLayout}
        onOpenPledge={onOpenPledge}
      />

      <div className="relative max-w-[1480px] min-h-[calc(100dvh-4rem)] mx-auto px-6 sm:px-10 lg:px-16 py-10 lg:py-14 flex flex-col justify-center">
        <div className="grid lg:grid-cols-[0.36fr_0.64fr] gap-8 lg:gap-10 items-center">
          <div className="lg:pl-2">
            <p className="font-display text-5xl sm:text-6xl font-normal text-[#991B1B]">
              {activeMilestone.year}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-[#1C1917] mt-1">
              {activeMilestone.title}
            </h2>
            <p className="text-sm font-medium text-[#78716C] mt-2">
              {activeMilestone.subtitle}
            </p>
            <p className="text-sm text-[#44403C] leading-relaxed mt-4">
              {activeMilestone.description}
            </p>
            <p className="text-xs font-semibold text-[#9A3412] leading-relaxed mt-4">
              Outcome · {activeMilestone.impact}
            </p>
          </div>

          <div className="relative">
            <SafeImage
              src={SEVA_FEATURE_IMAGE}
              alt="Grassroots community seva activity"
              fallbackTitle="Grassroots Seva"
              className="w-full h-[260px] sm:h-[340px] lg:h-[350px] rounded-[2rem] object-cover"
            />
          </div>
        </div>

        <div
          className="mt-6 lg:mt-8 grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-7 gap-3 sm:gap-4"
          aria-label="Seva and political experience milestones"
        >
          {SEVA_POLITICAL_MILESTONES.map((milestone, index) => (
            <button
              key={milestone.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-pressed={index === activeIndex}
              className={`flex flex-col overflow-hidden rounded-xl border text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#991B1B] ${
                index === activeIndex
                  ? 'border-[#991B1B] ring-2 ring-[#991B1B]/20 shadow-md'
                  : 'border-[#E2D9CB] hover:border-[#B9AFA0] hover:shadow-sm'
              }`}
            >
              <span className="block flex-1 bg-white px-3 py-3">
                <span className="block font-mono-tabular text-sm font-bold text-[#991B1B]">
                  {milestone.year}
                </span>
                <span className="mt-1 block text-xs font-semibold leading-snug text-[#1C1917]">
                  {milestone.title}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

interface InteractiveCurveTimelineProps {
  id: string;
  kicker: string;
  heading: string;
  accentWord?: string;
  subRange?: string;
  milestones: TimelineMilestone[];
  theme: 'business' | 'seva';
}

const InteractiveCurveTimeline: React.FC<InteractiveCurveTimelineProps> = ({
  id,
  kicker,
  heading,
  accentWord,
  subRange,
  milestones,
  theme,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMilestone = milestones[activeIndex] || milestones[0];

  const isBusiness = theme === 'business';

  // Generate smooth SVG path points matching our milestone coordinates
  const svgPoints = milestones.map((m) => ({
    x: m.xPercent * 10,
    y: m.yPercent * 4.2,
  }));

  const pathData = svgPoints.reduce((acc, pt, idx) => {
    if (idx === 0) return `M ${pt.x} ${pt.y}`;
    const prev = svgPoints[idx - 1];
    const cx = (prev.x + pt.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
  }, '');

  return (
    <section
      id={id}
      className={`relative border-b overflow-hidden py-16 lg:py-24 ${isBusiness
        ? 'bg-gradient-to-br from-[#ECEAE6] via-[#E3E0DB] to-[#D6D2CB] border-[#C9C3B8] text-[#1C1917]'
        : 'bg-gradient-to-br from-[#EFE3CC] via-[#E5D3B3] to-[#D8C19A] border-[#C8B088] text-[#1C1917]'
        }`}
    >
      {/* Subtle Domain Backdrop Motif (SVG Vector Scene, no double-baked dots) */}
      {isBusiness ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 500"
          className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#44403C" strokeWidth="1.5" fill="none">
            <line x1="80" y1="0" x2="80" y2="500" />
            <line x1="260" y1="0" x2="260" y2="500" />
            <line x1="480" y1="0" x2="480" y2="500" />
            <line x1="720" y1="0" x2="720" y2="500" />
            <line x1="940" y1="0" x2="940" y2="500" />
            <line x1="1120" y1="0" x2="1120" y2="500" />
            <rect x="340" y="290" width="520" height="16" rx="4" fill="#78716C" fillOpacity="0.25" />
            <path d="M0 360 L1200 360" />
          </g>
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 500"
          className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="880" cy="110" r="65" fill="#F59E0B" fillOpacity="0.35" />
          <path
            d="M0 370 Q 300 300 620 355 T 1200 325 L 1200 500 L 0 500 Z"
            fill="#92400E"
            fillOpacity="0.14"
          />
          <path
            d="M0 410 Q 350 360 720 400 T 1200 385 L 1200 500 L 0 500 Z"
            fill="#78350F"
            fillOpacity="0.12"
          />
        </svg>
      )}

      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Top Title + Range */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A3412] mb-2">
              {kicker}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1917] tracking-tight leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              {heading}{' '}
              {accentWord && <span className="text-[#991B1B]">{accentWord}</span>}
            </h2>
            {subRange && (
              <p className="font-mono-tabular text-xl sm:text-2xl font-semibold text-[#991B1B] mt-2">
                {subRange}
              </p>
            )}
          </div>

          <p className="text-xs sm:text-sm text-[#44403C] max-w-sm">
            Select any year node along the curve to inspect Jay Krushna’s verified milestones.
          </p>
        </div>

        {/* Desktop Interactive Winding Curve Stage */}
        <div className="hidden md:block relative h-[430px] mb-4">
          <svg
            viewBox="0 0 1000 420"
            className="w-full h-full overflow-visible"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={pathData}
              fill="none"
              stroke="#57534E"
              strokeWidth="2"
              strokeDasharray="4 6"
            />
          </svg>

          {milestones.map((m, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                style={{
                  left: `${m.xPercent}%`,
                  top: `${m.yPercent}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#991B1B] flex flex-col items-center"
              >
                <span
                  className={`w-14 h-14 lg:w-16 lg:h-16 rounded-full flex items-center justify-center border-2 transition-transform duration-200 shadow-sm overflow-hidden ${isActive
                    ? 'bg-[#991B1B] border-[#991B1B] text-white scale-110 ring-4 ring-[#991B1B]/20'
                    : 'bg-white border-[#991B1B] text-[#1C1917] group-hover:scale-105'
                    }`}
                >
                  {idx === 0 ? (
                    <SafeImage
                      src="/assets/extracted/jay_early_thumb.jpg"
                      alt={m.year}
                      fallbackTitle={m.year}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="font-mono-tabular text-xs font-bold">{m.year}</span>
                  )}
                </span>
                <span
                  className={`mt-1.5 px-2 py-0.5 rounded text-xs font-mono-tabular font-semibold whitespace-nowrap ${isActive
                    ? 'bg-[#1C1917] text-white'
                    : 'bg-white/90 text-[#44403C]'
                    }`}
                >
                  {m.year}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile / Tablet Compact Year Stepper */}
        <div className="flex md:hidden items-center gap-2 overflow-x-auto pb-3 mb-4">
          {milestones.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`px-3 py-2 rounded-lg text-xs font-mono-tabular font-semibold whitespace-nowrap shrink-0 cursor-pointer border ${idx === activeIndex
                ? 'bg-[#991B1B] text-white border-[#991B1B]'
                : 'bg-white/90 text-[#1C1917] border-[#D6CEBE]'
                }`}
            >
              {m.year}
            </button>
          ))}
        </div>

        {/* Bottom-Right Spotlight Detail Panel (Matching PDF Pages 4 & 5) */}
        <div className="flex justify-end">
          <div className="w-full lg:max-w-xl bg-white/90 backdrop-blur-sm border border-[#D6CEBE] rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row gap-5 items-start sm:items-center shadow-sm">
            {/* Step Controls */}
            <div className="flex sm:flex-col items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Previous milestone"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + milestones.length) % milestones.length)
                }
                className="w-8 h-8 rounded-full border border-[#991B1B]/60 text-[#991B1B] hover:bg-[#991B1B] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-mono-tabular text-xs font-semibold text-[#57534E]">
                {activeIndex + 1}/{milestones.length}
              </span>
              <button
                type="button"
                aria-label="Next milestone"
                onClick={() => setActiveIndex((prev) => (prev + 1) % milestones.length)}
                className="w-8 h-8 rounded-full border border-[#991B1B]/60 text-[#991B1B] hover:bg-[#991B1B] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Active Year Narrative */}
            <div className="flex-1 sm:pl-5 sm:border-l sm:border-[#991B1B]/30">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-3xl sm:text-4xl font-bold text-[#991B1B] font-mono-tabular">
                  {activeMilestone.year}
                </span>
                <span className="text-xs font-medium text-[#78716C]">
                  {activeMilestone.subtitle}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#1C1917] mt-1">
                {activeMilestone.title}
              </h3>
              <p className="text-sm text-[#44403C] leading-relaxed mt-2">
                {activeMilestone.description}
              </p>
              <p className="text-xs font-semibold text-[#9A3412] mt-3">
                Outcome · {activeMilestone.impact}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const LayoutsPartOne: React.FC<LayoutsPartOneProps> = ({
  visibleLayouts,
  onJumpToLayout,
  onOpenPledge,
  onNavigateToSite,
  onIntroGateChange,
}) => {
  const [selectedPillarId, setSelectedPillarId] = useState<string>(REGIONAL_PILLARS[0].id);
  const [activeIdeologyTab, setActiveIdeologyTab] = useState<'about' | 'ideology' | 'philosophy'>(
    'about'
  );
  const [introVisible, setIntroVisible] = useState(false);
  const [introFading, setIntroFading] = useState(false);
  const ideologySectionRef = useRef<HTMLElement | null>(null);
  const introStartedRef = useRef(false);

  const activePillar =
    REGIONAL_PILLARS.find((p) => p.id === selectedPillarId) || REGIONAL_PILLARS[0];

  useEffect(() => {
    const section = ideologySectionRef.current;
    const scroller = section?.closest('.profile-section-list');
    if (!section || !scroller) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          !entry?.isIntersecting ||
          entry.intersectionRatio < 0.8 ||
          introStartedRef.current
        ) {
          return;
        }

        introStartedRef.current = true;
        setIntroFading(false);
        setIntroVisible(true);
        onIntroGateChange?.(true);
      },
      { root: scroller, threshold: 0.8 }
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, [onIntroGateChange]);

  useEffect(() => {
    return () => onIntroGateChange?.(false);
  }, [onIntroGateChange]);

  useEffect(() => {
    if (!introVisible) return;

    const fadeTimer = window.setTimeout(() => setIntroFading(true), 5000);
    const releaseTimer = window.setTimeout(() => {
      setIntroVisible(false);
      onIntroGateChange?.(false);
    }, 5700);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(releaseTimer);
    };
  }, [introVisible, onIntroGateChange]);

  return (
    <>
      {/* SECTION 01: VISIONARY INSPIRATION (FINALIZED PAGE 1) */}
      {visibleLayouts.has('layout-1') && (
        <section
          id="layout-1"
          className="relative min-h-screen bg-[#F7F3EA] border-b border-[#E2D9CB] overflow-hidden"
        >
          <TopNavAndRail
            layoutId="layout-1"
            onSelectLayout={onJumpToLayout}
            onOpenPledge={onOpenPledge}
          />

          {/* Subtle Dotted India Map Backdrop SVG matching Page 1 */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 460"
            className="hidden lg:block absolute left-[4%] top-3 w-[560px] h-[650px] opacity-20 pointer-events-none"
          >
            <defs>
              <pattern id="india-dots" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="4" cy="4" r="2.2" fill="#D97706" />
              </pattern>
            </defs>
            <path
              d="M175 18 L215 36 L245 78 L280 120 L352 138 L372 178 L335 208 L292 204 L268 248 L228 310 L195 398 L175 438 L155 392 L128 308 L92 246 L35 215 L25 182 L75 148 L112 96 L145 48 Z"
              fill="url(#india-dots)"
            />
          </svg>

          <div className="relative max-w-[1440px] mx-auto px-4 py-10 sm:px-8 lg:py-16 lg:pl-52">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Narrative Column */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 mb-8">
                    <SafeImage
                      src="/assets/extracted/bjp_lotus.png"
                      alt="Bharatiya Janata Party lotus crest"
                      fallbackTitle="BJP Crest"
                      className="w-16 h-16 object-contain rounded-full bg-white p-1.5 border border-[#E2D9CB] shadow-sm"
                    />
                    <div>
                      <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#1C1917] uppercase">
                        BJP · Party · Visionary Inspiration
                      </p>
                      <p className="text-sm text-[#57534E]">
                        Shri Narendra Modi — Hon. Prime Minister of India
                      </p>
                    </div>
                  </div>

                  <blockquote className="mb-6">
                    <Quote className="w-8 h-8 text-[#D97706] mb-3" aria-hidden="true" />
                    <h1
                      className="font-display font-bold text-[#1C1917] leading-[1.08] tracking-tight max-w-2xl"
                      style={{ fontSize: 'clamp(2rem, 3.7vw, 3.25rem)', textWrap: 'balance' }}
                    >
                      A Strong, Self-Reliant &amp; Culturally Rooted India
                    </h1>
                  </blockquote>

                  <p className="text-base sm:text-lg text-[#44403C] leading-relaxed max-w-xl mb-4">
                    Guided by the national vision of{' '}
                    <strong className="font-semibold text-[#1C1917]">Rashtra Pratham</strong> and{' '}
                    <strong className="font-semibold text-[#1C1917]">
                      Sabka Saath, Sabka Vikas, Sabka Vishwas, Sabka Prayas
                    </strong>
                    , Jay Krushna translates national resolve into accountable, district-level
                    public service across Gujarat.
                  </p>

                  <div className="flex justify-end max-w-xl mb-6">
                    <Quote className="w-7 h-7 text-[#D97706] rotate-180" aria-hidden="true" />
                  </div>
                </div>
                {/* Candidate Publicity Card */}
                <div className="max-w-[560px] bg-white border border-[#E2D9CB] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-sm">
                  <div className="flex items-center gap-4">
                    <SafeImage
                      src="/assets/extracted/jay_krushna_portrait.jpg"
                      alt="Jay Krushna, Public Servant in Gujarat"
                      fallbackTitle="Jay Krushna"
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-[#D97706] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-[#9A3412] sm:whitespace-nowrap">
                        Public Leadership Mandate · Gujarat
                      </p>
                      <p className="font-display text-xl font-bold text-[#1C1917] mt-0.5">
                        Jay Krushna — Carrying the Torch of Seva
                      </p>
                      <p className="text-[11px] leading-snug text-[#57534E] mt-1">
                        Bridging grassroots seva, enterprise trust, and Viksit Bharat 2047 action
                        across 34 districts.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToLayout('layout-3')}
                    className="px-3 py-1.5 text-[10px] sm:text-xs font-semibold bg-[#1C1917] text-[#FAF7F2] hover:bg-[#9A3412] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-2"
                  >
                    <span>Meet Jay Krushna</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Inspiration Artwork Card */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-[#F0EAE0] border border-[#E2D9CB] rounded-2xl overflow-hidden">
                <div className="relative flex-1 min-h-[320px] lg:min-h-[420px] flex items-end justify-center pt-6 px-6">
                  <SafeImage
                    src="/assets/extracted/inspiration_modi.jpg"
                    alt="Shri Narendra Modi — Visionary Inspiration"
                    fallbackTitle="Shri Narendra Modi"
                    className="w-full max-w-[440px] h-auto object-contain mix-blend-multiply"
                  />
                </div>
                <div className="px-6 py-4 bg-[#EAE2D4] border-t border-[#D6CEBE] flex items-center justify-between gap-4">
                  <div>
                    <p className="text-base sm:text-lg font-bold text-[#4A1C07]">સેવા - સમર્પણ</p>
                    <p className="text-xs text-[#57534E]">
                      Service &amp; Dedication · Public Duty First
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#9A3412] whitespace-nowrap">
                    National Inspiration
                  </span>
                </div>
              </div>
            </div>

          </div>
        </section>
      )}

      {/* SECTION 02: GUJARAT REGION & POLITICAL FOCUS (FINALIZED PAGE 2) */}
      {visibleLayouts.has('layout-2') && (
        <section
          id="layout-2"
          className="relative overflow-hidden bg-[#F5F0E7] border-b border-[#E2D9CB]"
        >
          <TopNavAndRail
            layoutId="layout-2"
            onSelectLayout={onJumpToLayout}
            onOpenPledge={onOpenPledge}
          />

          <div className="relative min-h-[calc(100dvh-4rem)] max-w-[1360px] mx-auto px-4 pt-8 pb-6 sm:px-8 lg:pt-10 lg:pb-6">
            <div className="text-center max-w-4xl mx-auto mb-7">
              <h2
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C1917] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Gujarat: History, Development &amp; Public Support
              </h2>
            </div>

            <div className="grid lg:grid-cols-12 gap-5 lg:gap-6 items-start">
              {/* Left Column: 01, 03, 05 */}
              <div className="lg:col-span-4 space-y-3">
                {REGIONAL_PILLARS.filter((_, i) => i % 2 === 0).map((pillar) => {
                  const active = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setSelectedPillarId(pillar.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${active
                        ? 'bg-white border-[#C2410C] shadow-sm'
                        : 'bg-transparent border-transparent hover:bg-white/60 hover:border-[#D6CEBE]'
                        }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <div className="flex flex-col items-center pt-1 shrink-0" aria-hidden="true">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C]" />
                          <span className="w-px h-7 bg-[#C2410C]/50 mt-1" />
                        </div>
                        <div>
                          <span className="font-mono-tabular text-xs font-bold text-[#C2410C]">
                            {pillar.number}.
                          </span>
                          <h3 className="font-display text-lg font-bold text-[#1C1917]">
                            {pillar.title}
                          </h3>
                          <p className="text-[11px] italic text-[#78716C] mt-0.5">{pillar.subtitle}</p>
                          <p className="text-xs text-[#44403C] leading-snug mt-1.5">
                            {pillar.stateFact}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Center Column: Map + 4 Macro KPIs + Jay Krushna Focus Card */}
              <div className="lg:col-span-4 space-y-3">
                <div className="bg-white border border-[#E2D9CB] rounded-xl p-3 flex flex-col items-center">
                  <SafeImage
                    src="/assets/extracted/gujarat_map.jpg"
                    alt="Illustrated relief map of Gujarat highlighting heritage, industry, coastline, and agriculture"
                    fallbackTitle="Gujarat State Map"
                    className="w-full h-[180px] sm:h-[210px] rounded-lg object-contain"
                  />
                  <p className="text-[10px] leading-snug text-[#57534E] mt-2 text-center">
                    Cultural, industrial &amp; ecological landscape across 34 districts of Gujarat
                  </p>
                </div>

                {/* 4 Macro KPI Boxes right beneath map (matching Page 2) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-1.5">
                  {STATE_MACRO_METRICS.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="min-w-0 bg-white border border-[#E2D9CB] rounded-lg px-1.5 py-2 text-center"
                    >
                      <p className="font-mono-tabular text-xs font-bold text-[#1C1917] whitespace-nowrap">
                        {kpi.value}
                      </p>
                      <p className="text-[9px] font-semibold uppercase tracking-wide text-[#9A3412] mt-0.5 leading-tight">
                        {kpi.label}
                      </p>
                      <p className="text-[9px] text-[#78716C] mt-0.5 leading-tight">{kpi.note}</p>
                    </div>
                  ))}
                </div>

                {/* Dark Candidate Career Focus Card */}
                <div className="bg-[#1C1917] text-[#FAF7F2] rounded-xl p-4">
                  <p className="text-[10px] font-medium text-[#FDBA74] mb-1">
                    Jay Krushna’s Career Focus · {activePillar.number}
                  </p>
                  <h3 className="font-display text-lg font-bold text-white leading-snug">
                    {activePillar.candidateAgendaTitle}
                  </h3>
                  <p className="text-xs text-[#D6CEBE] leading-snug mt-2">
                    {activePillar.candidateAgenda}
                  </p>
                  <div className="mt-3 pt-2 border-t border-white/15 flex items-center gap-2 text-[10px] text-[#FDE68A]">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>Priority Belt: {activePillar.focusDistricts}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: 02, 04, 06 */}
              <div className="lg:col-span-4 space-y-3">
                {REGIONAL_PILLARS.filter((_, i) => i % 2 === 1).map((pillar) => {
                  const active = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setSelectedPillarId(pillar.id)}
                      className={`w-full text-left lg:text-right p-4 rounded-xl border transition-colors cursor-pointer ${active
                        ? 'bg-white border-[#C2410C] shadow-sm'
                        : 'bg-transparent border-transparent hover:bg-white/60 hover:border-[#D6CEBE]'
                        }`}
                    >
                      <div className="flex items-start lg:flex-row-reverse gap-2.5">
                        <div className="flex flex-col items-center pt-1 shrink-0" aria-hidden="true">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#C2410C]" />
                          <span className="w-px h-7 bg-[#C2410C]/50 mt-1" />
                        </div>
                        <div>
                          <span className="font-mono-tabular text-xs font-bold text-[#C2410C]">
                            {pillar.number}.
                          </span>
                          <h3 className="font-display text-lg font-bold text-[#1C1917]">
                            {pillar.title}
                          </h3>
                          <p className="text-[11px] italic text-[#78716C] mt-0.5">{pillar.subtitle}</p>
                          <p className="text-xs text-[#44403C] leading-snug mt-1.5">
                            {pillar.stateFact}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        </section>
      )}

      {/* SECTION 03: PERSONA INTRODUCTION — JAY KRUSHNA (FINALIZED PAGE 3) */}
      {visibleLayouts.has('layout-3') && (
        <section
          id="layout-3"
          className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#B51D0E] via-[#9E180B] to-[#7B1208] text-[#FAF7F2] border-b border-[#5B1007]"
        >
          <TopNavAndRail
            layoutId="layout-3"
            onSelectLayout={onJumpToLayout}
            onOpenPledge={onOpenPledge}
          />
          <div className="relative min-h-[calc(100dvh-4rem)] overflow-hidden px-5 sm:px-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 select-none overflow-hidden"
            >
              <div className="absolute inset-0 flex flex-col justify-between overflow-hidden py-1 text-[clamp(5rem,12vw,11rem)] font-black leading-[0.86] text-[#FDE68A]/[0.045]">
                <span className="whitespace-nowrap">SEVA&nbsp;&nbsp;SEVA&nbsp;&nbsp;SEVA</span>
                <span className="-translate-x-12 whitespace-nowrap">SEVA&nbsp;&nbsp;SEVA&nbsp;&nbsp;SEVA</span>
                <span className="whitespace-nowrap">SEVA&nbsp;&nbsp;SEVA&nbsp;&nbsp;SEVA</span>
                <span className="-translate-x-12 whitespace-nowrap">SEVA&nbsp;&nbsp;SEVA&nbsp;&nbsp;SEVA</span>
              </div>
              <span className="absolute left-0 top-1/2 -translate-x-1/4 -translate-y-1/2 -rotate-180 [writing-mode:vertical-rl] text-5xl font-bold tracking-[0.12em] text-white/[0.08]">
                PROFILE
              </span>
            </div>

            <div className="relative z-30 mx-auto flex max-w-[1440px] items-center justify-between gap-4 pt-6 text-[10px] font-medium uppercase tracking-[0.22em] text-[#FDE68A]/90 sm:text-xs lg:absolute lg:left-1/2 lg:top-0 lg:w-[min(100%,1440px)] lg:-translate-x-1/2 lg:px-8">
              <span>Public Servant</span>
              <span>Gujarat · BJP</span>
            </div>

            <h2 className="relative z-20 mt-3 text-center font-display text-5xl font-bold leading-[0.9] tracking-tight text-[#FBBF24] sm:text-6xl lg:absolute lg:left-1/2 lg:top-[32px] lg:mt-0 lg:-translate-x-1/2 lg:text-[6rem]">
              <span className="block">JAY</span>
              <span className="block">KRUSHNA</span>
            </h2>

            <div className="relative mx-auto max-w-[1440px] pb-8 lg:min-h-[calc(100dvh-4rem)] lg:pb-0">
              <div className="relative z-20 mx-auto mt-4 h-[340px] w-full max-w-[320px] sm:h-[390px] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[min(68vh,520px)] lg:w-[min(440px,40vw)] lg:max-w-none lg:-translate-x-1/2">
                <SafeImage
                  src="/assets/extracted/jay_krushna_portrait.jpg"
                  alt="Jay Krushna wearing saffron bandhani pagdi and black bandhgala"
                  fallbackTitle="Jay Krushna"
                  className="h-full w-full object-contain object-bottom mix-blend-multiply"
                />
              </div>

              <div className="relative z-30 mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:absolute lg:inset-0 lg:mt-0 lg:block">
                {[PERSONA_QUOTES.slice(0, 2), PERSONA_QUOTES.slice(2)].map((group, index) => (
                  <div
                    key={index}
                    className={`grid gap-4 lg:absolute lg:top-[38%] lg:w-[270px] ${
                      index === 0 ? 'lg:left-[18%]' : 'lg:right-[18%]'
                    }`}
                  >
                    {group.map((item) => (
                      <article
                        key={item.quote}
                        className="rounded-xl border border-white/15 bg-[#74150D]/80 p-3 shadow-lg backdrop-blur-[2px] sm:p-4 lg:h-[100px] lg:p-3"
                      >
                        <p className="font-display text-xs font-bold italic text-[#FDE68A] sm:text-sm lg:text-[13px]">
                          {item.quote}
                        </p>
                        <p className="mt-1.5 text-[10px] leading-relaxed text-white/85 sm:text-xs lg:text-[10px]">
                          {item.detail}
                        </p>
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-30 mx-auto flex max-w-[1440px] flex-col justify-between gap-5 border-t border-white/15 py-5 lg:absolute lg:bottom-0 lg:left-1/2 lg:w-[min(100%,1440px)] lg:-translate-x-1/2 lg:flex-row lg:items-end lg:border-0 lg:px-8 lg:py-4">
              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onJumpToLayout('layout-4')}
                  className="flex items-center gap-2 text-sm sm:text-base font-display font-bold text-white hover:text-[#FBBF24] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-white" aria-hidden="true" />
                  Business Experience
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToLayout('layout-5')}
                  className="flex items-center gap-2 text-sm sm:text-base font-display font-bold text-white hover:text-[#FBBF24] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-white" aria-hidden="true" />
                  Political &amp; Seva Experience
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6 lg:w-[440px] lg:gap-3">
                {PUBLIC_VISIBILITY_STATS.map((stat) => (
                  <div key={stat.label} className="text-center sm:text-right">
                    <p className="font-display italic text-2xl sm:text-3xl font-bold text-[#FBBF24]">
                      {stat.metric}
                    </p>
                    <p className="text-[10px] text-white/85 mt-0.5 max-w-[110px] sm:ml-auto">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 04: BUSINESS EXPERIENCE CURVE TIMELINE (FINALIZED PAGE 4) */}
      {visibleLayouts.has('layout-4') && (
        <BusinessExperienceTimeline
          onJumpToLayout={onJumpToLayout}
          onOpenPledge={onOpenPledge}
        />
      )}

      {/* SECTION 05: SEVA & POLITICAL EXPERIENCE CURVE TIMELINE (FINALIZED PAGE 5) */}
      {visibleLayouts.has('layout-5') && (
        <SevaExperienceGallery
          onJumpToLayout={onJumpToLayout}
          onOpenPledge={onOpenPledge}
        />
      )}

      {/* SECTION 06: GUIDING IDEOLOGY — SANATAN VALLEY (FINALIZED PAGES 6, 7 & 8) */}
      {visibleLayouts.has('layout-6') && (
        <section
          ref={ideologySectionRef}
          id="layout-6"
          className="relative min-h-screen bg-[#F5F3E7] border-b border-[#E2D9CB] overflow-hidden"
        >
          <TopNavAndRail
            layoutId="layout-6"
            onSelectLayout={onJumpToLayout}
            onOpenPledge={onOpenPledge}
            headerClassName="bg-white"
          />

          <div
            aria-hidden={introVisible}
            className="relative max-w-[1440px] mx-auto min-h-[calc(100vh-64px)] px-4 py-8 sm:px-8 lg:px-10 xl:px-14 lg:py-10"
          >
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start min-h-[calc(100vh-144px)]">
              <div className="lg:col-span-6 min-w-0">
                <SafeImage
                  src="/assets/extracted/sanatan_valley_full_no_bg.jpg"
                  alt="Sanatan Valley Emblem"
                  fallbackTitle="Sanatan Valley"
                  className="w-[220px] sm:w-[260px] h-[260px] sm:h-[300px] mx-0 object-contain object-left mix-blend-multiply"
                />

                <div className="flex items-center gap-4 mt-1 mb-6">
                  <div className="flex-1 h-px bg-[#991B1B]/60" />
                  <span className="text-base sm:text-lg font-medium text-[#991B1B] whitespace-nowrap">
                    MY IDEOLOGY
                  </span>
                  <div className="flex-1 h-px bg-[#991B1B]/60" />
                </div>

                <div className="space-y-5 max-w-[620px] mx-0">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#991B1B]">મૂળ ઉદ્દેશ</h3>
                    <p className="text-sm sm:text-[15px] text-[#1C1917] leading-[1.75] mt-2">
                      ભારતના માનવ સભ્યતાની પ્રગતિ સંપૂર્ણપણે તકનીક વિસ્તરણ પર જ નહીં, પરંતુ નૈતિક પાયાની અડગ શક્તિ પર આધારિત છે.
                      સનાતન ધર્મ એક એવી વિભાવના છે જેમાં નૈતિક જવાબદારી, વ્યક્તિગત આચરણ, સામાજિક કર્તવ્યો, આધ્યાત્મિક જિજ્ઞાસા અને
                      અસ્તિત્વના ક્રમની પરસ્પર જોડાયેલી સમજનો પરિચય કરાવે છે.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#991B1B]">વિચારધારા</h3>
                    <p className="text-sm sm:text-[15px] text-[#1C1917] leading-[1.75] mt-2">
                      સનાતન ધર્મના પૌરાણિક તથ્યો, મૂલ્યો અને ભારતના સમૃદ્ધ ભૂતકાળના જ્ઞાનને આજના પરિપ્રેક્ષ્યમાં પુનઃઅર્થઘટિત કરી,
                      વર્તમાન પડકારો માટે સમયાનુકૂળ દૃષ્ટિકોણ વિકસાવવાનો અમારો પ્રયાસ છે. ૨૦૪૭ સુધીમાં પ્રાચીન ભારતીય મૂલ્યો અને
                      માન્યતાઓને સમાજમાં પ્રગતિશીલ રીતે પુનઃસ્થાપિત અને એકીકૃત કરવા અમે કટિબદ્ધ છીએ.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="bg-white border border-[#E2D9CB] rounded-2xl overflow-hidden shadow-sm">
                  <div className="h-14 border-b border-[#E2D9CB] flex items-center justify-around gap-4 px-4">
                    {IDEOLOGY_TABS.map((tab) => {
                      const active = tab.id === activeIdeologyTab;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveIdeologyTab(tab.id)}
                          className={`h-full text-xs font-semibold tracking-widest uppercase transition-colors cursor-pointer whitespace-nowrap ${active
                            ? 'text-[#991B1B] border-b-2 border-[#991B1B]'
                            : 'text-[#57534E] hover:text-[#1C1917]'
                            }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative">
                    <SafeImage
                      src="/assets/extracted/somnath_mandir_sunset.jpg"
                      alt="Sacred coastal Maha Mandir at golden sunset"
                      fallbackTitle="Somnath Temple Heritage"
                      className="w-full h-[clamp(420px,calc(100vh-180px),620px)] object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {introVisible && (
            <div
              role="status"
              aria-label="Sanatan Valley introduction"
              className={`absolute inset-x-0 top-16 bottom-0 z-50 flex flex-col items-center justify-center bg-[#FAF7F2] px-4 text-center transition-opacity duration-700 ease-out ${
                introFading ? 'pointer-events-none opacity-0' : 'opacity-100'
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 [writing-mode:vertical-rl] text-4xl font-bold tracking-[0.3em] text-[#7E22CE]/[0.05] sm:left-8 sm:text-6xl"
              >
                IDEOLOGY
              </span>
              <SafeImage
                src="/assets/extracted/sanatan_valley_full_no_bg.jpg"
                alt="Sanatan Valley emblem"
                fallbackTitle="Sanatan Valley"
                className="h-[min(58vh,480px)] w-[min(380px,72vw)] object-contain mix-blend-multiply"
              />
              <p className="mt-4 font-display text-3xl font-bold leading-tight text-[#991B1B] sm:text-4xl">
                “Me Sanatani Hu”
                <br />
                “Hum Sab Sanatani Hai”
              </p>
            </div>
          )}
        </section>
      )}
    </>
  );
};
