import React from 'react';

const CiaDiagram: React.FC = () => {
    return (
        <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-gray-900/50 rounded-lg p-4">
             <style>
                {`
                .circle { transition: all 0.3s ease-in-out; }
                .circle-text { transition: all 0.3s ease-in-out; font-weight: bold; }
                .c:hover .circle { transform: scale(1.1); filter: brightness(1.2); }
                .c:hover .circle-text { font-size: 1.1em; }
                `}
            </style>
            
            {/* Confidentiality */}
            <g className="c">
                <circle cx="150" cy="80" r="50" fill="#06B6D4" opacity="0.7" className="circle"/>
                <text x="150" y="75" textAnchor="middle" fill="white" fontSize="14" className="circle-text">Vertraulichkeit</text>
                <text x="150" y="95" textAnchor="middle" fill="white" fontSize="10" opacity="0.9">(Confidentiality)</text>
            </g>
            
            {/* Integrity */}
            <g className="c">
                <circle cx="200" cy="120" r="50" fill="#8B5CF6" opacity="0.7" className="circle"/>
                <text x="200" y="115" textAnchor="middle" fill="white" fontSize="14" className="circle-text">Integrität</text>
                <text x="200" y="135" textAnchor="middle" fill="white" fontSize="10" opacity="0.9">(Integrity)</text>
            </g>

            {/* Availability */}
            <g className="c">
                <circle cx="250" cy="80" r="50" fill="#10B981" opacity="0.7" className="circle"/>
                <text x="250" y="75" textAnchor="middle" fill="white" fontSize="14" className="circle-text">Verfügbarkeit</text>
                <text x="250" y="95" textAnchor="middle" fill="white" fontSize="10" opacity="0.9">(Availability)</text>
            </g>

        </svg>
    );
};

export default CiaDiagram;
