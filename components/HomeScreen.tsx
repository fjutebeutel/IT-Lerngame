import React from 'react';
import { Screen } from '../types';
import BookIcon from './icons/BookIcon';
import BrainIcon from './icons/BrainIcon';
import TrophyIcon from './icons/TrophyIcon';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen p-4 sm:p-8 flex flex-col items-center justify-center">
      <header className="text-center mb-12">
        <h1 className="text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">
          IT-Lern-Abenteuer
        </h1>
        <p className="text-gray-300 mt-4 max-w-2xl mx-auto text-lg">
          Dein Weg zur IHK-Prüfung. Lerne, übe und meistere die wichtigsten Themen der Systemintegration.
        </p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl">
        <HomeCard
          title="Lern-Hub"
          description="Vertiefe dein Wissen mit detaillierten Erklärungen zu allen Themen."
          Icon={BookIcon}
          onClick={() => onNavigate(Screen.LEARN_HUB)}
          color="cyan"
        />
        <HomeCard
          title="Quiz-Abenteuer"
          description="Teste dein Können mit KI-generierten Fragen und schalte Erfolge frei."
          Icon={BrainIcon}
          onClick={() => onNavigate(Screen.TOPIC_SELECTION)}
          color="violet"
        />
        <HomeCard
          title="Erfolge"
          description="Sieh dir deine gesammelten Auszeichnungen und deinen Fortschritt an."
          Icon={TrophyIcon}
          onClick={() => onNavigate(Screen.ACHIEVEMENTS)}
          color="amber"
        />
      </div>
    </div>
  );
};

interface HomeCardProps {
    title: string;
    description: string;
    Icon: React.FC<{className?: string}>;
    onClick: () => void;
    color: 'cyan' | 'violet' | 'amber';
}

const HomeCard: React.FC<HomeCardProps> = ({ title, description, Icon, onClick, color }) => {
    const colors = {
        cyan: { border: 'border-cyan-500', shadow: 'hover:shadow-cyan-500/20', text: 'text-cyan-400' },
        violet: { border: 'border-violet-500', shadow: 'hover:shadow-violet-500/20', text: 'text-violet-400' },
        amber: { border: 'border-amber-500', shadow: 'hover:shadow-amber-500/20', text: 'text-amber-400' }
    }
    const selectedColor = colors[color];

    return (
        <button
            onClick={onClick}
            className={`bg-gray-800 p-8 rounded-xl border ${selectedColor.border} text-center h-full flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-2xl ${selectedColor.shadow}`}
        >
            <Icon className={`w-16 h-16 mb-4 ${selectedColor.text}`} />
            <h3 className="text-2xl font-bold text-white mt-1">{title}</h3>
            <p className="text-gray-400 mt-2 text-base">{description}</p>
        </button>
    )
}


export default HomeScreen;
