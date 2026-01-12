import { useState, useCallback } from 'react';
import type { Character, Enemy, GameState } from '../types/game';

const INITIAL_PARTY: Character[] = [
    {
        id: '1',
        name: 'リュート',
        element: 'wind',
        maxHp: 2000,
        currentHp: 2000,
        maxOugi: 100,
        currentOugi: 0,
        attack: 500,
        defense: 200,
        skills: [],
        image: '/assets/chars/protagonist.png'
    },
    {
        id: '2',
        name: 'アリア',
        element: 'light',
        maxHp: 1500,
        currentHp: 1500,
        maxOugi: 100,
        currentOugi: 30,
        attack: 400,
        defense: 150,
        skills: [],
        image: '/assets/chars/healer.png'
    }
];

const INITIAL_ENEMY: Enemy = {
    id: 'e1',
    name: 'エンシェントドラゴン',
    element: 'fire',
    maxHp: 10000,
    currentHp: 10000,
    maxCharge: 3,
    currentCharge: 1,
    attack: 800,
    image: '/assets/enemies/dragon.png'
};

export const useBattleSystem = () => {
    const [gameState, setGameState] = useState<GameState>({
        playerParty: INITIAL_PARTY,
        enemies: [INITIAL_ENEMY],
        turn: 1,
        phase: 'player',
        logs: ['Battle Start! Encountered Ancient Dragon!']
    });

    const addLog = useCallback((message: string) => {
        setGameState(prev => ({
            ...prev,
            logs: [...prev.logs, message].slice(-5) // Keep last 5 logs
        }));
    }, []);

    const calculateDamage = (attackerAtk: number) => {
        // 簡易ダメージ計算: 攻撃力 ±10%
        const variance = 0.9 + Math.random() * 0.2;
        return Math.floor(attackerAtk * variance);
    };

    const executePlayerAttack = useCallback(async () => {
        if (gameState.phase !== 'player') return;

        setGameState(prev => ({ ...prev, phase: 'enemy' })); // Lock input

        // Player Turn
        let totalDamage = 0;
        const newEnemies = [...gameState.enemies];
        const targetEnemy = newEnemies[0]; // Currently single enemy target

        // Helper for delay
        const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

        for (const char of gameState.playerParty) {
            if (char.currentHp <= 0) continue;

            const damage = calculateDamage(char.attack);
            totalDamage += damage;
            targetEnemy.currentHp = Math.max(0, targetEnemy.currentHp - damage);

            addLog(`${char.name} attacks! ${damage} damage to ${targetEnemy.name}!`);

            // Update state for visual feedback (could be optimized)
            setGameState(prev => ({
                ...prev,
                enemies: newEnemies,
                playerParty: prev.playerParty.map(p =>
                    p.id === char.id ? { ...p, currentOugi: Math.min(100, p.currentOugi + 10) } : p
                )
            }));

            await wait(500); // Wait for animation
        }

        if (targetEnemy.currentHp <= 0) {
            setGameState(prev => ({ ...prev, phase: 'win', logs: [...prev.logs, 'Victory!'] }));
            return;
        }

        // Enemy Turn
        await wait(1000);
        addLog(`${targetEnemy.name}'s turn!`);
        await wait(500);

        const enemyDamage = calculateDamage(targetEnemy.attack);
        // Random target
        const livingMembers = gameState.playerParty.filter(p => p.currentHp > 0);
        const targetMember = livingMembers[Math.floor(Math.random() * livingMembers.length)];

        if (targetMember) {
            const damageTaken = Math.max(1, enemyDamage - Math.floor(targetMember.defense / 2));
            addLog(`${targetEnemy.name} attacks ${targetMember.name}! ${damageTaken} damage!`);

            setGameState(prev => ({
                ...prev,
                playerParty: prev.playerParty.map(p =>
                    p.id === targetMember.id ? { ...p, currentHp: Math.max(0, p.currentHp - damageTaken) } : p
                ),
                turn: prev.turn + 1,
                phase: 'player'
            }));
        }

        // Check Loss
        if (gameState.playerParty.every(p => p.currentHp <= 0)) {
            setGameState(prev => ({ ...prev, phase: 'lose', logs: [...prev.logs, 'Defeated...'] }));
        }

    }, [gameState, addLog]);

    return {
        gameState,
        executePlayerAttack
    };
};
