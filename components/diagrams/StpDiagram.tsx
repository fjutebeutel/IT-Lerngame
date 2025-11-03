import React from 'react';

const StpDiagram: React.FC = () => {
  return (
    <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-gray-900/50 rounded-lg p-4">
      <style>
        {`
        .packet {
          animation: packet-move 5s linear infinite;
          offset-path: path('M 50,100 C 50,20 150,20 150,20 L 250,20 C 250,20 350,20 350,100');
        }
        .blocked-x {
          animation: appear 2.5s infinite alternate;
        }
        @keyframes packet-move {
          0% { motion-offset: 0%; opacity: 1; }
          100% { motion-offset: 100%; opacity: 1; }
        }
        @keyframes appear {
            0%, 40% { opacity: 0; }
            50%, 100% { opacity: 1; }
        }
        `}
      </style>
      
      {/* Switches */}
      <circle cx="50" cy="100" r="20" fill="#374151" stroke="#9CA3AF" strokeWidth="2" />
      <text x="50" y="105" textAnchor="middle" fill="white" fontSize="12">A</text>
      
      <circle cx="200" cy="20" r="20" fill="#10B981" stroke="#A7F3D0" strokeWidth="2" />
      <text x="200" y="25" textAnchor="middle" fill="white" fontSize="12">ROOT</text>
      
      <circle cx="350" cy="100" r="20" fill="#374151" stroke="#9CA3AF" strokeWidth="2" />
      <text x="350" y="105" textAnchor="middle" fill="white" fontSize="12">B</text>

      {/* Connections */}
      <line x1="68" y1="90" x2="182" y2="30" stroke="#6EE7B7" strokeWidth="3" />
      <text x="120" y="50" fill="#6EE7B7" fontSize="10">Active Path</text>

      <line x1="218" y1="30" x2="332" y2="90" stroke="#6EE7B7" strokeWidth="3" />
      <text x="280" y="50" fill="#6EE7B7" fontSize="10">Active Path</text>

      <line x1="70" y1="100" x2="330" y2="100" stroke="#F87171" strokeWidth="3" strokeDasharray="5" />
      <text x="200" y="90" textAnchor="middle" fill="#F87171" fontSize="10">Redundant Path</text>
      
      {/* Blocked Port */}
      <g className="blocked-x">
        <line x1="325" y1="95" x2="335" y2="105" stroke="#EF4444" strokeWidth="4" strokeLinecap="round"/>
        <line x1="335" y1="95" x2="325" y2="105" stroke="#EF4444" strokeWidth="4" strokeLinecap="round"/>
        <text x="300" y="120" fill="#EF4444" fontSize="10">STP Block</text>
      </g>
      
      {/* Animated Packet */}
      <circle className="packet" r="5" fill="#FBBF24" />

    </svg>
  );
};

export default StpDiagram;
