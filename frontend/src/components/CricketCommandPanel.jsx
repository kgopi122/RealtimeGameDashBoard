import React, { useState, useEffect, useRef } from 'react';

export default function CricketCommandPanel({ players, addLog, orgId, format, mode }) {
    const [playerId, setPlayerId] = useState('');
    
    // Batting states
    const [runs, setRuns] = useState('');
    const [ballsFaced, setBallsFaced] = useState('');
    
    // Bowling states
    const [wickets, setWickets] = useState('');
    const [runsConceded, setRunsConceded] = useState('');
    const [ballsDelivered, setBallsDelivered] = useState('');
    
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isStressTesting, setIsStressTesting] = useState(false);
    
    const playersRef = useRef(players);
    useEffect(() => {
        playersRef.current = players;
    }, [players]);

    const submitUpdate = async (id, isAuto = false, randomStats = null) => {
        if (!isAuto) setIsSubmitting(true);
        try {
            const endpoint = mode === 'BATTING' 
                ? 'http://localhost:8000/api/cricket/batsman/update'
                : 'http://localhost:8000/api/cricket/bowler/update';
                
            let body = {
                orgId,
                format,
                playerId: id,
                isDummy: isAuto
            };

            if (mode === 'BATTING') {
                body.runsToAdd = randomStats ? randomStats.r : parseInt(runs, 10);
                body.ballsFacedToAdd = randomStats ? randomStats.b : parseInt(ballsFaced, 10);
            } else {
                body.wicketsToAdd = randomStats ? randomStats.w : parseInt(wickets, 10);
                body.runsConcededToAdd = randomStats ? randomStats.r : parseInt(runsConceded, 10);
                body.ballsDeliveredToAdd = randomStats ? randomStats.b : parseInt(ballsDelivered, 10);
            }

            await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });
            
            const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
            if (mode === 'BATTING') {
                addLog(`[${timestamp}] 🏏 ${id} scored ${body.runsToAdd} runs off ${body.ballsFacedToAdd} balls (${format})`);
            } else {
                addLog(`[${timestamp}] 🎯 ${id} took ${body.wicketsToAdd} wkts, gave ${body.runsConcededToAdd} runs in ${body.ballsDeliveredToAdd} balls (${format})`);
            }
            
        } catch (error) {
            console.error("Error submitting cricket score:", error);
        } finally {
            if (!isAuto) setIsSubmitting(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!playerId) return;
        submitUpdate(playerId, false);
        setPlayerId('');
        setRuns('');
        setBallsFaced('');
        setWickets('');
        setRunsConceded('');
        setBallsDelivered('');
    };

    useEffect(() => {
        if (!isStressTesting) return;

        const intervalId = setInterval(() => {
            const currentPlayers = playersRef.current;
            let targetId;
            
            if (currentPlayers && currentPlayers.length > 0 && Math.random() > 0.3) {
                const randomIndex = Math.floor(Math.random() * currentPlayers.length);
                targetId = currentPlayers[randomIndex].playerId;
            } else {
                targetId = `Player_${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
            }
            
            let stats;
            if (mode === 'BATTING') {
                const b = Math.floor(Math.random() * 10) + 1; // 1 to 10 balls
                const r = Math.floor(Math.random() * (b * 3)); // Max 3 runs per ball avg
                stats = { r, b };
            } else {
                const b = 6; // 1 over
                const r = Math.floor(Math.random() * 15); // 0 to 14 runs per over
                const w = Math.random() > 0.85 ? 1 : 0; // 15% chance of wicket
                stats = { w, r, b };
            }
            
            submitUpdate(targetId, true, stats);
        }, 200);

        return () => clearInterval(intervalId);
    }, [isStressTesting, mode, orgId, format]);

    return (
        <div className="bg-zinc-900 rounded-xl shadow-2xl border border-zinc-800 overflow-hidden flex flex-col h-full transition-colors">
            <div className={`py-4 px-6 border-b border-zinc-800 ${mode === 'BATTING' ? 'bg-orange-950/20' : 'bg-fuchsia-950/20'}`}>
                <h2 className={`text-xl font-bold uppercase tracking-wider ${mode === 'BATTING' ? 'text-orange-500' : 'text-fuchsia-500'}`}>
                    Control Room
                </h2>
            </div>
            
            <div className="p-6 flex flex-col gap-5 flex-grow">
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <label className="block text-zinc-400 text-sm font-semibold mb-1">Player ID</label>
                        <input
                            type="text"
                            value={playerId}
                            onChange={(e) => setPlayerId(e.target.value)}
                            placeholder="e.g. Virat"
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-4 text-zinc-200 focus:outline-none focus:border-cyan-500"
                            required
                            disabled={isStressTesting}
                        />
                    </div>

                    {mode === 'BATTING' ? (
                        <div className="flex gap-4">
                            <div className="w-1/2">
                                <label className="block text-zinc-400 text-sm font-semibold mb-1">Runs Scored</label>
                                <input
                                    type="number"
                                    value={runs}
                                    onChange={(e) => setRuns(e.target.value)}
                                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-4 text-zinc-200 focus:outline-none focus:border-orange-500"
                                    required
                                    disabled={isStressTesting}
                                />
                            </div>
                            <div className="w-1/2">
                                <label className="block text-zinc-400 text-sm font-semibold mb-1">Balls Faced</label>
                                <input
                                    type="number"
                                    value={ballsFaced}
                                    onChange={(e) => setBallsFaced(e.target.value)}
                                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-4 text-zinc-200 focus:outline-none focus:border-orange-500"
                                    required
                                    disabled={isStressTesting}
                                />
                            </div>
                        </div>
                    ) : (
                        <>
                            <div>
                                <label className="block text-zinc-400 text-sm font-semibold mb-1">Wickets Taken</label>
                                <input
                                    type="number"
                                    value={wickets}
                                    onChange={(e) => setWickets(e.target.value)}
                                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-4 text-zinc-200 focus:outline-none focus:border-fuchsia-500"
                                    required
                                    disabled={isStressTesting}
                                />
                            </div>
                            <div className="flex gap-4">
                                <div className="w-1/2">
                                    <label className="block text-zinc-400 text-sm font-semibold mb-1">Runs Conceded</label>
                                    <input
                                        type="number"
                                        value={runsConceded}
                                        onChange={(e) => setRunsConceded(e.target.value)}
                                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-4 text-zinc-200 focus:outline-none focus:border-fuchsia-500"
                                        required
                                        disabled={isStressTesting}
                                    />
                                </div>
                                <div className="w-1/2">
                                    <label className="block text-zinc-400 text-sm font-semibold mb-1">Balls Delivered</label>
                                    <input
                                        type="number"
                                        value={ballsDelivered}
                                        onChange={(e) => setBallsDelivered(e.target.value)}
                                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-4 text-zinc-200 focus:outline-none focus:border-fuchsia-500"
                                        required
                                        disabled={isStressTesting}
                                    />
                                </div>
                            </div>
                        </>
                    )}
                    
                    <button 
                        type="submit" 
                        disabled={isSubmitting || isStressTesting}
                        className={`mt-4 w-full font-bold py-3 px-4 rounded-lg transition-colors focus:outline-none focus:ring-2 disabled:opacity-50 text-white ${
                            mode === 'BATTING' 
                            ? 'bg-orange-600 hover:bg-orange-500 focus:ring-orange-400 shadow-[0_0_15px_rgba(234,88,12,0.5)]' 
                            : 'bg-fuchsia-600 hover:bg-fuchsia-500 focus:ring-fuchsia-400 shadow-[0_0_15px_rgba(192,38,211,0.5)]'
                        }`}
                    >
                        {isSubmitting ? 'Submitting...' : 'Submit Update'}
                    </button>
                </form>

                <div className="mt-auto pt-4 border-t border-zinc-800">
                    <div className={`flex items-center justify-between p-4 rounded-lg border transition-colors ${isStressTesting ? 'bg-red-950/40 border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 'bg-zinc-950 border-red-900/30'}`}>
                        <div>
                            <h3 className="text-red-400 font-bold uppercase text-sm tracking-wider flex items-center gap-2">
                                Chaos Engine
                                {isStressTesting && <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>}
                            </h3>
                            <p className="text-zinc-500 text-xs mt-1">Automated {mode} (200ms)</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                                type="checkbox" 
                                className="sr-only peer" 
                                checked={isStressTesting}
                                onChange={() => setIsStressTesting(!isStressTesting)}
                            />
                            <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-zinc-400 after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600 peer-checked:after:bg-white border border-zinc-700"></div>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
}
