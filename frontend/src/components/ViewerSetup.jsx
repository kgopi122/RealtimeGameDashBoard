import React, { useState, useEffect } from 'react';

export default function ViewerSetup({ setScreen, setRole, setAuth }) {
    const [orgId, setOrgId] = useState('');
    const [game, setGame] = useState('CRICKET');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const [organizations, setOrganizations] = useState([]);
    const [isLoadingOrgs, setIsLoadingOrgs] = useState(true);

    useEffect(() => {
        const fetchOrganizations = async () => {
            try {
                const response = await fetch('http://localhost:8000/api/orgs/all');
                if (response.ok) {
                    const data = await response.json();
                    setOrganizations(data);
                } else {
                    console.error("Failed to fetch organizations.");
                }
            } catch (err) {
                console.error("Error connecting to server to fetch organizations.", err);
            } finally {
                setIsLoadingOrgs(false);
            }
        };
        fetchOrganizations();
    }, []);

    const handleLaunch = async (e) => {
        e.preventDefault();
        setError('');
        
        if (!orgId) {
            setError('Please select an Organization.');
            return;
        }

        setIsLoading(true);
        try {
            const cleanOrgId = orgId;
            const response = await fetch(`http://localhost:8000/api/orgs/check?orgId=${cleanOrgId}`);
            
            if (response.ok) {
                setRole('VIEWER');
                setAuth({ orgId: cleanOrgId, game: game.toUpperCase() });
                setScreen('DASHBOARD');
            } else if (response.status === 404) {
                setError('Organization not found.');
            } else {
                setError('An unexpected error occurred. Please try again.');
            }
        } catch (err) {
            setError('Failed to connect to server. Ensure backend is running.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex-1 flex items-center justify-center p-6 min-h-screen relative">
            <div className="absolute inset-0 bg-zinc-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/20 via-zinc-950 to-zinc-950"></div>
            
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-2xl w-full max-w-md relative overflow-hidden z-10">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-blue-600"></div>
                
                <h2 className="text-3xl font-bold mb-2 text-white">Viewer Setup</h2>
                <p className="text-zinc-400 mb-6 text-sm">Select a live context to monitor.</p>

                {error && (
                    <div className="bg-red-950/50 border border-red-500/50 text-red-400 p-3 rounded-lg text-sm mb-6 font-medium">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLaunch} className="flex flex-col gap-5">
                    <div>
                        <label className="block text-zinc-400 text-sm font-semibold mb-2">Organization</label>
                        <select 
                            value={orgId}
                            onChange={(e) => setOrgId(e.target.value)}
                            disabled={isLoadingOrgs}
                            required
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-3 px-4 text-zinc-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors cursor-pointer disabled:opacity-50"
                        >
                            <option value="" disabled>Select an Organization...</option>
                            {organizations.map(org => (
                                <option key={org.orgId} value={org.orgId}>
                                    {org.orgName} ({org.orgId})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-zinc-400 text-sm font-semibold mb-2">Game</label>
                        <select 
                            value={game}
                            onChange={(e) => setGame(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-3 px-4 text-zinc-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors cursor-pointer"
                        >
                            <option value="CRICKET">Cricket</option>
                            <option value="KABADDI">Kabaddi</option>
                            <option value="FOOTBALL">Football</option>
                            <option value="TRACK">Track & Field</option>
                        </select>
                    </div>

                    <div className="flex gap-4 mt-4">
                        <button 
                            type="button" 
                            onClick={() => setScreen('LANDING')}
                            className="w-1/3 py-3 rounded-lg font-bold text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                        >
                            Back
                        </button>
                        <button 
                            type="submit" 
                            disabled={isLoading || !orgId || isLoadingOrgs}
                            className="w-2/3 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-[0_0_15px_rgba(8,145,178,0.4)] hover:shadow-[0_0_20px_rgba(8,145,178,0.6)]"
                        >
                            {isLoading ? 'Connecting...' : 'Launch Dashboard'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
