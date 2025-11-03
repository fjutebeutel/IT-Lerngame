import React from 'react';

const PhishingDiagram: React.FC = () => {
    return (
        <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .mail-to-user, .user-to-fake, .fake-to-attacker {
                    opacity: 0;
                    animation-duration: 9s;
                    animation-iteration-count: infinite;
                    animation-timing-function: linear;
                }
                .mail-to-user { animation-name: mail-anim; }
                .user-to-fake { animation-name: user-click-anim; }
                .fake-to-attacker { animation-name: creds-steal-anim; }
                .fake-page { opacity: 0; animation: page-appear 9s infinite step-end; }

                @keyframes mail-anim {
                    0% { opacity: 0; transform: translate(350px, 40px); }
                    10% { opacity: 1; transform: translate(50px, 40px); }
                    90% { opacity: 1; transform: translate(50px, 40px); }
                    100% { opacity: 0; transform: translate(50px, 40px); }
                }
                @keyframes user-click-anim {
                    33% { opacity: 0; }
                    43% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { opacity: 0; }
                }
                 @keyframes creds-steal-anim {
                    66% { opacity: 0; }
                    76% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { opacity: 0; }
                }
                 @keyframes page-appear {
                    33%, 65% { opacity: 1; }
                }
                `}
            </style>
            
            {/* Actors */}
            <circle cx="50" cy="100" r="20" fill="#374151" /><text x="50" y="105" textAnchor="middle" fill="white">User</text>
            <circle cx="200" cy="160" r="20" fill="#EF4444" /><text x="200" y="165" textAnchor="middle" fill="white">Attacker</text>
            <circle cx="350" cy="100" r="20" fill="#374151" /><text x="350" y="105" textAnchor="middle" fill="white">Bank</text>

            {/* Fake Page */}
            <g className="fake-page">
                 <rect x="160" y="20" width="80" height="50" rx="5" fill="#4B5563"/>
                 <text x="200" y="40" textAnchor="middle" fill="#F87171" fontSize="10">Fake Login</text>
                 <text x="200" y="55" textAnchor="middle" fill="#FCA5A5" fontSize="8">bank-login.com</text>
            </g>

            {/* Animations */}
            <g className="mail-to-user">
                <rect width="20" height="15" rx="2" fill="#FBBF24" />
                <text x="3" y="11" fill="black" fontSize="8">@</text>
            </g>
            
             <path className="user-to-fake" d="M65 85 Q 150 40 185 45" stroke="#F87171" strokeWidth="2" fill="none" strokeDasharray="4"/>
             <g className="user-to-fake" transform="translate(140, 45)">
                 <rect width="15" height="10" rx="1" fill="#E5E7EB" />
                 <text x="1" y="8" fill="black" fontSize="7">pwd</text>
             </g>
            
             <path className="fake-to-attacker" d="M190 70 V 140" stroke="#F87171" strokeWidth="2" fill="none" strokeDasharray="4"/>
              <g className="fake-to-attacker" transform="translate(182, 110)">
                 <rect width="15" height="10" rx="1" fill="#E5E7EB" />
                 <text x="1" y="8" fill="black" fontSize="7">pwd</text>
             </g>

        </svg>
    );
};

export default PhishingDiagram;
