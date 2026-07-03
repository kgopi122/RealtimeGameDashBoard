import React, { useState, useEffect, useRef } from 'react';

export default function CommandPanel({ players, addLog }) {
    const [playerId, setPlayerId] = useState('');
    const [scoreToAdd, setScoreToAdd] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    // The Chaos Engine toggle state
    const [isStressTesting, setIsStressTesting] = useState(false);
    
    // Use a ref for players so the stress test interval has the latest data 
    // without needing to be cleared and restarted on every player list update.
    const playersRef = useRef(players);
    useEffect(() => {
        playersRef.current = players;
    }, [players]);

    const submitScore = async (id, score, isAuto = false) => {
        if (!isAuto) setIsSubmitting(true);
        try {
            await fetch('http://localhost:8000/api/leaderboard/update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ playerId: id, scoreToAdd: parseInt(score, 10) }),
            });
            
            // Generate telemetry log entry
            const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
            addLog(`[${timestamp}] ⚡ Player ${id} gained ${score} points`);
            
        } catch (error) {
            console.error("Error submitting score:", error);
        } finally {
            if (!isAuto) setIsSubmitting(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!playerId || !scoreToAdd) return;
        submitScore(playerId, scoreToAdd);
        setPlayerId('');
        setScoreToAdd('');
    };

    const generateRandomPlayer = () => {
        const randomId = `Player_${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
        const randomScore = Math.floor(Math.random() * (5000 - 1000 + 1)) + 1000;
        submitScore(randomId, randomScore);
    };

    // The Chaos Engine (Automated Load Generator)
    useEffect(() => {
        if (!isStressTesting) return;

        const intervalId = setInterval(() => {
            const currentPlayers = playersRef.current;
            let targetId;
            
            if (currentPlayers && currentPlayers.length > 0) {
                // Pick an existing player 70% of the time, spawn a new one 30% of the time
                if (Math.random() > 0.3) {
                    const randomIndex = Math.floor(Math.random() * currentPlayers.length);
                    targetId = currentPlayers[randomIndex].playerId;
                } else {
                    targetId = `Player_${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
                }
            } else {
                targetId = `Player_${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
            }
            
            const randomScore = Math.floor(Math.random() * (500 - 50 + 1)) + 50;
            submitScore(targetId, randomScore, true);
        }, 200); // 200ms interval fires 5 requests per second

        return () => clearInterval(intervalId); // Crucial cleanup
    }, [isStressTesting]);

    return (
        <div className="bg-slate-800 rounded-xl shadow-lg border border-slate-700 overflow-hidden flex flex-col h-full">
            <div className="bg-slate-900 py-4 px-6 border-b border-slate-700">
                <h2 className="text-xl font-bold text-fuchsia-400 uppercase tracking-wider">Control Room</h2>
            </div>
            
            <div className="p-6 flex flex-col gap-6 flex-grow">
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <label className="block text-slate-400 text-sm font-semibold mb-2" htmlFor="playerId">
                            Player ID
                        </label>
                        <input
                            id="playerId"
                            type="text"
                            value={playerId}
                            onChange={(e) => setPlayerId(e.target.value)}
                            placeholder="e.g. Neo"
                            className="w-full bg-slate-900 border border-slate-600 rounded-lg py-2 px-4 text-slate-200 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 placeholder-slate-600"
                            required
                            disabled={isStressTesting}
                        />
                    </div>
                    
                    <div>
                        <label className="block text-slate-400 text-sm font-semibold mb-2" htmlFor="score">
                            Score to Add
                        </label>
                        <input
                            id="score"
                            type="number"
                            value={scoreToAdd}
                            onChange={(e) => setScoreToAdd(e.target.value)}
                            placeholder="e.g. 1500"
                            className="w-full bg-slate-900 border border-slate-600 rounded-lg py-2 px-4 text-slate-200 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 placeholder-slate-600"
                            required
                            disabled={isStressTesting}
                        />
                    </div>
                    
                    <button 
                        type="submit" 
                        disabled={isSubmitting || isStressTesting}
                        className="mt-2 w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-[0_0_15px_rgba(8,145,178,0.5)] focus:outline-none focus:ring-2 focus:ring-cyan-400 disabled:opacity-50"
                    >
                        {isSubmitting ? 'Submitting...' : 'Submit Score'}
                    </button>
                </form>

                <div className="relative flex items-center py-2">
                    <div className="flex-grow border-t border-slate-700"></div>
                    <span className="flex-shrink-0 mx-4 text-slate-500 text-sm font-semibold">OR</span>
                    <div className="flex-grow border-t border-slate-700"></div>
                </div>

                <button 
                    type="button" 
                    onClick={generateRandomPlayer}
                    disabled={isSubmitting || isStressTesting}
                    className="w-full bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-[0_0_15px_rgba(192,38,211,0.5)] focus:outline-none focus:ring-2 focus:ring-fuchsia-400 disabled:opacity-50"
                >
                    Generate Random Player
                </button>
                
                {/* Chaos Engine Toggle UI */}
                <div className="mt-auto pt-4 border-t border-slate-700">
                    <div className={`flex items-center justify-between p-4 rounded-lg border transition-colors ${isStressTesting ? 'bg-red-950/40 border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 'bg-slate-900 border-red-900/50'}`}>
                        <div>
                            <h3 className="text-red-400 font-bold uppercase text-sm tracking-wider flex items-center gap-2">
                                Chaos Engine
                                {isStressTesting && <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>}
                            </h3>
                            <p className="text-slate-500 text-xs mt-1">Automated load (200ms)</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                                type="checkbox" 
                                className="sr-only peer" 
                                checked={isStressTesting}
                                onChange={() => setIsStressTesting(!isStressTesting)}
                            />
                            <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600 peer-checked:after:bg-white border border-slate-700"></div>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
}
