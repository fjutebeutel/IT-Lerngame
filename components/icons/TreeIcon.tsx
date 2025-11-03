import React from 'react';

const TreeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 22V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 11H5.92001C5.35001 11 4.96001 10.48 5.15001 9.95L8.15001 2.95C8.34001 2.42 8.91001 2 9.50001 2H14.5C15.09 2 15.66 2.42 15.85 2.95L18.85 9.95C19.04 10.48 18.65 11 18.08 11H12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5 16H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="3 3" opacity="0.6"/>
  </svg>
);

export default TreeIcon;
