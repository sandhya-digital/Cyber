import React from 'react';

interface WatermarkOverlayProps {
  label?: string;
  subLabel?: string;
}

export const WatermarkOverlay: React.FC<WatermarkOverlayProps> = ({
  label = 'Sandhya Enterprises Preview',
  subLabel = 'Confidential Review Copy · Not for Commercial Use',
}) => {
  return (
    <div 
      className="absolute inset-0 pointer-events-none z-20 overflow-hidden select-none"
      aria-hidden="true"
    >
      <div 
        className="w-[200%] h-[200%] -top-[50%] -left-[50%] absolute flex flex-col justify-around rotate-[-25deg] opacity-[0.16] dark:opacity-[0.22]"
        style={{ userSelect: 'none', WebkitUserSelect: 'none' }}
      >
        {Array.from({ length: 8 }).map((_, rowIdx) => (
          <div key={rowIdx} className="flex justify-around items-center whitespace-nowrap">
            {Array.from({ length: 4 }).map((_, colIdx) => (
              <div key={colIdx} className="text-center px-8">
                <span className="text-2xl sm:text-3xl font-black uppercase tracking-widest text-indigo-900 dark:text-indigo-200 font-mono">
                  {label}
                </span>
                <span className="block text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  {subLabel}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
