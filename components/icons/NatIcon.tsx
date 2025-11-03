import React from 'react';

const NatIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 21H4V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M4 17.5C4 13.9101 6.91015 11 10.5 11H13.5C17.0899 11 20 13.9101 20 17.5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 11V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 5L12 3L14 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="4" cy="21" r="2" stroke="currentColor" strokeWidth="2"/>
    <circle cx="20" cy="21" r="2" stroke="currentColor" strokeWidth="2" opacity="0.5"/>
  </svg>
);

export default NatIcon;