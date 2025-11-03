import React from 'react';

const WindowsIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 11.5L10 10.5V4H3V11.5Z" fill="currentColor"/>
        <path d="M21 12.5L12 13.5V20H21V12.5Z" fill="currentColor"/>
        <path d="M3 12.5L10 13.5V20H3V12.5Z" fill="currentColor" opacity="0.7"/>
        <path d="M21 11.5L12 10.5V4H21V11.5Z" fill="currentColor" opacity="0.7"/>
    </svg>
);

export default WindowsIcon;