import React from 'react';

const portData = [
  { port: 20, protocol: 'TCP', service: 'FTP (Daten)', color: 'text-cyan-400' },
  { port: 21, protocol: 'TCP', service: 'FTP (Steuerung)', color: 'text-cyan-400' },
  { port: 22, protocol: 'TCP', service: 'SSH', color: 'text-green-400' },
  { port: 23, protocol: 'TCP', service: 'Telnet', color: 'text-yellow-400' },
  { port: 25, protocol: 'TCP', service: 'SMTP', color: 'text-blue-400' },
  { port: 53, protocol: 'TCP/UDP', service: 'DNS', color: 'text-purple-400' },
  { port: 67, protocol: 'UDP', service: 'DHCP (Server)', color: 'text-orange-400' },
  { port: 68, protocol: 'UDP', service: 'DHCP (Client)', color: 'text-orange-400' },
  { port: 80, protocol: 'TCP', service: 'HTTP', color: 'text-red-400' },
  { port: 110, protocol: 'TCP', service: 'POP3', color: 'text-blue-400' },
  { port: 143, protocol: 'TCP', service: 'IMAP', color: 'text-blue-400' },
  { port: 161, protocol: 'UDP', service: 'SNMP', color: 'text-purple-400' },
  { port: 162, protocol: 'UDP', service: 'SNMP Trap', color: 'text-purple-400' },
  { port: 443, protocol: 'TCP', service: 'HTTPS', color: 'text-green-400' },
  { port: 3389, protocol: 'TCP', service: 'RDP', color: 'text-indigo-400' },
];

const PortsTable: React.FC = () => {
  return (
    <div className="bg-gray-900/50 rounded-lg p-4 overflow-x-auto my-4">
      <table className="w-full min-w-[400px] text-left table-auto">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="p-3 text-sm font-semibold text-gray-300">Port</th>
            <th className="p-3 text-sm font-semibold text-gray-300">Protokoll</th>
            <th className="p-3 text-sm font-semibold text-gray-300">Dienst</th>
          </tr>
        </thead>
        <tbody>
          {portData.map(({ port, protocol, service, color }) => (
            <tr key={port} className="border-b border-gray-800 last:border-b-0">
              <td className={`p-3 font-mono font-bold ${color}`}>{port}</td>
              <td className="p-3 text-gray-400">{protocol}</td>
              <td className="p-3 text-gray-200">{service}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PortsTable;
