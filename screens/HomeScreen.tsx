import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomeScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full bg-background-light dark:bg-background-dark flex flex-col font-display">
       {/* Fake Dashboard Background to make the ChatHead pop */}
       <div className="flex-1 flex flex-col items-center justify-center p-6 text-center opacity-40">
           <div className="w-32 h-32 bg-primary/10 rounded-full animate-pulse flex items-center justify-center mb-6">
               <span className="material-symbols-outlined text-primary text-5xl">wifi_tethering</span>
           </div>
           <h2 className="text-2xl font-bold text-slate-900 dark:text-white">System Active</h2>
           <p className="text-slate-500 mt-2">Chatty is running in the background.</p>
           <p className="text-slate-500 text-sm mt-1">Tap the floating bubble to chat.</p>
       </div>
       
       <button 
         onClick={() => navigate('/settings')}
         className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-500 dark:text-slate-400"
       >
           <span className="material-symbols-outlined">settings</span>
       </button>
    </div>
  );
};

export default HomeScreen;