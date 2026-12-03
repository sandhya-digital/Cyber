import React from 'react';

import { BRAND_LOGO_URL, CYBER_SERVICES_LOGO_URL } from '../../utils/assets';

export { BRAND_LOGO_URL, CYBER_SERVICES_LOGO_URL };

interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'primary' | 'cyber';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  xs: 'w-7 h-7',
  sm: 'w-9 h-9',
  md: 'w-11 h-11',
  lg: 'w-16 h-16',
  xl: 'w-24 h-24',
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'sm',
  variant = 'primary',
  className = '',
}) => {
  const logoSrc = variant === 'cyber' ? CYBER_SERVICES_LOGO_URL : BRAND_LOGO_URL;
  const altText =
    variant === 'cyber'
      ? 'Sandhya Enterprises Online Digital & Cyber Services Emblem'
      : 'Sandhya Enterprises Official Logo';

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 ring-1 ring-slate-300/70 dark:ring-slate-700/80 shadow-sm bg-slate-100 dark:bg-slate-900 ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={logoSrc}
        alt={altText}
        className="w-full h-full object-cover scale-[1.18] select-none pointer-events-none"
        draggable={false}
      />
    </span>
  );
};
