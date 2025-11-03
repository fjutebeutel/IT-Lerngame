import React from 'react';

const PortsDiagram: React.FC = () => {
    return (
        <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .packet { animation-duration: 4s; animation-iteration-count: infinite; animation-timing-function: linear; }
                .p-http { animation-name: http-move; }
                .p-ftp { animation-name: ftp-move; animation-delay: 1s; }
                .p-ssh { animation-name: ssh-move; animation-delay: 2s; }
                .p-https { animation-name: https-move; animation-delay: 3s; }
                .port-light { animation: light-pulse 4s infinite linear; }
                #light-80 { animation-delay: 0s; }
                #light-21 { animation-delay: 1s; }
                #light-22 { animation-delay: 2s; }
                #light-443 { animation-delay: 3s; }

                @keyframes http-move {
                    0% { transform: translate(50px, 50px); opacity: 0; }
                    20% { transform: translate(150px, 50px); opacity: 1; }
                    40% { transform: translate(280px, 50px); opacity: 1; }
                    50% { transform: translate(280px, 50px); opacity: 0; }
                    100% { opacity: 0; }
                }
                @keyframes ftp-move {
                    0% { transform: translate(50px, 80px); opacity: 0; }
                    20% { transform: translate(150px, 80px); opacity: 1; }
                    40% { transform: translate(280px, 80px); opacity: 1; }
                    50% { transform: translate(280px, 80px); opacity: 0; }
                    100% { opacity: 0; }
                }
                @keyframes ssh-move {
                    0% { transform: translate(50px, 110px); opacity: 0; }
                    20% { transform: translate(150px, 110px); opacity: 1; }
                    40% { transform: translate(280px, 110px); opacity: 1; }
                    50% { transform: translate(280px, 110px); opacity: 0; }
                    100% { opacity: 0; }
                }
                @keyframes https-move {
                    0% { transform: translate(50px, 140px); opacity: 0; }
                    20% { transform: translate(150px, 140px); opacity: 1; }
                    40% { transform: translate(280px, 140px); opacity: 1; }
                    50% { transform: translate(280px, 140px); opacity: 0; }
                    100% { opacity: 0; }
                }
                @keyframes light-pulse {
                    0%, 50%, 100% { opacity: 0.2; }
                    40% { opacity: 1; }
                }
                `}
            </style>
            
            {/* Server */}
            <rect x="300" y="20" width="80" height="160" rx="5" fill="#374151" />
            <text x="340" y="190" textAnchor="middle" fill="#9CA3AF" fontSize="12">Server</text>
            
            {/* Ports on Server */}
            <rect x="290" y="45" width="10" height="10" fill="#60A5FA" />
            <text x="285" y="55" textAnchor="end" fill="#60A5FA" fontSize="10">80</text>
            <circle id="light-80" className="port-light" cx="295" cy="50" r="8" fill="#60A5FA" />

            <rect x="290" y="75" width="10" height="10" fill="#FBBF24" />
            <text x="285" y="85" textAnchor="end" fill="#FBBF24" fontSize="10">21</text>
            <circle id="light-21" className="port-light" cx="295" cy="80" r="8" fill="#FBBF24" />

            <rect x="290" y="105" width="10" height="10" fill="#F87171" />
            <text x="285" y="115" textAnchor="end" fill="#F87171" fontSize="10">22</text>
            <circle id="light-22" className="port-light" cx="295" cy="110" r="8" fill="#F87171" />
            
            <rect x="290" y="135" width="10" height="10" fill="#34D399" />
            <text x="285" y="145" textAnchor="end" fill="#34D399" fontSize="10">443</text>
            <circle id="light-443" className="port-light" cx="295" cy="140" r="8" fill="#34D399" />

            {/* Packets */}
            <g className="packet p-http">
                <rect width="20" height="10" rx="2" fill="#60A5FA" />
                <text x="3" y="8" fill="white" fontSize="8">HTTP</text>
            </g>
             <g className="packet p-ftp">
                <rect width="20" height="10" rx="2" fill="#FBBF24" />
                <text x="4" y="8" fill="black" fontSize="8">FTP</text>
            </g>
             <g className="packet p-ssh">
                <rect width="20" height="10" rx="2" fill="#F87171" />
                <text x="4" y="8" fill="white" fontSize="8">SSH</text>
            </g>
             <g className="packet p-https">
                <rect width="20" height="10" rx="2" fill="#34D399" />
                <text x="1" y="8" fill="black" fontSize="7">HTTPS</text>
            </g>
            
        </svg>
    );
};

export default PortsDiagram;