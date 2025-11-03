import React from 'react';

interface ResultsProps {
  score: number;
  total: number;
  onRestart: () => void;
  onGoHome: () => void;
}

const Confetti: React.FC = () => (
  <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
    {Array.from({ length: 100 }).map((_, i) => (
      <div
        key={i}
        className="absolute w-2 h-4 opacity-0"
        style={{
          left: `${Math.random() * 100}%`,
          animation: `confetti-fall ${Math.random() * 2 + 3}s ${Math.random() * 2}s linear infinite`,
          transform: `rotate(${Math.random() * 360}deg)`,
          backgroundColor: ['#34D399', '#60A5FA', '#FBBF24', '#F87171', '#A78BFA'][Math.floor(Math.random() * 5)],
        }}
      />
    ))}
    <style>{`
      @keyframes confetti-fall {
        0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
        100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
      }
    `}</style>
  </div>
);


const Results: React.FC<ResultsProps> = ({ score, total, onRestart, onGoHome }) => {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  
  let resultMessage = 'Weiter so! Übung macht den Meister.';
  let messageColor = 'text-red-400';

  if (percentage >= 80) {
    resultMessage = 'Exzellent! Du bist auf dem besten Weg zum Profi!';
    messageColor = 'text-green-400';
  } else if (percentage >= 50) {
    resultMessage = 'Gut gemacht! Das war eine solide Leistung.';
    messageColor = 'text-yellow-400';
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center relative">
      {percentage >= 80 && <Confetti />}
      <div className="max-w-md w-full bg-gray-800 rounded-2xl shadow-2xl p-8 sm:p-12 border border-violet-500/30 relative z-10">
        <h2 className="text-3xl font-bold text-white mb-2">Quiz beendet!</h2>
        <p className={`text-5xl font-extrabold my-6 ${messageColor}`}>{percentage}%</p>
        <p className="text-xl text-gray-300">
          Du hast <span className="font-bold text-cyan-400">{score}</span> von{' '}
          <span className="font-bold text-cyan-400">{total}</span> Fragen richtig beantwortet.
        </p>
        <p className="text-lg font-semibold mt-4">{resultMessage}</p>
        <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <button
              onClick={onRestart}
              className="w-full px-8 py-3 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Nochmal spielen
            </button>
            <button
              onClick={onGoHome}
              className="w-full px-8 py-3 bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-bold rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Zur Startseite
            </button>
        </div>
      </div>
    </div>
  );
};

export default Results;