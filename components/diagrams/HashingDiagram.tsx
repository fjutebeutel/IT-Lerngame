import React from 'react';

const HashingDiagram: React.FC = () => {
    return (
        <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .file-in, .file-out, .hash-out, .check-mark, .cross-mark, .original-hash, .tampered-file, .tampered-hash {
                    animation-duration: 8s;
                    animation-iteration-count: infinite;
                    animation-timing-function: steps(1, end);
                }
                .file-in { animation-name: file-in-anim; }
                .hash-out { animation-name: hash-out-anim; }
                .check-mark { animation-name: check-anim; }
                .cross-mark { animation-name: cross-anim; }
                .original-hash { animation-name: original-hash-anim; }
                .tampered-file { animation-name: tampered-file-anim; }
                .tampered-hash { animation-name: tampered-hash-anim; }
                
                @keyframes file-in-anim { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
                @keyframes tampered-file-anim { 0%, 49% { opacity: 0; } 50%, 100% { opacity: 1; } }
                @keyframes hash-out-anim { 0% { opacity: 0; } 25%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
                @keyframes tampered-hash-anim { 0%, 74% { opacity: 0; } 75%, 100% { opacity: 1; } }
                @keyframes original-hash-anim { 0%, 100% { opacity: 1; } }
                @keyframes check-anim { 0%, 24% { opacity: 0; } 25%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
                @keyframes cross-anim { 0%, 74% { opacity: 0; } 75%, 100% { opacity: 1; } }
                `}
            </style>
            
            {/* Input Data */}
            <g className="file-in">
                <rect x="40" y="80" width="60" height="40" rx="3" fill="#374151" />
                <text x="70" y="105" textAnchor="middle" fill="white" fontSize="12">Datei</text>
            </g>
            <g className="tampered-file">
                <rect x="40" y="80" width="60" height="40" rx="3" fill="#5E2E2E" />
                <text x="70" y="105" textAnchor="middle" fill="#FCA5A5" fontSize="12">Manipuliert</text>
            </g>

            {/* Hash Function */}
            <rect x="150" y="70" width="100" height="60" rx="5" fill="#4B5563" />
            <text x="200" y="105" textAnchor="middle" fill="white" fontSize="12">SHA-256</text>
            <path d="M110 100 H 150" stroke="#9CA3AF" strokeWidth="2" markerEnd="url(#arrow)" />
            <path d="M250 100 H 290" stroke="#9CA3AF" strokeWidth="2" markerEnd="url(#arrow)" />

            {/* Output Hashes */}
            <g className="hash-out">
                 <text x="300" y="90" textAnchor="start" fill="#34D399" fontSize="10">e3b0c442...</text>
            </g>
            <g className="tampered-hash">
                 <text x="300" y="90" textAnchor="start" fill="#F87171" fontSize="10">a591a6d4...</text>
            </g>

            {/* Original Hash for Comparison */}
            <g className="original-hash">
                 <text x="300" y="120" textAnchor="start" fill="#6EE7B7" fontSize="10">e3b0c442...</text>
                 <line x1="295" y1="125" x2="365" y2="100" stroke="#9CA3AF" strokeDasharray="3" />
            </g>
            <text x="290" y="135" textAnchor="start" fill="#9CA3AF" fontSize="10">Vergleich</text>

            {/* Result Icons */}
            <g className="check-mark">
                <path d="M370 100 l5 5 l10 -10" stroke="#34D399" strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>
             <g className="cross-mark">
                <path d="M370 95 l15 15 M385 95 l-15 15" stroke="#F87171" strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>

            <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#9CA3AF" />
                </marker>
            </defs>
        </svg>
    );
};

export default HashingDiagram;