import React from 'react';

const PowerShellPipelineDiagram: React.FC = () => {
    return (
        <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`
                .object-group { animation: flow 8s linear infinite; }
                .filter-gate { animation: filter 8s step-end infinite; }
                .sort-shuffle { animation: shuffle 8s ease-in-out infinite; }
                
                @keyframes flow {
                    0% { transform: translateX(0); }
                    33% { transform: translateX(120px); }
                    66% { transform: translateX(240px); }
                    100% { transform: translateX(360px); }
                }
                @keyframes filter {
                    0%, 33% { opacity: 1; }
                    34%, 100% { opacity: 0.3; }
                }
                @keyframes shuffle {
                    66% { transform: translateY(0); }
                    75% { transform: translateY(-5px); }
                    85% { transform: translateY(5px); }
                    95%, 100% { transform: translateY(0); }
                }
                `}
            </style>
            
            {/* Cmdlets */}
            <g>
                <rect x="20" y="80" width="80" height="40" rx="3" fill="#012456" />
                <text x="60" y="105" textAnchor="middle" fill="white" fontSize="9">Get-Process</text>
            </g>
            <text x="120" y="105" textAnchor="middle" fill="white" fontSize="20">|</text>
            <g>
                <rect x="140" y="80" width="80" height="40" rx="3" fill="#012456" />
                <text x="180" y="100" textAnchor="middle" fill="white" fontSize="9">Where-Object</text>
                <text x="180" y="112" textAnchor="middle" fill="#7dd3fc" fontSize="7">{`{$_.CPU -gt 10}`}</text>
            </g>
             <text x="240" y="105" textAnchor="middle" fill="white" fontSize="20">|</text>
            <g>
                <rect x="260" y="80" width="80" height="40" rx="3" fill="#012456" />
                <text x="300" y="105" textAnchor="middle" fill="white" fontSize="9">Sort-Object</text>
            </g>

            {/* Objects flowing */}
            <g className="object-group">
                {/* Process A (CPU > 10) */}
                 <g className="sort-shuffle" style={{ animationDelay: '0s' }}>
                    <rect x="40" y="20" width="15" height="15" rx="2" fill="#34D399" />
                    <text x="47.5" y="32" textAnchor="middle" fill="#a7f3d0" fontSize="7">A</text>
                 </g>
                {/* Process B (CPU > 10) */}
                 <g className="sort-shuffle" style={{ animationDelay: '0.2s' }}>
                    <rect x="60" y="40" width="15" height="15" rx="2" fill="#34D399" />
                    <text x="67.5" y="52" textAnchor="middle" fill="#a7f3d0" fontSize="7">B</text>
                </g>
                {/* Process C (CPU < 10) */}
                <g className="filter-gate">
                    <rect x="20" y="40" width="15" height="15" rx="2" fill="#F87171" />
                    <text x="27.5" y="52" textAnchor="middle" fill="#fecaca" fontSize="7">C</text>
                </g>
            </g>
        </svg>
    );
};

export default PowerShellPipelineDiagram;
