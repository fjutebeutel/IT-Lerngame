import React from 'react';

const LinuxIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" fill="currentColor" opacity="0.1"/>
    <path d="M12 18C14.5 18 16 16 16 14C16 12 12 11 12 11C12 11 8 12 8 14C8 16 9.5 18 12 18Z" fill="currentColor"/>
    <path d="M9 10C9 10 8 8 9 7C10 6 11 7 11 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M15 10C15 10 16 8 15 7C14 6 13 7 13 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <ellipse cx="9" cy="9.5" rx="0.5" ry="1" fill="white"/>
    <ellipse cx="15" cy="9.5" rx="0.5" ry="1" fill="white"/>
    <path d="M12 14.5C11.5 15 11 15 11 15C10.4477 15 10 14.5523 10 14C10 13.4477 10.4477 13 11 13" stroke="#FFD133" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default LinuxIcon;