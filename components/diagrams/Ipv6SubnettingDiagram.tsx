import React from 'react';

const Ipv6SubnettingDiagram: React.FC = () => {
    return (
        <svg width="100%" height="220" viewBox="0 0 400 220" className="bg-gray-900/50 rounded-lg p-4">
             <style>
                {`
                .subnet-id { animation: flip-subnet 4s infinite alternate; }
                @keyframes flip-subnet {
                    0%, 40% { fill: #FBBF24; }
                    60%, 100% { fill: #A78BFA; }
                }
                `}
            </style>
            
            <text x="200" y="25" textAnchor="middle" fill="white" fontSize="14" fontFamily="monospace">2001:0db8:85a3::/48</text>

            {/* Address Structure */}
            <g transform="translate(20, 50)">
                <rect width="120" height="30" fill="#064E3B" />
                <rect x="120" width="40" height="30" fill="#4B5563" />
                <rect x="160" width="200" height="30" fill="#374151" />

                <text x="60" y="20" textAnchor="middle" fill="#6EE7B7" fontSize="10">Global Prefix (48 bits)</text>
                <text x="140" y="20" textAnchor="middle" fill="white" fontSize="10">Subnet ID (16 bits)</text>
                <text x="260" y="20" textAnchor="middle" fill="#9CA3AF" fontSize="10">Interface ID (64 bits)</text>
            </g>

            {/* Subnets */}
            <g transform="translate(20, 100)">
                <text x="180" y="0" textAnchor="middle" fill="#9CA3AF">Mögliche Subnetze:</text>
                <text x="180" y="20" textAnchor="middle" fill="white" fontSize="12" fontFamily="monospace">
                    2001:0db8:85a3:<tspan className="subnet-id">0001</tspan>::/64
                </text>
                 <text x="180" y="40" textAnchor="middle" fill="white" fontSize="12" fontFamily="monospace">
                    2001:0db8:85a3:<tspan className="subnet-id">0002</tspan>::/64
                </text>
                 <text x="180" y="60" textAnchor="middle" fill="white" fontSize="12" fontFamily="monospace">
                    ...
                </text>
                 <text x="180" y="80" textAnchor="middle" fill="white" fontSize="12" fontFamily="monospace">
                    2001:0db8:85a3:<tspan className="subnet-id">ffff</tspan>::/64
                </text>
                 <text x="180" y="100" textAnchor="middle" fill="#9CA3AF" fontSize="10">(65,536 Subnetze möglich)</text>
            </g>
        </svg>
    );
};

export default Ipv6SubnettingDiagram;
