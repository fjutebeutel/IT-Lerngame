import React from 'react';

const RouterIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="10" width="20" height="4" rx="1" fill="currentColor"/>
    <path d="M6 10V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M10 10V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M14 10V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M18 10V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 14V19M12 19L10 17M12 19L14 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7"/>
    <path d="M4 12H2M22 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default RouterIcon;
