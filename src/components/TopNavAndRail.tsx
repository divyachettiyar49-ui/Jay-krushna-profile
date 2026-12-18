import React from 'react';

interface TopNavAndRailProps {
  layoutId:
    | 'layout-1'
    | 'layout-2'
    | 'layout-3'
    | 'layout-4'
    | 'layout-5'
    | 'layout-6'
    | 'layout-7'
    | 'layout-8'
    | 'layout-11';
  onSelectLayout: (layoutId: string) => void;
  onOpenPledge: () => void;
  headerClassName?: string;
}

export const TopNavAndRail: React.FC<TopNavAndRailProps> = ({
  layoutId,
  onSelectLayout,
  onOpenPledge,
  headerClassName,
}) => {

  return (
    <header className={`relative z-40 border-b border-[#E2D9CB] ${headerClassName ?? 'bg-[#FAF7F2]'}`}>
      <div className="px-6 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href={`#${layoutId}`}
          onClick={(event) => {
            event.preventDefault();
            onSelectLayout(layoutId);
          }}
          className="flex items-center gap-4 text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-[#9A3412] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2410C]"
        >
          {layoutId === 'layout-2' ? (
            <span>My Region &amp; Political Focus · BJP Role Model State</span>
          ) : layoutId === 'layout-3' ? (
            <span>Persona Introduction · Work · Seva · Values</span>
          ) : layoutId === 'layout-4' ? (
            <span>Business Experience</span>
          ) : layoutId === 'layout-5' ? (
            <span>Seva Experience</span>
          ) : layoutId === 'layout-6' ? (
            <span>Guiding Ideology · Founder &amp; Public Convener: Jay Krushna</span>
          ) : layoutId === 'layout-7' ? (
            <span>Ideology Library · Sanatan Valley</span>
          ) : layoutId === 'layout-8' ? (
            <span>Six Working Dimensions · Target 2047</span>
          ) : layoutId === 'layout-11' ? (
            <span>National Movement · Amrit Kaal 2047 · From Gujarat to Bharat</span>
          ) : (
            <>
              <span>Visionary Inspiration</span>
              <span>Seva &amp; Samarpan</span>
            </>
          )}
        </a>

        <button
          type="button"
          onClick={onOpenPledge}
          className="px-3 py-1.5 text-[10px] sm:text-xs font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
        >
          Join the Campaign
        </button>
      </div>
    </header>
  );
};
