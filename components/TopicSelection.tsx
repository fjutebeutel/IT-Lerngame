import React from 'react';
import { Topic } from '../types';

interface TopicSelectionProps {
  topics: Topic[];
  onSelect: (topic: Topic) => void;
  onBack: () => void;
}

const TopicCard: React.FC<{ topic: Topic; onSelect: (topic: Topic) => void }> = ({ topic, onSelect }) => {
  // FIX: Icon is now a direct property of topic, not nested in learningContent.
  const { Icon } = topic;
  
  const categoryStyles = {
    Netzwerk: {
      border: 'border-cyan-500',
      bg: 'bg-cyan-500/10',
      text: 'text-cyan-400',
      shadow: 'hover:shadow-cyan-500/20',
    },
    Sicherheit: {
      border: 'border-violet-500',
      bg: 'bg-violet-500/10',
      text: 'text-violet-400',
      shadow: 'hover:shadow-violet-500/20',
    },
    Betriebssysteme: {
      border: 'border-amber-500',
      bg: 'bg-amber-500/10',
      text: 'text-amber-400',
      shadow: 'hover:shadow-amber-500/20',
    }
  };

  const styles = categoryStyles[topic.category];

  return (
    <button
      onClick={() => onSelect(topic)}
      className={`bg-gray-800 p-6 rounded-xl border ${styles.border} text-left h-full flex flex-col transform hover:-translate-y-2 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-2xl ${styles.shadow}`}
    >
      <div className="flex-grow">
        <div className={`w-14 h-14 ${styles.bg} rounded-lg flex items-center justify-center mb-4`}>
          <Icon className={`w-8 h-8 ${styles.text}`} />
        </div>
        <span className={`text-xs font-semibold uppercase ${styles.text}`}>{topic.category}</span>
        <h3 className="text-xl font-bold text-white mt-1">{topic.title}</h3>
        <p className="text-gray-400 mt-2 text-sm">{topic.description}</p>
      </div>
    </button>
  );
};

const TopicSelection: React.FC<TopicSelectionProps> = ({ topics, onSelect, onBack }) => {
  return (
    <div className="min-h-screen p-4 sm:p-8 flex flex-col items-center">
       <button onClick={onBack} className="absolute top-4 left-4 sm:top-8 sm:left-8 text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Zurück
        </button>
      <header className="text-center my-10 mt-20">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">
          Quiz-Abenteuer
        </h1>
        <p className="text-gray-300 mt-2 max-w-2xl mx-auto">
          Wähle ein Thema, um mit einer animierten Erklärung zu starten und dein Wissen anschließend im Quiz zu testen.
        </p>
      </header>
      {/* FIX: Adjusted grid columns to better accommodate the larger number of topics. */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 w-full max-w-7xl">
        {topics.map((topic) => (
          <TopicCard key={topic.id} topic={topic} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
};

export default TopicSelection;
