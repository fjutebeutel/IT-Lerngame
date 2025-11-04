import React, { useState, useMemo, useEffect } from 'react';
import { QuizQuestion, Topic, DiagramBlock } from '../types';
import { getHintForQuestion } from '../services/geminiService';
import FiftyFiftyIcon from './icons/FiftyFiftyIcon';
import HintIcon from './icons/HintIcon';

interface QuizProps {
  topic: Topic;
  questions: QuizQuestion[];
  onComplete: (score: number) => void;
}

const Quiz: React.FC<QuizProps> = ({ topic, questions, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [jokersUsed, setJokersUsed] = useState({ fiftyFifty: false, hint: false });
  const [disabledOptions, setDisabledOptions] = useState<number[]>([]);
  const [hint, setHint] = useState<string | null>(null);
  const [isHintLoading, setIsHintLoading] = useState(false);

  const currentQuestion = useMemo(() => questions[currentQuestionIndex], [questions, currentQuestionIndex]);

  // Find the diagram for the topic to use as a visual aid.
  const diagramBlock = useMemo(() => {
    if (topic.id === 'subnetting') {
      // For the subnetting quiz, specifically select the BinaryConversionDiagram.
      const specificDiagram = topic.contentBlocks.find(
        block => block.type === 'diagram' && (block as DiagramBlock).Diagram.name === 'BinaryConversionDiagram'
      );
      return specificDiagram as DiagramBlock | undefined;
    }
    // For all other topics, find the first available diagram.
    return topic.contentBlocks.find(block => block.type === 'diagram') as DiagramBlock | undefined;
  }, [topic]);

  const DiagramComponent = diagramBlock?.Diagram;
  const isSubnettingQuizWithDiagram = topic.id === 'subnetting' && !!DiagramComponent;

  const { Icon } = topic;
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  useEffect(() => {
    // Reset jokers' effects on new question
    setDisabledOptions([]);
    setHint(null);
  }, [currentQuestionIndex]);

  const handleAnswerSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
    if (index === currentQuestion.correctAnswerIndex) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      onComplete(score);
    }
  };

  const handleFiftyFifty = () => {
    if (jokersUsed.fiftyFifty || isAnswered) return;
    setJokersUsed(prev => ({ ...prev, fiftyFifty: true }));

    const correctIndex = currentQuestion.correctAnswerIndex;
    const incorrectIndexes = [0, 1, 2, 3].filter(i => i !== correctIndex);
    
    // Shuffle and pick two to disable
    const toDisable = incorrectIndexes.sort(() => 0.5 - Math.random()).slice(0, 2);
    setDisabledOptions(toDisable);
  };

  const handleHint = async () => {
    if (jokersUsed.hint || isAnswered) return;
    setJokersUsed(prev => ({ ...prev, hint: true }));
    setIsHintLoading(true);
    const generatedHint = await getHintForQuestion(currentQuestion.question, currentQuestion.options);
    setHint(generatedHint);
    setIsHintLoading(false);
  };

  const getButtonClass = (index: number) => {
    if (disabledOptions.includes(index)) {
      return 'bg-gray-800 text-gray-600 cursor-not-allowed';
    }
    if (!isAnswered) {
      return 'bg-gray-700 hover:bg-gray-600';
    }
    if (index === currentQuestion.correctAnswerIndex) {
      return 'bg-green-500';
    }
    if (index === selectedAnswer && index !== currentQuestion.correctAnswerIndex) {
      return 'bg-red-500';
    }
    return 'bg-gray-700 opacity-50';
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 lg:gap-8">
      <div className="w-full max-w-3xl relative">
        <div className="absolute top-[-80px] w-full">
            <div className="h-2 w-full bg-gray-700 rounded-full">
                <div className="h-2 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
            </div>
        </div>

        <div className="absolute -top-16 right-0 flex gap-4">
            <button onClick={handleFiftyFifty} disabled={jokersUsed.fiftyFifty || isAnswered} className="flex items-center gap-2 px-4 py-2 bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700 transition-colors">
                <FiftyFiftyIcon className="w-5 h-5" /> 50/50
            </button>
            <button onClick={handleHint} disabled={jokersUsed.hint || isAnswered} className="flex items-center gap-2 px-4 py-2 bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700 transition-colors">
                {isHintLoading ? <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> : <HintIcon className="w-5 h-5" />} Tipp
            </button>
        </div>

        <div className="text-center mb-6 flex flex-col items-center justify-center gap-4">
            <div className="flex items-center gap-4">
                <Icon className="w-12 h-12 text-cyan-400 animate-pulse flex-shrink-0" />
                <p className="text-cyan-400 font-semibold">Frage {currentQuestionIndex + 1} von {questions.length}</p>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mt-2">{currentQuestion.question}</h2>
        </div>

        {hint && (
          <div className="my-4 p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-center text-cyan-300">
              <strong>Tipp:</strong> {hint}
          </div>
        )}

        <div className="space-y-4">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              disabled={isAnswered || disabledOptions.includes(index)}
              className={`w-full text-left p-4 rounded-lg text-lg transition-all duration-300 ${getButtonClass(index)}`}
            >
              {option}
            </button>
          ))}
        </div>

        {isAnswered && (
          <div className="text-center mt-8">
            <button
              onClick={handleNextQuestion}
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-bold rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300"
            >
              {currentQuestionIndex < questions.length - 1 ? 'Nächste Frage' : 'Ergebnisse anzeigen'}
            </button>
          </div>
        )}
      </div>
      
      {DiagramComponent && (
        <div className={`hidden lg:flex flex-col flex-shrink-0 ${isSubnettingQuizWithDiagram ? 'w-96' : 'w-64'} bg-gray-800/60 backdrop-blur-sm border border-gray-700 rounded-xl shadow-2xl p-3 transition-opacity duration-500 animate-fade-in`}>
          <h4 className="text-xs font-bold text-cyan-400 mb-2 text-center uppercase tracking-wider">Visuelle Hilfe</h4>
          <div className="w-full h-auto overflow-hidden rounded-md bg-gray-900">
            <DiagramComponent />
          </div>
        </div>
      )}

      <style>{`
        @keyframes fade-in {
            0% { opacity: 0; transform: scale(0.95); }
            100% { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default Quiz;