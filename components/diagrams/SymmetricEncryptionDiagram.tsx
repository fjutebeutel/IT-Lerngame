import React from 'react';

const SymmetricEncryptionDiagram: React.FC = () => {
    return (
        <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                @keyframes lock-data {
                    0%, 100% { transform: translateY(0); }
                    20% { transform: translateY(-10px); }
                    40% { transform: translateY(0); }
                }
                @keyframes send-data {
                    0% { transform: translateX(80px) scale(1); }
                    50% { transform: translateX(280px) scale(0.8); }
                    100% { transform: translateX(80px) scale(1); }
                }
                @keyframes use-key {
                    0%, 100% { transform: translate(120px, 150px) rotate(0); }
                    10% { transform: translate(120px, 110px) rotate(0); }
                    20% { transform: translate(120px, 110px) rotate(90deg); }
                    30% { transform: translate(120px, 150px) rotate(0); }
                    
                    60% { transform: translate(280px, 150px) rotate(0); }
                    70% { transform: translate(280px, 110px) rotate(0); }
                    80% { transform: translate(280px, 110px) rotate(-90deg); }
                    90% { transform: translate(280px, 150px) rotate(0); }
                }
                .data { animation: send-data 6s ease-in-out infinite; }
                .key { animation: use-key 6s ease-in-out infinite; }
                .lock { animation: lock-data 6s ease-in-out infinite; }
                `}
            </style>
            
            {/* Plain Text */}
            <text x="80" y="70" textAnchor="middle" fill="#9CA3AF" fontSize="12">Klartext</text>
            <rect x="60" y="80" width="40" height="40" rx="3" fill="#374151" />
            <path d="M65 90h30 M65 100h30 M65 110h20" stroke="#9CA3AF" strokeWidth="1"/>

            {/* Encrypted Data */}
            <g className="data">
                <rect x="0" y="80" width="40" height="40" rx="3" fill="#4B5563" />
                <path className="lock" d="M15 90 V85 C15 82, 25 82, 25 85 V90" stroke="#FBBF24" strokeWidth="2" fill="none" />
                <rect className="lock" x="12" y="90" width="16" height="12" rx="2" fill="#FBBF24" />
                <text x="20" y="105" textAnchor="middle" fill="#374151" fontSize="8">#?*</text>
            </g>
            
            {/* Decrypted Text */}
            <text x="320" y="70" textAnchor="middle" fill="#9CA3AF" fontSize="12">Klartext</text>
            <rect x="300" y="80" width="40" height="40" rx="3" fill="#374151" />
            <path d="M305 90h30 M305 100h30 M305 110h20" stroke="#9CA3AF" strokeWidth="1"/>

            {/* Symmetric Key */}
            <g className="key" fill="#34D399">
                <rect x="0" y="0" width="10" height="5" rx="1"/>
                <path d="M5 5 V15 H2 V18 H8 V15 H5"/>
            </g>
            <text x="200" y="180" textAnchor="middle" fill="#34D399" fontSize="12">Gleicher geheimer Schlüssel</text>

        </svg>
    );
};

export default SymmetricEncryptionDiagram;