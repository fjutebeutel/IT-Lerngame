import React from 'react';
import { Achievement } from '../../types';
import TrophyIcon from '../icons/TrophyIcon';

interface AchievementToastProps {
  achievement: Achievement;
}

const AchievementToast: React.FC<AchievementToastProps> = ({ achievement }) => {
  return (
    <div className="fixed bottom-5 right-5 bg-gray-800 border border-amber-500/50 rounded-xl shadow-2xl p-4 flex items-center gap-4 animate-toast-in-out z-50">
      <div className="flex-shrink-0 text-amber-400">
        <TrophyIcon className="w-8 h-8" />
      </div>
      <div>
        <h4 className="font-bold text-white">Erfolg freigeschaltet!</h4>
        <p className="text-gray-300">{achievement.title}</p>
      </div>
      <style>{`
        @keyframes toast-in-out {
            0% { transform: translateX(120%); opacity: 0; }
            15% { transform: translateX(0); opacity: 1; }
            85% { transform: translateX(0); opacity: 1; }
            100% { transform: translateX(120%); opacity: 0; }
        }
        .animate-toast-in-out {
            animation: toast-in-out 5s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
};

export default AchievementToast;
