import React from 'react';

export default function TopNavigation({ userRole, authData, onLogout }) {
    if (!authData || !authData.orgId) return null;

    return (
        <div className="bg-zinc-950 border-b border-zinc-800 py-3 px-6 flex justify-between items-center z-50 sticky top-0 shadow-xl">
            <div className="flex items-center gap-4">
                <div className="font-bold text-zinc-300 text-sm tracking-widest uppercase flex items-center">
                    <span className="text-zinc-500 mr-2">Viewing:</span> 
                    <span className="text-white">{authData.orgId}</span> 
                    <span className="text-zinc-600 mx-2">|</span> 
                    <span className="text-white">{authData.game}</span>
                </div>
                {userRole && (
                    <div className={`px-2 py-1 rounded text-xs font-bold ${userRole === 'ORGANIZATION' ? 'bg-fuchsia-500/20 text-fuchsia-400 border border-fuchsia-500/30 shadow-[0_0_8px_rgba(217,70,239,0.2)]' : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shadow-[0_0_8px_rgba(6,182,212,0.2)]'}`}>
                        {userRole}
                    </div>
                )}
            </div>
            
            <button 
                onClick={onLogout}
                className="flex items-center gap-2 bg-red-950/60 hover:bg-red-900 border border-red-500/50 hover:border-red-500 text-red-400 hover:text-white px-4 py-2 rounded-lg font-bold text-sm transition-all shadow-[0_0_10px_rgba(239,68,68,0.2)] hover:shadow-[0_0_15px_rgba(239,68,68,0.4)]"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                Change Context
            </button>
        </div>
    );
}
