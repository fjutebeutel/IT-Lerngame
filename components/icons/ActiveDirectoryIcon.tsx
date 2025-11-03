import React from 'react';

const ActiveDirectoryIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 5V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="9" y="2" width="6" height="3" rx="1" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 13V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 9H7C5.89543 9 5 9.89543 5 11V13H19V11C19 9.89543 18.1046 9 17 9H12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="2" y="17" width="6" height="5" rx="1" stroke="currentColor" strokeWidth="2"/>
    <rect x="16" y="17" width="6" height="5" rx="1" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

export default ActiveDirectoryIcon;
