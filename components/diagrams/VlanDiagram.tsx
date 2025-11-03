import React from 'react';

const VlanDiagram: React.FC = () => {
    return (
        <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .vlan1-dot { animation: vlan1-move 4s linear infinite; }
                .vlan2-dot { animation: vlan2-move 4s linear infinite; }
                @keyframes vlan1-move {
                    0%, 100% { cx: 50; cy: 50; opacity: 1; }
                    25% { cx: 150; cy: 50; opacity: 1; }
                    50% { cx: 50; cy: 50; opacity: 1; }
                    75% { opacity: 0; }
                }
                @keyframes vlan2-move {
                    0%, 100% { cx: 50; cy: 150; opacity: 1; }
                    25% { cx: 150; cy: 150; opacity: 1; }
                    50% { cx: 50; cy: 150; opacity: 1; }
                    75% { opacity: 0; }
                }
                `}
            </style>
            
            {/* Switch */}
            <rect x="175" y="20" width="50" height="160" rx="5" fill="#374151" />
            <text x="200" y="190" textAnchor="middle" fill="#9CA3AF" fontSize="12">Switch</text>

            {/* VLAN 10 */}
            <rect x="10" y="30" width="30" height="40" rx="3" fill="#374151" />
            <text x="25" y="90" textAnchor="middle" fill="#9CA3AF" fontSize="12">PC A</text>
            <circle cx="50" cy="50" r="3" fill="#34D399" />
            <line x1="40" y1="50" x2="175" y2="50" stroke="#34D399" strokeWidth="2" strokeDasharray="4" />
            
            <rect x="130" y="30" width="30" height="40" rx="3" fill="#374151" />
            <text x="145" y="90" textAnchor="middle" fill="#9CA3AF" fontSize="12">PC B</text>
            <circle cx="150" cy="50" r="3" fill="#34D399" />
            <line x1="160" y1="50" x2="175" y2="50" stroke="#34D399" strokeWidth="2" strokeDasharray="4" />
            
            <text x="95" y="30" textAnchor="middle" fill="#34D399" fontSize="14" fontWeight="bold">VLAN 10</text>
            <path d="M10 20 H 180" stroke="#34D399" strokeWidth="1" fill="none" />

            {/* VLAN 20 */}
            <rect x="10" y="130" width="30" height="40" rx="3" fill="#374151" />
            <text x="25" y="190" textAnchor="middle" fill="#9CA3AF" fontSize="12">PC C</text>
            <circle cx="50" cy="150" r="3" fill="#F87171" />
            <line x1="40" y1="150" x2="175" y2="150" stroke="#F87171" strokeWidth="2" strokeDasharray="4" />
            
            <rect x="130" y="130" width="30" height="40" rx="3" fill="#374151" />
            <text x="145" y="190" textAnchor="middle" fill="#9CA3AF" fontSize="12">PC D</text>
            <circle cx="150" cy="150" r="3" fill="#F87171" />
            <line x1="160" y1="150" x2="175" y2="150" stroke="#F87171" strokeWidth="2" strokeDasharray="4" />

            <text x="95" y="130" textAnchor="middle" fill="#F87171" fontSize="14" fontWeight="bold">VLAN 20</text>
            <path d="M10 120 H 180" stroke="#F87171" strokeWidth="1" fill="none" />

            {/* Animation dots */}
            <circle className="vlan1-dot" r="4" fill="#A7F3D0" />
            <circle className="vlan2-dot" r="4" fill="#FECACA" />
            
            {/* Inter-VLAN Router */}
            <rect x="300" y="75" width="60" height="50" rx="5" fill="#374151" />
            <circle cx="330" cy="100" r="10" stroke="#60A5FA" strokeWidth="2" fill="none"/>
            <text x="330" y="145" textAnchor="middle" fill="#9CA3AF" fontSize="12">Router</text>
            <path d="M225 100 H 300" stroke="#60A5FA" strokeWidth="2" strokeDasharray="5 5" />
            <text x="260" y="95" textAnchor="middle" fill="#60A5FA" fontSize="10">Inter-VLAN</text>
        </svg>
    );
};

export default VlanDiagram;
