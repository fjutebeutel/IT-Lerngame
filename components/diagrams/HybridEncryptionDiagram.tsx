import React from 'react';

const HybridEncryptionDiagram: React.FC = () => {
    return (
        <svg width="100%" height="220" viewBox="0 0 400 220" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .session-key-path, .data-path { animation-duration: 8s; animation-iteration-count: infinite; animation-timing-function: ease-in-out; }
                .session-key-path { animation-name: send-key; }
                .data-path { animation-name: send-data; animation-delay: 4s; opacity: 0; }

                @keyframes send-key {
                    0% { transform: translateX(60px); opacity: 1; }
                    25% { transform: translateX(300px); opacity: 1; }
                    50% { transform: translateX(300px); opacity: 1; }
                    75% { transform: translateX(60px); opacity: 1; }
                    100% { transform: translateX(60px); opacity: 1; }
                }
                @keyframes send-data {
                    0% { opacity: 0; }
                    10% { opacity: 1; }
                    50% { opacity: 0; }
                    60% { opacity: 1; }
                    100% { opacity: 1; }
                }
                `}
            </style>
            
            {/* Phase 1: Asymmetric Key Exchange */}
            <text x="200" y="20" textAnchor="middle" fill="#A78BFA" fontSize="12" fontWeight="bold">Phase 1: Asymmetrischer Schlüsselaustausch</text>
            <rect x="40" y="40" width="80" height="30" rx="3" fill="#374151" />
            <text x="80" y="60" textAnchor="middle" fill="white" fontSize="10">Client</text>
            <rect x="280" y="40" width="80" height="30" rx="3" fill="#374151" />
            <text x="320" y="60" textAnchor="middle" fill="white" fontSize="10">Server</text>
            
            {/* Session Key */}
            <g className="session-key-path">
                <g fill="#34D399">
                    <rect x="0" y="0" width="10" height="5" rx="1"/>
                    <path d="M5 5 V15 H2 V18 H8 V15 H5"/>
                </g>
                <text x="15" y="12" fill="#34D399" fontSize="8">Session Key</text>
                {/* Public Key Lock */}
                <path d="M-10 10 v-2 c0-2 8-2 8 0 v2" stroke="#38BDF8" strokeWidth="1.5" fill="none" />
                <rect x="-12" y="10" width="12" height="8" rx="1" fill="#38BDF8" />
            </g>
            <text x="180" y="60" textAnchor="middle" fill="#38BDF8" fontSize="10">verschlüsselt mit Public Key</text>
            
            {/* Phase 2: Symmetric Data Transfer */}
            <text x="200" y="120" textAnchor="middle" fill="#34D399" fontSize="12" fontWeight="bold">Phase 2: Symmetrische Datenübertragung</text>
            <rect x="40" y="140" width="80" height="50" rx="3" fill="#374151" />
            <text x="80" y="165" textAnchor="middle" fill="white" fontSize="10">Daten</text>
             <rect x="280" y="140" width="80" height="50" rx="3" fill="#374151" />
            <text x="320" y="165" textAnchor="middle" fill="white" fontSize="10">Daten</text>
            
            <g className="data-path">
                <path d="M120 165 H 280" stroke="#34D399" strokeWidth="2" strokeDasharray="4" />
                <text x="200" y="160" textAnchor="middle" fill="#34D399" fontSize="10">schnell &amp; effizient</text>
            </g>
            
        </svg>
    );
};

export default HybridEncryptionDiagram;
