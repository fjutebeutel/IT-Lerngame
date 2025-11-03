import React from 'react';

const CertificateIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 7H20.5L16.5 11.5L20.5 16H15L11 20.5L7 16H2V3H15V7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 8H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M11 12H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M5 8H5.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default CertificateIcon;
