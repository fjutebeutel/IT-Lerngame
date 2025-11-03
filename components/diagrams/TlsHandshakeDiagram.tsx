import React from 'react';

const TlsHandshakeDiagram: React.FC = () => {
    return (
        <svg width="100%" height="250" viewBox="0 0 400 250" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .flow-line {
                    stroke-dasharray: 200;
                    stroke-dashoffset: 200;
                    animation: draw-line 2s forwards;
                }
                .flow-text {
                    opacity: 0;
                    animation: fade-in 1s forwards;
                }
                #line1 { animation-delay: 0s; }
                #text1 { animation-delay: 0.5s; }
                #line2 { animation-delay: 2s; }
                #text2 { animation-delay: 2.5s; }
                #line3 { animation-delay: 4s; }
                #text3 { animation-delay: 4.5s; }
                #line4 { animation-delay: 6s; }
                #text4 { animation-delay: 6.5s; }
                .container-anim { animation: restart-anim 8s infinite; }
                
                @keyframes draw-line {
                    to { stroke-dashoffset: 0; }
                }
                @keyframes fade-in {
                    to { opacity: 1; }
                }
                @keyframes restart-anim {
                    0% { opacity: 1; }
                    99% { opacity: 1; }
                    100% { opacity: 0; }
                }
                `}
            </style>
            
            {/* Actors */}
            <rect x="20" y="20" width="80" height="40" rx="5" fill="#374151" />
            <text x="60" y="45" textAnchor="middle" fill="#9CA3AF">Client</text>
            
            <rect x="300" y="20" width="80" height="40" rx="5" fill="#374151" />
            <text x="340" y="45" textAnchor="middle" fill="#9CA3AF">Server</text>
            
            <g className="container-anim">
                {/* 1. Client Hello */}
                <path id="line1" className="flow-line" d="M 60 70 V 100 H 340" stroke="#38BDF8" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
                <text id="text1" className="flow-text" x="100" y="95" fill="#38BDF8" fontSize="12">1. Client Hello (Version, Ciphers)</text>
                
                {/* 2. Server Hello */}
                <path id="line2" className="flow-line" d="M 340 110 V 140 H 60" stroke="#A78BFA" strokeWidth="2" fill="none" markerEnd="url(#arrowhead-rev)"/>
                <text id="text2" className="flow-text" x="260" y="135" textAnchor="end" fill="#A78BFA" fontSize="12">2. Server Hello (Zertifikat, PubKey)</text>
                
                {/* 3. Key Exchange */}
                <path id="line3" className="flow-line" d="M 60 150 V 180 H 340" stroke="#FBBF24" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
                <text id="text3" className="flow-text" x="100" y="175" fill="#FBBF24" fontSize="12">3. Schlüsselaustausch (verschlüsselt)</text>
                
                {/* 4. Encrypted Data */}
                <path id="line4" className="flow-line" d="M 340 190 V 220 H 60" stroke="#34D399" strokeWidth="2" fill="none" strokeDasharray="5 5" markerEnd="url(#arrowhead-rev)"/>
                <text id="text4" className="flow-text" x="200" y="215" textAnchor="middle" fill="#34D399" fontSize="12">4. Gesicherte Kommunikation</text>
            </g>

            <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#38BDF8" />
                </marker>
                <marker id="arrowhead-rev" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                    <polygon points="10 0, 0 3.5, 10 7" fill="#A78BFA" />
                </marker>
            </defs>
        </svg>
    );
};

export default TlsHandshakeDiagram;
