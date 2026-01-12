export type ElementType = 'fire' | 'water' | 'wind' | 'earth' | 'light' | 'dark';

export interface Skill {
    id: string;
    name: string;
    description: string;
    cooldown: number;
    initialCooldown?: number;
    currentCooldown: number;
    type: 'damage' | 'heal' | 'buff' | 'debuff';
    value?: number;
    target?: 'single' | 'all' | 'self';
}

export interface Character {
    id: string;
    name: string;
    element: ElementType;
    maxHp: number;
    currentHp: number;
    maxOugi: number;
    currentOugi: number;
    attack: number;
    defense: number;
    skills: Skill[];
    image: string; // URL to sprite
}

export interface Enemy {
    id: string;
    name: string;
    element: ElementType;
    maxHp: number;
    currentHp: number;
    maxCharge: number;
    currentCharge: number;
    attack: number;
    image: string;
}

export interface GameState {
    playerParty: Character[];
    enemies: Enemy[];
    turn: number;
    phase: 'player' | 'enemy' | 'win' | 'lose';
    logs: string[];
}
