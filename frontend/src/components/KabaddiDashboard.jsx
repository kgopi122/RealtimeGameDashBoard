import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import KabaddiTable from './KabaddiTable';
import KabaddiCommandPanel from './KabaddiCommandPanel';
import TelemetryLog from './TelemetryLog';

export default function KabaddiDashboard({ userRole, authData, onLogout }) {
    const [mode, setMode] = useState('RAIDING'); // 'RAIDING' | 'DEFENDING'
    const [format, setFormat] = useState('Standard'); // 'Standard' | 'Pro'
    const [players, setPlayers] = useState([]);
    const [logs, setLogs] = useState([]);

    const { orgId, game } = authData;

    useEffect(() => {
        const fetchTopPlayers = async () => {
            try {
                const endpoint = mode === 'RAIDING' 
                    ? `http://localhost:8000/api/kabaddi/raider/top?orgId=${orgId}&format=${format}&n=10`
                    : `http://localhost:8000/api/kabaddi/defender/top?orgId=${orgId}&format=${format}&n=10`;
                    
                const response = await fetch(endpoint);
                if (response.ok) {
                    const data = await response.json();
                    setPlayers(data);
                }
            } catch (error) {
                console.error("Error fetching kabaddi leaderboard:", error);
            }
        };

        fetchTopPlayers();
        const intervalId = setInterval(fetchTopPlayers, 500);
        return () => clearInterval(intervalId);
    }, [mode, orgId, format]);

    const addLog = (message) => {
        setLogs(prevLogs => {
            const newLog = { id: Date.now() + Math.random(), message };
            return [newLog, ...prevLogs].slice(0, 10);
        });
    };

    const formats = ['Standard', 'Pro'];

    return (
        <div className="flex flex-col min-h-screen relative p-4 md:p-8">
            <header className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-zinc-800 pb-6">
                <div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-400 to-blue-500 tracking-tight flex items-center gap-3">
                        {orgId} <span className="text-zinc-600 font-light text-2xl">|</span> {game}
                    </h1>
                    <p className="text-zinc-500 font-semibold tracking-wider text-sm uppercase mt-2 flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${userRole === 'ORGANIZATION' ? 'bg-fuchsia-500 shadow-[0_0_8px_rgba(217,70,239,0.8)]' : 'bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.8)]'}`}></span>
                        Viewing as: <span className="text-zinc-300">{userRole}</span>
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-4 items-end md:items-center">
                    <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-800 shadow-inner">
                        {formats.map((f) => (
                            <button
                                key={f}
                                onClick={() => setFormat(f)}
                                className={`px-4 py-2 rounded-lg font-bold transition-all text-sm relative ${format === f ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
                            >
                                {format === f && (
                                    <motion.div 
                                        layoutId="activeFormatKabaddi"
                                        className="absolute inset-0 bg-emerald-600/20 border border-emerald-500/50 rounded-lg shadow-[0_0_10px_rgba(16,185,129,0.5)] z-0"
                                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                    />
                                )}
                                <span className="relative z-10">{f}</span>
                            </button>
                        ))}
                    </div>

                    <div className="flex bg-zinc-900 p-1 rounded-lg border border-zinc-800 shadow-inner ml-2">
                        <button 
                            onClick={() => setMode('RAIDING')}
                            className={`px-4 py-2 rounded-md font-bold transition-all text-sm ${mode === 'RAIDING' ? 'bg-green-600 text-white shadow-md' : 'text-zinc-400 hover:text-zinc-200'}`}
                        >
                            🤼 RAIDING
                        </button>
                        <button 
                            onClick={() => setMode('DEFENDING')}
                            className={`px-4 py-2 rounded-md font-bold transition-all text-sm ${mode === 'DEFENDING' ? 'bg-blue-600 text-white shadow-md' : 'text-zinc-400 hover:text-zinc-200'}`}
                        >
                            🛡️ DEFENDING
                        </button>
                    </div>
                    <button 
                        onClick={onLogout}
                        className="p-2 ml-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                        title="Logout"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                    </button>
                </div>
            </header>

            <main className={`max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-6 mb-6 ${userRole === 'VIEWER' ? 'justify-center' : ''}`}>
                <section className={`w-full ${userRole === 'VIEWER' ? 'lg:w-4/5' : 'lg:w-2/3'} lg:h-[650px] relative overflow-hidden`}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={`${format}-${mode}`}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3 }}
                            className="h-full w-full"
                        >
                            <KabaddiTable players={players} mode={mode} />
                        </motion.div>
                    </AnimatePresence>
                </section>
                
                {userRole === 'ORGANIZATION' && (
                    <section className="w-full lg:w-1/3 flex flex-col h-full z-10">
                        <KabaddiCommandPanel players={players} addLog={addLog} orgId={orgId} format={format} mode={mode} />
                    </section>
                )}
            </main>
            
            <section className="max-w-7xl mx-auto w-full mt-auto">
                <TelemetryLog logs={logs} />
            </section>
        </div>
    );
}
