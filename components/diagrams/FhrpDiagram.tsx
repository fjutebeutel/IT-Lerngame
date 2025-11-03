import React from 'react';

const FhrpDiagram: React.FC = () => {
    return (
        <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .active-path { animation: active-pulse 2s infinite; }
                .standby-path { opacity: 0.3; }
                .failover .active-path { animation: none; opacity: 0.3; }
                .failover .standby-path { animation: active-pulse 2s infinite; opacity: 1; }
                .failover .active-router-status { fill: #EF4444; }
                .failover .standby-router-status { fill: #10B981; }
                .client-packet { animation: packet-fhrp-move 4s ease-in-out infinite; }
                
                @keyframes active-pulse {
                    0%, 100% { stroke-width: 2; }
                    50% { stroke-width: 4; }
                }
                @keyframes packet-fhrp-move {
                    0% { transform: translate(195px, 160px); }
                    20% { transform: translate(195px, 100px); }
                    40% { transform: translate(120px, 45px); }
                    50% { transform: translate(120px, 45px); } /* Pause for failover */
                    60% { transform: translate(195px, 100px); }
                    80% { transform: translate(270px, 45px); }
                    100% { transform: translate(270px, 45px); }
                }
                .container { animation: failover-anim 4s step-end infinite; }
                @keyframes failover-anim {
                    0%, 49% { /* Normal operation */ }
                    50%, 100% { /* Failover */ }
                }
                `}
            </style>
            
            <g className="container">
                {/* Client PC */}
                <rect x="180" y="160" width="40" height="30" rx="3" fill="#374151" />
                <text x="200" y="198" textAnchor="middle" fill="#9CA3AF" fontSize="12">Client</text>

                {/* Virtual Router */}
                <rect x="150" y="80" width="100" height="40" rx="5" fill="none" stroke="#60A5FA" strokeDasharray="5" />
                <text x="200" y="105" textAnchor="middle" fill="#60A5FA" fontSize="12">Virtual Gateway</text>
                <text x="200" y="120" textAnchor="middle" fill="#60A5FA" fontSize="10">192.168.1.1</text>

                {/* Physical Routers */}
                <circle cx="120" cy="40" r="25" fill="#374151" />
                <text x="120" y="45" textAnchor="middle" fill="white" fontSize="12">R1</text>
                <circle cx="120" cy="20" r="5" fill="#10B981" className="active-router-status" />
                <text x="120" y="10" textAnchor="middle" fill="#9CA3AF" fontSize="10">Active</text>

                <circle cx="270" cy="40" r="25" fill="#374151" />
                <text x="270" y="45" textAnchor="middle" fill="white" fontSize="12">R2</text>
                <circle cx="270" cy="20" r="5" fill="#F59E0B" className="standby-router-status" />
                <text x="270" y="10" textAnchor="middle" fill="#9CA3AF" fontSize="10">Standby</text>

                {/* Connections */}
                <path d="M200 160 V 120" stroke="#9CA3AF" strokeWidth="2" />
                <path className="active-path" d="M200 80 C 180 80, 140 60, 120 60" stroke="#10B981" strokeWidth="2" fill="none"/>
                <path className="standby-path" d="M200 80 C 220 80, 250 60, 270 60" stroke="#F59E0B" strokeWidth="2" fill="none" />
                
                {/* Animated Packet */}
                <circle className="client-packet" r="5" fill="#A5B4FC" />
            </g>
        </svg>
    );
};

export default FhrpDiagram;
