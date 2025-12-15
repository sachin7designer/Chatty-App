import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../store/ThemeContext';
import { COLORS } from '../../types';

const AccentColor: React.FC = () => {
  const navigate = useNavigate();
  const { settings, updateSettings } = useTheme();

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display overflow-x-hidden text-slate-900 dark:text-white">
      {/* Header */}
      <header className="flex w-full items-center justify-between px-6 py-6 z-10">
        <button onClick={() => navigate(-1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-black/5 dark:bg-white/10 transition hover:bg-black/10 dark:hover:bg-white/20">
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <div className="flex flex-row gap-2">
            <div className="h-1.5 w-2 rounded-full bg-slate-300 dark:bg-white/20"></div>
            <div className="h-1.5 w-8 rounded-full bg-primary shadow-glow"></div>
            <div className="h-1.5 w-2 rounded-full bg-slate-300 dark:bg-white/20"></div>
            <div className="h-1.5 w-2 rounded-full bg-slate-300 dark:bg-white/20"></div>
        </div>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 flex flex-col px-6 pt-2 pb-8 w-full max-w-md mx-auto relative z-10">
        <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight mb-3">Make it yours</h1>
            <p className="text-slate-500 dark:text-white/60 text-base font-normal leading-relaxed">
                Choose the accent color that feels right for your chat companion.
            </p>
        </div>

        {/* Preview Panel */}
        <div className="relative w-full aspect-[4/5] max-h-[350px] mb-8 group">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/20 rounded-full blur-[80px]"></div>
            <div className="w-full h-full rounded-2xl flex flex-col relative overflow-hidden shadow-2xl bg-white/5 backdrop-blur-xl border border-white/10">
                {/* Mock Header */}
                <div className="flex items-center justify-between px-5 py-5 border-b border-white/5">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full p-[2px] bg-gradient-to-tr from-primary to-transparent">
                            <img alt="Avatar" className="rounded-full bg-black h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPtNuA70DMm4en25a3bkzZIkI-TGb0enAhriRurburGd9C0bTvfxQBXXSmViBSz8RQjQ9fkO7NvHMN-Yi0ZxvLAOn5GFe6xGAKB4qdHbiQOf2RBe_Ero1INLQ-ytq0w1KGdI3HPtPeTi_5yu39xV-a2bxsVmFnzBFSx3GVOFXwH6nVclVzVfrzmvtZeCRZ7rRFtxvld7_7UKEOD6mkxBUSycrfd7jZnKGRQR7PTmEK5VfQFVVdMN0yPvu3_TXPIenq_by3x83IduOm"/>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-bold">Chatty</span>
                            <span className="text-xs text-primary font-medium flex items-center gap-1">
                                <span className="block w-1.5 h-1.5 rounded-full bg-green-500"></span> Online
                            </span>
                        </div>
                    </div>
                    <span className="material-symbols-outlined text-white/40">more_vert</span>
                </div>
                {/* Chat */}
                <div className="flex-1 p-5 flex flex-col gap-4 justify-end">
                    <div className="flex items-end gap-3 self-start max-w-[85%]">
                        <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl rounded-bl-sm shadow-sm border border-black/5 dark:border-white/5">
                            <p className="text-sm leading-relaxed text-slate-700 dark:text-white/90">
                                Hello! I'm excited to meet you. Does this color look good?
                            </p>
                        </div>
                    </div>
                    <div className="flex items-end gap-3 self-end max-w-[85%]">
                        <div className="bg-primary p-4 rounded-2xl rounded-br-sm shadow-lg shadow-primary/20">
                            <p className="text-sm leading-relaxed text-[#112117] font-medium">
                                Yes, I love the vibe! 🧡
                            </p>
                        </div>
                    </div>
                </div>
                {/* Input */}
                <div className="p-4 bg-black/5 dark:bg-black/20 backdrop-blur-sm border-t border-white/5">
                    <div className="h-12 w-full bg-white dark:bg-white/5 rounded-full flex items-center px-4 gap-3 border border-black/5 dark:border-white/5">
                        <span className="material-symbols-outlined text-slate-400 dark:text-white/30 text-xl">add_circle</span>
                        <div className="h-2 w-32 bg-slate-200 dark:bg-white/10 rounded-full"></div>
                        <div className="flex-1"></div>
                        <span className="material-symbols-outlined text-primary text-xl">send</span>
                    </div>
                </div>
            </div>
        </div>

        <div className="flex flex-col gap-3">
            <label className="text-sm font-medium text-slate-400 dark:text-white/50 px-1">Select Color</label>
            <div className="flex items-center justify-between gap-2 px-1">
                {Object.values(COLORS).map((color) => (
                    <label key={color} className="group relative cursor-pointer" onClick={() => updateSettings({ primaryColor: color })}>
                        <div 
                          className={`rounded-full transition-all duration-300 flex items-center justify-center ${settings.primaryColor === color ? 'h-14 w-14 ring-2 ring-white scale-110 shadow-lg' : 'h-12 w-12 opacity-80 hover:opacity-100 hover:scale-105'}`}
                          style={{ backgroundColor: color }}
                        >
                            <span className={`material-symbols-outlined text-white/90 text-xl font-bold transition-opacity ${settings.primaryColor === color ? 'opacity-100' : 'opacity-0'}`}>check</span>
                        </div>
                    </label>
                ))}
            </div>
        </div>
      </main>

      <footer className="w-full max-w-md mx-auto px-6 pb-8 pt-2 z-10">
        <button 
          onClick={() => navigate('/onboarding/vibe')}
          className="w-full h-14 bg-primary text-background-dark font-bold rounded-full shadow-lg shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group text-lg"
        >
            Continue
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </footer>
    </div>
  );
};

export default AccentColor;