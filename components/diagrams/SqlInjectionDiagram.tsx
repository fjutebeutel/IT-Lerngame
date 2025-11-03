import React from 'react';

const SqlInjectionDiagram: React.FC = () => {
    return (
        <svg width="100%" height="220" viewBox="0 0 400 220" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .input-text { animation: typing 8s steps(15, end) infinite; white-space: pre; overflow: hidden; width: 0; }
                .query-text, .result-text { opacity: 0; animation: fade-in 1s forwards; }
                .container { animation: cycle 8s infinite; }
                .normal-cycle { animation: show-normal 8s step-end infinite; visibility: hidden; }
                .attack-cycle { animation: show-attack 8s step-end infinite; visibility: hidden; }

                @keyframes cycle { 0% {} 100% {} }
                @keyframes show-normal { 0%, 49% { visibility: visible; } 50%, 100% { visibility: hidden; } }
                @keyframes show-attack { 0%, 49% { visibility: hidden; } 50%, 100% { visibility: visible; } }
                @keyframes typing {
                    0% { width: 0; }
                    25% { width: 8.5em; } /* ' OR '1'='1 */
                    50% { width: 0; }
                    75% { width: 8.5em; }
                    100% { width: 0; }
                }
                @keyframes fade-in { to { opacity: 1; } }
                `}
            </style>
            
            {/* Input Form */}
            <text x="20" y="35" fill="#9CA3AF">Benutzereingabe (Passwort):</text>
            <rect x="20" y="40" width="160" height="30" rx="3" fill="#374151" />
            <g className="container">
                <text x="25" y="60" fill="#F87171" fontFamily="monospace" fontSize="14" className="input-text">' OR '1'='1</text>
            </g>

            {/* Application Backend */}
            <text x="20" y="100" fill="#9CA3AF">Backend SQL-Query:</text>
            <rect x="20" y="105" width="360" height="50" rx="3" fill="#111827" />
            <g className="normal-cycle">
                <text x="25" y="125" fontFamily="monospace" className="query-text" fill="#E5E7EB" fontSize="12">SELECT * FROM users WHERE pass = ''</text>
                <text x="25" y="140" fontFamily="monospace" className="query-text" fill="#E5E7EB" fontSize="12">AND user = 'admin';</text>
            </g>
            <g className="attack-cycle">
                <text x="25" y="125" fontFamily="monospace" className="query-text" fill="#E5E7EB" fontSize="12">SELECT * FROM users WHERE pass = '' <tspan fill="#F87171">' OR '1'='1'</tspan></text>
                <text x="25" y="140" fontFamily="monospace" className="query-text" fill="#E5E7EB" fontSize="12">AND user = 'admin';</text>
            </g>
            
            {/* Database */}
             <path d="M200 165 C 200 155, 300 155, 300 165 L 300 195 C 300 205, 200 205, 200 195 Z" fill="#374151" />
             <ellipse cx="250" cy="165" rx="50" ry="10" fill="#4B5563"/>
             <text x="320" y="185" textAnchor="middle" fill="#9CA3AF">DB</text>
            
            {/* Result */}
            <g className="normal-cycle">
                <path d="M340 170 l15 15 M355 170 l-15 15" stroke="#F87171" strokeWidth="4" fill="none" strokeLinecap="round" className="result-text" />
            </g>
             <g className="attack-cycle">
                <path d="M340 175 l5 5 l10 -10" stroke="#34D399" strokeWidth="4" fill="none" strokeLinecap="round" className="result-text" />
            </g>

        </svg>
    );
};

export default SqlInjectionDiagram;