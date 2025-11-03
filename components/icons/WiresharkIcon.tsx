import React from 'react';

const WiresharkIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.78 13.5C19.45 12.18 16.5 11.25 12 11.25C7.5 11.25 4.55 12.18 3.22 13.5C2.5 14.22 2.5 15.63 3.43 17.07C4.65 19 7.73 21 12 21C16.27 21 19.35 19 20.57 17.07C21.5 15.63 21.5 14.22 20.78 13.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.4"/>
    <path d="M17.5 12.5C17.5 12.5 16 3.5 12 3.5C8 3.5 6.5 12.5 6.5 12.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default WiresharkIcon;