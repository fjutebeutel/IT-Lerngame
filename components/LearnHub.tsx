import React, { useState, useMemo } from 'react';
import { Topic, ContentBlock, HeadingBlock, ParagraphBlock, DiagramBlock, TopicCategory } from '../types';
import SubnettingDiagram from './diagrams/SubnettingDiagram';
import BinaryConversionDiagram from './diagrams/BinaryConversionDiagram';
import VlanDiagram from './diagrams/VlanDiagram';
import StpDiagram from './diagrams/StpDiagram';
import FhrpDiagram from './diagrams/FhrpDiagram';
import PortsDiagram from './diagrams/PortsDiagram';
import NatPatDiagram from './diagrams/NatPatDiagram';
import DhcpDiagram from './diagrams/DhcpDiagram';
import CiaDiagram from './diagrams/CiaDiagram';
import SymmetricEncryptionDiagram from './diagrams/SymmetricEncryptionDiagram';
import AsymmetricEncryptionDiagram from './diagrams/AsymmetricEncryptionDiagram';
import HybridEncryptionDiagram from './diagrams/HybridEncryptionDiagram';
import TlsHandshakeDiagram from './diagrams/TlsHandshakeDiagram';
import HashingDiagram from './diagrams/HashingDiagram';
import CertificateDiagram from './diagrams/CertificateDiagram';
import MitmDiagram from './diagrams/MitmDiagram';
import PhishingDiagram from './diagrams/PhishingDiagram';
import SqlInjectionDiagram from './diagrams/SqlInjectionDiagram';
import DdosDiagram from './diagrams/DdosDiagram';
import RansomwareDiagram from './diagrams/RansomwareDiagram';
import StatefulStatelessDiagram from './diagrams/StatefulStatelessDiagram';
import FirewallRulesDiagram from './diagrams/FirewallRulesDiagram';
import TomsDiagram from './diagrams/TomsDiagram';
import LinuxPermissionsDiagram from './diagrams/LinuxPermissionsDiagram';
import ActiveDirectoryDiagram from './diagrams/ActiveDirectoryDiagram';
import RbacDiagram from './diagrams/RbacDiagram';
import PowerShellPipelineDiagram from './diagrams/PowerShellPipelineDiagram';
import Ipv6SubnettingDiagram from './diagrams/Ipv6SubnettingDiagram';
import WiresharkDiagram from './diagrams/WiresharkDiagram';
import PortsTable from './diagrams/PortsTable';


interface LearnHubProps {
  topics: Topic[];
  onBack: () => void;
}

const diagramComponents: { [key: string]: React.FC } = {
    SubnettingDiagram,
    BinaryConversionDiagram,
    VlanDiagram,
    StpDiagram,
    FhrpDiagram,
    PortsDiagram,
    NatPatDiagram,
    DhcpDiagram,
    CiaDiagram,
    SymmetricEncryptionDiagram,
    AsymmetricEncryptionDiagram,
    HybridEncryptionDiagram,
    TlsHandshakeDiagram,
    HashingDiagram,
    CertificateDiagram,
    MitmDiagram,
    PhishingDiagram,
    SqlInjectionDiagram,
    DdosDiagram,
    RansomwareDiagram,
    StatefulStatelessDiagram,
    FirewallRulesDiagram,
    TomsDiagram,
    LinuxPermissionsDiagram,
    ActiveDirectoryDiagram,
    RbacDiagram,
    PowerShellPipelineDiagram,
    Ipv6SubnettingDiagram,
    WiresharkDiagram,
    PortsTable,
};

const renderBlock = (block: ContentBlock, index: number) => {
    switch (block.type) {
        case 'heading':
            return <h2 key={index} className="text-2xl font-bold text-white mt-8 mb-4 max-w-prose">{(block as HeadingBlock).text}</h2>;
        case 'paragraph':
            return <p key={index} className="text-gray-300 leading-relaxed my-4 max-w-prose whitespace-pre-line">{(block as ParagraphBlock).text}</p>;
        case 'diagram':
            const DiagramComponent = diagramComponents[(block as DiagramBlock).Diagram.name];
            return DiagramComponent ? <div key={index} className="my-6 bg-gray-800/50 p-2 rounded-lg border border-gray-700 max-w-prose overflow-hidden"><DiagramComponent /></div> : null;
        default:
            return null;
    }
};

const categoryStyles: Record<TopicCategory, string> = {
    Netzwerk: 'text-cyan-400 border-cyan-500',
    Sicherheit: 'text-violet-400 border-violet-500',
    Betriebssysteme: 'text-amber-400 border-amber-500',
};

const LearnHub: React.FC<LearnHubProps> = ({ topics, onBack }) => {
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(topics[0] || null);

  const groupedTopics = useMemo(() => {
    return topics.reduce((acc, topic) => {
      const category = topic.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(topic);
      return acc;
    }, {} as Record<TopicCategory, Topic[]>);
  }, [topics]);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-900 text-white">
       <button onClick={onBack} className="absolute top-4 left-4 text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-2 z-20 md:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Zurück
        </button>

      {/* Sidebar */}
      <aside className="w-full md:w-80 lg:w-96 bg-gray-800 p-6 border-r border-gray-700 md:h-screen md:overflow-y-auto md:sticky md:top-0 flex-shrink-0">
        <div className="flex items-center gap-2">
            <button onClick={onBack} className="text-cyan-400 hover:text-cyan-300 transition-colors items-center gap-2 hidden md:flex">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>
            <h1 className="text-2xl font-bold text-white mb-6 mt-6">Lern-Hub</h1>
        </div>
        <nav>
            {(Object.keys(groupedTopics) as TopicCategory[]).map((category) => (
                <div key={category} className="mb-6">
                    <h2 className={`text-sm font-semibold uppercase tracking-wider mb-2 ${categoryStyles[category]}`}>{category}</h2>
                    <ul>
                        {groupedTopics[category].map(topic => (
                        <li key={topic.id}>
                            <button
                                onClick={() => setSelectedTopic(topic)}
                                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${selectedTopic?.id === topic.id ? 'bg-cyan-500/20 text-white font-semibold' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}
                            >
                            {topic.title}
                            </button>
                        </li>
                        ))}
                    </ul>
                </div>
            ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="w-full p-8 md:p-12 md:h-screen md:overflow-y-auto">
        {selectedTopic ? (
          <div>
            <div className={`mb-8 pb-4 border-b-2 ${categoryStyles[selectedTopic.category]}`}>
              <div className="flex items-center gap-4">
                  <selectedTopic.Icon className={`w-12 h-12 flex-shrink-0 ${categoryStyles[selectedTopic.category]}`} />
                  <div>
                    <h1 className="text-4xl font-extrabold text-white">{selectedTopic.title}</h1>
                    <p className="text-gray-400 mt-1">{selectedTopic.description}</p>
                  </div>
              </div>
            </div>
            <div>
              {selectedTopic.contentBlocks.map(renderBlock)}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-400 text-lg">Wähle ein Thema aus, um zu beginnen.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default LearnHub;