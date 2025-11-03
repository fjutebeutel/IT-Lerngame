import React from 'react';

const MitmDiagram: React.FC = () => {
    return (
        <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .mitm-packet {
                    animation: mitm-move 3s linear infinite;
                    offset-path: path('M 50,50 C 120,50 150,150 200,150 C 250,150 280,50 350,50');
                }
                 .direct-packet {
                    animation: direct-move 3s linear infinite;
                }
                @keyframes mitm-move {
                  0% { offset-distance: 0%; opacity: 1; }
                  100% { offset-distance: 100%; opacity: 1; }
                }
                @keyframes direct-move {
                  0% { cx: 50; opacity: 1; }
                  100% { cx: 350; opacity: 1; }
                }
                
                .direct-elements, .mitm-elements {
                    animation: visibility-switcher 6s step-end infinite;
                }

                .mitm-elements {
                    animation-delay: 3s;
                    visibility: hidden;
                }
                
                @keyframes visibility-switcher {
                    0% { visibility: visible; }
                    50% { visibility: hidden; }
                    100% { visibility: hidden; }
                }
                `}
            </style>
            
             <g>
                {/* User */}
                <circle cx="50" cy="50" r="20" fill="#374151" stroke="#9CA3AF" strokeWidth="2" />
                <text x="50" y="55" textAnchor="middle" fill="white" fontSize="12">User</text>
                
                {/* Server */}
                <circle cx="350" cy="50" r="20" fill="#374151" stroke="#9CA3AF" strokeWidth="2" />
                <text x="350" y="55" textAnchor="middle" fill="white" fontSize="12">Server</text>
                
                {/* Attacker */}
                <g className="mitm-elements">
                    <circle cx="200" cy="150" r="20" fill="#EF4444" stroke="#FCA5A5" strokeWidth="2" />
                    <text x="200" y="155" textAnchor="middle" fill="white" fontSize="10">Attacker</text>
                </g>

                {/* Connections */}
                <g className="direct-elements">
                    <line x1="70" y1="50" x2="330" y2="50" stroke="#34D399" strokeWidth="3" />
                    <text x="200" y="40" textAnchor="middle" fill="#34D399" fontSize="10">Sichere Verbindung</text>
                    <circle className="direct-packet" cy="50" r="5" fill="#A7F3D0" />
                </g>

                <g className="mitm-elements">
                    <path d="M 65,65 Q 150,130 185,145" stroke="#F87171" strokeWidth="3" strokeDasharray="5" fill="none" />
                    <path d="M 215,145 Q 250,130 335,65" stroke="#F87171" strokeWidth="3" strokeDasharray="5" fill="none" />
                    <text x="200" y="100" textAnchor="middle" fill="#F87171" fontSize="10">Abgefangene Verbindung</text>
                    <g className="mitm-packet">
                      <circle r="5" fill="#FECACA" />
                    </g>
                </g>
            </g>
        </svg>
    );
};

export default MitmDiagram;
