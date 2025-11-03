import React from 'react';

const ActiveDirectoryDiagram: React.FC = () => {
    return (
        <svg width="100%" height="220" viewBox="0 0 400 220" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .ad-line {
                    stroke-dasharray: 100;
                    stroke-dashoffset: 100;
                    animation: draw 2s ease-out forwards;
                }
                .ad-box {
                    opacity: 0;
                    animation: fade-in 1s ease-out forwards;
                }
                #line1 { animation-delay: 0s; }
                #box1 { animation-delay: 0.5s; }
                #line2 { animation-delay: 1s; }
                #box2 { animation-delay: 1.5s; }
                #line3 { animation-delay: 2s; }
                #box3 { animation-delay: 2.5s; }
                #line4 { animation-delay: 3s; }
                #box4 { animation-delay: 3.5s; }
                #line5 { animation-delay: 4s; }
                #box5 { animation-delay: 4.5s; }
                .container { animation: restart 6s infinite; }

                @keyframes draw { to { stroke-dashoffset: 0; } }
                @keyframes fade-in { to { opacity: 1; } }
                @keyframes restart { 0% { opacity: 1; } 99% { opacity: 1; } 100% { opacity: 0; } }
                `}
            </style>
            
            <g className="container">
                {/* Forest */}
                <g id="box1" className="ad-box">
                    <rect x="150" y="10" width="100" height="30" rx="3" fill="#042f2e" stroke="#0d9488" />
                    <text x="200" y="30" textAnchor="middle" fill="#5eead4" fontSize="12">Forest</text>
                </g>
                
                {/* Domain */}
                <path id="line1" className="ad-line" d="M200 40 V 60" stroke="#9ca3af" />
                <g id="box2" className="ad-box">
                    <rect x="150" y="60" width="100" height="30" rx="3" fill="#4a044e" stroke="#c026d3" />
                    <text x="200" y="80" textAnchor="middle" fill="#f0abfc" fontSize="12">Domain</text>
                </g>

                {/* OUs */}
                <path id="line2" className="ad-line" d="M200 90 V 110" stroke="#9ca3af" />
                <path id="line3" className="ad-line" d="M125 125 H 275" stroke="#9ca3af" />

                <g id="box3" className="ad-box">
                    <rect x="75" y="110" width="100" height="30" rx="3" fill="#4c1d95" stroke="#a78bfa" />
                    <text x="125" y="130" textAnchor="middle" fill="#ddd6fe" fontSize="12">OU: Marketing</text>
                </g>
                
                 <g id="box4" className="ad-box">
                    <rect x="225" y="110" width="100" height="30" rx="3" fill="#4c1d95" stroke="#a78bfa" />
                    <text x="275" y="130" textAnchor="middle" fill="#ddd6fe" fontSize="12">OU: IT</text>
                </g>

                {/* User Object */}
                 <path id="line4" className="ad-line" d="M125 140 V 160" stroke="#9ca3af" />
                 <g id="box5" className="ad-box">
                     <rect x="100" y="160" width="50" height="40" rx="3" fill="#374151" />
                     <circle cx="125" cy="172" r="5" fill="#9ca3af" />
                     <path d="M115 188 C 120 180, 130 180, 135 188" stroke="#9ca3af" fill="none" strokeWidth="1"/>
                 </g>
            </g>
        </svg>
    );
};

export default ActiveDirectoryDiagram;
