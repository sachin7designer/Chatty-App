import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../store/ThemeContext';
import { COLORS } from '../../types';

const Customization: React.FC = () => {
  const navigate = useNavigate();
  const { settings, updateSettings } = useTheme();
  const [size, setSize] = useState(50);
  const [intensity, setIntensity] = useState(80);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen w-full flex flex-col font-display overflow-x-hidden selection:bg-primary/30 text-slate-900 dark:text-white">
      <div className="sticky top-0 z-50 flex items-center bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 pb-2 justify-between border-b border-black/5 dark:border-white/5">
         <button onClick={() => navigate(-1)} className="text-slate-900 dark:text-white flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
         </button>
         <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Customization</h2>
      </div>

      <div className="flex-1 flex flex-col gap-6 p-4 max-w-lg mx-auto w-full">
         <div className="flex flex-col gap-3">
             <div className="flex items-center justify-between px-1">
                 <h3 className="text-lg font-bold">Live Preview</h3>
                 <span className="text-xs font-medium text-primary uppercase tracking-wider">Interactive</span>
             </div>
             <div className="relative overflow-hidden rounded-xl bg-surface-dark/50 border border-white/5 shadow-lg backdrop-blur-sm">
                 {/* Fake grid pattern */}
                 <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #888 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
                 <div className="relative z-10 p-6 flex flex-col items-center justify-center min-h-[220px] gap-4">
                     <div className="relative group">
                         <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full scale-110 animate-pulse"></div>
                         <div 
                           className="relative rounded-full bg-surface-dark border-2 border-primary flex items-center justify-center shadow-[0_0_15px_rgba(54,226,123,0.3)]"
                           style={{ width: `${40 + (size/2.5)}px`, height: `${40 + (size/2.5)}px` }}
                         >
                            <span className="material-symbols-outlined text-primary text-4xl">smart_toy</span>
                         </div>
                         <div className="absolute bottom-0 right-0 size-5 bg-primary rounded-full border-4 border-[#1b3224]"></div>
                     </div>
                     <div className="bg-white/10 backdrop-blur-md text-white px-4 py-3 rounded-2xl rounded-tr-none max-w-[80%] border border-white/5 shadow-sm">
                        <p className="text-sm font-medium leading-relaxed">Hi there! I'm updated with your new look.</p>
                     </div>
                 </div>
             </div>
         </div>

         {/* Tabs */}
         <div className="flex p-1 bg-white/5 rounded-full border border-white/5">
             <div className="flex-1 flex items-center justify-center py-2.5 px-4 rounded-full text-sm font-medium bg-primary text-background-dark shadow-sm">Visuals</div>
             <div className="flex-1 flex items-center justify-center py-2.5 px-4 rounded-full text-sm font-medium text-slate-400">Behavior</div>
             <div className="flex-1 flex items-center justify-center py-2.5 px-4 rounded-full text-sm font-medium text-slate-400">Sounds</div>
         </div>

         <div className="flex flex-col gap-6">
            <div className="bg-white/5 rounded-xl p-5 border border-white/5 backdrop-blur-md">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex flex-col">
                        <span className="font-bold text-base">Accent Color</span>
                        <span className="text-slate-400 text-xs">Choose your preferred vibe</span>
                    </div>
                    <span className="size-6 rounded-full bg-primary shadow-glow"></span>
                </div>
                <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
                    {Object.values(COLORS).map(color => (
                        <button 
                            key={color}
                            onClick={() => updateSettings({ primaryColor: color })}
                            className={`size-10 rounded-full flex items-center justify-center transition-transform hover:scale-105 ${settings.primaryColor === color ? 'ring-2 ring-offset-2 ring-offset-[#112117] ring-white' : 'opacity-80'}`}
                            style={{ backgroundColor: color }}
                        >
                            {settings.primaryColor === color && <span className="material-symbols-outlined text-black/50 text-lg font-bold">check</span>}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-white/5 rounded-xl p-5 border border-white/5 backdrop-blur-md flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-center">
                        <label className="font-bold text-sm">Chathead Size</label>
                        <span className="text-primary text-xs font-mono bg-primary/10 px-2 py-0.5 rounded">Medium</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="material-symbols-outlined text-slate-500 text-lg">photo_size_select_small</span>
                        <input 
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-0 accent-primary" 
                            type="range" 
                            min="1" 
                            max="100" 
                            value={size} 
                            onChange={(e) => setSize(Number(e.target.value))}
                        />
                        <span className="material-symbols-outlined text-slate-500 text-lg">photo_size_select_large</span>
                    </div>
                </div>
                
                 <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-center">
                        <label className="font-bold text-sm">Glass Intensity</label>
                        <span className="text-primary text-xs font-mono bg-primary/10 px-2 py-0.5 rounded">{intensity}%</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="material-symbols-outlined text-slate-500 text-lg">blur_off</span>
                        <input 
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-0 accent-primary" 
                            type="range" 
                            min="1" 
                            max="100" 
                            value={intensity} 
                            onChange={(e) => setIntensity(Number(e.target.value))}
                        />
                        <span className="material-symbols-outlined text-slate-500 text-lg">blur_on</span>
                    </div>
                </div>
            </div>

            <button onClick={() => { setSize(50); setIntensity(80); updateSettings({ primaryColor: COLORS.Green }); }} className="flex w-full cursor-pointer items-center justify-center rounded-full h-12 px-6 bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-bold leading-normal transition-colors">
                Reset to Defaults
            </button>
         </div>
      </div>
    </div>
  );
};

export default Customization;