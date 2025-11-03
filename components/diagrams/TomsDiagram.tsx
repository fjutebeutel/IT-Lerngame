import React from 'react';
import FirewallIcon from '../icons/FirewallIcon';
import LockIcon from '../icons/LockIcon';
import AuthIcon from '../icons/AuthIcon';
import BookIcon from '../icons/BookIcon';
import BrainIcon from '../icons/BrainIcon';

const TomsDiagram: React.FC = () => {
    return (
        <svg width="100%" height="220" viewBox="0 0 400 220" className="bg-gray-900/50 rounded-lg p-4">
            <style>
                {`.icon-toms { animation: pop-in 1s ease-out forwards; opacity: 0; }
                @keyframes pop-in {
                    0% { transform: scale(0.5); opacity: 0; }
                    100% { transform: scale(1); opacity: 1; }
                }`}
            </style>
            
            {/* Data at center */}
            <rect x="175" y="90" width="50" height="40" rx="3" fill="#374151"/>
            <text x="200" y="115" textAnchor="middle" fill="white">Daten</text>
            
            {/* Technical Measures */}
            <text x="80" y="30" textAnchor="middle" fill="#38BDF8" fontWeight="bold">Technische Maßnahmen</text>
            <path d="M175 110 C 120 110, 120 60, 80 60" stroke="#38BDF8" strokeDasharray="4" fill="none"/>
            {/* FIX: Moved transform from component prop to the wrapping SVG <g> element. */}
            <g className="icon-toms" style={{animationDelay: '0.2s'}} transform="translate(65 45) scale(1.5)">
                <FirewallIcon className="text-cyan-400"/>
            </g>

            <path d="M175 110 C 120 110, 120 160, 80 160" stroke="#38BDF8" strokeDasharray="4" fill="none"/>
            {/* FIX: Moved transform from component prop to the wrapping SVG <g> element. */}
            <g className="icon-toms" style={{animationDelay: '0.4s'}} transform="translate(65 145) scale(1.5)">
                 <LockIcon className="text-cyan-400"/>
            </g>

            <path d="M175 100 C 120 90, 120 20, 40 40" stroke="#38BDF8" strokeDasharray="4" fill="none"/>
            {/* FIX: Moved transform from component prop to the wrapping SVG <g> element. */}
            <g className="icon-toms" style={{animationDelay: '0.6s'}} transform="translate(25 25) scale(1.5)">
                <AuthIcon className="text-cyan-400"/>
            </g>


            {/* Organizational Measures */}
            <text x="320" y="30" textAnchor="middle" fill="#A78BFA" fontWeight="bold">Organisatorische Maßnahmen</text>
             <path d="M225 110 C 280 110, 280 60, 320 60" stroke="#A78BFA" strokeDasharray="4" fill="none"/>
             {/* FIX: Moved transform from component prop to the wrapping SVG <g> element. */}
             <g className="icon-toms" style={{animationDelay: '0.8s'}} transform="translate(305 45) scale(1.5)">
                <BookIcon className="text-violet-400"/>
             </g>

             <path d="M225 110 C 280 110, 280 160, 320 160" stroke="#A78BFA" strokeDasharray="4" fill="none"/>
             {/* FIX: Moved transform from component prop to the wrapping SVG <g> element. */}
             <g className="icon-toms" style={{animationDelay: '1s'}} transform="translate(305 145) scale(1.5)">
                <BrainIcon className="text-violet-400"/>
             </g>
        </svg>
    );
};

export default TomsDiagram;