import React from 'react';
import { Achievement } from '../types';
import { ACHIEVEMENTS_LIST } from '../constants';

interface AchievementsProps {
  unlockedAchievementIds: string[];
  onBack: () => void;
}

const Achievements: React.FC<AchievementsProps> = ({ unlockedAchievementIds, onBack }) => {
  const unlockedCount = unlockedAchievementIds.length;
  const totalCount = ACHIEVEMENTS_LIST.filter(a => a.id.startsWith('passed_')).length; // Count only "pass" achievements for progress
  const progress = totalCount > 0 ? Math.round((unlockedAchievementIds.filter(id => id.startsWith('passed_')).length / totalCount) * 100) : 0;
  
  return (
    <div className="min-h-screen p-4 sm:p-8 flex flex-col items-center">
      <button onClick={onBack} className="absolute top-4 left-4 sm:top-8 sm:left-8 text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Zurück
        </button>
      <header className="text-center my-10 mt-20">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-violet-500">
          Deine Erfolge
        </h1>
        <p className="text-gray-300 mt-2 max-w-2xl mx-auto">
          Hier siehst du alle Auszeichnungen, die du auf deiner Lernreise gesammelt hast.
        </p>
        <div className="w-full max-w-md mx-auto mt-6">
            <div className="flex justify-between mb-1 text-gray-300">
                <span className="text-base font-medium">Fortschritt</span>
                <span className="text-sm font-medium">{progress}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2.5">
                <div className="bg-gradient-to-r from-amber-400 to-violet-500 h-2.5 rounded-full" style={{width: `${progress}%`}}></div>
            </div>
        </div>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-6xl">
        {ACHIEVEMENTS_LIST.map((achievement) => (
          <AchievementCard 
            key={achievement.id} 
            achievement={achievement} 
            isUnlocked={unlockedAchievementIds.includes(achievement.id)} 
          />
        ))}
      </div>
    </div>
  );
};

const AchievementCard: React.FC<{ achievement: Achievement; isUnlocked: boolean }> = ({ achievement, isUnlocked }) => {
  const { Icon } = achievement;
  
  return (
    <div
      className={`bg-gray-800 p-6 rounded-xl border ${isUnlocked ? 'border-amber-500/50' : 'border-gray-700'} text-center h-full flex flex-col items-center transition-all duration-300 ${!isUnlocked && 'opacity-40'}`}
    >
      <div className={`w-16 h-16 rounded-lg flex items-center justify-center mb-4 ${isUnlocked ? 'bg-amber-500/10' : 'bg-gray-700'}`}>
          <Icon className={`w-10 h-10 ${isUnlocked ? 'text-amber-400' : 'text-gray-500'}`} />
      </div>
      <h3 className={`text-lg font-bold ${isUnlocked ? 'text-white' : 'text-gray-400'}`}>{achievement.title}</h3>
      <p className="text-gray-400 mt-2 text-sm flex-grow">{achievement.description}</p>
    </div>
  );
};


export default Achievements;
