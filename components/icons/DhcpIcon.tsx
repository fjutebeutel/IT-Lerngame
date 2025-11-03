import React from 'react';

const DhcpIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="8" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="2"/>
    <path d="M6 12H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 12L12 10M14 12L12 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="14" y="15" width="8" height="5" rx="1" stroke="currentColor" strokeWidth="2" opacity="0.7"/>
    <rect x="14" y="4" width="8" height="5" rx="1" stroke="currentColor" strokeWidth="2" opacity="0.7"/>
  </svg>
);

export default DhcpIcon;