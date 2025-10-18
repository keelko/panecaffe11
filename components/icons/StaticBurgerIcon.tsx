import React from 'react';

const StaticBurgerIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    {/* Top bun */}
    <path d="M2 10C2 6.69 4.69 4 8 4h8c3.31 0 6 2.69 6 6H2z"/>
    {/* Patty */}
    <rect x="2" y="11" width="20" height="3" rx="1"/>
    {/* Bottom bun */}
    <path d="M2 15h20c0 3.31-2.69 6-6 6H8c-3.31 0-6-2.69-6-6z"/>
  </svg>
);

export default StaticBurgerIcon;