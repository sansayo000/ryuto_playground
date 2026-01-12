import React, { useEffect, useRef } from 'react';
import { GameContainer } from '../layout/GameContainer';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useBattleSystem } from '../../hooks/useBattleSystem';

export const BattleScene: React.FC = () => {
    const { gameState, executePlayerAttack } = useBattleSystem();
    const logsEndRef = useRef<HTMLDivElement>(null);

    // Auto-scroll logs
    useEffect(() => {
        logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [gameState.logs]);

    const enemy = gameState.enemies[0];

    return (
        <GameContainer backgroundImage="https://images.unsplash.com/photo-1542256844-3117b4c90e0c?q=80&w=2670&auto=format&fit=crop">
            {/* HUD Layer - Top */}
            <div className="absolute top-0 left-0 right-0 p-4 z-20 flex justify-between items-start">
                <Card variant="dark" className="px-4 py-2">
                    <span className="text-fantasy-gold font-bold">TURN {gameState.turn}</span>
                </Card>
                <Card variant="dark" className="px-4 py-2 min-w-[300px] max-h-[150px] overflow-y-auto opacity-90">
                    <div className="flex flex-col text-sm text-white gap-1 font-mono">
                        {gameState.logs.map((log, i) => (
                            <span key={i} className="border-b border-white/10 pb-1">{log}</span>
                        ))}
                        <div ref={logsEndRef} />
                    </div>
                </Card>
                <Card variant="dark" className="px-4 py-2">
                    <span className="text-white font-bold">MENU</span>
                </Card>
            </div>

            {/* Main Battle Area */}
            <div className="relative w-full h-full flex flex-col justify-end pb-48">

                {/* Enemies */}
                {enemy && (
                    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center items-center gap-8">
                        <div className="relative group">
                            {/* Enemy Health Bar */}
                            <div className="absolute -top-12 left-0 right-0 h-4 bg-slate-800 rounded-full border border-slate-600 overflow-hidden shadow-lg">
                                <div
                                    className="h-full bg-red-600 w-full transition-all duration-500 ease-out"
                                    style={{ width: `${(enemy.currentHp / enemy.maxHp) * 100}%` }}
                                />
                            </div>
                            <div className="absolute -top-16 w-full text-center text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] font-bold text-shadow-lg text-lg tracking-wider font-fantasy">{enemy.name}</div>

                            {/* Charge Diamonds */}
                            <div className="absolute -top-6 left-0 flex gap-1">
                                {[...Array(enemy.maxCharge)].map((_, i) => (
                                    <div key={i} className={`w-3 h-3 rotate-45 border border-black ${i < enemy.currentCharge ? 'bg-red-500 shadow-[0_0_4px_#ef4444]' : 'bg-slate-700'}`} />
                                ))}
                            </div>

                            {/* Enemy Sprite */}
                            <div className="w-96 h-96 flex items-center justify-center relative">
                                <img
                                    src={enemy.image}
                                    alt={enemy.name}
                                    className="relative z-10 drop-shadow-2xl max-w-full max-h-full object-contain animate-[float_6s_ease-in-out_infinite]"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).style.display = 'none';
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* Player Party Status */}
                <div className="grid grid-cols-4 gap-4 px-8 z-10 w-full max-w-5xl mx-auto">
                    {gameState.playerParty.map(char => (
                        <Card key={char.id} variant="default" className="flex flex-col gap-1 p-3 bg-slate-900/95 border-slate-600/80 transition-transform hover:scale-105 shadow-xl relative overflow-hidden group">
                            {/* Character Image Background (Faded) */}
                            <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
                                <img src={char.image} alt="" className="w-full h-full object-cover object-top" />
                            </div>

                            <div className="relative z-10">
                                <div className="flex justify-between items-center text-sm mb-1">
                                    <span className="font-bold text-white truncate text-base">{char.name}</span>
                                    <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${char.element === 'wind' ? 'bg-green-900 text-green-300' : 'bg-yellow-900 text-yellow-300'}`}>{char.element.toUpperCase()}</span>
                                </div>

                                {/* HP Bar */}
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-[10px] text-green-400 font-bold w-4">HP</span>
                                    <div className="flex-1 h-3 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                                        <div
                                            className={`h-full transition-all duration-300 ${char.currentHp < char.maxHp * 0.3 ? 'bg-red-500' : 'bg-green-500'}`}
                                            style={{ width: `${(char.currentHp / char.maxHp) * 100}%` }}
                                        />
                                    </div>
                                </div>
                                <div className="text-xs text-right text-slate-300 font-mono mb-1">{char.currentHp} / {char.maxHp}</div>

                                {/* Ougi Bar */}
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] text-blue-400 font-bold w-4">CB</span>
                                    <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                                        <div className="h-full bg-blue-400 transition-all duration-300 shadow-[0_0_4px_#60a5fa]" style={{ width: `${char.currentOugi}%` }} />
                                    </div>
                                </div>

                                {/* Skills */}
                                <div className="flex justify-between mt-3 gap-1">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="aspect-square flex-1 bg-slate-800 rounded border border-slate-600 hover:border-yellow-400 cursor-pointer transition-colors relative group/skill">
                                            {/* Tooltip placeholder */}
                                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/skill:block w-32 bg-black/90 text-[10px] p-1 rounded border border-slate-700 pointer-events-none z-50">
                                                Skill {i}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Commmand/Global Menu Area */}
                <div className="absolute bottom-8 right-8 flex gap-4 z-20">
                    <Button
                        variant="primary"
                        size="lg"
                        className="h-24 w-24 rounded-full font-bold text-xl shadow-[0_0_15px_rgba(37,99,235,0.5)] border-4 border-blue-400/50 hover:scale-110 transition-transform active:scale-95"
                        onClick={executePlayerAttack}
                        disabled={gameState.phase !== 'player'}
                    >
                        攻撃
                    </Button>
                </div>

            </div>
        </GameContainer>
    );
};
