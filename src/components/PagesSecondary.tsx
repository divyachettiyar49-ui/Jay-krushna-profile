import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  Mail,
  MapPin,
  PenLine,
  Phone,
  Search,
  Vote,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  DIMENSIONS_FULL,
  INITIATIVES_LIST,
  KNOWLEDGE_ARTICLES,
  MEDIA_PIECES,
  IMPACT_CASE_STUDIES,
  INITIAL_COMMUNITY_POLL,
  PARTICIPATION_TRACKS,
  type InitiativeItem,
  type InitiativeStatus,
  type KnowledgeArticle,
  type MediaPiece,
  type SitePageId,
} from '../data/sanatanValleyData';

interface SecondaryProps {
  onNavigate: (page: SitePageId, dimensionId?: string) => void;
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

function triggerTextDownload(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ============================================================================
 * 4. INITIATIVES PAGE (Filters by Dimension & Status + Detail View)
 * ============================================================================ */
export const InitiativesPage: React.FC<SecondaryProps> = ({ onNavigate }) => {
  const [dimFilter, setDimFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'All' | InitiativeStatus>('All');
  const [activeInitiative, setActiveInitiative] = useState<InitiativeItem | null>(null);

  const filtered = INITIATIVES_LIST.filter((item) => {
    const matchDim = dimFilter === 'all' || item.dimensionId === dimFilter;
    const matchStatus = statusFilter === 'All' || item.status === statusFilter;
    return matchDim && matchStatus;
  });

  return (
    <div className="bg-[#FAF7F2] py-14 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412] mb-2">
            Initiatives · Execution On The Ground
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1917]">
            Campaigns &amp; Field Projects
          </h1>
          <p className="text-base text-[#44403C] mt-2 max-w-2xl">
            Real projects across Sanatan Valley’s six dimensions—clearly marked as Completed,
            Ongoing, or Proposed.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="bg-white border border-[#E2D9CB] rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setDimFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                dimFilter === 'all' ? 'bg-[#1C1917] text-white' : 'bg-[#EFE9DF] text-[#44403C]'
              }`}
            >
              All Dimensions
            </button>
            {DIMENSIONS_FULL.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDimFilter(d.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                  dimFilter === d.id ? 'bg-[#1C1917] text-white' : 'bg-[#EFE9DF] text-[#44403C]'
                }`}
              >
                {d.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#EFE9DF] rounded-lg w-fit">
            {(['All', 'Completed', 'Ongoing', 'Proposed'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                  statusFilter === st ? 'bg-[#991B1B] text-white' : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Initiatives Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-[#E2D9CB] rounded-2xl p-10 text-center">
            <p className="font-display text-xl font-bold text-[#1C1917]">
              No initiatives match this filter
            </p>
            <button
              type="button"
              onClick={() => {
                setDimFilter('all');
                setStatusFilter('All');
              }}
              className="mt-3 text-xs font-semibold text-[#991B1B] underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[#E2D9CB] rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <SafeImg
                    src={item.image}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#57534E]">
                      <span
                        className={`font-semibold ${
                          item.status === 'Completed'
                            ? 'text-[#166534]'
                            : item.status === 'Ongoing'
                            ? 'text-[#9A3412]'
                            : 'text-[#57534E]'
                        }`}
                      >
                        {item.status}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.dimensionName}</span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#1C1917] mt-1.5">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#78716C] mt-1 inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {item.location} · {item.timeframe}
                    </p>
                    <p className="text-sm text-[#44403C] leading-relaxed mt-3">{item.summary}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#EFE9DF] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveInitiative(item)}
                    className="px-4 py-2 text-xs font-semibold bg-[#1C1917] text-white hover:bg-[#991B1B] rounded-md cursor-pointer"
                  >
                    Read Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('get-involved')}
                    className="text-xs font-semibold text-[#991B1B] hover:underline cursor-pointer"
                  >
                    Participate / Volunteer →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Initiative Detail View Modal */}
      {activeInitiative && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-[#FAF7F2] text-[#1C1917] max-w-2xl w-full rounded-2xl border border-[#D6CEBE] overflow-hidden shadow-2xl">
            <div className="px-6 py-5 border-b border-[#E2D9CB] flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#9A3412]">
                  {activeInitiative.status} · {activeInitiative.dimensionName} ·{' '}
                  {activeInitiative.timeframe}
                </p>
                <h3 className="font-display text-2xl font-bold mt-1">{activeInitiative.title}</h3>
              </div>
              <button
                type="button"
                aria-label="Close initiative details"
                onClick={() => setActiveInitiative(null)}
                className="p-2 rounded-md text-[#57534E] hover:bg-[#EFE9DF] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-5 max-h-[72vh] overflow-y-auto">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                  Background
                </p>
                <p className="text-sm text-[#44403C] leading-relaxed mt-1">
                  {activeInitiative.background}
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white border border-[#E2D9CB] rounded-xl p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#991B1B] mb-2">
                    Objectives
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#1C1917]">
                    {activeInitiative.objectives.map((o) => (
                      <li key={o} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#166534] shrink-0 mt-0.5" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white border border-[#E2D9CB] rounded-xl p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#991B1B] mb-2">
                    Key Activities
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#1C1917]">
                    {activeInitiative.activities.map((a) => (
                      <li key={a} className="flex items-start gap-2">
                        <ArrowRight className="w-3.5 h-3.5 text-[#C2410C] shrink-0 mt-0.5" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="bg-[#EFE9DF] rounded-xl p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                  Verified Results / Target
                </p>
                <p className="text-sm font-semibold text-[#1C1917] mt-1">
                  {activeInitiative.results}
                </p>
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActiveInitiative(null);
                    onNavigate('get-involved');
                  }}
                  className="px-5 py-2.5 text-xs font-semibold bg-[#991B1B] text-white hover:bg-[#7F1D1D] rounded-md cursor-pointer"
                >
                  Participate / Volunteer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 5. KNOWLEDGE & INSIGHTS (KNOWLEDGE CENTER)
 * ============================================================================ */
export const KnowledgePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [dimFilter, setDimFilter] = useState('all');
  const [selectedArticle, setSelectedArticle] = useState<KnowledgeArticle | null>(null);

  const featured = KNOWLEDGE_ARTICLES.find((a) => a.featured) || KNOWLEDGE_ARTICLES[0];

  const filtered = KNOWLEDGE_ARTICLES.filter((art) => {
    const matchDim = dimFilter === 'all' || art.dimensionId === dimFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchQ =
      !q ||
      art.title.toLowerCase().includes(q) ||
      art.summary.toLowerCase().includes(q) ||
      art.dimensionName.toLowerCase().includes(q);
    return matchDim && matchQ;
  });

  const handleDownloadArticle = (art: KnowledgeArticle) => {
    const content = [
      `SANATAN VALLEY — KNOWLEDGE CENTER RESOURCE`,
      `Title: ${art.title}`,
      `Category: ${art.category} | Dimension: ${art.dimensionName}`,
      `Author: ${art.author} | Date: ${art.date}`,
      ``,
      `SUMMARY`,
      art.summary,
      ``,
      `FULL BRIEF`,
      ...art.body,
      ``,
      `CITATIONS`,
      ...art.citations.map((c, i) => `${i + 1}. ${c}`),
    ].join('\n\n');
    triggerTextDownload(art.downloadableFilename, content);
  };

  return (
    <div className="bg-[#FAF7F2] py-14 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412] mb-2">
            Knowledge &amp; Insights · Knowledge Center
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1917]">
            Research, Policy Briefs &amp; Study Resources
          </h1>
        </div>

        {/* Featured Publication */}
        <div className="bg-[#552107] text-white rounded-2xl p-7 sm:p-9 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FDBA74]">
              Featured Publication · {featured.category} · {featured.dimensionName}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">{featured.title}</h2>
            <p className="text-sm text-white/85 leading-relaxed">{featured.summary}</p>
            <p className="text-xs text-[#FDE68A]">
              {featured.author} · {featured.date} · {featured.readTime}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <button
              type="button"
              onClick={() => setSelectedArticle(featured)}
              className="px-4 py-2.5 text-xs font-semibold bg-[#FBBF24] text-[#1C1917] hover:bg-[#FDE68A] rounded-md cursor-pointer"
            >
              Read Article
            </button>
            <button
              type="button"
              onClick={() => handleDownloadArticle(featured)}
              className="px-4 py-2.5 text-xs font-semibold border border-white/30 text-white hover:bg-white/10 rounded-md inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resource</span>
            </button>
          </div>
        </div>

        {/* Search & Dimension Filter */}
        <div className="bg-white border border-[#E2D9CB] rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search research briefs, topics, or dimensions..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-[#FAF7F2] border border-[#D6CEBE] rounded-lg focus:outline-none focus:border-[#C2410C]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setDimFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                dimFilter === 'all' ? 'bg-[#1C1917] text-white' : 'bg-[#EFE9DF] text-[#44403C]'
              }`}
            >
              All
            </button>
            {DIMENSIONS_FULL.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDimFilter(d.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                  dimFilter === d.id ? 'bg-[#1C1917] text-white' : 'bg-[#EFE9DF] text-[#44403C]'
                }`}
              >
                {d.name}
              </button>
            ))}
          </div>
        </div>

        {/* Articles & Downloadable Resources Feed */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((art) => (
            <div
              key={art.id}
              className="bg-white border border-[#E2D9CB] rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-[#78716C]">
                  <span className="font-semibold text-[#991B1B]">{art.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{art.dimensionName}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{art.readTime}</span>
                </p>
                <h3 className="font-display text-xl font-bold text-[#1C1917] mt-2">{art.title}</h3>
                <p className="text-sm text-[#44403C] leading-relaxed mt-2.5">{art.summary}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EFE9DF] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(art)}
                  className="px-3.5 py-2 text-xs font-semibold bg-[#1C1917] text-white hover:bg-[#991B1B] rounded-md inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read Article</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadArticle(art)}
                  className="px-3 py-2 text-xs font-semibold text-[#9A3412] hover:bg-[#EFE9DF] rounded-md inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Article Detail View Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-[#FAF7F2] text-[#1C1917] max-w-2xl w-full rounded-2xl border border-[#D6CEBE] overflow-hidden shadow-2xl">
            <div className="px-6 py-5 border-b border-[#E2D9CB] flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#9A3412]">
                  {selectedArticle.category} · {selectedArticle.dimensionName} ·{' '}
                  {selectedArticle.date}
                </p>
                <h3 className="font-display text-2xl font-bold mt-1">{selectedArticle.title}</h3>
                <p className="text-xs text-[#57534E] mt-1">
                  By {selectedArticle.author} · {selectedArticle.readTime}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setSelectedArticle(null)}
                className="p-2 rounded-md text-[#57534E] hover:bg-[#EFE9DF] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {selectedArticle.body.map((para, idx) => (
                <p key={idx} className="text-sm sm:text-base text-[#1C1917] leading-relaxed">
                  {para}
                </p>
              ))}
              <div className="bg-white border border-[#E2D9CB] rounded-xl p-4 mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412] mb-2">
                  Sources &amp; Citations
                </p>
                <ul className="list-disc pl-4 space-y-1 text-xs text-[#57534E]">
                  {selectedArticle.citations.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => handleDownloadArticle(selectedArticle)}
                  className="px-4 py-2 text-xs font-semibold bg-[#991B1B] text-white hover:bg-[#7F1D1D] rounded-md inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resource</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 6. MEDIA PAGE (Personal Publishing Spotlight + Submit Piece)
 * ============================================================================ */
export const MediaPage: React.FC = () => {
  const [pieces, setPieces] = useState<MediaPiece[]>(MEDIA_PIECES);
  const [dimFilter, setDimFilter] = useState('all');
  const [activePiece, setActivePiece] = useState<MediaPiece | null>(null);
  const [submitOpen, setSubmitOpen] = useState(false);
  const [newPiece, setNewPiece] = useState({
    title: '',
    author: '',
    dimensionId: 'gau-sankalp',
    excerpt: '',
  });
  const [submitMessage, setSubmitMessage] = useState('');

  const spotlight = pieces.find((p) => p.spotlight) || pieces[0];
  const filteredArchive = pieces.filter(
    (p) => dimFilter === 'all' || p.dimensionId === dimFilter
  );

  const handleCreatePiece = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPiece.title.trim() || !newPiece.author.trim() || !newPiece.excerpt.trim()) {
      setSubmitMessage('Please fill in your title, name, and reflection.');
      return;
    }
    const dimObj =
      DIMENSIONS_FULL.find((d) => d.id === newPiece.dimensionId) || DIMENSIONS_FULL[0];
    const created: MediaPiece = {
      id: `med-${Date.now()}`,
      title: newPiece.title.trim(),
      author: newPiece.author.trim(),
      authorRole: 'Community Contributor',
      dimensionId: dimObj.id,
      dimensionName: dimObj.name,
      date: 'December 2026',
      readTime: '3 min read',
      excerpt: newPiece.excerpt.trim(),
      body: [newPiece.excerpt.trim()],
      image: dimObj.image,
    };
    setPieces([created, ...pieces]);
    setNewPiece({ title: '', author: '', dimensionId: 'gau-sankalp', excerpt: '' });
    setSubmitMessage('');
    setSubmitOpen(false);
  };

  return (
    <div className="bg-[#FAF7F2] py-14 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412] mb-2">
              Media · Personal Publishing Spotlight
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1917]">
              First-Person Essays &amp; Field Voices
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setSubmitOpen(true)}
            className="px-4 py-2.5 text-xs font-semibold bg-[#991B1B] text-white hover:bg-[#7F1D1D] rounded-md inline-flex items-center gap-2 whitespace-nowrap cursor-pointer w-fit"
          >
            <PenLine className="w-3.5 h-3.5" />
            <span>Submit Your Piece</span>
          </button>
        </div>

        {/* Spotlight Hero Piece */}
        <div className="bg-white border border-[#E2D9CB] rounded-2xl overflow-hidden grid lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SafeImg
              src={spotlight.image}
              alt={spotlight.title}
              fallbackTitle={spotlight.author}
              className="w-full h-72 lg:h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#9A3412]">
                Spotlight Essay · {spotlight.dimensionName} · {spotlight.date}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1917] mt-2">
                {spotlight.title}
              </h2>
              <p className="text-xs text-[#57534E] mt-1">
                By {spotlight.author} ({spotlight.authorRole}) · {spotlight.readTime}
              </p>
              <p className="text-base text-[#44403C] leading-relaxed mt-4">{spotlight.excerpt}</p>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => setActivePiece(spotlight)}
                className="px-5 py-2.5 text-xs font-semibold bg-[#1C1917] text-white hover:bg-[#991B1B] rounded-md cursor-pointer"
              >
                Read Spotlight
              </button>
            </div>
          </div>
        </div>

        {/* Filter Bar + Archive */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setDimFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                dimFilter === 'all' ? 'bg-[#1C1917] text-white' : 'bg-[#EFE9DF] text-[#44403C]'
              }`}
            >
              All Voices
            </button>
            {DIMENSIONS_FULL.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDimFilter(d.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                  dimFilter === d.id ? 'bg-[#1C1917] text-white' : 'bg-[#EFE9DF] text-[#44403C]'
                }`}
              >
                {d.name}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArchive.map((piece) => (
              <div
                key={piece.id}
                className="bg-white border border-[#E2D9CB] rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#78716C]">
                    <span className="font-semibold text-[#9A3412]">{piece.dimensionName}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{piece.date}</span>
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#1C1917] mt-2">
                    {piece.title}
                  </h3>
                  <p className="text-xs text-[#57534E] mt-1">
                    {piece.author} · {piece.authorRole}
                  </p>
                  <p className="text-sm text-[#44403C] leading-relaxed mt-3">{piece.excerpt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePiece(piece)}
                  className="mt-5 text-xs font-semibold text-[#991B1B] hover:underline text-left cursor-pointer"
                >
                  Read Full Essay →
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Contributor Guidelines */}
        <div className="bg-[#F5F0E7] border border-[#E2D9CB] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-xl font-bold text-[#1C1917]">
              Contributor Submission Guidelines
            </h3>
            <p className="text-sm text-[#44403C] mt-1 max-w-2xl">
              Farmers, volunteers, teachers, and panjrapole caretakers are invited to share
              authentic 400–900 word field notes grounded in lived experience across our six
              dimensions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSubmitOpen(true)}
            className="px-4 py-2.5 text-xs font-semibold bg-[#1C1917] text-white hover:bg-[#991B1B] rounded-md whitespace-nowrap cursor-pointer"
          >
            Submit Your Piece
          </button>
        </div>
      </div>

      {/* Piece Reader Modal */}
      {activePiece && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-[#FAF7F2] text-[#1C1917] max-w-2xl w-full rounded-2xl border border-[#D6CEBE] overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E2D9CB] flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#9A3412]">
                  {activePiece.dimensionName} · {activePiece.date} · {activePiece.readTime}
                </p>
                <h3 className="font-display text-2xl font-bold mt-1">{activePiece.title}</h3>
                <p className="text-xs text-[#57534E] mt-1">
                  By {activePiece.author} · {activePiece.authorRole}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close essay"
                onClick={() => setActivePiece(null)}
                className="p-2 rounded-md text-[#57534E] hover:bg-[#EFE9DF] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {activePiece.body.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-base text-[#1C1917] leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Submit Piece Modal */}
      {submitOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-[#FAF7F2] text-[#1C1917] max-w-lg w-full rounded-2xl border border-[#D6CEBE] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2D9CB] flex items-center justify-between">
              <h3 className="font-display text-xl font-bold">Submit Personal Field Essay</h3>
              <button
                type="button"
                aria-label="Close submission modal"
                onClick={() => setSubmitOpen(false)}
                className="p-1.5 rounded-md text-[#57534E] hover:bg-[#EFE9DF] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreatePiece} className="p-6 space-y-4">
              {submitMessage && (
                <p className="text-xs text-[#991B1B] bg-[#FEE2E2] px-3 py-2 rounded-md">
                  {submitMessage}
                </p>
              )}
              <div>
                <label className="block text-xs font-semibold mb-1">Essay Title</label>
                <input
                  type="text"
                  value={newPiece.title}
                  onChange={(e) => setNewPiece({ ...newPiece, title: e.target.value })}
                  placeholder="e.g., Restoring Our Village Stepwell"
                  className="w-full px-3.5 py-2 text-sm bg-white border border-[#D6CEBE] rounded-md"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Your Name</label>
                  <input
                    type="text"
                    value={newPiece.author}
                    onChange={(e) => setNewPiece({ ...newPiece, author: e.target.value })}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#D6CEBE] rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Dimension</label>
                  <select
                    value={newPiece.dimensionId}
                    onChange={(e) => setNewPiece({ ...newPiece, dimensionId: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#D6CEBE] rounded-md"
                  >
                    {DIMENSIONS_FULL.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Your Field Note / Story</label>
                <textarea
                  rows={4}
                  value={newPiece.excerpt}
                  onChange={(e) => setNewPiece({ ...newPiece, excerpt: e.target.value })}
                  placeholder="Share your lived experience..."
                  className="w-full px-3.5 py-2 text-sm bg-white border border-[#D6CEBE] rounded-md"
                />
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSubmitOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-[#57534E] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold bg-[#991B1B] text-white rounded-md cursor-pointer"
                >
                  Publish to Archive
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 7. OUR IMPACT PAGE (Verified Milestones, Case Studies & Photo Docs)
 * ============================================================================ */
export const ImpactPage: React.FC<SecondaryProps> = ({ onNavigate }) => {
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string } | null>(null);

  return (
    <div className="bg-[#FAF7F2] py-14 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412] mb-2">
              Our Impact · Verified Outcomes
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1917]">
              Documented Field Work &amp; Community Stories
            </h1>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => onNavigate('initiatives')}
              className="px-4 py-2 text-xs font-semibold bg-[#1C1917] text-white hover:bg-[#991B1B] rounded-md cursor-pointer"
            >
              Explore Initiatives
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

        {/* Initiative-wise Verified Achievements */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { metric: '42', label: 'Partner Gaushalas', detail: '8,500+ native cattle supported' },
            { metric: '26', label: 'Check-Dams Desilted', detail: 'Across Surendranagar & Saurashtra' },
            { metric: '14', label: 'Digital Study Kendras', detail: '3,200+ rural students mentored' },
            { metric: '64', label: 'Preventive Health Camps', detail: '6,500+ sunrise Yoga participants' },
          ].map((item) => (
            <div key={item.label} className="bg-white border border-[#E2D9CB] rounded-2xl p-6">
              <p className="font-mono-tabular text-3xl sm:text-4xl font-bold text-[#991B1B]">
                {item.metric}
              </p>
              <p className="font-display text-lg font-bold text-[#1C1917] mt-1">{item.label}</p>
              <p className="text-xs text-[#57534E] mt-1">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Case Studies */}
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1917] mb-6">
            Before &amp; After Case Studies
          </h2>
          <div className="grid lg:grid-cols-3 gap-6">
            {IMPACT_CASE_STUDIES.map((cs) => (
              <div
                key={cs.id}
                className="bg-white border border-[#E2D9CB] rounded-2xl overflow-hidden flex flex-col"
              >
                <SafeImg
                  src={cs.image}
                  alt={cs.title}
                  fallbackTitle={cs.title}
                  className="w-full h-44 object-cover"
                />
                <div className="p-6 space-y-3 flex-1">
                  <p className="text-xs font-semibold text-[#9A3412]">
                    {cs.dimensionName} · {cs.location}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#1C1917]">{cs.title}</h3>
                  <p className="text-xs text-[#57534E]">
                    <strong className="text-[#1C1917]">Before:</strong> {cs.beforeState}
                  </p>
                  <p className="text-xs text-[#57534E]">
                    <strong className="text-[#1C1917]">Action:</strong> {cs.intervention}
                  </p>
                  <p className="text-xs font-semibold text-[#166534] pt-2 border-t border-[#EFE9DF]">
                    Outcome: {cs.outcome}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Photo Documentation */}
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1917] mb-6">
            Photo Documentation
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { src: '/assets/extracted/gallery_community_gau.jpg', title: 'Community Gau Seva Drive' },
              { src: '/assets/extracted/gaushala_pasture.jpg', title: 'Rotational Gir Pasture' },
              { src: '/assets/extracted/somnath_mandir_sunset.jpg', title: 'Heritage Corridor Stewardship' },
              { src: '/assets/extracted/gujarat_map.jpg', title: '34-District Field Mapping' },
            ].map((photo) => (
              <button
                key={photo.title}
                type="button"
                onClick={() => setLightboxImg(photo)}
                className="group relative rounded-xl overflow-hidden border border-[#E2D9CB] bg-white text-left cursor-pointer"
              >
                <SafeImg
                  src={photo.src}
                  alt={photo.title}
                  fallbackTitle={photo.title}
                  className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-2.5 right-2.5 p-1.5 rounded bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
                <p className="p-3 text-xs font-semibold text-[#1C1917]">{photo.title}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {lightboxImg && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-[#1C1917] text-white max-w-3xl w-full rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/15">
              <p className="text-sm font-semibold">{lightboxImg.title}</p>
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                className="p-1 text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.title}
              className="w-full max-h-[70vh] object-contain bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 8. GET INVOLVED PAGE (6 Participation Tracks + Working Interactive Poll + Form)
 * ============================================================================ */
export const GetInvolvedPage: React.FC = () => {
  const [selectedTrack, setSelectedTrack] = useState(PARTICIPATION_TRACKS[0].id);
  const [pollVotes, setPollVotes] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('sv_poll_votes_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback below
      }
    }
    const init: Record<string, number> = {};
    INITIAL_COMMUNITY_POLL.options.forEach((o) => {
      init[o.id] = o.initialVotes;
    });
    return init;
  });
  const [votedOptionId, setVotedOptionId] = useState<string | null>(() =>
    localStorage.getItem('sv_poll_voted_option')
  );
  const [choiceId, setChoiceId] = useState<string>(INITIAL_COMMUNITY_POLL.options[0].id);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    mobile: '',
    city: '',
    interest: DIMENSIONS_FULL[0].name,
    message: '',
    consent: false,
  });
  const [formError, setFormError] = useState('');
  const [formDone, setFormDone] = useState(false);

  const totalVotes = Object.values(pollVotes).reduce((sum, n) => sum + n, 0);

  useEffect(() => {
    localStorage.setItem('sv_poll_votes_v1', JSON.stringify(pollVotes));
  }, [pollVotes]);

  const handleVote = () => {
    if (votedOptionId) return;
    const updated = {
      ...pollVotes,
      [choiceId]: (pollVotes[choiceId] || 0) + 1,
    };
    setPollVotes(updated);
    setVotedOptionId(choiceId);
    localStorage.setItem('sv_poll_voted_option', choiceId);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.mobile.trim() || !formState.email.trim()) {
      setFormError('Please enter your Name, Email, and Mobile number.');
      return;
    }
    if (!formState.consent) {
      setFormError('Please accept the privacy consent notice before submitting.');
      return;
    }
    setFormError('');
    setFormDone(true);
  };

  return (
    <div className="bg-[#FAF7F2] py-14 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412] mb-2">
            Get Involved · Community Action &amp; Polling
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1917]">
            Participate in Sanatan Valley
          </h1>
        </div>

        {/* 6 Participation Tracks */}
        <div>
          <h2 className="font-display text-2xl font-bold text-[#1C1917] mb-4">
            Select a Participation Track
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PARTICIPATION_TRACKS.map((track) => {
              const active = selectedTrack === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedTrack(track.id)}
                  className={`text-left p-5 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1C1917] text-white border-[#1C1917]'
                      : 'bg-white text-[#1C1917] border-[#E2D9CB] hover:border-[#C2410C]'
                  }`}
                >
                  <p className="font-display text-lg font-bold">{track.title}</p>
                  <p
                    className={`text-xs sm:text-sm mt-1.5 leading-relaxed ${
                      active ? 'text-white/85' : 'text-[#57534E]'
                    }`}
                  >
                    {track.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Poll + Participation Form Split */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Poll Module */}
          <div className="lg:col-span-5 bg-white border border-[#E2D9CB] rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#991B1B]">
              <Vote className="w-4 h-4" />
              <span>Interactive Community Poll</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-[#1C1917]">
              {INITIAL_COMMUNITY_POLL.question}
            </h3>
            <p className="text-xs text-[#57534E]">{INITIAL_COMMUNITY_POLL.context}</p>

            <div className="space-y-3">
              {INITIAL_COMMUNITY_POLL.options.map((opt) => {
                const count = pollVotes[opt.id] || 0;
                const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                const isSelected = choiceId === opt.id;
                const isVoted = votedOptionId === opt.id;

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(votedOptionId)}
                    onClick={() => setChoiceId(opt.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors ${
                      votedOptionId
                        ? isVoted
                          ? 'border-[#991B1B] bg-[#FAF7F2] cursor-default'
                          : 'border-[#E2D9CB] bg-white cursor-default'
                        : isSelected
                        ? 'border-[#991B1B] bg-[#FAF7F2] cursor-pointer'
                        : 'border-[#E2D9CB] hover:border-[#C2410C] cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-medium text-[#1C1917]">
                      <span>{opt.label}</span>
                      {votedOptionId && (
                        <span className="font-mono-tabular font-bold text-[#991B1B]">{pct}%</span>
                      )}
                    </div>
                    {votedOptionId && (
                      <div className="mt-2 h-2 w-full bg-[#EFE9DF] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#C2410C]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {votedOptionId ? (
              <p className="text-xs font-medium text-[#166534]">
                Thank you for voting · {totalVotes.toLocaleString()} total community responses
                recorded.
              </p>
            ) : (
              <button
                type="button"
                onClick={handleVote}
                className="w-full py-3 text-xs font-semibold bg-[#991B1B] text-white hover:bg-[#7F1D1D] rounded-lg cursor-pointer"
              >
                Vote in Poll
              </button>
            )}
          </div>

          {/* Participation Form */}
          <div className="lg:col-span-7 bg-white border border-[#E2D9CB] rounded-2xl p-6 sm:p-8">
            <h3 className="font-display text-2xl font-bold text-[#1C1917] mb-1">
              Submit Participation Form
            </h3>
            <p className="text-xs text-[#57534E] mb-6">
              Selected Track:{' '}
              <strong className="text-[#991B1B]">
                {PARTICIPATION_TRACKS.find((t) => t.id === selectedTrack)?.title}
              </strong>
            </p>

            {formDone ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#166534] mx-auto" />
                <h4 className="font-display text-2xl font-bold text-[#1C1917]">
                  Registration Received, {formState.name}
                </h4>
                <p className="text-sm text-[#44403C] max-w-md mx-auto">
                  Our regional coordinators in {formState.city || 'Gujarat'} will connect with you
                  regarding your interest in {formState.interest}.
                </p>
                <button
                  type="button"
                  onClick={() => setFormDone(false)}
                  className="px-4 py-2 text-xs font-semibold bg-[#1C1917] text-white rounded-md cursor-pointer"
                >
                  Submit Another Entry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {formError && (
                  <p className="text-xs text-[#991B1B] bg-[#FEE2E2] px-3 py-2 rounded-md">
                    {formError}
                  </p>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Full Name</label>
                    <input
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#D6CEBE] rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Email Address</label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#D6CEBE] rounded-md"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Mobile Number</label>
                    <input
                      type="tel"
                      value={formState.mobile}
                      onChange={(e) => setFormState({ ...formState, mobile: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#D6CEBE] rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">City / District</label>
                    <input
                      type="text"
                      value={formState.city}
                      onChange={(e) => setFormState({ ...formState, city: e.target.value })}
                      placeholder="e.g., Ahmedabad, Anand"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#D6CEBE] rounded-md"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Primary Interest</label>
                  <select
                    value={formState.interest}
                    onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#D6CEBE] rounded-md"
                  >
                    {DIMENSIONS_FULL.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Message</label>
                  <textarea
                    rows={3}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="How would you like to collaborate?"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#D6CEBE] rounded-md"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#57534E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formState.consent}
                    onChange={(e) => setFormState({ ...formState, consent: e.target.checked })}
                    className="mt-0.5"
                  />
                  <span>
                    I consent to Sanatan Valley storing my inquiry details strictly for community
                    coordination in accordance with the Privacy Policy.
                  </span>
                </label>

                <button
                  type="submit"
                  className="px-6 py-3 text-xs font-semibold bg-[#1C1917] text-white hover:bg-[#991B1B] rounded-md cursor-pointer"
                >
                  Submit Form
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 9. CONTACT US PAGE
 * ============================================================================ */
export const ContactPage: React.FC = () => {
  const [enquiryType, setEnquiryType] = useState<'general' | 'partnership'>('general');
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-[#FAF7F2] py-14 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412] mb-2">
              Contact Us · Direct Outreach
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1917]">
              Connect With Sanatan Valley &amp; Public Office
            </h1>
            <p className="text-sm text-[#44403C] mt-2 leading-relaxed">
              Reach our regional coordination desk for citizen inquiries, gaushala or school
              partnerships, and knowledge collaborations.
            </p>
          </div>

          <div className="bg-white border border-[#E2D9CB] rounded-2xl p-6 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#991B1B] shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[#1C1917]">Regional Coordination Center</p>
                <p className="text-[#57534E]">
                  Sanatan Valley Public Seva Kendra, Gandhinagar–Ahmedabad Corridor, Gujarat, India
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#991B1B] shrink-0" />
              <span className="text-[#44403C]">contact@sanatanvalley.org</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#991B1B] shrink-0" />
              <span className="font-mono-tabular text-[#44403C]">+91 (079) 2640-2047</span>
            </div>
          </div>

          <div className="bg-white border border-[#E2D9CB] rounded-2xl p-4">
            <SafeImg
              src="/assets/extracted/gujarat_map.jpg"
              alt="Gujarat coordination footprint"
              fallbackTitle="Gujarat Map"
              className="w-full h-56 object-contain"
            />
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#E2D9CB] rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2 p-1 bg-[#EFE9DF] rounded-lg w-fit mb-6">
            <button
              type="button"
              onClick={() => {
                setEnquiryType('general');
                setSent(false);
              }}
              className={`px-4 py-2 text-xs font-semibold rounded-md cursor-pointer ${
                enquiryType === 'general' ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'
              }`}
            >
              Send Enquiry
            </button>
            <button
              type="button"
              onClick={() => {
                setEnquiryType('partnership');
                setSent(false);
              }}
              className={`px-4 py-2 text-xs font-semibold rounded-md cursor-pointer ${
                enquiryType === 'partnership' ? 'bg-[#991B1B] text-white' : 'text-[#57534E]'
              }`}
            >
              Partnership Enquiry
            </button>
          </div>

          {sent ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#166534] mx-auto" />
              <h2 className="font-display text-2xl font-bold text-[#1C1917]">
                {enquiryType === 'partnership' ? 'Partnership Proposal Sent' : 'Enquiry Sent'}
              </h2>
              <p className="text-sm text-[#44403C]">
                Thank you for writing to us. Our desk responds within two working days.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Full Name</label>
                  <input
                    required
                    type="text"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#D6CEBE] rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {enquiryType === 'partnership' ? 'Organization / Trust' : 'Email'}
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#D6CEBE] rounded-md"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Email or Phone</label>
                <input
                  required
                  type="text"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#D6CEBE] rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Message</label>
                <textarea
                  required
                  rows={4}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#D6CEBE] rounded-md"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 text-xs font-semibold bg-[#991B1B] text-white hover:bg-[#7F1D1D] rounded-md cursor-pointer"
              >
                {enquiryType === 'partnership' ? 'Submit Partnership Enquiry' : 'Send Enquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 10. PRIVACY POLICY & TERMS PAGE
 * ============================================================================ */
export const PrivacyTermsPage: React.FC = () => {
  return (
    <div className="bg-[#FAF7F2] py-14 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412] mb-2">
            Compliance &amp; Governance
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1917]">
            Privacy Policy &amp; Terms of Use
          </h1>
        </div>

        <section className="bg-white border border-[#E2D9CB] rounded-2xl p-6 sm:p-8 space-y-3">
          <h2 className="font-display text-2xl font-bold text-[#1C1917]">1. Privacy Policy</h2>
          <p className="text-sm text-[#44403C] leading-relaxed">
            Information voluntarily submitted through our Participation Form, Media submissions, or
            Contact forms (such as your name, email, phone number, and district) is used solely to
            coordinate community volunteering, event RSVPs, and institutional partnerships. We never
            sell or rent citizen contact records to third parties.
          </p>
          <p className="text-sm text-[#44403C] leading-relaxed">
            Community Poll votes are aggregated anonymously to surface regional priorities across
            Gujarat without tracking personal identities.
          </p>
        </section>

        <section className="bg-white border border-[#E2D9CB] rounded-2xl p-6 sm:p-8 space-y-3">
          <h2 className="font-display text-2xl font-bold text-[#1C1917]">
            2. Terms &amp; Conditions
          </h2>
          <p className="text-sm text-[#44403C] leading-relaxed">
            Research briefs, downloadable study guides, and educational articles published in the
            Sanatan Valley Knowledge Center may be shared for non-commercial civic, academic, and
            community outreach purposes with proper attribution.
          </p>
        </section>

        <section className="bg-white border border-[#E2D9CB] rounded-2xl p-6 sm:p-8 space-y-2">
          <h2 className="font-display text-xl font-bold text-[#1C1917]">
            3. Compliance &amp; Data Requests
          </h2>
          <p className="text-sm text-[#44403C]">
            To update or delete your community registration details, email{' '}
            <strong className="text-[#1C1917]">contact@sanatanvalley.org</strong>.
          </p>
        </section>
      </div>
    </div>
  );
};
