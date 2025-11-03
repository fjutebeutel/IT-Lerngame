import React from 'react';

const NatPatDiagram: React.FC = () => {
    return (
        <svg width="100%" height="220" viewBox="0 0 400 220" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .packet-a, .packet-b { animation-duration: 6s; animation-iteration-count: infinite; animation-timing-function: linear; }
                .packet-a { animation-name: pat-move-a; }
                .packet-b { animation-name: pat-move-b; animation-delay: 3s; }
                .translation-text { animation-duration: 6s; animation-iteration-count: infinite; animation-timing-function: steps(1, end); opacity: 0; }
                .text-a { animation-name: text-a-fade; }
                .text-b { animation-name: text-b-fade; animation-delay: 3s; }

                @keyframes pat-move-a {
                    0% { transform: translate(40px, 40px); }
                    25% { transform: translate(160px, 40px); }
                    50% { transform: translate(340px, 40px); }
                    100% { transform: translate(40px, 40px); }
                }
                @keyframes pat-move-b {
                    0% { transform: translate(40px, 100px); }
                    25% { transform: translate(160px, 100px); }
                    50% { transform: translate(340px, 100px); }
                    100% { transform: translate(40px, 100px); }
                }
                @keyframes text-a-fade {
                    20% { opacity: 1; }
                    50% { opacity: 0; }
                }
                @keyframes text-b-fade {
                    20% { opacity: 1; }
                    50% { opacity: 0; }
                }
                `}
            </style>
            
            {/* Private Network */}
            <text x="50" y="15" textAnchor="middle" fill="#9CA3AF" fontSize="12">Privates Netz</text>
            <rect x="30" y="30" width="40" height="30" rx="3" fill="#374151" />
            <text x="50" y="75" textAnchor="middle" fill="#A7F3D0" fontSize="10">192.168.1.10</text>
            <rect x="30" y="90" width="40" height="30" rx="3" fill="#374151" />
            <text x="50" y="135" textAnchor="middle" fill="#A7F3D0" fontSize="10">192.168.1.11</text>
            
            {/* Router */}
            <rect x="150" y="20" width="100" height="120" rx="5" fill="#4B5563" />
            <text x="200" y="150" textAnchor="middle" fill="white" fontSize="12">PAT Router</text>
            <text x="200" y="165" textAnchor="middle" fill="#FDE68A" fontSize="10">80.10.20.30</text>

            <path d="M70 45 h80 M70 105 h80" stroke="#9CA3AF" strokeWidth="2" />
            <path d="M250 45 h90 M250 105 h90" stroke="#9CA3AF" strokeWidth="2" />

             {/* Translation Table */}
            <text x="160" y="40" fill="#E5E7EB" fontSize="10">PAT Table:</text>
            <text className="translation-text text-a" x="160" y="55" fill="#A7F3D0" fontSize="10">192.168.1.10:1234 -> 80.10.20.30:60001</text>
            <text className="translation-text text-b" x="160" y="70" fill="#A7F3D0" fontSize="10">192.168.1.11:1234 -> 80.10.20.30:60002</text>

            {/* Internet */}
            <rect x="330" y="30" width="40" height="90" rx="3" fill="#374151" />
            <text x="350" y="135" textAnchor="middle" fill="#9CA3AF" fontSize="12">Server</text>
            
            {/* Packets */}
            <g className="packet-a">
                <rect width="20" height="10" rx="2" fill="#38BDF8" />
                <text x="1" y="8" fill="black" fontSize="7">:1234</text>
            </g>
             <g className="packet-b">
                <rect width="20" height="10" rx="2" fill="#C084FC" />
                <text x="1" y="8" fill="black" fontSize="7">:1234</text>
            </g>
        </svg>
    );
};

export default NatPatDiagram;
