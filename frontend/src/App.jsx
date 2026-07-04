import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Landing from './components/Landing';
import ViewerSetup from './components/ViewerSetup';
import OrgAuth from './components/OrgAuth';
import CricketDashboard from './components/CricketDashboard';
import KabaddiDashboard from './components/KabaddiDashboard';
import TopNavigation from './components/TopNavigation';

export default function App() {
    const [currentScreen, setCurrentScreen] = useState('LANDING'); // 'LANDING', 'VIEWER_SETUP', 'ORG_AUTH', 'DASHBOARD'
    const [userRole, setUserRole] = useState(null); // 'VIEWER' | 'ORGANIZATION'
    const [authData, setAuthData] = useState({ orgId: '', game: 'CRICKET' });

    const handleLogout = () => {
        setCurrentScreen('LANDING');
        setUserRole(null);
        setAuthData({ orgId: '', game: 'CRICKET' });
    };

    const ScreenWrapper = ({ children }) => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full flex-1 flex flex-col min-h-screen"
        >
            {children}
        </motion.div>
    );

    const renderDashboard = () => {
        const activeGame = String(authData.game || '').toUpperCase();
        
        if (activeGame === 'CRICKET') {
            return (
                <CricketDashboard 
                    userRole={userRole} 
                    authData={authData} 
                    onLogout={handleLogout}
                />
            );
        } else if (activeGame === 'KABADDI') {
            return (
                <KabaddiDashboard 
                    userRole={userRole} 
                    authData={authData} 
                    onLogout={handleLogout}
                />
            );
        } else {
            return (
                <div className="flex-1 flex flex-col items-center justify-center min-h-screen text-center p-6 relative">
                    <div className="absolute inset-0 bg-zinc-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900/20 via-zinc-950 to-zinc-950"></div>
                    <div className="z-10 bg-zinc-900 border border-zinc-800 p-10 rounded-2xl shadow-2xl max-w-md w-full">
                        <span className="text-6xl mb-4 block">🚧</span>
                        <h2 className="text-3xl font-bold text-red-500 mb-2">Coming Soon</h2>
                        <p className="text-zinc-400 mb-8">The <strong className="text-zinc-200">{activeGame}</strong> module is currently under construction and has not been built yet.</p>
                        <button 
                            onClick={handleLogout}
                            className="w-full px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors font-bold shadow-md"
                        >
                            Return Home
                        </button>
                    </div>
                </div>
            );
        }
    };

    return (
        <div className="bg-zinc-950 min-h-screen text-slate-200 font-sans flex flex-col overflow-x-hidden selection:bg-cyan-900 selection:text-white">
            
            {currentScreen === 'DASHBOARD' && (
                <TopNavigation 
                    userRole={userRole}
                    authData={authData}
                    onLogout={handleLogout}
                />
            )}

            <AnimatePresence mode="wait">
                {currentScreen === 'LANDING' && (
                    <ScreenWrapper key="landing">
                        <Landing setScreen={setCurrentScreen} />
                    </ScreenWrapper>
                )}
                
                {currentScreen === 'VIEWER_SETUP' && (
                    <ScreenWrapper key="viewer">
                        <ViewerSetup 
                            setScreen={setCurrentScreen} 
                            setRole={setUserRole} 
                            setAuth={setAuthData} 
                        />
                    </ScreenWrapper>
                )}
                
                {currentScreen === 'ORG_AUTH' && (
                    <ScreenWrapper key="orgAuth">
                        <OrgAuth 
                            setScreen={setCurrentScreen} 
                            setRole={setUserRole} 
                            setAuth={setAuthData} 
                        />
                    </ScreenWrapper>
                )}
                
                {currentScreen === 'DASHBOARD' && (
                    <ScreenWrapper key={`dashboard-${authData.game}`}>
                        {renderDashboard()}
                    </ScreenWrapper>
                )}
            </AnimatePresence>
        </div>
    );
}
