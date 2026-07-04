import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LeaderboardTable({ players, onRowClick }) {
    const getRankStyle = (index) => {
        if (index === 0) return 'text-yellow-400 font-bold drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]'; // Gold
        if (index === 1) return 'text-slate-300 font-bold drop-shadow-[0_0_8px_rgba(203,213,225,0.6)]';   // Silver
        if (index === 2) return 'text-amber-600 font-bold drop-shadow-[0_0_8px_rgba(217,119,6,0.6)]';  // Bronze
        return 'text-slate-400';
    };

    const formatTime = (ts) => {
        if (!ts) return "--:--:--";
        const date = new Date(ts);
        return date.toLocaleTimeString('en-US', { hour12: false });
    };

    return (
        <div className="bg-slate-800 rounded-xl shadow-lg border border-slate-700 overflow-hidden flex flex-col h-full">
            <div className="bg-slate-900 py-4 px-6 border-b border-slate-700">
                <h2 className="text-xl font-bold text-cyan-400 uppercase tracking-wider">The Arena (Top 10)</h2>
            </div>
            
            <div className="p-0 flex-grow flex flex-col overflow-hidden">
                <div className="flex bg-slate-800 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-700 shadow-sm z-10">
                    <div className="py-3 px-6 font-semibold w-24 shrink-0">Rank</div>
                    <div className="py-3 px-6 font-semibold flex-1">Player ID</div>
                    <div className="py-3 px-6 font-semibold w-32 shrink-0 text-center">Last Updated</div>
                    <div className="py-3 px-6 font-semibold w-32 shrink-0 text-right">Score</div>
                </div>
                
                <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 relative">
                    <AnimatePresence>
                        {players.length === 0 && (
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="py-8 text-center text-slate-500 italic absolute w-full"
                            >
                                No players in the arena yet.
                            </motion.div>
                        )}
                        
                        {players.map((player, index) => (
                            <motion.div 
                                key={player.playerId} 
                                layout 
                                onClick={() => onRowClick(player)}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                className="flex items-center border border-slate-700/50 hover:bg-slate-700 hover:border-cyan-500/50 bg-slate-800 rounded-lg mb-2 shadow-sm cursor-pointer transition-colors"
                            >
                                <div className={`py-4 px-4 w-24 shrink-0 text-lg ${getRankStyle(index)}`}>
                                    #{index + 1}
                                </div>
                                <div className="py-4 px-4 flex-1 font-medium text-slate-200 truncate">
                                    {player.playerId}
                                </div>
                                <div className="py-4 px-4 w-32 shrink-0 text-slate-400 text-sm text-center font-mono">
                                    {formatTime(player.lastUpdatedTimestamp)}
                                </div>
                                <div className="py-4 px-4 w-32 shrink-0 text-right font-mono font-bold text-emerald-400 text-lg">
                                    {player.score.toLocaleString()}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
