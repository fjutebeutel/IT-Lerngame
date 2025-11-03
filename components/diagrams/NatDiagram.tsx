import React from 'react';

const NatDiagram: React.FC = () => {
    return (
        <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .packet { animation: nat-move 5s linear infinite; }
                .nat-text { opacity: 0; animation: nat-text-fade 5s linear infinite; }
                @keyframes nat-move {
                    0% { transform: translate(60px, 100px); }
                    30% { transform: translate(180px, 100px); }
                    31% { transform: translate(220px, 100px); }
                    60% { transform: translate(340px, 100px); }
                    70% { opacity: 0; }
                    100% { transform: translate(60px, 100px); opacity: 0;}
                }
                @keyframes nat-text-fade {
                    30% { opacity: 0; }
                    35%, 55% { opacity: 1; }
                    60% { opacity: 0; }
                }
                `}
            </style>
            
            {/* Private Network */}
            <text x="60" y="30" textAnchor="middle" fill="#9CA3AF" fontSize="12">Privates Netz</text>
            <rect x="40" y="40" width="40" height="30" rx="3" fill="#374151" />
            <text x="60" y="85" textAnchor="middle" fill="#A7F3D0" fontSize="10">192.168.1.10</text>
            
            {/* Router */}
            <rect x="180" y="40" width="40" height="120" rx="5" fill="#4B5563" />
            <text x="200" y="175" textAnchor="middle" fill="white" fontSize="12">NAT Router</text>
            <text x="200" y="188" textAnchor="middle" fill="#FDE68A" fontSize="10">80.10.20.30</text>

            {/* Internet */}
            <circle cx="340" cy="60" r="20" stroke="#60A5FA" strokeWidth="2" fill="none" />
            <path d="M320 60 H 360 M340 40 V 80 M325 45 L 355 75 M325 75 L 355 45" stroke="#60A5FA" strokeWidth="1" />
            <text x="340" y="95" textAnchor="middle" fill="#9CA3AF" fontSize="12">Internet</text>
            
            {/* Packet Animation */}
            <g className="packet">
                <rect width="25" height="15" rx="2" fill="#38BDF8" />
                <text x="2" y="11" fill="black" fontSize="7">Data</text>
            </g>
            
            {/* Translation Text */}
            <text className="nat-text" x="230" y="80" fill="#FDE68A" fontSize="10">Übersetze...</text>
            <text className="nat-text" x="230" y="95" fill="#A7F3D0" fontSize="10">192.168.1.10 -></text>
            <text className="nat-text" x="230" y="110" fill="#FDE68A" fontSize="10">80.10.20.30</text>
        </svg>
    );
};

export default NatDiagram;
