import React from 'react';
import { motion } from 'framer-motion';

export default function Landing({ setScreen }) {
    return (
        <div className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden h-screen">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800/40 via-zinc-950 to-zinc-950"></div>
            
            <motion.div 
                className="z-10 flex flex-col items-center w-full max-w-5xl"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
            >
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-orange-500 text-center tracking-tighter drop-shadow-2xl">
                    Hyper-Scale<br/>Leaderboards
                </h1>
                <p className="text-zinc-400 text-lg md:text-xl font-medium tracking-wide mb-16 text-center">
                    The ultimate real-time multi-tenant gaming infrastructure.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 w-full justify-center">
                    <button 
                        onClick={() => setScreen('VIEWER_SETUP')}
                        className="group relative px-8 py-8 bg-zinc-900 border border-zinc-800 hover:border-cyan-500/50 rounded-2xl shadow-2xl hover:shadow-cyan-500/20 transition-all overflow-hidden w-full sm:w-1/2 flex flex-col items-center text-center"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span className="text-4xl mb-4 block">👀</span>
                        <h2 className="text-3xl font-bold text-zinc-200 group-hover:text-cyan-400 transition-colors">I am a Viewer</h2>
                        <p className="text-zinc-500 mt-3 text-sm">Watch real-time leaderboards</p>
                    </button>

                    <button 
                        onClick={() => setScreen('ORG_AUTH')}
                        className="group relative px-8 py-8 bg-zinc-900 border border-zinc-800 hover:border-fuchsia-500/50 rounded-2xl shadow-2xl hover:shadow-fuchsia-500/20 transition-all overflow-hidden w-full sm:w-1/2 flex flex-col items-center text-center"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span className="text-4xl mb-4 block">🏢</span>
                        <h2 className="text-3xl font-bold text-zinc-200 group-hover:text-fuchsia-400 transition-colors">I am an Organization</h2>
                        <p className="text-zinc-500 mt-3 text-sm">Manage games and submit scores</p>
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
