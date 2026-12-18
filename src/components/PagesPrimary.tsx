import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Download,
  ExternalLink,
  Layers,
  MapPin,
  Vote,
} from 'lucide-react';
import {
  DIMENSIONS_FULL,
  FOUR_PILLARS,
  INITIATIVES_LIST,
  KNOWLEDGE_ARTICLES,
  MEDIA_PIECES,
  SANATAN_MEANING,
  INITIAL_COMMUNITY_POLL,
  type SitePageId,
} from '../data/sanatanValleyData';
import { WORKING_DIMENSIONS } from '../data/politicalDossier';

interface PrimaryPagesProps {
  onNavigate: (page: SitePageId, dimensionId?: string, sectionId?: string) => void;
  selectedDimensionId: string;
  onSelectDimension: (dimensionId: string) => void;
  onDownloadProfile: () => void;
}

const SafeImg: React.FC<{
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}> = ({ src, alt, className = '', fallbackTitle }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[#EFE9DF] border border-[#E2D9CB] text-[#57534E] p-4 text-center ${className}`}
      >
        <p className="font-display text-sm font-semibold text-[#1C1917]">{fallbackTitle}</p>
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

// Radial coordinates matching Sanathan Welfare Tree diagram
const TREE_NODE_POSITIONS: Record<string, string> = {
  'health-yoga': 'left-[22%] top-[12%]',
  'gau-sankalp': 'left-[76%] top-[14%]',
  education: 'left-[88%] top-[49%]',
  'maha-mandir': 'left-[77%] top-[83%]',
  youth: 'left-[20%] top-[82%]',
  farming: 'left-[10%] top-[48%]',
};

/* ============================================================================
 * 1. HOME PAGE (Section 4.Home in Developer Brief)
 * ============================================================================ */
export const HomePage: React.FC<PrimaryPagesProps> = ({ onNavigate }) => {
  const featuredInitiatives = INITIATIVES_LIST.slice(0, 3);
  const featuredArticle = KNOWLEDGE_ARTICLES[0];
  const spotlightMedia = MEDIA_PIECES[0];

  return (
    <div className="bg-[#FAF7F2]">
      {/* Hero Banner with Dotted India Map Backdrop matching Profile Design */}
      <section className="relative border-b border-[#E2D9CB] py-14 lg:py-20 overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 460"
          className="hidden lg:block absolute left-8 top-4 w-[420px] h-[480px] opacity-20 pointer-events-none"
        >
          <defs>
            <pattern id="home-india-dots" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="4" r="2.2" fill="#D97706" />
            </pattern>
          </defs>
          <path
            d="M175 18 L215 36 L245 78 L280 120 L352 138 L372 178 L335 208 L292 204 L268 248 L228 310 L195 398 L175 438 L155 392 L128 308 L92 246 L35 215 L25 182 L75 148 L112 96 L145 48 Z"
            fill="url(#home-india-dots)"
          />
        </svg>

        <div className="relative max-w-[1360px] mx-auto px-4 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#9A3412]">
              <span>Sanatan Valley</span>
              <span aria-hidden="true">·</span>
              <span>Target 2047</span>
              <span aria-hidden="true">·</span>
              <span>Regain · Reimagine · Reestablish · Rebuild</span>
            </div>

            <h1
              className="font-display font-bold text-[#1C1917] leading-[1.07] tracking-tight max-w-2xl"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
            >
              Civilisational Roots Guiding Modern Life Toward 2047
            </h1>

            {/* 100–150 word crisp intro */}
            <p className="text-base sm:text-lg text-[#44403C] leading-relaxed max-w-2xl">
              Sanatan Valley is a public cultural and developmental movement connecting timeless
              universal principles with contemporary Gujarat and Bharat. Built around six
              interconnected dimensions—Gau Sankalp, Education &amp; Knowledge, Maha Mandir &amp;
              Heritage, Youth &amp; Empowerment, Natural Farming, and Health &amp; Yoga—our work
              turns cultural heritage into practical community infrastructure. Rather than treating
              tradition as nostalgia, we work with farmers, gaushalas, schools, trusts, and youth
              volunteers to build cleaner water systems, ethical rural livelihoods, and character-led
              citizenship on the road to Viksit Bharat 2047.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="px-5 py-3 text-xs sm:text-sm font-semibold bg-[#991B1B] text-white hover:bg-[#7F1D1D] rounded-lg transition-colors whitespace-nowrap cursor-pointer inline-flex items-center gap-2"
              >
                <span>Explore Our Vision</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('dimensions')}
                className="px-5 py-3 text-xs sm:text-sm font-semibold border border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-white rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Explore Six Dimensions
              </button>
              <button
                type="button"
                onClick={() => onNavigate('get-involved')}
                className="px-4 py-3 text-xs sm:text-sm font-semibold text-[#9A3412] hover:text-[#1C1917] underline underline-offset-4 whitespace-nowrap cursor-pointer"
              >
                Join the Community
              </button>
            </div>
          </div>

          {/* Right Visual Lockup */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-[#E2D9CB] rounded-2xl p-6 text-center shadow-sm">
              <SafeImg
                src="/assets/extracted/sanatan_valley_full.jpg"
                alt="Sanatan Valley Emblem"
                fallbackTitle="Sanatan Valley"
                className="w-52 h-auto mx-auto object-contain mix-blend-multiply"
              />
              <p className="font-display italic text-lg font-bold text-[#991B1B] mt-3">
                “Me Sanatani Hu · Hum Sab Sanatani Hai”
              </p>
              <p className="text-xs text-[#57534E] mt-1">
                Spearheaded in Gujarat with Public Servant Jay Krushna
              </p>
            </div>

            <div className="bg-[#991B1B] text-white rounded-2xl p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <SafeImg
                  src="/assets/extracted/jay_krushna_portrait.jpg"
                  alt="Jay Krushna"
                  fallbackTitle="Jay Krushna"
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#FBBF24] shrink-0"
                />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#FDE68A]">
                    Leadership Reference
                  </p>
                  <p className="font-display text-lg font-bold">Jay Krushna</p>
                  <p className="text-xs text-white/80">Public Servant · Gujarat · BJP</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('profile-reference')}
                className="px-3 py-2 text-xs font-semibold bg-[#FBBF24] text-[#1C1917] hover:bg-[#FDE68A] rounded-md whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Profile
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Sanatan Valley + Four Pillars */}
      <section className="bg-[#F5F0E7] border-b border-[#E2D9CB] py-14 lg:py-18">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start mb-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412] mb-2">
                Why Sanatan Valley
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1917]">
                Timeless Principles, Contemporary Proof
              </h2>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              <div className="bg-white border border-[#E2D9CB] rounded-xl p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#991B1B]">Sanatan</p>
                <p className="text-sm text-[#44403C] leading-relaxed mt-2">
                  {SANATAN_MEANING.sanatan}
                </p>
              </div>
              <div className="bg-white border border-[#E2D9CB] rounded-xl p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#991B1B]">Valley</p>
                <p className="text-sm text-[#44403C] leading-relaxed mt-2">
                  {SANATAN_MEANING.valley}
                </p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FOUR_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-white border border-[#E2D9CB] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-tabular text-xs font-bold text-[#C2410C]">
                    {pillar.number}.
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#1C1917] mt-1">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#44403C] leading-relaxed mt-2">{pillar.summary}</p>
                </div>
                <p className="text-xs text-[#78716C] mt-4 pt-3 border-t border-[#EFE9DF]">
                  In Action: {pillar.actionExample}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Six Dimensions Cards */}
      <section className="py-14 lg:py-18 border-b border-[#E2D9CB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412] mb-1">
                The Sanathan Welfare Tree
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1917]">
                Six Interconnected Working Dimensions
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('dimensions')}
              className="text-xs font-semibold text-[#991B1B] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              Open Interactive Welfare Tree →
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DIMENSIONS_FULL.map((dim) => (
              <button
                key={dim.id}
                type="button"
                onClick={() => onNavigate('dimension-detail', dim.id)}
                className="group text-left bg-white border border-[#E2D9CB] hover:border-[#C2410C] rounded-2xl p-6 transition-colors cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <SafeImg
                      src={dim.image}
                      alt={dim.name}
                      fallbackTitle={dim.number}
                      className="w-16 h-16 rounded-full object-cover border border-[#D6CEBE]"
                    />
                    <span className="font-mono-tabular text-xs font-semibold text-[#9A3412]">
                      {dim.number} / 06
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1C1917] group-hover:text-[#991B1B] transition-colors">
                    {dim.name}
                  </h3>
                  <p className="text-xs font-medium text-[#78716C] mt-1">{dim.shortTagline}</p>
                  <p className="text-sm text-[#44403C] leading-relaxed mt-3">{dim.heroSummary}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#991B1B]">
                  View Dimension <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Initiatives + Knowledge & Media Spotlight */}
      <section className="bg-[#F5F0E7] border-b border-[#E2D9CB] py-14 lg:py-18">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-14">
          {/* Featured Initiatives */}
          <div>
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412] mb-1">
                  Execution On The Ground
                </p>
                <h2 className="font-display text-3xl font-bold text-[#1C1917]">
                  Featured Initiatives
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('initiatives')}
                className="text-xs font-semibold text-[#991B1B] hover:underline underline-offset-4 cursor-pointer"
              >
                All Initiatives →
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {featuredInitiatives.map((init) => (
                <div
                  key={init.id}
                  className="bg-white border border-[#E2D9CB] rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <SafeImg
                      src={init.image}
                      alt={init.title}
                      fallbackTitle={init.title}
                      className="w-full h-44 object-cover"
                    />
                    <div className="p-5">
                      <p className="text-xs text-[#57534E]">
                        <span className="font-semibold text-[#991B1B]">{init.status}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{init.dimensionName}</span>
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#1C1917] mt-1.5">
                        {init.title}
                      </h3>
                      <p className="text-sm text-[#44403C] leading-relaxed mt-2">{init.summary}</p>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => onNavigate('initiatives')}
                      className="text-xs font-semibold text-[#1C1917] hover:text-[#991B1B] inline-flex items-center gap-1 cursor-pointer"
                    >
                      Read Details <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Knowledge & Media Spotlight Split */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E2D9CB] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                  Knowledge Center Spotlight · {featuredArticle.category}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#1C1917] mt-2">
                  {featuredArticle.title}
                </h3>
                <p className="text-xs text-[#78716C] mt-1">
                  {featuredArticle.author} · {featuredArticle.date} · {featuredArticle.readTime}
                </p>
                <p className="text-sm text-[#44403C] leading-relaxed mt-3">
                  {featuredArticle.summary}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#EFE9DF]">
                <button
                  type="button"
                  onClick={() => onNavigate('knowledge')}
                  className="px-4 py-2 text-xs font-semibold bg-[#1C1917] text-white hover:bg-[#991B1B] rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Open Knowledge Center</span>
                </button>
              </div>
            </div>

            <div className="bg-white border border-[#E2D9CB] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                  Media · Personal Publishing Spotlight
                </p>
                <h3 className="font-display text-2xl font-bold text-[#1C1917] mt-2">
                  {spotlightMedia.title}
                </h3>
                <p className="text-xs text-[#78716C] mt-1">
                  By {spotlightMedia.author} · {spotlightMedia.dimensionName} ·{' '}
                  {spotlightMedia.readTime}
                </p>
                <p className="text-sm text-[#44403C] leading-relaxed mt-3">
                  {spotlightMedia.excerpt}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#EFE9DF]">
                <button
                  type="button"
                  onClick={() => onNavigate('media')}
                  className="px-4 py-2 text-xs font-semibold border border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-white rounded-md transition-colors cursor-pointer"
                >
                  Read Spotlight &amp; Essays
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Snapshot + Poll Teaser + Closing Block */}
      <section className="py-14 lg:py-18">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-10">
          {/* Verified Impact Snapshot */}
          <div className="bg-[#552107] text-white rounded-2xl p-7 sm:p-9">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FDBA74]">
                  Verified Ground Impact
                </p>
                <h2 className="font-display text-3xl font-bold mt-1">Measurable Work in Action</h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('impact')}
                className="px-4 py-2 text-xs font-semibold bg-[#FBBF24] text-[#1C1917] hover:bg-[#FDE68A] rounded-md whitespace-nowrap cursor-pointer"
              >
                Explore Full Impact Report
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { val: '42', label: 'Partner Gaushalas Strengthened' },
                { val: '26', label: 'Village Check-Dams Desilted' },
                { val: '3,200+', label: 'Taluka Study Kendra Students' },
                { val: '5,000+', label: 'Active Youth Volunteers' },
              ].map((stat) => (
                <div key={stat.label} className="bg-black/25 border border-white/15 rounded-xl p-5">
                  <p className="font-mono-tabular text-3xl font-bold text-[#FBBF24]">{stat.val}</p>
                  <p className="text-xs sm:text-sm text-white/85 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Poll Teaser & Closing Block */}
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-[#F5F0E7] border border-[#E2D9CB] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                  Live Community Poll
                </p>
                <h3 className="font-display text-2xl font-bold text-[#1C1917] mt-2">
                  {INITIAL_COMMUNITY_POLL.question}
                </h3>
                <p className="text-sm text-[#57534E] mt-2">{INITIAL_COMMUNITY_POLL.context}</p>
              </div>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onNavigate('get-involved')}
                  className="px-5 py-2.5 text-xs font-semibold bg-[#1C1917] text-white hover:bg-[#991B1B] rounded-md transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <Vote className="w-4 h-4" />
                  <span>Vote in Community Poll</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#991B1B] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  Join the Sanatan Valley Community
                </h3>
                <p className="text-sm text-white/85 leading-relaxed mt-2">
                  Participate as a volunteer, partner trust, natural-farming adopter, or knowledge
                  contributor across Gujarat.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('get-involved')}
                  className="px-5 py-2.5 text-xs font-semibold bg-[#FBBF24] text-[#1C1917] hover:bg-[#FDE68A] rounded-md cursor-pointer"
                >
                  Join the Community
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-5 py-2.5 text-xs font-semibold border border-white/30 text-white hover:bg-white/10 rounded-md cursor-pointer"
                >
                  Contact Office
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
 * 2. ABOUT US PAGE (Section 4.About Us in Developer Brief + Jay Krushna Ref)
 * ============================================================================ */
export const AboutPage: React.FC<PrimaryPagesProps> = ({ onNavigate, onDownloadProfile }) => {
  return (
    <div className="bg-[#FAF7F2]">
      {/* Intro & Name Meaning */}
      <section className="border-b border-[#E2D9CB] py-14 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
              About Sanatan Valley · Institutional Identity
            </p>
            <h1
              className="font-display font-bold text-[#1C1917] leading-[1.08] tracking-tight"
              style={{ fontSize: 'clamp(1.9rem, 3.5vw, 3rem)', textWrap: 'balance' }}
            >
              Bridging Timeless Ethics With Accountable Public Action
            </h1>
            <p className="text-base text-[#44403C] leading-relaxed">
              Sanatan Valley exists to translate civilisational wisdom into verifiable civic
              infrastructure—supporting indigenous cattle care, rural classrooms, heritage trusts,
              youth enterprise, regenerative farming, and preventive community health across Gujarat.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white border border-[#E2D9CB] rounded-xl p-5">
                <h2 className="font-display text-lg font-bold text-[#991B1B]">
                  Meaning of “Sanatan”
                </h2>
                <p className="text-sm text-[#44403C] leading-relaxed mt-1.5">
                  {SANATAN_MEANING.sanatan}
                </p>
              </div>
              <div className="bg-white border border-[#E2D9CB] rounded-xl p-5">
                <h2 className="font-display text-lg font-bold text-[#991B1B]">
                  Meaning of “Valley”
                </h2>
                <p className="text-sm text-[#44403C] leading-relaxed mt-1.5">
                  {SANATAN_MEANING.valley}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-[#E2D9CB] rounded-2xl p-6 text-center">
              <SafeImg
                src="/assets/extracted/somnath_mandir_sunset.jpg"
                alt="Heritage temple sunset representing enduring civilisational roots"
                fallbackTitle="Sanatan Heritage"
                className="w-full h-72 object-cover rounded-xl mb-4"
              />
              <p className="font-display text-xl font-bold text-[#1C1917]">Why We Exist</p>
              <p className="text-sm text-[#57534E] leading-relaxed mt-1.5">
                {SANATAN_MEANING.corePurpose}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission 2047 + Four Pillars */}
      <section className="bg-[#F5F0E7] border-b border-[#E2D9CB] py-14 lg:py-18">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-10">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E2D9CB] rounded-2xl p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                Vision 2047
              </p>
              <h2 className="font-display text-2xl font-bold text-[#1C1917] mt-1">
                Culturally Confident, Ecologically Resilient Communities
              </h2>
              <p className="text-sm sm:text-base text-[#44403C] leading-relaxed mt-3">
                By India’s centenary of independence in 2047, every district should experience
                harmony between modern scientific capability and ethical rootedness—clean village
                watersheds, self-reliant gaushalas, thriving rural youth enterprises, and vibrant
                heritage precincts.
              </p>
            </div>

            <div className="bg-white border border-[#E2D9CB] rounded-2xl p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                Mission &amp; Approach
              </p>
              <h2 className="font-display text-2xl font-bold text-[#1C1917] mt-1">
                Regain · Reimagine · Reestablish · Rebuild
              </h2>
              <p className="text-sm sm:text-base text-[#44403C] leading-relaxed mt-3">
                We partner directly with local panchayats, temple trusts, dairy cooperatives,
                veterinary colleges, and youth circles—moving from research briefs to measurable
                district execution.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FOUR_PILLARS.map((p) => (
              <div key={p.id} className="bg-white border border-[#E2D9CB] rounded-xl p-5">
                <span className="font-mono-tabular text-xs font-bold text-[#C2410C]">
                  {p.number}.
                </span>
                <h3 className="font-display text-xl font-bold text-[#1C1917] mt-1">{p.title}</h3>
                <p className="text-xs sm:text-sm text-[#44403C] mt-1.5 leading-relaxed">
                  {p.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jay Krushna Profile Block + Downloadable Profile Block (Brief PDF Page 3 Crimson Persona Design) */}
      <section className="bg-gradient-to-br from-[#B51D0E] via-[#9E180B] to-[#7B1208] text-[#FAF7F2] py-14 lg:py-20 border-b border-[#5B1007]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-10">
          <div className="flex items-center justify-between gap-4 text-xs font-medium tracking-[0.22em] uppercase text-[#FDE68A]/90 pb-5 border-b border-white/15">
            <span>Work · Seva · Values</span>
            <span>Public Servant · Gujarat · BJP</span>
          </div>

          <div className="text-center">
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#FBBF24]">
              JAY KRUSHNA
            </h2>
            <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-white/85 mt-1.5">
              The Person Behind The Purpose
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4 space-y-4 order-2 lg:order-1">
              <div className="p-5 rounded-xl bg-black/20 border border-white/15">
                <p className="font-display italic text-lg text-[#FDE68A]">
                  “Seva pehle, rajneeti baad mein.”
                </p>
                <p className="text-xs text-white/80 mt-1.5 leading-relaxed">
                  Public service precedes politics—every village request is treated as a personal duty.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-black/20 border border-white/15">
                <p className="font-display italic text-lg text-[#FDE68A]">
                  “Every Village, Every Voice.”
                </p>
                <p className="text-xs text-white/80 mt-1.5 leading-relaxed">
                  185+ Gram Sabhas ensuring last-mile citizens shape district priorities.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center order-1 lg:order-2">
              <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full p-1.5 bg-gradient-to-b from-[#FBBF24] to-[#D97706] shadow-2xl">
                <SafeImg
                  src="/assets/extracted/jay_krushna_portrait.jpg"
                  alt="Jay Krushna — Public Servant, Gujarat"
                  fallbackTitle="Jay Krushna"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4 order-3">
              <div className="p-5 rounded-xl bg-black/20 border border-white/15">
                <p className="font-display italic text-lg text-[#FDE68A]">
                  “Roots in Sanatan, eyes on tomorrow.”
                </p>
                <p className="text-xs text-white/80 mt-1.5 leading-relaxed">
                  Blending ancient dharmic stewardship with clean energy, schooling, and logistics.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-black/20 border border-white/15">
                <p className="font-display italic text-lg text-[#FDE68A]">
                  “Business built trust, seva built purpose.”
                </p>
                <p className="text-xs text-white/80 mt-1.5 leading-relaxed">
                  Decades of enterprise discipline applied to transparent gaushala and youth governance.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-sm font-display font-bold">
            <button
              type="button"
              onClick={() => onNavigate('profile-reference', undefined, 'layout-4')}
              className="text-white hover:text-[#FBBF24] underline underline-offset-4 cursor-pointer"
            >
              • Business Experience Timeline →
            </button>
            <button
              type="button"
              onClick={() => onNavigate('profile-reference', undefined, 'layout-5')}
              className="text-white hover:text-[#FBBF24] underline underline-offset-4 cursor-pointer"
            >
              • Political &amp; Seva Experience Timeline →
            </button>
          </div>

          {/* Downloadable Profile Block */}
          <div className="bg-[#FAF7F2] text-[#1C1917] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                Official Leadership Dossier
              </p>
              <h4 className="font-display text-xl font-bold mt-0.5">
                Download Jay Krushna &amp; Sanatan Valley Profile
              </h4>
              <p className="text-xs sm:text-sm text-[#57534E] mt-1">
                Includes full biography, business &amp; seva timeline, Gujarat development agenda,
                and the 6 working dimensions brief.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onDownloadProfile}
                className="px-4 py-2.5 text-xs font-semibold bg-[#991B1B] text-white hover:bg-[#7F1D1D] rounded-md transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Profile</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('profile-reference')}
                className="px-4 py-2.5 text-xs font-semibold border border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-white rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <span>Open Full 11-Section Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Six Dimensions Summary + Closing */}
      <section className="py-14 lg:py-18">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#1C1917]">
                Summary of the Six Dimensions
              </h2>
              <p className="text-sm text-[#57534E] mt-1">
                Explore each dimension page or step directly into active community participation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('dimensions')}
                className="px-4 py-2 text-xs font-semibold bg-[#1C1917] text-white hover:bg-[#991B1B] rounded-md cursor-pointer"
              >
                Explore Six Dimensions
              </button>
              <button
                type="button"
                onClick={() => onNavigate('get-involved')}
                className="px-4 py-2 text-xs font-semibold bg-[#C2410C] text-white hover:bg-[#9A3412] rounded-md cursor-pointer"
              >
                Get Involved
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DIMENSIONS_FULL.map((dim) => (
              <button
                key={dim.id}
                type="button"
                onClick={() => onNavigate('dimension-detail', dim.id)}
                className="text-left p-5 bg-white border border-[#E2D9CB] hover:border-[#C2410C] rounded-xl cursor-pointer transition-colors"
              >
                <span className="font-mono-tabular text-xs font-bold text-[#C2410C]">
                  {dim.number}.
                </span>
                <h3 className="font-display text-lg font-bold text-[#1C1917] mt-0.5">{dim.name}</h3>
                <p className="text-xs sm:text-sm text-[#57534E] mt-1">{dim.shortTagline}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
 * 3. SIX DIMENSIONS OVERVIEW + 6 INDIVIDUAL DIMENSION PAGES
 * ============================================================================ */
export const DimensionsHubAndDetail: React.FC<{
  mode: 'overview' | 'detail';
  selectedDimensionId: string;
  onSelectDimension: (id: string) => void;
  onNavigate: (page: SitePageId, dimensionId?: string, sectionId?: string) => void;
}> = ({ mode, selectedDimensionId, onSelectDimension, onNavigate }) => {
  const activeDim =
    DIMENSIONS_FULL.find((d) => d.id === selectedDimensionId) || DIMENSIONS_FULL[0];
  const activeProfileDim =
    WORKING_DIMENSIONS.find((d) => d.id === activeDim.id) || WORKING_DIMENSIONS[0];

  const dimInitiatives = INITIATIVES_LIST.filter((i) => i.dimensionId === activeDim.id);
  const dimResources = KNOWLEDGE_ARTICLES.filter((a) => a.dimensionId === activeDim.id);
  const relatedDims = DIMENSIONS_FULL.filter((d) =>
    activeDim.relatedDimensionIds.includes(d.id)
  );

  if (mode === 'overview') {
    return (
      <div className="bg-[#FAF7F2] py-14 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-14">
          {/* Intro + Interconnection Logic */}
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                Core Framework · One Connected System
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1917]">
                The Sanathan Welfare Tree
              </h1>
              <p className="font-display italic text-lg text-[#991B1B]">
                Regain – Reimagine – Reestablish – Rebuild
              </p>
              <p className="text-base text-[#44403C] leading-relaxed">
                None of Sanatan Valley’s six dimensions work in isolation. Native cattle care
                (Gau Sankalp) supplies bio-inputs for Natural Farming; chemical-free crops nourish
                Health &amp; Yoga; heritage trusts (Maha Mandir) support village study kendras; and
                capable Youth carry every pillar forward toward 2047.
              </p>
            </div>

            {/* Concentric Welfare Tree Radial Interactive Map */}
            <div className="lg:col-span-6">
              <div className="hidden md:flex relative h-[520px] items-center justify-center bg-white border border-[#E2D9CB] rounded-2xl">
                <div
                  aria-hidden="true"
                  className="absolute w-[430px] h-[430px] rounded-full border border-[#D6CEBE]/70"
                />
                <div
                  aria-hidden="true"
                  className="absolute w-[340px] h-[340px] rounded-full border border-[#D6CEBE]/60"
                />
                <div className="relative z-10 flex flex-col items-center text-center max-w-[230px]">
                  <p className="font-mono-tabular text-lg font-bold tracking-[0.2em] text-[#1C1917] mb-1">
                    2047
                  </p>
                  <SafeImg
                    src="/assets/extracted/welfare_tree_gujarat.jpg"
                    alt="Sanathan Welfare Tree"
                    fallbackTitle="Welfare Tree"
                    className="w-44 h-44 object-contain mix-blend-multiply"
                  />
                  <p className="text-xs font-semibold text-[#9A3412] mt-2">
                    परोपकाराय फलन्ति वृक्षाः परोपकाराय वहन्ति नद्यः ।
                    <br />
                    परोपकाराय दुहन्ति गावः परोपकारार्थमिदं शरीरम् ॥
                  </p>
                </div>

                {DIMENSIONS_FULL.map((dim) => {
                  const posClass = TREE_NODE_POSITIONS[dim.id] || '';
                  return (
                    <button
                      key={dim.id}
                      type="button"
                      onClick={() => onNavigate('dimension-detail', dim.id)}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center group cursor-pointer ${posClass}`}
                    >
                      <span className="w-18 h-18 rounded-full p-1 bg-white border border-[#D6CEBE] group-hover:ring-2 group-hover:ring-[#C2410C] shadow-sm transition-transform group-hover:scale-105 overflow-hidden">
                        <SafeImg
                          src={dim.image}
                          alt={dim.name}
                          fallbackTitle={dim.number}
                          className="w-full h-full rounded-full object-cover"
                        />
                      </span>
                      <span className="mt-1.5 px-2.5 py-0.5 rounded bg-[#EFE9DF] group-hover:bg-[#991B1B] group-hover:text-white text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-colors">
                        {dim.nodeLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 6 Dimension Cards */}
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1917] mb-6">
              Open Any Dedicated Dimension Page
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {DIMENSIONS_FULL.map((dim) => (
                <div
                  key={dim.id}
                  className="bg-white border border-[#E2D9CB] rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <SafeImg
                        src={dim.image}
                        alt={dim.name}
                        fallbackTitle={dim.number}
                        className="w-16 h-16 rounded-full object-cover border border-[#D6CEBE]"
                      />
                      <span className="font-mono-tabular text-xs font-bold text-[#C2410C]">
                        Dimension {dim.number}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#1C1917]">{dim.name}</h3>
                    <p className="text-xs font-medium text-[#78716C] mt-1">{dim.shortTagline}</p>
                    <p className="text-sm text-[#44403C] leading-relaxed mt-3">{dim.heroSummary}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EFE9DF] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('dimension-detail', dim.id)}
                      className="px-4 py-2 text-xs font-semibold bg-[#991B1B] text-white hover:bg-[#7F1D1D] rounded-md cursor-pointer"
                    >
                      View Dimension
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('initiatives')}
                      className="text-xs font-semibold text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                    >
                      Explore Initiatives →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Cross-Dimension Work */}
          <div className="bg-[#552107] text-white rounded-2xl p-7 sm:p-9 grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FDBA74]">
                Featured Cross-Dimension Work
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold">
                Gaushala + Natural Farming + Rural Youth Cluster Model
              </h3>
              <p className="text-sm text-[#FAF7F2]/90 leading-relaxed">
                Our flagship district model pairs a village Panjrapole (Gau Sankalp) with 50
                neighboring smallholder farms (Natural Farming) and local youth bio-slurry
                packaging teams (Youth &amp; Empowerment), creating circular prosperity across three
                dimensions simultaneously.
              </p>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('get-involved')}
                className="px-5 py-3 text-xs font-semibold bg-[#FBBF24] text-[#1C1917] hover:bg-[#FDE68A] rounded-md cursor-pointer"
              >
                Contribute Here
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* INDIVIDUAL DIMENSION PAGE (ALL 11 REQUIRED SECTIONS FROM DEVELOPER BRIEF) */
  return (
    <div className="bg-[#FAF7F2]">
      {/* Dimension Switcher Ribbon */}
      <div className="bg-[#552107] text-white border-b border-[#3A1404]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('dimensions')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FDE68A] hover:text-white cursor-pointer w-fit"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Six Dimensions Overview</span>
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            {DIMENSIONS_FULL.map((dim) => (
              <button
                key={dim.id}
                type="button"
                onClick={() => onSelectDimension(dim.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${dim.id === activeDim.id
                  ? 'bg-[#FBBF24] text-[#1C1917] font-semibold'
                  : 'bg-white/10 text-white/85 hover:bg-white/20'
                  }`}
              >
                {dim.number}. {dim.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 1. Topographic Pastoral Contour Hero + 4 Chronological Nodes (Brief PDF Page 5 & Profile Layout 09) */}
      <section className="relative bg-[#552107] text-white py-14 lg:py-20 border-b border-[#3A1404] overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 600"
          className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M0 440 C240 360, 480 480, 740 350 C960 240, 1080 310, 1200 220"
            stroke="#FDBA74"
            strokeWidth="1.2"
          />
          <path
            d="M0 500 C260 410, 500 540, 780 400 C980 290, 1100 370, 1200 280"
            stroke="#FDBA74"
            strokeWidth="1"
          />
          <path
            d="M0 370 C210 290, 440 400, 680 280 C900 180, 1060 250, 1200 160"
            stroke="#FDBA74"
            strokeWidth="1"
          />
          <path
            d="M0 290 C190 220, 400 310, 620 210 C840 120, 1020 190, 1200 110"
            stroke="#FDBA74"
            strokeWidth="0.9"
          />
          <path
            d="M140 130 Q 260 50 380 140 Q 520 70 670 150 Q 860 60 1050 140"
            stroke="#FDBA74"
            strokeWidth="0.9"
          />
        </svg>

        <div className="relative max-w-[1360px] mx-auto px-4 sm:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <SafeImg
              src={
                activeDim.id === 'gau-sankalp'
                  ? '/assets/extracted/kamdhenu_medallion.jpg'
                  : activeDim.image
              }
              alt={activeDim.name}
              fallbackTitle={activeDim.name}
              className="w-36 h-36 rounded-full object-cover object-bottom border-4 border-[#FBBF24] shadow-2xl"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FDBA74]">
                Dimension {activeDim.number} of 06 · Me Sanatani Hu Community Page
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mt-1">
                {activeDim.name.toUpperCase()}
              </h1>
              <p className="text-base sm:text-lg text-[#FDE68A] font-medium mt-1">
                {activeDim.shortTagline}
              </p>
            </div>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              {activeDim.heroSummary}
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('initiatives')}
                className="px-4 py-2.5 text-xs font-semibold bg-[#FBBF24] text-[#1C1917] hover:bg-[#FDE68A] rounded-md cursor-pointer"
              >
                Explore Initiatives
              </button>
              <button
                type="button"
                onClick={() => onNavigate('get-involved')}
                className="px-4 py-2.5 text-xs font-semibold border border-white/30 text-white hover:bg-white/10 rounded-md cursor-pointer"
              >
                Contribute Here
              </button>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-3 text-xs font-semibold tracking-widest uppercase text-[#FDBA74]">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="hover:text-white cursor-pointer"
              >
                Vision
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onNavigate('initiatives')}
                className="hover:text-white cursor-pointer"
              >
                Initiatives
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onNavigate('impact')}
                className="hover:text-white cursor-pointer"
              >
                Impact
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onNavigate('get-involved')}
                className="hover:text-white cursor-pointer"
              >
                Get Involved
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {activeProfileDim.timeline.map((node) => (
              <div
                key={node.step}
                className="bg-black/30 border border-white/15 rounded-xl p-5 flex items-start gap-4"
              >
                <SafeImg
                  src={activeDim.image}
                  alt={node.era}
                  fallbackTitle={node.step}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#FBBF24] shrink-0"
                />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
                    {node.step}. {node.era}
                  </p>
                  <p className="text-sm text-[#FAF7F2]/90 leading-relaxed mt-1.5">
                    {node.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Meaning, 3. Cultural Foundation, 4. Present-Day Relevance */}
      <section className="py-12 lg:py-16 border-b border-[#E2D9CB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 grid md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#E2D9CB] rounded-2xl p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
              01 · Meaning
            </p>
            <h2 className="font-display text-xl font-bold text-[#1C1917] mt-1.5">
              Core Concept
            </h2>
            <p className="text-sm text-[#44403C] leading-relaxed mt-3">{activeDim.meaning}</p>
          </div>

          <div className="bg-white border border-[#E2D9CB] rounded-2xl p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
              02 · Cultural Foundation
            </p>
            <h2 className="font-display text-xl font-bold text-[#1C1917] mt-1.5">
              Civilisational Lineage
            </h2>
            <p className="text-sm text-[#44403C] leading-relaxed mt-3">
              {activeDim.culturalFoundation}
            </p>
          </div>

          <div className="bg-white border border-[#E2D9CB] rounded-2xl p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
              03 · Present-Day Relevance
            </p>
            <h2 className="font-display text-xl font-bold text-[#1C1917] mt-1.5">
              Why It Matters Now
            </h2>
            <p className="text-sm text-[#44403C] leading-relaxed mt-3">
              {activeDim.presentRelevance}
            </p>
          </div>
        </div>
      </section>

      {/* 5. Challenges, 6. Purpose & Metrics, 7. Focus Areas */}
      <section className="bg-[#F5F0E7] py-12 lg:py-16 border-b border-[#E2D9CB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white border border-[#E2D9CB] rounded-2xl p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#991B1B]">
              04 · Ground Challenges
            </p>
            <h2 className="font-display text-2xl font-bold text-[#1C1917] mt-1">
              What We Are Solving
            </h2>
            <ul className="space-y-3 mt-4">
              {activeDim.challenges.map((ch) => (
                <li key={ch} className="flex items-start gap-2.5 text-sm text-[#44403C]">
                  <Compass className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-[#E2D9CB] rounded-2xl p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#166534]">
                05 · Purpose
              </p>
              <h2 className="font-display text-2xl font-bold text-[#1C1917] mt-1">
                2047 Objective
              </h2>
              <p className="text-sm sm:text-base text-[#44403C] leading-relaxed mt-2">
                {activeDim.purpose}
              </p>
              <div className="grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-[#EFE9DF]">
                {activeDim.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-mono-tabular text-xl sm:text-2xl font-bold text-[#1C1917]">
                      {m.value}
                    </p>
                    <p className="text-xs font-semibold text-[#9A3412]">{m.label}</p>
                    <p className="text-xs text-[#78716C]">{m.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#E2D9CB] rounded-2xl p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                06 · Focus Areas
              </p>
              <div className="grid sm:grid-cols-2 gap-3 mt-3">
                {activeDim.focusAreas.map((area) => (
                  <div key={area} className="flex items-start gap-2 text-sm text-[#1C1917]">
                    <CheckCircle2 className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Dimension Initiatives & 9. Knowledge Resources */}
      <section className="py-12 lg:py-16 border-b border-[#E2D9CB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 grid lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-[#1C1917]">
                Active &amp; Planned Initiatives
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('initiatives')}
                className="text-xs font-semibold text-[#991B1B] hover:underline cursor-pointer"
              >
                All Initiatives →
              </button>
            </div>
            {dimInitiatives.map((init) => (
              <div key={init.id} className="bg-white border border-[#E2D9CB] rounded-xl p-5">
                <p className="text-xs text-[#57534E]">
                  <span className="font-semibold text-[#991B1B]">{init.status}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {init.location}
                  </span>
                </p>
                <h3 className="font-display text-lg font-bold text-[#1C1917] mt-1">{init.title}</h3>
                <p className="text-sm text-[#44403C] mt-1.5">{init.summary}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-[#1C1917]">
                Knowledge Resources
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('knowledge')}
                className="text-xs font-semibold text-[#991B1B] hover:underline cursor-pointer"
              >
                Knowledge Center →
              </button>
            </div>
            {dimResources.map((res) => (
              <div key={res.id} className="bg-white border border-[#E2D9CB] rounded-xl p-5">
                <p className="text-xs text-[#78716C]">
                  {res.category} · {res.date} · {res.readTime}
                </p>
                <h3 className="font-display text-lg font-bold text-[#1C1917] mt-1">{res.title}</h3>
                <p className="text-sm text-[#44403C] mt-1.5">{res.summary}</p>
                <button
                  type="button"
                  onClick={() => onNavigate('knowledge')}
                  className="mt-3 text-xs font-semibold text-[#991B1B] hover:underline cursor-pointer"
                >
                  Read &amp; Download Resource →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Participation & 11. Related Dimensions */}
      <section className="bg-[#F5F0E7] py-12 lg:py-16">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-10">
          <div className="bg-[#1C1917] text-white rounded-2xl p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FDBA74]">
                Participate in {activeDim.name}
              </p>
              <h3 className="font-display text-2xl font-bold mt-1">
                Join Volunteers, Trusts &amp; District Coordinators
              </h3>
              <p className="text-sm text-[#D6CEBE] mt-1">
                Contribute field hours, partner an organization, or support {activeDim.name} drives
                in your taluka.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('get-involved')}
              className="px-5 py-3 text-xs font-semibold bg-[#FBBF24] text-[#1C1917] hover:bg-[#FDE68A] rounded-md whitespace-nowrap cursor-pointer"
            >
              Contribute Here
            </button>
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9A3412] mb-4">
              <Layers className="w-4 h-4" />
              <span>Related Connected Dimensions</span>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {relatedDims.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectDimension(rel.id)}
                  className="text-left bg-white border border-[#E2D9CB] hover:border-[#C2410C] rounded-xl p-5 flex items-center gap-4 cursor-pointer transition-colors"
                >
                  <SafeImg
                    src={rel.image}
                    alt={rel.name}
                    fallbackTitle={rel.number}
                    className="w-12 h-12 rounded-full object-cover shrink-0"
                  />
                  <div>
                    <p className="font-mono-tabular text-xs font-bold text-[#C2410C]">
                      {rel.number}
                    </p>
                    <p className="font-display text-base font-bold text-[#1C1917]">{rel.name}</p>
                    <p className="text-xs text-[#57534E] line-clamp-1">{rel.shortTagline}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
