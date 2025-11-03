import React from 'react';

const PowerShellIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="4" fill="#012456"/>
        <path d="M6 9L9.5 12L6 15" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11 15H18" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
);

export default PowerShellIcon;
