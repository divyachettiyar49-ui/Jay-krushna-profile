import React from 'react';
import { FileText } from 'lucide-react';
import type { SitePageId } from '../data/sanatanValleyData';

interface SanatanHeaderFooterProps {
  currentPage: SitePageId;
  onNavigate: (page: SitePageId, dimensionId?: string) => void;
}

export const SanatanHeader: React.FC<SanatanHeaderFooterProps> = ({
  currentPage,
  onNavigate,
}) => {
  const isDimActive = currentPage === 'dimensions' || currentPage === 'dimension-detail';

  return (
    <>
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E2D9CB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2410C]"
          >
            Sanatan Valley
          </button>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary website navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#57534E]"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 hover:underline ${currentPage === 'home' ? 'text-[#991B1B] font-semibold underline' : 'hover:text-[#1C1917]'
                }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 hover:underline ${currentPage === 'about' ? 'text-[#991B1B] font-semibold underline' : 'hover:text-[#1C1917]'
                }`}
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => onNavigate('dimensions')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 hover:underline ${isDimActive ? 'text-[#991B1B] font-semibold underline' : 'hover:text-[#1C1917]'
                }`}
            >
              Six Dimensions
            </button>
            <button
              type="button"
              onClick={() => onNavigate('initiatives')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 hover:underline ${currentPage === 'initiatives'
                  ? 'text-[#991B1B] font-semibold underline'
                  : 'hover:text-[#1C1917]'
                }`}
            >
              Initiatives
            </button>
            <button
              type="button"
              onClick={() => onNavigate('knowledge')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 hover:underline ${currentPage === 'knowledge'
                  ? 'text-[#991B1B] font-semibold underline'
                  : 'hover:text-[#1C1917]'
                }`}
            >
              Knowledge
            </button>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('get-involved')}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
            >
              Get Involved
            </button>
          </div>
        </div>
      </header>

      {/* Secondary Page Orientation Bar (Mobile + Extra Brief Pages + Profile Reference) */}
      <div className="bg-[#EFE9DF]/90 border-b border-[#E2D9CB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
            {(
              [
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About Us' },
                { id: 'dimensions', label: 'Six Dimensions' },
                { id: 'initiatives', label: 'Initiatives' },
                { id: 'knowledge', label: 'Knowledge Center' },
                { id: 'media', label: 'Media' },
                { id: 'impact', label: 'Our Impact' },
                { id: 'get-involved', label: 'Get Involved & Poll' },
                { id: 'contact', label: 'Contact Us' },
                { id: 'privacy', label: 'Privacy & Terms' },
              ] as const
            ).map((item) => {
              const active =
                currentPage === item.id ||
                (item.id === 'dimensions' && currentPage === 'dimension-detail');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${active
                      ? 'bg-[#1C1917] text-[#FAF7F2]'
                      : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#FAF7F2]/80'
                    }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('profile-reference')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${currentPage === 'profile-reference'
                ? 'bg-[#991B1B] text-white border-[#991B1B]'
                : 'bg-[#FAF7F2] text-[#991B1B] border-[#D6CEBE] hover:border-[#991B1B]'
              }`}
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>← Jay Krushna Profile</span>
          </button>
        </div>
      </div>
    </>
  );
};

export const SanatanFooter: React.FC<{ onNavigate: (page: SitePageId) => void }> = ({
  onNavigate,
}) => {
  return (
    <footer className="bg-[#1C1917] text-[#D6CEBE] border-t border-[#292524] py-12">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 grid md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-5">
          <p className="font-display text-2xl font-bold text-white">Sanatan Valley</p>
          <p className="text-xs text-[#A8A29E] mt-2 leading-relaxed max-w-sm">
            Reconnecting communities with civilisational roots toward 2047 through Regain,
            Reimagine, Reestablish, and Rebuild. Inspired by Gujarat’s public service ethos and
            guided by Jay Krushna’s leadership dossier.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('profile-reference')}
            className="mt-4 text-xs font-semibold text-[#FDBA74] hover:text-white underline underline-offset-4 cursor-pointer"
          >
            View Jay Krushna Reference Political Profile →
          </button>
        </div>

        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs">
          <div className="space-y-2">
            <p className="font-semibold text-white uppercase tracking-wider text-xs">
              Core Pages
            </p>
            <ul className="space-y-1.5">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className="hover:text-white cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')} className="hover:text-white cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('dimensions')} className="hover:text-white cursor-pointer">
                  Six Dimensions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('initiatives')} className="hover:text-white cursor-pointer">
                  Initiatives
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-white uppercase tracking-wider text-xs">
              Knowledge &amp; Proof
            </p>
            <ul className="space-y-1.5">
              <li>
                <button type="button" onClick={() => onNavigate('knowledge')} className="hover:text-white cursor-pointer">
                  Knowledge Center
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('media')} className="hover:text-white cursor-pointer">
                  Media &amp; Essays
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('impact')} className="hover:text-white cursor-pointer">
                  Our Impact
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-white uppercase tracking-wider text-xs">
              Participation &amp; Legal
            </p>
            <ul className="space-y-1.5">
              <li>
                <button type="button" onClick={() => onNavigate('get-involved')} className="hover:text-white cursor-pointer">
                  Get Involved &amp; Poll
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className="hover:text-white cursor-pointer">
                  Contact Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('privacy')} className="hover:text-white cursor-pointer">
                  Privacy &amp; Terms
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A8A29E]">
        <p>© 2026 Sanatan Valley Public Initiative · Gujarat, India</p>
        <p>Built on the Jay Krushna Political Profile Design System</p>
      </div>
    </footer>
  );
};
