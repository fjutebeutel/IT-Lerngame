import React from 'react';

const DhcpDiagram: React.FC = () => {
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
                #dora1 { animation-delay: 0s; }
                #dora_text1 { animation-delay: 0.5s; }
                #dora2 { animation-delay: 2s; }
                #dora_text2 { animation-delay: 2.5s; }
                #dora3 { animation-delay: 4s; }
                #dora_text3 { animation-delay: 4.5s; }
                #dora4 { animation-delay: 6s; }
                #dora_text4 { animation-delay: 6.5s; }
                .dora-container { animation: restart-anim 8s infinite; }
                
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
            <text x="340" y="45" textAnchor="middle" fill="#9CA3AF">DHCP Server</text>
            
            <g className="dora-container">
                {/* 1. Discover */}
                <path id="dora1" className="flow-line" d="M 60 70 V 90 H 340" stroke="#38BDF8" strokeWidth="2" fill="none" />
                <text id="dora_text1" className="flow-text" x="200" y="85" textAnchor="middle" fill="#38BDF8" fontSize="12">1. Discover (Broadcast)</text>
                
                {/* 2. Offer */}
                <path id="dora2" className="flow-line" d="M 340 100 V 120 H 60" stroke="#A78BFA" strokeWidth="2" fill="none" />
                <text id="dora_text2" className="flow-text" x="200" y="115" textAnchor="middle" fill="#A78BFA" fontSize="12">2. Offer (Unicast)</text>
                
                {/* 3. Request */}
                <path id="dora3" className="flow-line" d="M 60 130 V 150 H 340" stroke="#FBBF24" strokeWidth="2" fill="none" />
                <text id="dora_text3" className="flow-text" x="200" y="145" textAnchor="middle" fill="#FBBF24" fontSize="12">3. Request (Broadcast)</text>
                
                {/* 4. Acknowledge */}
                <path id="dora4" className="flow-line" d="M 340 160 V 180 H 60" stroke="#34D399" strokeWidth="2" fill="none" />
                <text id="dora_text4" className="flow-text" x="200" y="175" textAnchor="middle" fill="#34D399" fontSize="12">4. Acknowledge (Unicast)</text>
            </g>
        </svg>
    );
};

export default DhcpDiagram;