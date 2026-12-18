import React, { useState, useEffect, useCallback, useRef } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { LayoutsPartOne } from './components/LayoutsPartOne';
import { LayoutsPartTwo } from './components/LayoutsPartTwo';
import { DimensionsHubAndDetail } from './components/PagesPrimary';
import { SanatanFooter, SanatanHeader } from './components/SanatanHeaderFooter';
import { LAYOUT_CHAPTERS } from './data/politicalDossier';
import { DIMENSIONS_FULL, SANATAN_MEANING, type SitePageId } from './data/sanatanValleyData';

const VALID_PAGES: SitePageId[] = [
  'home',
  'about',
  'dimensions',
  'dimension-detail',
  'initiatives',
  'knowledge',
  'media',
  'impact',
  'get-involved',
  'contact',
  'privacy',
  'profile-reference',
];

function parseHashRoute(): { page: SitePageId; dimensionId?: string; sectionId?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) {
    return { page: 'profile-reference' };
  }
  const [routePart, anchorPart] = raw.split('#');
  const segments = routePart.split('/').filter(Boolean);
  const first = segments[0];

  if (!first || first === 'profile') {
    return { page: 'profile-reference', sectionId: anchorPart || segments[1] };
  }
  if (first === 'dimensions' && segments[1]) {
    const dimExists = DIMENSIONS_FULL.some((d) => d.id === segments[1]);
    return {
      page: 'dimension-detail',
      dimensionId: dimExists ? segments[1] : DIMENSIONS_FULL[0].id,
    };
  }
  if (VALID_PAGES.includes(first as SitePageId)) {
    return { page: first as SitePageId };
  }
  return { page: 'profile-reference' };
}

function buildHashRoute(page: SitePageId, dimensionId?: string, sectionId?: string): string {
  if (page === 'profile-reference') {
    return sectionId ? `#/profile#${sectionId}` : '#/profile';
  }
  if (page === 'dimension-detail') {
    return `#/dimensions/${dimensionId || DIMENSIONS_FULL[0].id}`;
  }
  return `#/${page}`;
}

export default function App() {
  const initialRoute = parseHashRoute();
  const profileScrollerRef = useRef<HTMLElement | null>(null);
  const [currentPage, setCurrentPage] = useState<SitePageId>(initialRoute.page);
  const [selectedDimensionId, setSelectedDimensionId] = useState<string>(
    initialRoute.dimensionId || 'gau-sankalp'
  );

  // State for Reference Political Profile Mode
  const [refFocusedLayout, setRefFocusedLayout] = useState<string | null>(null);
  const [profileScrollLocked, setProfileScrollLocked] = useState(false);
  const [pledgeOpen, setPledgeOpen] = useState(false);
  const [pledgeSubmitted, setPledgeSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    district: 'Ahmedabad',
    phoneOrEmail: '',
    interest: 'Gau-Sankalp & Gaushala Seva',
  });
  const [formError, setFormError] = useState('');

  const handleNavigate = useCallback(
    (page: SitePageId, dimensionId?: string, sectionId?: string) => {
      const targetDim = dimensionId || selectedDimensionId;
      if (dimensionId) {
        setSelectedDimensionId(dimensionId);
      }
      setCurrentPage(page);
      const nextHash = buildHashRoute(page, targetDim, sectionId);
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }

      if (page === 'profile-reference' && sectionId) {
        setRefFocusedLayout(null);
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
          }
        }, 60);
      } else if (page === 'profile-reference') {
        profileScrollerRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [selectedDimensionId]
  );

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/profile');
    }
    const onHashChange = () => {
      const parsed = parseHashRoute();
      if (parsed.dimensionId) {
        setSelectedDimensionId(parsed.dimensionId);
      }
      setCurrentPage(parsed.page);
      if (parsed.page === 'profile-reference' && parsed.sectionId) {
        setTimeout(() => {
          const el = document.getElementById(parsed.sectionId!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
          }
        }, 60);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (currentPage !== 'profile-reference') return;

    const scroller = profileScrollerRef.current;
    if (!scroller) return;

    let wheelGestureActive = false;
    let wheelGestureTimer: number | undefined;

    const handleWheel = (event: WheelEvent) => {
      if (profileScrollLocked) {
        event.preventDefault();
        window.clearTimeout(wheelGestureTimer);
        wheelGestureActive = false;
        return;
      }

      const verticalDominant = Math.abs(event.deltaY) >= Math.abs(event.deltaX);
      const targetSection =
        event.target instanceof Element ? event.target.closest('section') : null;
      if (
        verticalDominant &&
        targetSection?.id === 'layout-10' &&
        event.deltaY !== 0
      ) {
        const canScrollVertically =
          event.deltaY < 0
            ? targetSection.scrollTop > 0
            : targetSection.scrollTop + targetSection.clientHeight < targetSection.scrollHeight - 1;
        if (canScrollVertically) {
          window.clearTimeout(wheelGestureTimer);
          wheelGestureActive = false;
          return;
        }
      }

      if (event.ctrlKey) return;

      const delta = verticalDominant ? event.deltaY : event.deltaX;
      if (delta === 0) return;

      event.preventDefault();
      if (!wheelGestureActive) {
        wheelGestureActive = true;
        const panelWidth = scroller.clientWidth;
        const currentPanel = Math.round(scroller.scrollLeft / panelWidth);
        const lastPanel = Math.round((scroller.scrollWidth - panelWidth) / panelWidth);
        const nextPanel = Math.max(0, Math.min(lastPanel, currentPanel + Math.sign(delta)));
        scroller.scrollTo({ left: nextPanel * panelWidth, behavior: 'smooth' });
      }

      window.clearTimeout(wheelGestureTimer);
      wheelGestureTimer = window.setTimeout(() => {
        wheelGestureActive = false;
      }, 260);
    };

    scroller.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      scroller.removeEventListener('wheel', handleWheel);
      window.clearTimeout(wheelGestureTimer);
    };
  }, [currentPage, profileScrollLocked]);

  const handleSelectDimension = (dimId: string) => {
    handleNavigate('dimension-detail', dimId);
  };

  const handleDownloadProfile = () => {
    const profileDossier = [
      '====================================================================',
      'JAY KRUSHNA — POLITICAL PROFILE & SANATAN VALLEY VISION DOSSIER',
      'Public Servant · Gujarat · BJP',
      '====================================================================',
      '',
      '1. LEADERSHIP MAXIMS',
      '- "Seva pehle, rajneeti baad mein."',
      '- "Every Village, Every Voice."',
      '- "Roots in Sanatan, eyes on tomorrow."',
      '- "Business built trust, seva built purpose."',
      '',
      '2. SANATAN VALLEY CORE PURPOSE',
      `- Sanatan: ${SANATAN_MEANING.sanatan}`,
      `- Valley: ${SANATAN_MEANING.valley}`,
      `- Core Purpose: ${SANATAN_MEANING.corePurpose}`,
      '',
      '3. VERIFIED PUBLIC FOOTPRINT IN GUJARAT',
      '- 185+ Gram Sabhas & Jan Samvad Yatras Hosted',
      '- 42 Gaushalas & Panjrapoles Connected (8,500+ native cattle)',
      '- 26 Village Check-Dams Desilted',
      '- 14 Evening Digital Study Kendras (3,200+ rural students)',
      '- 5,000+ Active Youth & Karyakarta Volunteers',
      '',
      '4. SIX WORKING DIMENSIONS (TARGET 2047)',
      ...DIMENSIONS_FULL.map(
        (d) => `- ${d.number}. ${d.name}: ${d.shortTagline} (${d.purpose})`
      ),
      '',
      'Contact: contact@sanatanvalley.org | Gandhinagar-Ahmedabad Corridor, Gujarat',
    ].join('\n');

    const blob = new Blob([profileDossier], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Jay-Krushna-Sanatan-Valley-Profile.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleRefSelectLayout = (layoutId: string) => {
    if (refFocusedLayout) {
      setRefFocusedLayout(layoutId);
      profileScrollerRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(layoutId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
      }
    }
  };

  const handleRefToggleFocus = (layoutId: string | null) => {
    setRefFocusedLayout(layoutId);
    if (layoutId) {
      profileScrollerRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const handlePledgeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phoneOrEmail.trim()) {
      setFormError('Please enter your full name and a valid mobile number or email.');
      return;
    }
    setFormError('');
    setPledgeSubmitted(true);
  };

  /* --------------------------------------------------------------------------
   * REFERENCE POLITICAL PROFILE MODE (Preserves complete 11-Section Design)
   * -------------------------------------------------------------------------- */
  if (currentPage === 'profile-reference') {
    const visibleLayouts = new Set<string>(
      refFocusedLayout ? [refFocusedLayout] : LAYOUT_CHAPTERS.map((c) => c.id)
    );

    return (
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1C1917] profile-section-list-root">
        <main
          ref={profileScrollerRef}
          className={`profile-section-list flex-1${
            profileScrollLocked ? ' profile-section-list--locked' : ''
          }`}
          aria-label="Profile sections"
          tabIndex={0}
          onKeyDown={(event) => {
            if (
              profileScrollLocked &&
              ['ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(
                event.key
              )
            ) {
              event.preventDefault();
            }
          }}
        >
          <LayoutsPartOne
            visibleLayouts={visibleLayouts}
            onJumpToLayout={handleRefSelectLayout}
            onIntroGateChange={setProfileScrollLocked}
            onOpenPledge={() => {
              setPledgeSubmitted(false);
              setPledgeOpen(true);
            }}
            onNavigateToSite={handleNavigate}
          />
          <LayoutsPartTwo
            visibleLayouts={visibleLayouts}
            onJumpToLayout={handleRefSelectLayout}
            onOpenPledge={() => {
              setPledgeSubmitted(false);
              setPledgeOpen(true);
            }}
            onNavigateToSite={handleNavigate}
          />
        </main>

        {/* Pledge Modal for Reference Mode */}
        {pledgeOpen && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div className="bg-[#FAF7F2] text-[#1C1917] max-w-lg w-full rounded-2xl border border-[#D6CEBE] shadow-2xl overflow-hidden">
              <div className="px-6 py-5 border-b border-[#E2D9CB] flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                    Me Sanatani Hu · Citizen Connect
                  </p>
                  <h3 className="font-display text-2xl font-bold mt-0.5">
                    Join Jay Krushna’s Seva Mission
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close form"
                  onClick={() => setPledgeOpen(false)}
                  className="p-2 rounded-md text-[#57534E] hover:bg-[#EFE9DF] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {pledgeSubmitted ? (
                <div className="p-8 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#166534] mx-auto" />
                  <h4 className="font-display text-2xl font-bold">
                    Sankalp Registered, {formData.fullName}
                  </h4>
                  <p className="text-sm text-[#57534E]">
                    Thank you for joining the {formData.interest} wing in {formData.district}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setPledgeOpen(false)}
                    className="px-5 py-2.5 text-sm font-semibold bg-[#1C1917] text-white rounded-md cursor-pointer"
                  >
                    Return to Profile
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePledgeSubmit} className="p-6 space-y-4">
                  {formError && (
                    <p className="text-xs font-medium text-[#991B1B] bg-[#FEE2E2] px-3 py-2 rounded-md">
                      {formError}
                    </p>
                  )}
                  <div>
                    <label className="block text-xs font-semibold mb-1">Full Name</label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Enter your full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6CEBE] rounded-md"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">Gujarat District</label>
                      <select
                        value={formData.district}
                        onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6CEBE] rounded-md"
                      >
                        <option>Ahmedabad</option>
                        <option>Gandhinagar</option>
                        <option>Anand</option>
                        <option>Mehsana</option>
                        <option>Rajkot</option>
                        <option>Surat</option>
                        <option>Vadodara</option>
                        <option>Kutch</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Mobile or Email</label>
                      <input
                        type="text"
                        value={formData.phoneOrEmail}
                        onChange={(e) => setFormData({ ...formData, phoneOrEmail: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6CEBE] rounded-md"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setPledgeOpen(false)}
                      className="px-4 py-2.5 text-xs font-medium text-[#57534E] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 text-xs font-semibold bg-[#C2410C] text-white rounded-md cursor-pointer"
                    >
                      Submit Pledge
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (currentPage === 'dimensions' || currentPage === 'dimension-detail') {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1C1917]">
        <SanatanHeader currentPage={currentPage} onNavigate={handleNavigate} />
        <main className="flex-1">
          <DimensionsHubAndDetail
            mode={currentPage === 'dimensions' ? 'overview' : 'detail'}
            selectedDimensionId={selectedDimensionId}
            onSelectDimension={handleSelectDimension}
            onNavigate={handleNavigate}
          />
        </main>
        <SanatanFooter onNavigate={handleNavigate} />
      </div>
    );
  }

  /* --------------------------------------------------------------------------
   * SANATAN VALLEY WEBSITE BRIEF ARCHITECTURE
   * -------------------------------------------------------------------------- */
  // return (
  //   <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1C1917]">
  //     <SanatanHeader currentPage={currentPage} onNavigate={handleNavigate} />

  //     <main className="flex-1">
  //       {currentPage === 'home' && (
  //         <HomePage
  //           onNavigate={handleNavigate}
  //           selectedDimensionId={selectedDimensionId}
  //           onSelectDimension={handleSelectDimension}
  //           onDownloadProfile={handleDownloadProfile}
  //         />
  //       )}
  //       {currentPage === 'about' && (
  //         <AboutPage
  //           onNavigate={handleNavigate}
  //           selectedDimensionId={selectedDimensionId}
  //           onSelectDimension={handleSelectDimension}
  //           onDownloadProfile={handleDownloadProfile}
  //         />
  //       )}
  //       {currentPage === 'dimensions' && (
  //         <DimensionsHubAndDetail
  //           mode="overview"
  //           selectedDimensionId={selectedDimensionId}
  //           onSelectDimension={handleSelectDimension}
  //           onNavigate={handleNavigate}
  //         />
  //       )}
  //       {currentPage === 'dimension-detail' && (
  //         <DimensionsHubAndDetail
  //           mode="detail"
  //           selectedDimensionId={selectedDimensionId}
  //           onSelectDimension={handleSelectDimension}
  //           onNavigate={handleNavigate}
  //         />
  //       )}
  //       {currentPage === 'initiatives' && <InitiativesPage onNavigate={handleNavigate} />}
  //       {currentPage === 'knowledge' && <KnowledgePage />}
  //       {currentPage === 'media' && <MediaPage />}
  //       {currentPage === 'impact' && <ImpactPage onNavigate={handleNavigate} />}
  //       {currentPage === 'get-involved' && <GetInvolvedPage />}
  //       {currentPage === 'contact' && <ContactPage />}
  //       {currentPage === 'privacy' && <PrivacyTermsPage />}
  //     </main>

  //     <SanatanFooter onNavigate={handleNavigate} />
  //   </div>
  // );
}
