import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GameContainer } from '../layout/GameContainer';
import { Card } from '../ui/Card';
import { ScenarioBlock } from '../../types/story';
import { Button } from '../ui/Button';

interface StoryWindowProps {
  scenario: ScenarioBlock;
  onFinished: () => void;
}

export const StoryWindow: React.FC<StoryWindowProps> = ({ scenario, onFinished }) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const currentMessage = scenario.messages[messageIndex];

  const handleNext = () => {
    if (messageIndex < scenario.messages.length - 1) {
      setMessageIndex(prev => prev + 1);
    } else {
      onFinished();
    }
  };

  return (
    <GameContainer backgroundImage={scenario.background}>
      <AnimatePresence mode="wait">
        {/* Character Portrait */}
        {currentMessage.image && (
          <motion.div
            key={currentMessage.image}
            initial={{ opacity: 0, x: currentMessage.position === 'right' ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`absolute bottom-0 w-full h-[80%] flex items-end px-12 z-10 pointer-events-none 
              ${currentMessage.position === 'right' ? 'justify-end' : currentMessage.position === 'center' ? 'justify-center' : 'justify-start'}`}
          >
            <img
              src={currentMessage.image}
              alt={currentMessage.speaker}
              className="h-full object-contain drop-shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Message Box */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[35%] p-4 z-20 flex justify-center items-end"
        onClick={handleNext}
      >
        <Card variant="parchment" className="w-full h-full max-w-4xl flex flex-col p-6 cursor-pointer hover:brightness-105 transition-all shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
          {/* Speaker Name */}
          <div className="absolute -top-4 left-8 bg-blue-900 text-white px-6 py-1 rounded border-2 border-fantasy-gold font-bold shadow-md">
            {currentMessage.speaker}
          </div>

          {/* Text Content */}
          <div className="flex-1 mt-4 text-lg md:text-xl font-medium leading-relaxed font-serif text-slate-800">
            <TypewriterEffect text={currentMessage.text} speed={30} />
          </div>

          {/* Next Indicator */}
          <div className="self-end animate-bounce text-blue-800">
            ▼ Click to continue
          </div>

          {/* Skip Button */}
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2 text-slate-500 hover:text-slate-800"
            onClick={(e) => {
              e.stopPropagation();
              onFinished();
            }}
          >
            SKIP
          </Button>
        </Card>
      </div>
    </GameContainer>
  );
};

// Simple Typewriter component
const TypewriterEffect: React.FC<{ text: string; speed?: number }> = ({ text, speed = 30 }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    setDisplayedText('');
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(prev => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  return <span>{displayedText}</span>;
};
