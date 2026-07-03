import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TelemetryLog({ logs }) {
    return (
        <div className="bg-black/90 rounded-xl shadow-lg border border-slate-700 overflow-hidden h-48 flex flex-col">
            <div className="bg-slate-900/80 py-2 px-4 border-b border-slate-800 flex justify-between items-center">
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    Live Telemetry
                </h2>
            </div>
            <div className="p-4 flex-grow overflow-y-auto overflow-x-hidden font-mono text-sm relative">
                <AnimatePresence initial={false}>
                    {logs.map((log) => (
                        <motion.div
                            key={log.id}
                            initial={{ opacity: 0, x: -20, height: 0 }}
                            animate={{ opacity: 1, x: 0, height: 'auto' }}
                            exit={{ opacity: 0 }}
                            className="text-emerald-400/90 py-1"
                        >
                            {log.message}
                        </motion.div>
                    ))}
                </AnimatePresence>
                {logs.length === 0 && <span className="text-slate-600">Awaiting system events...</span>}
            </div>
        </div>
    );
}
