import React from 'react';

const FirewallIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M4 16H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 4V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M8 8V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M16 8V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 12V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M8 16V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M16 16V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

export default FirewallIcon;