import React from 'react';

const WiresharkDiagram: React.FC = () => {
    return (
        <svg width="100%" height="250" viewBox="0 0 400 250" className="bg-gray-900/50 rounded-lg p-4 overflow-hidden">
            <style>
                {`
                .packet { animation: flow 4s linear infinite; opacity: 0; }
                .captured-line { opacity: 0; animation: capture-appear 4s linear infinite; }
                
                #p1 { animation-delay: 0s; }
                #l1 { animation-delay: 0.5s; }
                #p2 { animation-delay: 1s; }
                #l2 { animation-delay: 1.5s; }
                #p3 { animation-delay: 2s; }
                #l3 { animation-delay: 2.5s; }
                #p4 { animation-delay: 3s; }
                #l4 { animation-delay: 3.5s; }

                @keyframes flow {
                    0% { transform: translateX(0px); opacity: 0; }
                    20% { transform: translateX(180px); opacity: 1; }
                    80% { transform: translateX(380px); opacity: 1; }
                    100% { transform: translateX(400px); opacity: 0; }
                }
                
                @keyframes capture-appear {
                    0%, 20% { opacity: 0; transform: translateY(-10px); }
                    25%, 90% { opacity: 1; transform: translateY(0px); }
                    100% { opacity: 0; }
                }
                `}
            </style>
            
            {/* Network components */}
            <rect x="20" y="40" width="40" height="30" rx="3" fill="#374151" />
            <text x="40" y="85" textAnchor="middle" fill="#9CA3AF" fontSize="12">Client</text>
            
            <rect x="340" y="40" width="40" height="30" rx="3" fill="#374151" />
            <text x="360" y="85" textAnchor="middle" fill="#9CA3AF" fontSize="12">Server</text>
            
            {/* Network line */}
            <line x1="0" y1="55" x2="400" y2="55" stroke="#4B5563" strokeWidth="2" />
            
            {/* Wireshark Fin */}
            <g transform="translate(190, 25)">
                <path d="M17.5 12.5C17.5 12.5 16 3.5 12 3.5C8 3.5 6.5 12.5 6.5 12.5" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="12" y1="13" x2="12" y2="100" stroke="#38BDF8" strokeWidth="1" strokeDasharray="2 2" />
            </g>
            
            {/* Packets flowing */}
            <g id="p1" className="packet" transform="translate(0, 48)">
                 <rect width="20" height="15" rx="2" fill="#34D399"/>
                 <text x="2" y="11" fill="black" fontSize="7">SYN</text>
            </g>
             <g id="p2" className="packet" transform="translate(380, 48) scale(-1, 1)">
                 <rect width="20" height="15" rx="2" fill="#A78BFA"/>
                 <text x="-18" y="11" fill="black" fontSize="7">SYN/ACK</text>
            </g>
             <g id="p3" className="packet" transform="translate(0, 48)">
                 <rect width="20" height="15" rx="2" fill="#34D399"/>
                 <text x="4" y="11" fill="black" fontSize="7">ACK</text>
            </g>
            <g id="p4" className="packet" transform="translate(0, 48)">
                 <rect width="20" height="15" rx="2" fill="#FBBF24"/>
                 <text x="2" y="11" fill="black" fontSize="7">HTTP</text>
            </g>

            {/* Capture Pane */}
            <rect x="80" y="120" width="240" height="120" rx="5" fill="#1F2937" />
            <text x="200" y="115" textAnchor="middle" fill="#38BDF8">Capture Log</text>
            <g fontFamily="monospace" fontSize="10" fill="#E5E7EB">
                <text id="l1" className="captured-line" x="90" y="140">1 0.000 Client  -&gt; Server  TCP SYN</text>
                <text id="l2" className="captured-line" x="90" y="160">2 0.020 Server  -&gt; Client  TCP SYN/ACK</text>
                <text id="l3" className="captured-line" x="90" y="180">3 0.021 Client  -&gt; Server  TCP ACK</text>
                <text id="l4" className="captured-line" x="90" y="200">4 0.150 Client  -&gt; Server  HTTP GET /</text>
            </g>
        </svg>
    );
};

export default WiresharkDiagram;