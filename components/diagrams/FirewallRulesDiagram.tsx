import React from 'react';

const FirewallRulesDiagram: React.FC = () => {
    return (
        <svg width="100%" height="250" viewBox="0 0 400 250" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .packet-https, .packet-ftp { animation-duration: 8s; animation-iteration-count: infinite; animation-timing-function: linear; }
                .packet-https { animation-name: https-move; }
                .packet-ftp { animation-name: ftp-move; }
                .rule-highlight { animation-duration: 8s; animation-iteration-count: infinite; animation-timing-function: steps(1, end); opacity: 0.2; }
                .allow-highlight { animation-name: highlight-allow; }
                .deny-highlight { animation-name: highlight-deny; }

                @keyframes https-move {
                    0% { transform: translate(40px, 50px); opacity: 1; }
                    25% { transform: translate(150px, 50px); opacity: 1; }
                    50% { transform: translate(360px, 50px); opacity: 1; }
                    100% { transform: translate(40px, 50px); opacity: 0; }
                }
                @keyframes ftp-move {
                    0%, 49% { opacity: 0; }
                    50% { transform: translate(40px, 100px); opacity: 1; }
                    75% { transform: translate(150px, 100px); opacity: 1; }
                    80% { opacity: 0; }
                    100% { transform: translate(40px, 100px); opacity: 0; }
                }
                @keyframes highlight-allow {
                    20%, 45% { opacity: 1; }
                }
                @keyframes highlight-deny {
                    70%, 95% { opacity: 1; }
                }
                `}
            </style>
            
            {/* Actors */}
            <rect x="20" y="40" width="40" height="80" rx="3" fill="#374151" />
            <text x="40" y="135" textAnchor="middle" fill="#9CA3AF" fontSize="12">Client</text>
            <rect x="340" y="40" width="40" height="80" rx="3" fill="#374151" />
            <text x="360" y="135" textAnchor="middle" fill="#9CA3AF" fontSize="12">Server</text>
            
            {/* Firewall & Rules */}
            <rect x="140" y="20" width="120" height="210" rx="5" fill="#4B5563" />
            <text x="200" y="40" textAnchor="middle" fill="white" fontWeight="bold">Firewall ACL</text>
            
            <g>
                <rect className="rule-highlight allow-highlight" x="145" y="50" width="110" height="40" rx="3" fill="#10B981" />
                <text x="150" y="65" fill="#E5E7EB" fontSize="9">1. Permit TCP Any</text>
                <text x="150" y="80" fill="#E5E7EB" fontSize="9">   to Any on Port 443</text>
            </g>
             <g>
                <rect className="rule-highlight deny-highlight" x="145" y="180" width="110" height="30" rx="3" fill="#EF4444" />
                <text x="150" y="200" fill="#E5E7EB" fontSize="9">Implicit Deny All</text>
            </g>
            
            {/* Packets */}
            <g className="packet-https">
                <rect width="25" height="15" rx="2" fill="#34D399" />
                <text x="1" y="11" fill="black" fontSize="7">:443</text>
            </g>
             <g className="packet-ftp">
                <rect width="25" height="15" rx="2" fill="#F87171" />
                <text x="3" y="11" fill="white" fontSize="7">:21</text>
            </g>

        </svg>
    );
};

export default FirewallRulesDiagram;