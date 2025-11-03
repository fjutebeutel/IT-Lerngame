import React from 'react';

const AsymmetricEncryptionDiagram: React.FC = () => {
    return (
        <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                @keyframes send-encrypted {
                    0% { transform: translateX(80px); }
                    100% { transform: translateX(320px); }
                }
                 @keyframes use-public-key {
                    0%, 100% { transform: translate(150px, 110px); }
                    25% { transform: translate(80px, 110px); }
                    50% { transform: translate(150px, 110px); }
                }
                @keyframes use-private-key {
                    50%, 100% { transform: translate(250px, 110px) rotate(0); }
                    75% { transform: translate(320px, 110px) rotate(90deg); }
                }
                 .encrypted-data { animation: send-encrypted 4s ease-in-out infinite alternate; }
                 .public-key { animation: use-public-key 4s ease-in-out infinite alternate; }
                 .private-key { animation: use-private-key 4s ease-in-out infinite alternate; }
                `}
            </style>

            {/* Plain Text */}
            <rect x="60" y="80" width="40" height="40" rx="3" fill="#374151" />
            <text x="80" y="70" textAnchor="middle" fill="#9CA3AF" fontSize="12">Klartext</text>

            {/* Encrypted Data */}
            <g className="encrypted-data">
                <rect x="0" y="80" width="40" height="40" rx="3" fill="#4B5563" />
                <path d="M15 90 V85 C15 82, 25 82, 25 85 V90" stroke="#38BDF8" strokeWidth="2" fill="none" />
                <rect x="12" y="90" width="16" height="12" rx="2" fill="#38BDF8" />
            </g>

            {/* Decrypted Text */}
            <rect x="300" y="80" width="40" height="40" rx="3" fill="#374151" />
             <text x="320" y="70" textAnchor="middle" fill="#9CA3AF" fontSize="12">Klartext</text>

            {/* Keys */}
            <g className="public-key">
                <path d="M15 90 V85 C15 82, 25 82, 25 85 V90" stroke="#38BDF8" strokeWidth="2" fill="none" />
                <rect x="12" y="90" width="16" height="12" rx="2" fill="#38BDF8" />
            </g>
            <text x="150" y="150" textAnchor="middle" fill="#38BDF8" fontSize="12">Public Key</text>

            <g className="private-key" fill="#A78BFA">
                 <rect x="0" y="0" width="10" height="5" rx="1"/>
                <path d="M5 5 V15 H2 V18 H8 V15 H5"/>
            </g>
            <text x="250" y="150" textAnchor="middle" fill="#A78BFA" fontSize="12">Private Key</text>
        </svg>
    );
};

export default AsymmetricEncryptionDiagram;
