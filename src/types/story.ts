export interface Message {
  id: string;
  speaker: string;
  text: string;
  image?: string;
  position?: 'left' | 'right' | 'center';
  emotion?: 'normal' | 'angry' | 'sad' | 'surprised';
}

export interface ScenarioBlock {
  id: string;
  background: string;
  messages: Message[];
  nextScene?: 'battle' | 'title' | string;
}
