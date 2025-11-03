import React from 'react';

const RbacDiagram: React.FC = () => {
    return (
        <svg width="100%" height="220" viewBox="0 0 400 220" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .line { stroke-dasharray: 100; stroke-dashoffset: 100; animation: draw 2s ease-out forwards; }
                .box, .user, .role, .perm { opacity: 0; animation: fade-in 1s ease-out forwards; }
                
                #u1 { animation-delay: 0s; } #l1 { animation-delay: 0.5s; }
                #u2 { animation-delay: 1s; } #l2 { animation-delay: 1.5s; }
                #r1 { animation-delay: 2s; } #r2 { animation-delay: 2s; }
                #l3 { animation-delay: 2.5s; } #l4 { animation-delay: 3s; }
                #p1 { animation-delay: 3.5s; } #p2 { animation-delay: 4s; }
                
                .container { animation: restart 6s infinite; }
                @keyframes draw { to { stroke-dashoffset: 0; } }
                @keyframes fade-in { to { opacity: 1; } }
                @keyframes restart { 0% { opacity: 1; } 99% { opacity: 1; } 100% { opacity: 0; } }
                `}
            </style>
            
            {/* Titles */}
            <text x="50" y="20" textAnchor="middle" fill="#9CA3AF">Benutzer</text>
            <text x="200" y="20" textAnchor="middle" fill="#9CA3AF">Rollen</text>
            <text x="350" y="20" textAnchor="middle" fill="#9CA3AF">Berechtigungen</text>

            <g className="container">
                {/* Users */}
                <g id="u1" className="user" transform="translate(30, 40)">
                    <circle cx="20" cy="15" r="10" fill="#374151" />
                    <text x="20" y="35" textAnchor="middle" fill="white" fontSize="10">Alice</text>
                </g>
                <g id="u2" className="user" transform="translate(30, 100)">
                    <circle cx="20" cy="15" r="10" fill="#374151" />
                    <text x="20" y="35" textAnchor="middle" fill="white" fontSize="10">Bob</text>
                </g>

                {/* Roles */}
                <g id="r1" className="role">
                    <rect x="160" y="40" width="80" height="30" rx="3" fill="#4c1d95" />
                    <text x="200" y="60" textAnchor="middle" fill="#ddd6fe" fontSize="12">Admin</text>
                </g>
                <g id="r2" className="role">
                    <rect x="160" y="100" width="80" height="30" rx="3" fill="#042f2e" />
                    <text x="200" y="120" textAnchor="middle" fill="#5eead4" fontSize="12">Editor</text>
                </g>

                {/* Permissions */}
                <g id="p1" className="perm">
                     <rect x="310" y="40" width="80" height="30" rx="3" fill="#7f1d1d" />
                    <text x="350" y="60" textAnchor="middle" fill="#fca5a5" fontSize="10">Alles (r/w/x)</text>
                </g>
                <g id="p2" className="perm">
                     <rect x="310" y="100" width="80" height="30" rx="3" fill="#7c2d12" />
                    <text x="350"y="120" textAnchor="middle" fill="#fdbA74" fontSize="10">Beiträge (r/w)</text>
                </g>
                
                {/* Lines */}
                <path id="l1" className="line" d="M70 55 H 160" stroke="#9ca3af" />
                <path id="l2" className="line" d="M70 115 H 160" stroke="#9ca3af" />
                <path id="l3" className="line" d="M240 55 H 310" stroke="#9ca3af" />
                <path id="l4" className="line" d="M240 115 H 310" stroke="#9ca3af" />
            </g>
            
        </svg>
    );
};

export default RbacDiagram;
