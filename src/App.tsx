import { useState } from 'react';
import { BattleScene } from './components/battle/BattleScene';
import { StoryWindow } from './components/story/StoryWindow';
import { Button } from './components/ui/Button';
import { PROLOGUE_SCENARIO } from './data/scenarios';

type Scene = 'title' | 'battle' | 'story';

function App() {
  const [scene, setScene] = useState<Scene>('title');

  const startGame = () => {
    setScene('story');
  };

  const handleStoryFinished = () => {
    setScene('battle');
  };

  if (scene === 'story') {
    return <StoryWindow scenario={PROLOGUE_SCENARIO} onFinished={handleStoryFinished} />;
  }

  if (scene === 'battle') {
    return <BattleScene />;
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1513682121497-80211f36a7d3?q=80&w=2576&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat relative">
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 text-center space-y-8 p-8 max-w-2xl w-full flex flex-col items-center">
        <h1 className="text-6xl md:text-8xl font-fantasy font-bold text-transparent bg-clip-text bg-gradient-to-b from-fantasy-gold to-orange-400 drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
          Sky Chronicles
        </h1>
        <p className="text-xl md:text-2xl font-serif text-parchment drop-shadow-md">
          空の彼方へ、まだ見ぬ冒険を求めて
        </p>

        <div className="mt-12 flex flex-col items-center gap-4 w-full max-w-xs">
          <Button
            size="lg"
            className="w-full text-xl"
            onClick={startGame}
          >
            冒険を始める
          </Button>
          <Button variant="ghost" size="md">設定</Button>
        </div>
      </div>
    </div>
  );
}

export default App;
