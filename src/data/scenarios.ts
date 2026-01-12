import { ScenarioBlock } from '../types/story';

export const PROLOGUE_SCENARIO: ScenarioBlock = {
  id: 'prologue',
  background: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2600&auto=format&fit=crop', // Mountains/Sky
  messages: [
    {
      id: '1',
      speaker: 'リュート',
      text: 'ここが……伝説の空域、「ゼガリア」か。',
      image: '/assets/chars/protagonist.png',
      position: 'left'
    },
    {
      id: '2',
      speaker: 'アリア',
      text: '風が……強いですね。何かが近づいてくる気配がします。',
      image: '/assets/chars/healer.png',
      position: 'right'
    },
    {
      id: '3',
      speaker: 'リュート',
      text: 'ああ、気をつけろ。ただの風じゃない……！',
      image: '/assets/chars/protagonist.png',
      position: 'left',
      emotion: 'surprised'
    },
    {
      id: '4',
      speaker: '???',
      text: 'グオオオオオオオッ！！',
      position: 'center',
      emotion: 'angry'
    },
    {
      id: '5',
      speaker: 'アリア',
      text: 'あれは……エンシェントドラゴン！？',
      image: '/assets/chars/healer.png',
      position: 'right',
      emotion: 'surprised'
    },
    {
      id: '6',
      speaker: 'リュート',
      text: '行くぞ、アリア！ 迎撃する！！',
      image: '/assets/chars/protagonist.png',
      position: 'left'
    }
  ],
  nextScene: 'battle'
};
