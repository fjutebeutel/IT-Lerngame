import React from 'react';

const CiaDiagram: React.FC = () => {
    return (
        <svg width="100%" height="220" viewBox="0 0 400 220" className="bg-gray-900/50 rounded-lg p-4 overflow-hidden">
             <style>
                {`
                @keyframes pulse {
                    0%, 100% { transform: scale(1); opacity: 0.7; }
                    50% { transform: scale(1.05); opacity: 0.8; }
                }
                .pulse-group {
                    animation: pulse 5s ease-in-out infinite;
                    transform-origin: center;
                    transform-box: fill-box;
                }
                .pulse-1 { animation-delay: 0s; }
                .pulse-2 { animation-delay: 1.5s; }
                .pulse-3 { animation-delay: 3s; }
                .circle { mix-blend-mode: screen; } /* <-- Key change for visual effect */
                .circle-text { font-weight: bold; }
                `}
            </style>
            
            {/* Central intersection point for text later if needed */}
            <defs>
                <filter id="glow">
                    <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            
            {/* Confidentiality (Top) */}
            <g className="pulse-group pulse-1" filter="url(#glow)">
                <circle cx="200" cy="80" r="60" fill="#06B6D4" className="circle"/>
                <text x="200" y="75" textAnchor="middle" fill="white" fontSize="14" className="circle-text" pointerEvents="none">Vertraulichkeit</text>
                <text x="200" y="95" textAnchor="middle" fill="white" fontSize="10" opacity="0.9" pointerEvents="none">(Confidentiality)</text>
            </g>
            
            {/* Integrity (Left) */}
            <g className="pulse-group pulse-2" filter="url(#glow)">
                <circle cx="160" cy="130" r="60" fill="#8B5CF6" className="circle"/>
                <text x="160" y="125" textAnchor="middle" fill="white" fontSize="14" className="circle-text" pointerEvents="none">Integrität</text>
                <text x="160" y="145" textAnchor="middle" fill="white" fontSize="10" opacity="0.9" pointerEvents="none">(Integrity)</text>
            </g>

            {/* Availability (Right) */}
            <g className="pulse-group pulse-3" filter="url(#glow)">
                <circle cx="240" cy="130" r="60" fill="#10B981" className="circle"/>
                <text x="240" y="125" textAnchor="middle" fill="white" fontSize="14" className="circle-text" pointerEvents="none">Verfügbarkeit</text>
                <text x="240" y="145" textAnchor="middle" fill="white" fontSize="10" opacity="0.9" pointerEvents="none">(Availability)</text>
            </g>

        </svg>
    );
};

export default CiaDiagram;