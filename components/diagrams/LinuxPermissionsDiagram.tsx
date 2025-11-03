import React from 'react';

const LinuxPermissionsDiagram: React.FC = () => {
    return (
        <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .perm-char { font-family: monospace; font-size: 20px; font-weight: bold; }
                .command-text { stroke-dasharray: 150; stroke-dashoffset: 150; animation: typing 8s ease-in-out infinite; }
                
                @keyframes typing {
                    0% { stroke-dashoffset: 150; }
                    40% { stroke-dashoffset: 0; }
                    60% { stroke-dashoffset: 0; }
                    100% { stroke-dashoffset: 150; }
                }

                .state-644, .state-751 {
                    animation: swap-states 8s steps(1, end) infinite;
                }
                .state-751 {
                    visibility: hidden;
                    animation-name: swap-states-inverse;
                }

                @keyframes swap-states {
                    0%, 49% { visibility: visible; }
                    50%, 100% { visibility: hidden; }
                }
                @keyframes swap-states-inverse {
                    0%, 49% { visibility: hidden; }
                    50%, 100% { visibility: visible; }
                }

                `}
            </style>

            <text x="200" y="30" textAnchor="middle" fill="#9CA3AF" fontSize="14">Datei: script.sh</text>
            
            {/* Permissions Display */}
            <g transform="translate(60, 80)">
                {/* State 644: rw-r--r-- */}
                <g className="state-644">
                    {/* User */}
                    <text className="perm-char" fill="#6EE7B7" x="0" y="0">r</text>
                    <text className="perm-char" fill="#6EE7B7" x="20" y="0">w</text>
                    <text className="perm-char" fill="#4B5563" x="40" y="0">-</text>
                    <text x="20" y="30" textAnchor="middle" fill="#6EE7B7" fontSize="12">User (6)</text>

                    {/* Group */}
                    <text className="perm-char" fill="#FDBA74" x="90" y="0">r</text>
                    <text className="perm-char" fill="#4B5563" x="110" y="0">-</text>
                    <text className="perm-char" fill="#4B5563" x="130" y="0">-</text>
                    <text x="110" y="30" textAnchor="middle" fill="#FDBA74" fontSize="12">Group (4)</text>

                    {/* Others */}
                    <text className="perm-char" fill="#F87171" x="180" y="0">r</text>
                    <text className="perm-char" fill="#4B5563" x="200" y="0">-</text>
                    <text className="perm-char" fill="#4B5563" x="220" y="0">-</text>
                    <text x="200" y="30" textAnchor="middle" fill="#F87171" fontSize="12">Others (4)</text>
                </g>

                {/* State 751: rwxr-x--x */}
                <g className="state-751">
                     {/* User */}
                    <text className="perm-char" fill="#6EE7B7" x="0" y="0">r</text>
                    <text className="perm-char" fill="#6EE7B7" x="20" y="0">w</text>
                    <text className="perm-char" fill="#6EE7B7" x="40" y="0">x</text>
                    <text x="20" y="30" textAnchor="middle" fill="#6EE7B7" fontSize="12">User (7)</text>

                    {/* Group */}
                    <text className="perm-char" fill="#FDBA74" x="90" y="0">r</text>
                    <text className="perm-char" fill="#4B5563" x="110" y="0">-</text>
                    <text className="perm-char" fill="#FDBA74" x="130" y="0">x</text>
                    <text x="110" y="30" textAnchor="middle" fill="#FDBA74" fontSize="12">Group (5)</text>

                    {/* Others */}
                    <text className="perm-char" fill="#4B5563" x="180" y="0">-</text>
                    <text className="perm-char" fill="#4B5563" x="200" y="0">-</text>
                    <text className="perm-char" fill="#F87171" x="220" y="0">x</text>
                    <text x="200" y="30" textAnchor="middle" fill="#F87171" fontSize="12">Others (1)</text>
                </g>
            </g>

            {/* Command */}
            <text x="200" y="150" textAnchor="middle" fill="white" fontSize="16" fontFamily="monospace">
                $ <tspan className="command-text">chmod 751 script.sh</tspan>
            </text>
        </svg>
    );
};

export default LinuxPermissionsDiagram;