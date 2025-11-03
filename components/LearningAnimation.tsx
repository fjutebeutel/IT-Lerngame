import React, { useState, useEffect } from 'react';
import { Topic } from '../types';

interface LearningAnimationProps {
  topic: Topic;
  onComplete: () => void;
}

const LearningAnimation: React.FC<LearningAnimationProps> = ({ topic, onComplete }) => {
  const [showButton, setShowButton] = useState(false);
  // FIX: Adapted to the new Topic structure with contentBlocks.
  const { Icon, title } = topic;
  // FIX: Safely access text property from ContentBlock union type.
  const firstHeadingBlock = topic.contentBlocks.find(b => b.type === 'heading');
  const firstHeading = (firstHeadingBlock && 'text' in firstHeadingBlock) ? firstHeadingBlock.text : title;
  // FIX: Safely access text property from ContentBlock union type.
  const firstParagraphBlock = topic.contentBlocks.find(b => b.type === 'paragraph');
  const firstParagraph = (firstParagraphBlock && 'text' in firstParagraphBlock) ? firstParagraphBlock.text : topic.description;

  
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowButton(true);
    }, 2000); // Show button after 2 seconds
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
      <div className="max-w-3xl w-full bg-gray-800 rounded-2xl shadow-2xl p-8 sm:p-12 relative overflow-hidden border border-cyan-500/30">
        <div className="animate-pulse absolute -top-20 -right-20 w-60 h-60 bg-cyan-500/20 rounded-full blur-3xl"></div>
        <div className="animate-pulse absolute -bottom-20 -left-20 w-60 h-60 bg-violet-500/20 rounded-full blur-3xl delay-500"></div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-8 transform transition-transform duration-700 ease-out animate-fade-in-down">
            <Icon className="w-32 h-32 text-cyan-400 drop-shadow-[0_0_15px_rgba(0,255,255,0.4)]" />
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-white animate-fade-in-up">{firstHeading}</h1>
          <p className="text-lg text-gray-300 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.3s' }}>{firstParagraph}</p>
        
          {showButton && (
            <button
              onClick={onComplete}
              className="mt-10 px-8 py-3 bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-bold rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300 animate-fade-in-up"
              style={{ animationDelay: '0.6s' }}
            >
              Quiz starten!
            </button>
          )}
        </div>
      </div>
       <style>{`
        @keyframes fade-in-down {
            0% { opacity: 0; transform: translateY(-20px); }
            100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down { animation: fade-in-down 0.6s ease-out forwards; }
        .animate-fade-in-up { animation: fade-in-up 0.6s ease-out forwards; }
    `}</style>
    </div>
  );
};

export default LearningAnimation;