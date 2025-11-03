import React, { useState, useCallback, useEffect } from 'react';
import { Screen, Topic, QuizQuestion, Achievement } from './types';
import TopicSelection from './components/TopicSelection';
import LearningAnimation from './components/LearningAnimation';
import Quiz from './components/Quiz';
import Results from './components/Results';
import HomeScreen from './components/HomeScreen';
import LearnHub from './components/LearnHub';
import Achievements from './components/Achievements';
import AchievementToast from './components/common/AchievementToast';
import { generateQuizQuestions } from './services/geminiService';
import { TOPICS, ACHIEVEMENTS_LIST } from './constants';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.HOME);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [score, setScore] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [newlyUnlockedAchievement, setNewlyUnlockedAchievement] = useState<Achievement | null>(null);

  useEffect(() => {
    try {
        const savedAchievements = localStorage.getItem('unlockedAchievements');
        if (savedAchievements) {
            setUnlockedAchievements(JSON.parse(savedAchievements));
        }
    } catch (e) {
        console.error("Failed to parse achievements from localStorage", e);
        setUnlockedAchievements([]);
    }
  }, []);

  const unlockAchievement = useCallback((achievementId: string) => {
    setUnlockedAchievements(prev => {
        if (!prev.includes(achievementId)) {
            const newAchievements = [...prev, achievementId];
            localStorage.setItem('unlockedAchievements', JSON.stringify(newAchievements));
            
            const achievement = ACHIEVEMENTS_LIST.find(a => a.id === achievementId);
            if(achievement) {
                setNewlyUnlockedAchievement(achievement);
                setTimeout(() => setNewlyUnlockedAchievement(null), 5000); // Hide after 5s
            }
            
            return newAchievements;
        }
        return prev;
    });
  }, []);


  const handleNavigation = useCallback((screen: Screen) => {
    setCurrentScreen(screen);
  }, []);

  const handleTopicSelect = useCallback((topic: Topic) => {
    setSelectedTopic(topic);
    setCurrentScreen(Screen.LEARNING);
  }, []);

  const handleLearningComplete = useCallback(async () => {
    if (!selectedTopic) return;
    setIsLoading(true);
    setError(null);
    try {
      const questions = await generateQuizQuestions(selectedTopic.title);
      if (questions.length === 0) {
        throw new Error("Fehler beim Generieren der Quizfragen. Bitte versuchen Sie es erneut.");
      }
      setQuizQuestions(questions);
      setCurrentScreen(Screen.QUIZ);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ein unbekannter Fehler ist aufgetreten.');
      setCurrentScreen(Screen.TOPIC_SELECTION);
    } finally {
      setIsLoading(false);
    }
  }, [selectedTopic]);

  const handleQuizComplete = useCallback((finalScore: number) => {
    let newAchievements = [...unlockedAchievements];
    const maybeUnlock = (id: string) => {
      if (!newAchievements.includes(id)) {
        newAchievements.push(id);
        unlockAchievement(id);
      }
    };

    setScore(finalScore);
    setCurrentScreen(Screen.RESULTS);

    // Achievement Logic
    if (selectedTopic) {
       const percentage = (finalScore / 5) * 100;
       if(percentage >= 60) {
           maybeUnlock(`passed_${selectedTopic.id}`);
       }
       if(percentage === 100) {
           maybeUnlock(`perfect_${selectedTopic.id}`);
           if(selectedTopic.category === 'Netzwerk') {
               maybeUnlock('perfect_network_quiz');
           }
           if(selectedTopic.category === 'Sicherheit') {
               maybeUnlock('perfect_security_quiz');
           }
           // FIX: Added achievement check for the new "Betriebssysteme" category
           if(selectedTopic.category === 'Betriebssysteme') {
               maybeUnlock('perfect_os_quiz');
           }
       }
    }
    
    const allTopicIds = TOPICS.map(t => t.id);
    const passedAll = allTopicIds.every(id => newAchievements.includes(`passed_${id}`));

    if(passedAll) {
        maybeUnlock('passed_all');
    }

  }, [selectedTopic, unlockAchievement, unlockedAchievements]);

  const handleRestart = useCallback(() => {
    setSelectedTopic(null);
    setQuizQuestions([]);
    setScore(0);
    setError(null);
    setCurrentScreen(Screen.TOPIC_SELECTION);
  }, []);
  
  const handleGoHome = useCallback(() => {
    setSelectedTopic(null);
    setQuizQuestions([]);
    setScore(0);
    setError(null);
    setCurrentScreen(Screen.HOME);
  }, []);


  const renderScreen = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
          <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="mt-4 text-lg">Quiz wird generiert...</p>
          <p className="text-sm text-gray-400">Gemini AI denkt nach ✨</p>
        </div>
      );
    }
    
    if (error) {
       return (
        <div className="flex flex-col items-center justify-center h-screen text-center p-4">
            <h2 className="text-2xl font-bold text-red-500 mb-4">Ein Fehler ist aufgetreten</h2>
            <p className="text-gray-300 mb-6">{error}</p>
            <button
                onClick={handleGoHome}
                className="px-6 py-2 bg-cyan-500 text-white font-semibold rounded-lg shadow-md hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75"
            >
                Zurück zur Startseite
            </button>
        </div>
       )
    }

    switch (currentScreen) {
      case Screen.LEARNING:
        return selectedTopic && <LearningAnimation topic={selectedTopic} onComplete={handleLearningComplete} />;
      case Screen.QUIZ:
        return selectedTopic && <Quiz topic={selectedTopic} questions={quizQuestions} onComplete={handleQuizComplete} />;
      case Screen.RESULTS:
        return <Results score={score} total={quizQuestions.length} onRestart={handleRestart} onGoHome={handleGoHome} />;
      case Screen.TOPIC_SELECTION:
        return <TopicSelection topics={TOPICS} onSelect={handleTopicSelect} onBack={handleGoHome} />;
      case Screen.LEARN_HUB:
        return <LearnHub topics={TOPICS} onBack={handleGoHome} />;
      case Screen.ACHIEVEMENTS:
        return <Achievements unlockedAchievementIds={unlockedAchievements} onBack={handleGoHome} />;
      case Screen.HOME:
      default:
        return <HomeScreen onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className="min-h-screen bg-transparent">
      {renderScreen()}
      {newlyUnlockedAchievement && <AchievementToast achievement={newlyUnlockedAchievement} />}
    </div>
  );
};

export default App;
