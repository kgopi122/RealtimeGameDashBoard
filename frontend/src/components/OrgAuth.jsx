import React, { useState } from 'react';

export default function OrgAuth({ setScreen, setRole, setAuth }) {
    const [isLogin, setIsLogin] = useState(true);
    const [orgId, setOrgId] = useState('');
    const [orgName, setOrgName] = useState('');
    const [password, setPassword] = useState('');
    const [game, setGame] = useState('CRICKET');
    
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        const cleanOrgId = orgId.trim().toUpperCase();
        if (!cleanOrgId) return;
        
        setIsLoading(true);

        try {
            if (isLogin) {
                const response = await fetch(`http://localhost:8000/api/orgs/check?orgId=${cleanOrgId}`);
                if (response.ok) {
                    setRole('ORGANIZATION');
                    setAuth({ orgId: cleanOrgId, game: game.toUpperCase() });
                    setScreen('DASHBOARD');
                } else if (response.status === 404) {
                    setError("Organization not registered. Please switch to the Signup tab to register your organization.");
                } else {
                    setError("An unexpected error occurred.");
                }
            } else {
                const response = await fetch('http://localhost:8000/api/orgs/signup', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        orgId: cleanOrgId,
                        orgName: orgName.trim() || cleanOrgId,
                        adminPassword: password,
                        supportedGames: [game.toUpperCase()]
                    })
                });
                
                if (response.ok) {
                    setRole('ORGANIZATION');
                    setAuth({ orgId: cleanOrgId, game: game.toUpperCase() });
                    setScreen('DASHBOARD');
                } else {
                    setError("Registration failed. Organization might already exist.");
                }
            }
        } catch (err) {
            setError('Failed to connect to server. Ensure backend is running.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex-1 flex items-center justify-center p-6 min-h-screen relative">
            <div className="absolute inset-0 bg-zinc-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-fuchsia-900/20 via-zinc-950 to-zinc-950"></div>
            
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-2xl w-full max-w-md relative overflow-hidden transition-all z-10">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-500 to-orange-500"></div>
                
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-3xl font-bold text-white">
                        {isLogin ? 'Org Login' : 'Register Org'}
                    </h2>
                    <button 
                        type="button"
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setError('');
                        }}
                        className="text-fuchsia-400 text-sm font-semibold hover:text-fuchsia-300"
                    >
                        {isLogin ? 'Need an account?' : 'Have an account?'}
                    </button>
                </div>

                {error && (
                    <div className="bg-red-950/50 border border-red-500/50 text-red-400 p-3 rounded-lg text-sm mb-6 font-medium">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div>
                        <label className="block text-zinc-400 text-sm font-semibold mb-2">Organization</label>
                        <input
                            type="text"
                            value={orgId}
                            onChange={(e) => setOrgId(e.target.value)}
                            placeholder="e.g. BCCI"
                            required
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-3 px-4 text-zinc-200 focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-500 transition-colors uppercase"
                        />
                    </div>

                    {!isLogin && (
                        <div>
                            <label className="block text-zinc-400 text-sm font-semibold mb-2">Organization Name</label>
                            <input
                                type="text"
                                value={orgName}
                                onChange={(e) => setOrgName(e.target.value)}
                                placeholder="e.g. Board of Control for Cricket in India"
                                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-3 px-4 text-zinc-200 focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-500 transition-colors"
                            />
                        </div>
                    )}

                    <div>
                        <label className="block text-zinc-400 text-sm font-semibold mb-2">{isLogin ? 'Password' : 'Admin Password'}</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required={!isLogin}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-3 px-4 text-zinc-200 focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-500 transition-colors"
                        />
                    </div>

                    <div>
                        <label className="block text-zinc-400 text-sm font-semibold mb-2">Game</label>
                        <select 
                            value={game}
                            onChange={(e) => setGame(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-3 px-4 text-zinc-200 focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-500 transition-colors cursor-pointer"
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
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            disabled={isLoading}
                            className="w-2/3 bg-fuchsia-600 hover:bg-fuchsia-500 disabled:opacity-50 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-[0_0_15px_rgba(192,38,211,0.4)] hover:shadow-[0_0_20px_rgba(192,38,211,0.6)]"
                        >
                            {isLoading ? 'Verifying...' : (isLogin ? 'Login' : 'Register Org')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
