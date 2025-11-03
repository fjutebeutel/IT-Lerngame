import React from 'react';

const LinuxPermissionsDiagram: React.FC = () => {
    return (
        <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .perm-char { font-family: monospace; font-size: 20px; font-weight: bold; transition: all 0.5s ease-in-out; }
                .container { animation: apply-chmod 4s infinite alternate; }
                @keyframes apply-chmod {
                    0%, 20% { /* initial state */ }
                    80%, 100% { /* final state */ }
                }

                /* This animation is CSS-only but complex. A simple hover/failover state is used for robustness. */
                .u-w, .u-x, .g-r, .g-x, .o-x { transition: fill 0.5s; }
                .g-w, .o-r, .o-w { transition: fill 0.5s; }

                /* Start state (e.g., 644) */
                .container-anim:not(:hover) .u-x { fill: #4B5563; }
                .container-anim:not(:hover) .g-w, .container-anim:not(:hover) .g-x { fill: #4B5563; }
                .container-anim:not(:hover) .o-w, .container-anim:not(:hover) .o-x { fill: #4B5563; }

                /* End state (751) - also used for hover */
                .container-anim .u-r, .container-anim .u-w, .container-anim .u-x { fill: #6EE7B7; }
                .container-anim .g-r, .container-anim .g-x { fill: #FDBA74; }
                .container-anim .g-w { fill: #4B5563; }
                .container-anim .o-x { fill: #F87171; }
                .container-anim .o-r, .container-anim .o-w { fill: #4B5563; }

                .command { animation: typing 4s infinite alternate; }
                @keyframes typing {
                    0%, 20% { stroke-dashoffset: 150; }
                    80%, 100% { stroke-dashoffset: 0; }
                }
                `}
            </style>

            <g className="container-anim">
                <text x="200" y="30" textAnchor="middle" fill="#9CA3AF" fontSize="14">Datei: script.sh</text>
                
                {/* Permissions Display */}
                <g transform="translate(60, 80)">
                    {/* User */}
                    <text className="perm-char u-r" x="0" y="0">r</text>
                    <text className="perm-char u-w" x="20" y="0">w</text>
                    <text className="perm-char u-x" x="40" y="0">x</text>
                    <text x="20" y="30" textAnchor="middle" fill="#6EE7B7" fontSize="12">User (7)</text>

                    {/* Group */}
                    <text className="perm-char g-r" x="90" y="0">r</text>
                    <text className="perm-char g-w" x="110" y="0">-</text>
                    <text className="perm-char g-x" x="130" y="0">x</text>
                    <text x="110" y="30" textAnchor="middle" fill="#FDBA74" fontSize="12">Group (5)</text>

                    {/* Others */}
                    <text className="perm-char o-r" x="180" y="0">-</text>
                    <text className="perm-char o-w" x="200" y="0">-</text>
                    <text className="perm-char o-x" x="220" y="0">x</text>
                    <text x="200" y="30" textAnchor="middle" fill="#F87171" fontSize="12">Others (1)</text>
                </g>

                {/* Command */}
                <text x="200" y="150" textAnchor="middle" fill="white" fontSize="16" fontFamily="monospace">
                    $ <tspan className="command" strokeDasharray="150" strokeDashoffset="150">chmod 751 script.sh</tspan>
                </text>
            </g>
        </svg>
    );
};

export default LinuxPermissionsDiagram;
