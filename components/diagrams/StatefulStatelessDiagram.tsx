import React from 'react';

const StatefulStatelessDiagram: React.FC = () => {
    return (
        <svg width="100%" height="220" viewBox="0 0 400 220" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .container { animation: switch-mode 8s step-end infinite; }
                .stateless-elements, .stateful-elements { visibility: hidden; }
                .stateless-elements { animation: show-stateless 8s step-end infinite; }
                .stateful-elements { animation: show-stateful 8s step-end infinite; }
                .packet-out { animation: packet-out-anim 4s ease-in-out infinite; }
                .packet-in-allowed { animation: packet-in-anim 4s ease-in-out infinite; animation-delay: 2s; }
                .packet-in-denied { animation: packet-in-denied-anim 4s ease-in-out infinite; animation-delay: 2s; }

                @keyframes switch-mode { 0%, 49% { /* stateless */ } 50%, 100% { /* stateful */ } }
                @keyframes show-stateless { 0%, 49% { visibility: visible; } 50%, 100% { visibility: hidden; } }
                @keyframes show-stateful { 0%, 49% { visibility: hidden; } 50%, 100% { visibility: visible; } }

                @keyframes packet-out-anim {
                    0% { transform: translate(40px, 100px); }
                    50% { transform: translate(360px, 100px); }
                    100% { transform: translate(40px, 100px); }
                }
                @keyframes packet-in-anim {
                    0% { transform: translate(360px, 120px); }
                    50% { transform: translate(40px, 120px); }
                    100% { transform: translate(360px, 120px); }
                }
                @keyframes packet-in-denied-anim {
                    0% { transform: translate(360px, 120px); opacity: 1; }
                    25% { transform: translate(215px, 120px); opacity: 1; }
                    30% { opacity: 0; }
                    100% { transform: translate(360px, 120px); opacity: 0; }
                }
                `}
            </style>

            {/* Common Elements */}
            <rect x="30" y="90" width="40" height="50" rx="3" fill="#374151" />
            <text x="50" y="155" textAnchor="middle" fill="#9CA3AF" fontSize="12">Client</text>
            <rect x="330" y="90" width="40" height="50" rx="3" fill="#374151" />
            <text x="350" y="155" textAnchor="middle" fill="#9CA3AF" fontSize="12">Server</text>
            <rect x="180" y="30" width="40" height="160" rx="5" fill="#4B5563" />

            <g className="container">
                {/* STATELESS MODE */}
                <g className="stateless-elements">
                    <text x="200" y="20" textAnchor="middle" fill="#F87171" fontWeight="bold">Stateless</text>
                    <path className="packet-out" d="M70 105 h260" stroke="#38BDF8" strokeWidth="2" markerEnd="url(#arrow-blue)"/>
                    <path className="packet-in-denied" d="M330 125 H70" stroke="#FBBF24" strokeWidth="2" />
                    <text x="220" y="150" fill="#F87171" fontSize="12">DENY</text>
                    <line x1="215" y1="120" x2="225" y2="130" stroke="#F87171" strokeWidth="3" />
                    <line x1="225" y1="120" x2="215" y2="130" stroke="#F87171" strokeWidth="3" />
                </g>

                {/* STATEFUL MODE */}
                <g className="stateful-elements">
                    <text x="200" y="20" textAnchor="middle" fill="#34D399" fontWeight="bold">Stateful</text>
                    <path className="packet-out" d="M70 105 h260" stroke="#38BDF8" strokeWidth="2" markerEnd="url(#arrow-blue)"/>
                    <path className="packet-in-allowed" d="M330 125 H70" stroke="#FBBF24" strokeWidth="2" markerEnd="url(#arrow-yellow-rev)"/>
                    <text x="130" y="80" fill="#34D399" fontSize="10">Connection tracked</text>
                    <path d="M130 90 l20 20 l30-30" stroke="#34D399" strokeWidth="3" fill="none"/>
                </g>
            </g>

            <defs>
                <marker id="arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#38BDF8" /></marker>
                <marker id="arrow-yellow-rev" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 10 0 L 0 5 L 10 10 z" fill="#FBBF24" /></marker>
            </defs>
        </svg>
    );
};

export default StatefulStatelessDiagram;
