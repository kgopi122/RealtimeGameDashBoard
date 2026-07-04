import React, { useState, useEffect } from 'react';
import LeaderboardTable from './LeaderboardTable';
import CommandPanel from './CommandPanel';
import TelemetryLog from './TelemetryLog';
import PlayerStatsModal from './PlayerStatsModal';
import { AnimatePresence } from 'framer-motion';

export default function Dashboard() {
    const [players, setPlayers] = useState([]);
    const [logs, setLogs] = useState([]);
    const [selectedPlayer, setSelectedPlayer] = useState(null);

    // Fetch and poll the leaderboard data
    useEffect(() => {
        const fetchTopPlayers = async () => {
            try {
                const response = await fetch('http://localhost:8000/api/leaderboard/top?n=10');
                if (response.ok) {
                    const data = await response.json();
                    setPlayers(data);
                    
                    // If a player is selected, keep their stats updated
                    if (selectedPlayer) {
                        const updatedSelected = data.find(p => p.playerId === selectedPlayer.playerId);
                        if (updatedSelected) {
                            setSelectedPlayer(updatedSelected);
                        }
                    }
                }
            } catch (error) {
                console.error("Error fetching leaderboard:", error);
            }
        };

        fetchTopPlayers();
        const intervalId = setInterval(fetchTopPlayers, 500);
        
        return () => clearInterval(intervalId);
    }, [selectedPlayer]);

    // Telemetry log function passed to CommandPanel
    const addLog = (message) => {
        setLogs(prevLogs => {
            const newLog = { id: Date.now() + Math.random(), message };
            const newLogs = [newLog, ...prevLogs];
            return newLogs.slice(0, 10);
        });
    };

    return (
        <div className="min-h-screen bg-slate-900 text-slate-200 p-4 md:p-8 font-sans flex flex-col relative">
            <header className="mb-8 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 tracking-tight drop-shadow-sm">
                    GLOBAL LEADERBOARD
                </h1>
                <p className="text-slate-400 mt-2 text-sm uppercase tracking-widest font-semibold">Real-Time Analytics Core</p>
            </header>

            <main className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-6 mb-6">
                <section className="w-full lg:w-2/3 lg:h-[650px]">
                    <LeaderboardTable players={players} onRowClick={setSelectedPlayer} />
                </section>
                <section className="w-full lg:w-1/3 flex flex-col h-full">
                    <CommandPanel players={players} addLog={addLog} />
                </section>
            </main>
            
            <section className="max-w-7xl mx-auto w-full mt-auto">
                <TelemetryLog logs={logs} />
            </section>

            <AnimatePresence>
                {selectedPlayer && (
                    <PlayerStatsModal 
                        player={selectedPlayer} 
                        onClose={() => setSelectedPlayer(null)} 
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
