import React from 'react';
import { motion } from 'framer-motion';

export default function PlayerStatsModal({ player, onClose }) {
    if (!player) return null;

    const history = player.history || [];

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="bg-slate-800 rounded-xl shadow-2xl border border-slate-700 w-full max-w-lg overflow-hidden flex flex-col max-h-[80vh]"
            >
                <div className="bg-slate-900 py-4 px-6 border-b border-slate-700 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-cyan-400 uppercase tracking-wider">Player Stats</h2>
                    <button 
                        onClick={onClose}
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>
                
                <div className="p-6 border-b border-slate-700/50 bg-slate-800/50">
                    <div className="flex justify-between items-end">
                        <div>
                            <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-1">Player ID</p>
                            <p className="text-2xl font-bold text-slate-200">{player.playerId}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-1">Current Score</p>
                            <p className="text-3xl font-mono font-bold text-emerald-400">{player.score.toLocaleString()}</p>
                        </div>
                    </div>
                </div>

                <div className="p-0 flex-grow overflow-hidden flex flex-col">
                    <div className="py-3 px-6 bg-slate-800 border-b border-slate-700 z-10 shadow-sm">
                        <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Score History</h3>
                    </div>
                    <div className="p-6 overflow-y-auto flex-1 font-mono text-sm space-y-3">
                        {history.length === 0 ? (
                            <p className="text-slate-500 italic text-center py-4">No history available.</p>
                        ) : (
                            [...history].reverse().map((record, idx) => {
                                const timeStr = new Date(record.timestamp).toLocaleTimeString('en-US', { hour12: false });
                                return (
                                    <div key={idx} className="flex gap-4 items-center text-slate-300 bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
                                        <span className="text-cyan-500 shrink-0">[{timeStr}]</span>
                                        <span>Score updated from <span className="text-slate-400">{record.previousScore}</span> to <span className="text-emerald-400">{record.newScore}</span></span>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
