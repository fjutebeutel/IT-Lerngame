import React from 'react';

const MitMIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 10V14C3 15.1046 3.89543 16 5 16H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M18 16H19C20.1046 16 21 15.1046 21 14V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 19V14M12 14H15.5C16.8807 14 18 12.8807 18 11.5V9.5C18 8.11929 16.8807 7 15.5 7H8.5C7.11929 7 6 8.11929 6 9.5V11.5C6 12.8807 7.11929 14 8.5 14H12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="12" cy="5" r="2" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

export default MitMIcon;
