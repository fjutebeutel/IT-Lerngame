import React from 'react';

const BinaryConversionDiagram: React.FC = () => {
    return (
        <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .bit { animation: flip 8s infinite; }
                .value, .sum { opacity: 0; animation: fade-in 1s forwards; }
                #b7 { animation-delay: 0s; } #v7 { animation-delay: 0.5s; }
                #b6 { animation-delay: 1s; } #v6 { animation-delay: 1.5s; }
                #b5 { animation-delay: 2s; } #v5 { animation-delay: 2.5s; }
                #b4 { animation-delay: 3s; } #v4 { animation-delay: 3.5s; }
                #b3 { animation-delay: 4s; } #v3 { animation-delay: 4.5s; }
                #b2 { animation-delay: 5s; } #v2 { animation-delay: 5.5s; }
                #b1 { animation-delay: 6s; } #v1 { animation-delay: 6.5s; }
                #b0 { animation-delay: 7s; } #v0 { animation-delay: 7.5s; }
                .sum-group { animation: sum-fade-in 8s forwards; }

                @keyframes flip {
                    0%, 40%, 100% { transform: rotateX(0deg); opacity: 1; }
                    50% { transform: rotateX(90deg); }
                    60% { transform: rotateX(0deg); }
                }
                @keyframes fade-in { to { opacity: 1; } }
                @keyframes sum-fade-in { 0%, 95% { opacity: 0; } 100% { opacity: 1; } }
                `}
            </style>
            
            <text x="200" y="30" textAnchor="middle" fill="#9CA3AF" fontSize="14">Umrechnung der IP-Adresse: 192.168.1.1</text>
            <text x="200" y="50" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">Erstes Oktett: 192</text>

            {/* Binary bits */}
            <g fontSize="20" fontFamily="monospace" textAnchor="middle" fill="white">
                <text id="b7" className="bit" x="60" y="90">1</text>
                <text id="b6" className="bit" x="100" y="90">1</text>
                <text id="b5" className="bit" x="140" y="90">0</text>
                <text id="b4" className="bit" x="180" y="90">0</text>
                <text id="b3" className="bit" x="220" y="90">0</text>
                <text id="b2" className="bit" x="260" y="90">0</text>
                <text id="b1" className="bit" x="300" y="90">0</text>
                <text id="b0" className="bit" x="340" y="90">0</text>
            </g>

            {/* Positional values */}
            <g fontSize="12" fontFamily="monospace" textAnchor="middle" fill="#9CA3AF">
                <text id="v7" className="value" x="60" y="120">128</text>
                <text id="v6" className="value" x="100" y="120">64</text>
                <text id="v5" className="value" x="140" y="120">32</text>
                <text id="v4" className="value" x="180" y="120">16</text>
                <text id="v3" className="value" x="220" y="120">8</text>
                <text id="v2" className="value" x="260" y="120">4</text>
                <text id="v1" className="value" x="300" y="120">2</text>
                <text id="v0" className="value" x="340" y="120">1</text>
            </g>
            
            {/* Sum */}
            <g className="sum-group" fontSize="14" fontFamily="monospace" textAnchor="middle">
                <text x="80" y="150" fill="#34D399">128 + 64</text>
                <text x="140" y="150" fill="white">=</text>
                <text x="180" y="150" fill="#6EE7B7" fontWeight="bold">192</text>
            </g>
        </svg>
    );
};

export default BinaryConversionDiagram;
