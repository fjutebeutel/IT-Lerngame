import React from 'react';

const NetworkIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 15V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 9V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16.5 14.5L20 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M4 6L7.5 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16.5 9.5L20 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M4 18L7.5 14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

export default NetworkIcon;
