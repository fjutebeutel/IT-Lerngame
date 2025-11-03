import React from 'react';

const RansomwareDiagram: React.FC = () => {
    return (
        <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .file, .lock, .ransom-note { animation-duration: 6s; animation-iteration-count: infinite; animation-timing-function: steps(1, end); }
                .file { animation-name: file-disappear; }
                .lock { animation-name: lock-appear; }
                .ransom-note { animation-name: note-appear; }
                
                @keyframes file-disappear {
                    0%, 24% { opacity: 1; }
                    25%, 100% { opacity: 0; }
                }
                @keyframes lock-appear {
                    0%, 24% { opacity: 0; }
                    25%, 100% { opacity: 1; }
                }
                @keyframes note-appear {
                    0%, 49% { opacity: 0; transform: scale(0.8); }
                    50%, 100% { opacity: 1; transform: scale(1); }
                }
                `}
            </style>
            
            {/* Computer Screen */}
            <rect x="100" y="40" width="200" height="120" rx="10" fill="#1F2937" stroke="#4B5563" strokeWidth="2" />
            <rect x="140" y="160" width="120" height="10" rx="3" fill="#374151" />
            
            {/* Files */}
            <g>
                <path className="file" d="M120 60 H 150 V 90 H 120 Z" fill="#3B82F6" />
                <path className="file" style={{animationDelay: '0.5s'}} d="M175 60 H 205 V 90 H 175 Z" fill="#3B82F6" />
                <path className="file" style={{animationDelay: '1s'}} d="M230 60 H 260 V 90 H 230 Z" fill="#3B82F6" />
                <path className="file" style={{animationDelay: '1.5s'}} d="M120 110 H 150 V 140 H 120 Z" fill="#3B82F6" />
            </g>
             {/* Locks */}
            <g fill="#EF4444">
                <path className="lock" d="M135 70 V65 C135 62, 145 62, 145 65 V70 M132 70 H 148 V 82 H 132 Z" />
                <path className="lock" style={{animationDelay: '0.5s'}} d="M190 70 V65 C190 62, 200 62, 200 65 V70 M187 70 H 203 V 82 H 187 Z" />
                <path className="lock" style={{animationDelay: '1s'}} d="M245 70 V65 C245 62, 255 62, 255 65 V70 M242 70 H 258 V 82 H 242 Z" />
                <path className="lock" style={{animationDelay: '1.5s'}} d="M135 120 V115 C135 112, 145 112, 145 115 V120 M132 120 H 148 V 132 H 132 Z" />
            </g>

            {/* Ransom Note */}
            <g className="ransom-note">
                <rect x="125" y="65" width="150" height="70" rx="5" fill="#111827" stroke="#EF4444" strokeWidth="2" />
                <text x="200" y="85" textAnchor="middle" fill="#EF4444" fontSize="12" fontWeight="bold">Oops, your files</text>
                 <text x="200" y="100" textAnchor="middle" fill="#EF4444" fontSize="12" fontWeight="bold">are encrypted!</text>
                 <text x="200" y="120" textAnchor="middle" fill="#FCA5A5" fontSize="10">Pay 1 BTC to...</text>
            </g>
            
        </svg>
    );
};

export default RansomwareDiagram;
