import React from 'react';

const DdosDiagram: React.FC = () => {
    return (
        <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .bot-packet { animation: ddos-fire 2s linear infinite; }
                .server-shake { animation: shake 0.5s linear infinite; }
                @keyframes ddos-fire {
                    from { transform: scale(0.5); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                @keyframes shake {
                    0%, 100% { transform: translate(320px, 80px); }
                    25% { transform: translate(318px, 82px); }
                    50% { transform: translate(322px, 78px); }
                    75% { transform: translate(320px, 82px); }
                }
                `}
            </style>
            
            {/* Botnet */}
            <text x="60" y="20" textAnchor="middle" fill="#9CA3AF" fontSize="12">Botnet</text>
            {[...Array(5)].map((_, i) => (
                 <rect key={`top-${i}`} x={20 + i * 30} y={40} width="20" height="15" rx="2" fill="#4B5563"/>
            ))}
             {[...Array(5)].map((_, i) => (
                 <rect key={`bottom-${i}`} x={20 + i * 30} y={140} width="20" height="15" rx="2" fill="#4B5563"/>
            ))}
            {[...Array(3)].map((_, i) => (
                 <rect key={`mid1-${i}`} x={20} y={70 + i * 25} width="20" height="15" rx="2" fill="#4B5563"/>
            ))}
             {[...Array(3)].map((_, i) => (
                 <rect key={`mid2-${i}`} x={140} y={70 + i * 25} width="20" height="15" rx="2" fill="#4B5563"/>
            ))}

            {/* Server */}
            <g className="server-shake">
                <rect width="60" height="40" rx="5" fill="#EF4444" />
                <text x="30" y="25" textAnchor="middle" fill="white" fontSize="12">Server</text>
            </g>
            
            {/* Attack Traffic */}
            {[...Array(10)].map((_, i) => (
                <path
                    key={i}
                    className="bot-packet"
                    style={{ animationDelay: `${Math.random() * 2}s` }}
                    d={`M ${60 + (Math.random() - 0.5) * 80}, ${100 + (Math.random() - 0.5) * 120} L 320,100`}
                    stroke="#F87171"
                    strokeWidth="1"
                    opacity="0"
                />
            ))}
        </svg>
    );
};

export default DdosDiagram;
