import React, { useState, useEffect, useRef } from 'react';

export default function KabaddiCommandPanel({ players, addLog, orgId, format, mode }) {
    const [playerId, setPlayerId] = useState('');
    
    // Raiding states
    const [raidPoints, setRaidPoints] = useState('');
    const [successfulRaids, setSuccessfulRaids] = useState('');
    const [totalRaids, setTotalRaids] = useState('');
    
    // Defending states
    const [tacklePoints, setTacklePoints] = useState('');
    const [successfulTackles, setSuccessfulTackles] = useState('');
    const [superTackles, setSuperTackles] = useState('');
    
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isStressTesting, setIsStressTesting] = useState(false);
    
    const playersRef = useRef(players);
    useEffect(() => {
        playersRef.current = players;
    }, [players]);

    const submitUpdate = async (id, isAuto = false, randomStats = null) => {
        if (!isAuto) setIsSubmitting(true);
        try {
            const endpoint = mode === 'RAIDING' 
                ? 'http://localhost:8000/api/kabaddi/raider/update'
                : 'http://localhost:8000/api/kabaddi/defender/update';
                
            let body = {
                orgId,
                format,
                playerId: id,
                isDummy: isAuto
            };

            if (mode === 'RAIDING') {
                body.raidPointsToAdd = randomStats ? randomStats.pts : parseInt(raidPoints, 10);
                body.successfulRaidsToAdd = randomStats ? randomStats.succ : parseInt(successfulRaids, 10);
                body.totalRaidsToAdd = randomStats ? randomStats.total : parseInt(totalRaids, 10);
            } else {
                body.tacklePointsToAdd = randomStats ? randomStats.pts : parseInt(tacklePoints, 10);
                body.successfulTacklesToAdd = randomStats ? randomStats.succ : parseInt(successfulTackles, 10);
                body.superTacklesToAdd = randomStats ? randomStats.super : parseInt(superTackles, 10);
            }

            await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });
            
            const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
            if (mode === 'RAIDING') {
                addLog(`[${timestamp}] 🤼 ${id} raided for ${body.raidPointsToAdd} pts (${body.successfulRaidsToAdd}/${body.totalRaidsToAdd} success)`);
            } else {
                addLog(`[${timestamp}] 🛡️ ${id} defended for ${body.tacklePointsToAdd} pts (${body.successfulTacklesToAdd} tackles, ${body.superTacklesToAdd} super)`);
            }
            
        } catch (error) {
            console.error("Error submitting kabaddi score:", error);
        } finally {
            if (!isAuto) setIsSubmitting(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!playerId) return;
        submitUpdate(playerId, false);
        setPlayerId('');
        setRaidPoints('');
        setSuccessfulRaids('');
        setTotalRaids('');
        setTacklePoints('');
        setSuccessfulTackles('');
        setSuperTackles('');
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
            if (mode === 'RAIDING') {
                const total = 1; 
                const isSucc = Math.random() > 0.5;
                const succ = isSucc ? 1 : 0;
                const pts = isSucc ? Math.floor(Math.random() * 3) + 1 : 0; // 1 to 3 points
                stats = { pts, succ, total };
            } else {
                const isSucc = Math.random() > 0.6;
                const isSuper = isSucc && Math.random() > 0.8;
                const succ = isSucc ? 1 : 0;
                const superTck = isSuper ? 1 : 0;
                const pts = isSuper ? 2 : (isSucc ? 1 : 0);
                stats = { pts, succ, super: superTck };
            }
            
            submitUpdate(targetId, true, stats);
        }, 200);

        return () => clearInterval(intervalId);
    }, [isStressTesting, mode, orgId, format]);

    return (
        <div className="bg-zinc-900 rounded-xl shadow-2xl border border-zinc-800 overflow-hidden flex flex-col h-full transition-colors">
            <div className={`py-4 px-6 border-b border-zinc-800 ${mode === 'RAIDING' ? 'bg-green-950/20' : 'bg-blue-950/20'}`}>
                <h2 className={`text-xl font-bold uppercase tracking-wider ${mode === 'RAIDING' ? 'text-green-500' : 'text-blue-500'}`}>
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
                            placeholder="e.g. Pawan"
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-4 text-zinc-200 focus:outline-none focus:border-cyan-500"
                            required
                            disabled={isStressTesting}
                        />
                    </div>

                    {mode === 'RAIDING' ? (
                        <>
                            <div>
                                <label className="block text-zinc-400 text-sm font-semibold mb-1">Raid Points</label>
                                <input
                                    type="number"
                                    value={raidPoints}
                                    onChange={(e) => setRaidPoints(e.target.value)}
                                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-4 text-zinc-200 focus:outline-none focus:border-green-500"
                                    required
                                    disabled={isStressTesting}
                                />
                            </div>
                            <div className="flex gap-4">
                                <div className="w-1/2">
                                    <label className="block text-zinc-400 text-sm font-semibold mb-1">Successful Raids</label>
                                    <input
                                        type="number"
                                        value={successfulRaids}
                                        onChange={(e) => setSuccessfulRaids(e.target.value)}
                                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-4 text-zinc-200 focus:outline-none focus:border-green-500"
                                        required
                                        disabled={isStressTesting}
                                    />
                                </div>
                                <div className="w-1/2">
                                    <label className="block text-zinc-400 text-sm font-semibold mb-1">Total Raids</label>
                                    <input
                                        type="number"
                                        value={totalRaids}
                                        onChange={(e) => setTotalRaids(e.target.value)}
                                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-4 text-zinc-200 focus:outline-none focus:border-green-500"
                                        required
                                        disabled={isStressTesting}
                                    />
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <div>
                                <label className="block text-zinc-400 text-sm font-semibold mb-1">Tackle Points</label>
                                <input
                                    type="number"
                                    value={tacklePoints}
                                    onChange={(e) => setTacklePoints(e.target.value)}
                                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-4 text-zinc-200 focus:outline-none focus:border-blue-500"
                                    required
                                    disabled={isStressTesting}
                                />
                            </div>
                            <div className="flex gap-4">
                                <div className="w-1/2">
                                    <label className="block text-zinc-400 text-sm font-semibold mb-1">Successful Tackles</label>
                                    <input
                                        type="number"
                                        value={successfulTackles}
                                        onChange={(e) => setSuccessfulTackles(e.target.value)}
                                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-4 text-zinc-200 focus:outline-none focus:border-blue-500"
                                        required
                                        disabled={isStressTesting}
                                    />
                                </div>
                                <div className="w-1/2">
                                    <label className="block text-zinc-400 text-sm font-semibold mb-1">Super Tackles</label>
                                    <input
                                        type="number"
                                        value={superTackles}
                                        onChange={(e) => setSuperTackles(e.target.value)}
                                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 px-4 text-zinc-200 focus:outline-none focus:border-blue-500"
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
                            mode === 'RAIDING' 
                            ? 'bg-green-600 hover:bg-green-500 focus:ring-green-400 shadow-[0_0_15px_rgba(22,163,74,0.5)]' 
                            : 'bg-blue-600 hover:bg-blue-500 focus:ring-blue-400 shadow-[0_0_15px_rgba(37,99,235,0.5)]'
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
