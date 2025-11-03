import React from 'react';

const SubnettingDiagram: React.FC = () => {
    return (
        <svg width="100%" height="220" viewBox="0 0 400 220" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .subnet-block { transition: all 0.5s ease-in-out; }
                .subnet-block:hover { transform: scale(1.05); filter: brightness(1.2); }
                .host-anim { animation: host-ping 2s infinite ease-in-out; }
                #host1 { animation-delay: 0s; }
                #host2 { animation-delay: 0.5s; }
                #host3 { animation-delay: 1s; }
                #host4 { animation-delay: 1.5s; }

                @keyframes host-ping {
                    0%, 100% { fill: #374151; }
                    50% { fill: #A7F3D0; }
                }
                `}
            </style>
            
            <text x="200" y="25" textAnchor="middle" fill="white" fontSize="16">Netzwerk: 192.168.1.0 /24</text>
            <rect x="10" y="40" width="380" height="150" rx="10" fill="#1F2937" />
            <text x="200" y="60" textAnchor="middle" fill="#9CA3AF" fontSize="12">254 Hosts</text>

            {/* Subnet 1 */}
            <g className="subnet-block">
                <rect x="20" y="70" width="175" height="110" rx="5" fill="#064E3B" />
                <text x="107.5" y="90" textAnchor="middle" fill="#6EE7B7" fontSize="14">Subnetz A: 192.168.1.0 /25</text>
                <text x="107.5" y="105" textAnchor="middle" fill="#A7F3D0" fontSize="10">126 Hosts</text>
                <rect id="host1" className="host-anim" x="40" y="120" width="20" height="20" rx="2" />
                <rect id="host2" className="host-anim" x="70" y="120" width="20" height="20" rx="2" />
            </g>

            {/* Subnet 2 */}
            <g className="subnet-block">
                 <rect x="205" y="70" width="175" height="110" rx="5" fill="#7C2D12" />
                 <text x="292.5" y="90" textAnchor="middle" fill="#FDBA74" fontSize="14">Subnetz B: 192.168.1.128 /25</text>
                 <text x="292.5" y="105" textAnchor="middle" fill="#FED7AA" fontSize="10">126 Hosts</text>
                 <rect id="host3" className="host-anim" x="225" y="120" width="20" height="20" rx="2" />
                 <rect id="host4" className="host-anim" x="255" y="120" width="20" height="20" rx="2" />
            </g>

        </svg>
    );
};

export default SubnettingDiagram;
