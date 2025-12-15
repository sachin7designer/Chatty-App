import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../store/ThemeContext';
import { VIBES } from '../../types';

const Vibe: React.FC = () => {
  const navigate = useNavigate();
  const { settings, updateSettings } = useTheme();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white h-screen flex flex-col">
       <div className="flex w-full flex-col items-center pt-8 pb-4 px-4 sticky top-0 z-10 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md">
            <div className="flex w-full flex-row items-center justify-center gap-2 mb-6">
                <div className="h-1.5 w-8 rounded-full bg-primary/30"></div>
                <div className="h-1.5 w-8 rounded-full bg-primary/30"></div>
                <div className="h-1.5 w-8 rounded-full bg-primary shadow-glow"></div>
                <div className="h-1.5 w-8 rounded-full bg-primary/30"></div>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-center leading-tight">Choose my vibe</h1>
            <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal pt-2 text-center max-w-[280px]">
                Select the personality that best fits your daily needs.
            </p>
       </div>

       <div className="flex-1 px-4 py-2 overflow-y-auto no-scrollbar">
            <div className="grid grid-cols-2 gap-4 pb-24">
                {VIBES.map((vibe) => {
                    const isSelected = settings.vibe === vibe.id;
                    return (
                        <div 
                          key={vibe.id}
                          onClick={() => updateSettings({ vibe: vibe.id })}
                          className={`group relative flex flex-col items-center justify-center gap-4 rounded-[2rem] p-5 cursor-pointer transition-all duration-300 ${
                              isSelected 
                              ? 'border-2 border-primary bg-primary/10 shadow-[0_0_20px_rgba(0,0,0,0.1)]' 
                              : 'bg-white/5 border border-white/5 hover:bg-white/10'
                          }`}
                        >
                            {isSelected && (
                                <div className="absolute right-3 top-3">
                                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-background-dark">
                                        <span className="material-symbols-outlined text-sm font-bold">check</span>
                                    </div>
                                </div>
                            )}
                            <div className={`flex h-14 w-14 items-center justify-center rounded-full transition-colors ${isSelected ? 'bg-primary text-background-dark' : 'bg-white/5 text-slate-300'}`}>
                                <span className="material-symbols-outlined text-3xl">{vibe.icon}</span>
                            </div>
                            <div className="text-center">
                                <p className="text-lg font-bold leading-tight">{vibe.label}</p>
                                <p className={`text-xs font-medium mt-1 ${isSelected ? 'text-primary' : 'text-slate-500'}`}>{vibe.desc}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
       </div>

       <div className="fixed bottom-0 w-full bg-gradient-to-t from-background-dark via-background-dark to-transparent pt-12 pb-6 px-6 pointer-events-none">
            <button 
              onClick={() => navigate('/onboarding/complete')}
              className="pointer-events-auto shadow-glow transition-transform active:scale-95 flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 bg-primary text-background-dark text-lg font-bold leading-normal tracking-wide"
            >
                <span className="mr-2">Continue</span>
                <span className="material-symbols-outlined text-xl font-bold">arrow_forward</span>
            </button>
       </div>
    </div>
  );
};

export default Vibe;