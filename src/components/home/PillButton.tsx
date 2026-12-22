import React from 'react';

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: 'outline' | 'solid';
  className?: string;
  external?: boolean;
};

// Rounded pill button: uppercase, wide letter-spacing, 3px outline
export const PillButton: React.FC<Props> = ({ href, children, variant = 'outline', className = '', external }) => {
  const base =
    'inline-flex items-center justify-center rounded-full font-body text-[14px] uppercase tracking-[0.22em] transition-colors duration-200 ease-in-out';
  const styles =
    variant === 'solid'
      ? 'bg-black text-white font-medium px-10 py-[5px] hover:bg-[#1D1E20]'
      : 'border-[3px] border-[#485342] text-[#485342] font-medium px-10 py-3 hover:bg-[#AEB5B0] hover:text-[#2F3A29] hover:border-[#2F3A29]';
  return (
    <a
      href={href}
      className={`${base} ${styles} ${className}`}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
    </a>
  );
};
