import React from 'react';

const CertificateDiagram: React.FC = () => {
    return (
        <svg width="100%" height="220" viewBox="0 0 400 220" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .csr-path, .cert-path { animation-duration: 8s; animation-iteration-count: infinite; animation-timing-function: ease-in-out; opacity: 0; }
                .csr-path { animation-name: send-csr; }
                .cert-path { animation-name: send-cert; }

                @keyframes send-csr {
                    0% { opacity: 0; transform: translate(60px, 40px); }
                    25% { opacity: 1; transform: translate(180px, 120px); }
                    49% { opacity: 1; transform: translate(180px, 120px); }
                    50% { opacity: 0; }
                    100% { opacity: 0; }
                }
                @keyframes send-cert {
                    50% { opacity: 0; transform: translate(180px, 120px); }
                    75% { opacity: 1; transform: translate(60px, 40px); }
                    99% { opacity: 1; transform: translate(60px, 40px); }
                    100% { opacity: 0; }
                }
                `}
            </style>
            
            {/* Actors */}
            <rect x="40" y="20" width="80" height="40" rx="5" fill="#374151" />
            <text x="80" y="45" textAnchor="middle" fill="#9CA3AF">Server</text>
            
            <rect x="280" y="20" width="80" height="40" rx="5" fill="#374151" />
            <text x="320" y="45" textAnchor="middle" fill="#9CA3AF">Client</text>
            
            <rect x="160" y="160" width="80" height="40" rx="5" fill="#1E40AF" />
            <text x="200" y="185" textAnchor="middle" fill="#A5B4FC">CA</text>
            
            {/* CSR Animation */}
            <g className="csr-path">
                <rect width="30" height="20" rx="2" fill="#FBBF24" />
                <text x="3" y="14" fill="black" fontSize="8">CSR</text>
            </g>
             <text x="120" y="100" fill="#FBBF24" className="csr-path" style={{fontSize: '10px'}}>1. Certificate Signing Request</text>

            {/* Certificate Animation */}
            <g className="cert-path">
                 <path d="M0 0 H 20 L 15 5 L 20 10 H 0 Z" fill="#34D399"/>
                 <path d="M5 12 l2 2 l4-4" stroke="black" strokeWidth="1" fill="none"/>
                 <text x="22" y="8" fill="#34D399" fontSize="8">Cert</text>
            </g>
             <text x="120" y="150" fill="#34D399" className="cert-path" style={{fontSize: '10px'}}>2. Signiertes Zertifikat</text>

             {/* Trust Line */}
             <path d="M320 60 V 180 C 320 200, 220 200, 220 180" stroke="#A5B4FC" strokeDasharray="4" strokeWidth="2" fill="none" />
             <text x="280" y="120" fill="#A5B4FC" fontSize="10">vertraut CA</text>

        </svg>
    );
};

export default CertificateDiagram;
