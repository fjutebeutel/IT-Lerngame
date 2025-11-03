import React from 'react';

const VlanIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 10V4H4V10H8ZM10 4V10H14V4H10ZM20 4V10H16V4H20Z" fill="currentColor" opacity="0.5"/>
    <path d="M2 12H22V14H2V12Z" fill="currentColor"/>
    <path d="M8 20V16H4V20H8Z" fill="currentColor" opacity="0.5"/>
    <path d="M10 16V20H14V16H10Z" fill="currentColor"/>
    <path d="M20 16V20H16V16H20Z" fill="currentColor" opacity="0.5"/>
  </svg>
);

export default VlanIcon;
