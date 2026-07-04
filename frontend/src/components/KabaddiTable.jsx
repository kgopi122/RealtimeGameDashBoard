import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function KabaddiTable({ players, mode }) {
    const getRankStyle = (index) => {
        if (index === 0) return 'text-yellow-400 font-bold drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]';
        if (index === 1) return 'text-zinc-300 font-bold drop-shadow-[0_0_8px_rgba(212,212,216,0.6)]';
        if (index === 2) return 'text-amber-600 font-bold drop-shadow-[0_0_8px_rgba(217,119,6,0.6)]';
        return 'text-zinc-500';
    };

    const formatTime = (ts) => {
        if (!ts) return "--:--:--";
        const date = new Date(ts);
        return date.toLocaleTimeString('en-US', { hour12: false });
    };

    return (
        <div className="bg-zinc-900 rounded-xl shadow-2xl border border-zinc-800 overflow-hidden flex flex-col h-full">
            <div className="bg-zinc-950 py-4 px-6 border-b border-zinc-800">
                <h2 className={`text-xl font-bold uppercase tracking-wider ${mode === 'RAIDING' ? 'text-green-500' : 'text-blue-500'}`}>
                    {mode === 'RAIDING' ? 'Top Raiders' : 'Top Defenders'}
                </h2>
            </div>
            
            <div className="p-0 flex-grow flex flex-col overflow-hidden">
                <div className="flex bg-zinc-900 text-zinc-500 text-xs uppercase tracking-wider border-b border-zinc-800 shadow-sm z-10">
                    <div className="py-3 px-6 font-semibold w-20 shrink-0">Rank</div>
                    <div className="py-3 px-6 font-semibold flex-1">Player ID</div>
                    
                    {mode === 'RAIDING' ? (
                        <>
                            <div className="py-3 px-4 font-semibold w-20 text-right">Raid Pts</div>
                            <div className="py-3 px-4 font-semibold w-24 text-right">Successful</div>
                            <div className="py-3 px-4 font-semibold w-20 text-right">Total</div>
                            <div className="py-3 px-4 font-semibold w-24 text-right">S. Rate</div>
                        </>
                    ) : (
                        <>
                            <div className="py-3 px-4 font-semibold w-24 text-right">Tackle Pts</div>
                            <div className="py-3 px-4 font-semibold w-28 text-right">Successful</div>
                            <div className="py-3 px-4 font-semibold w-28 text-right">Super Tackles</div>
                        </>
                    )}
                    
                    <div className="py-3 px-6 font-semibold w-32 shrink-0 text-right">Updated</div>
                </div>
                
                <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 relative">
                    <AnimatePresence>
                        {players.length === 0 && (
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="py-12 text-center text-zinc-600 italic absolute w-full font-medium"
                            >
                                No records found for this format.
                            </motion.div>
                        )}
                        
                        {players.map((player, index) => (
                            <motion.div 
                                key={player.playerId} 
                                layout 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                className="flex items-center border border-zinc-800 hover:bg-zinc-800/50 bg-zinc-950 rounded-lg mb-2 shadow-sm transition-colors"
                            >
                                <div className={`py-4 px-4 w-20 shrink-0 text-lg ${getRankStyle(index)}`}>
                                    #{index + 1}
                                </div>
                                <div className="py-4 px-4 flex-1 font-bold text-zinc-200 truncate">
                                    {player.playerId}
                                </div>
                                
                                {mode === 'RAIDING' ? (
                                    <>
                                        <div className="py-4 px-4 w-20 text-right font-mono font-bold text-green-400">
                                            {player.raidPoints || 0}
                                        </div>
                                        <div className="py-4 px-4 w-24 text-right font-mono text-zinc-400">
                                            {player.successfulRaids || 0}
                                        </div>
                                        <div className="py-4 px-4 w-20 text-right font-mono text-zinc-400">
                                            {player.totalRaids || 0}
                                        </div>
                                        <div className="py-4 px-4 w-24 text-right font-mono text-zinc-300 font-semibold">
                                            {(player.raidStrikeRate || 0).toFixed(2)}
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div className="py-4 px-4 w-24 text-right font-mono font-bold text-blue-400">
                                            {player.tacklePoints || 0}
                                        </div>
                                        <div className="py-4 px-4 w-28 text-right font-mono text-zinc-400">
                                            {player.successfulTackles || 0}
                                        </div>
                                        <div className="py-4 px-4 w-28 text-right font-mono text-zinc-400">
                                            {player.superTackles || 0}
                                        </div>
                                    </>
                                )}

                                <div className="py-4 px-4 w-32 shrink-0 text-zinc-500 text-sm text-right font-mono">
                                    {formatTime(player.lastUpdatedTimestamp)}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
