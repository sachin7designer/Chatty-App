import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../store/ThemeContext';

const SettingsHome: React.FC = () => {
  const navigate = useNavigate();
  const { settings, updateSettings, toggleChat } = useTheme();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 antialiased selection:bg-primary min-h-screen">
       <div className="relative mx-auto h-full min-h-screen w-full max-w-md flex flex-col pb-6">
            {/* Header */}
            <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-background-light/80 dark:bg-background-dark/80">
                <button onClick={() => navigate('/home')} className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-white/5 transition-colors">
                    <span className="material-symbols-outlined text-[24px]">close</span>
                </button>
                <h1 className="text-lg font-bold tracking-tight">Settings</h1>
                <button onClick={() => navigate('/home')} className="flex h-10 w-auto px-2 items-center justify-center rounded-full text-primary font-semibold hover:text-primary/80 transition-colors text-sm">
                    Done
                </button>
            </header>

            <main className="flex-1 flex flex-col gap-6 px-4 pt-2">
                {/* Avatar */}
                <section className="relative overflow-hidden rounded-3xl bg-surface-dark/50 p-8 text-center ring-1 ring-white/10">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>
                    <div className="relative z-10 flex flex-col items-center gap-5">
                        <div className="relative">
                            <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-white/10 shadow-2xl bg-white/5">
                                <img alt="Chatty Avatar" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmXIxLdwZDUllgnm9wXxlEnDgzrxx6FrJ0k4pJZC2mcqFcAO2TZZCplttSyhlAj2kQd4CqWjUEi1bHt0au9vm45RgECVR0PBnDLL-Wv84dojf-5t0yLF_qT-FIwYFS3eVonicEA6vGMIvMkgmlmJ8c-2Q8GJ-NPNhcBfzX_YCGq7XL85Mu9BYSMKWcx10dgBb-02_NLeu762xPGLkMyxW8K2ei2lEMLSOnvHEWLNkSsFAx1nVi0Atzdr9LBWxHtIlFb39AYgJiaS1G"/>
                            </div>
                            <div className="absolute bottom-1 right-1 h-6 w-6 rounded-full bg-primary border-4 border-background-dark flex items-center justify-center shadow-lg">
                                <span className="material-symbols-outlined text-[10px] text-background-dark font-bold">bolt</span>
                            </div>
                        </div>
                        <div className="space-y-1">
                            <h2 className="text-2xl font-bold tracking-tight text-white">Chatty</h2>
                            <p className="text-sm font-medium text-slate-400">Always active • Level 5 Intelligence</p>
                        </div>
                        <button onClick={() => navigate('/settings/customization')} className="mt-2 flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-background-dark shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all active:scale-95">
                            <span className="material-symbols-outlined text-[18px]">palette</span>
                            Customize Appearance
                        </button>
                    </div>
                </section>

                <section className="space-y-3">
                    <h3 className="ml-2 text-xs font-bold uppercase tracking-wider text-slate-500">Interface</h3>
                    <div className="rounded-3xl bg-white/5 backdrop-blur-xl ring-1 ring-white/10 overflow-hidden p-1">
                        <div className="p-4 pb-2">
                             <div className="flex items-center justify-between mb-4 px-1">
                                <span className="text-sm font-medium">Chathead Style</span>
                                <span className="text-xs text-slate-400">Tap to select</span>
                             </div>
                             <div className="flex gap-3 overflow-x-auto pb-4 px-1 no-scrollbar snap-x">
                                <div className="snap-start shrink-0 flex flex-col items-center gap-2">
                                    <button className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 ring-2 ring-primary shadow-lg shadow-primary/10">
                                        <span className="material-symbols-outlined text-primary text-3xl">smart_toy</span>
                                        <div className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-background-dark">
                                            <span className="material-symbols-outlined text-[14px]">check</span>
                                        </div>
                                    </button>
                                    <span className="text-[10px] font-medium text-primary">Classic</span>
                                </div>
                                <button className="snap-start shrink-0 flex flex-col items-center gap-2 group">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10 group-hover:bg-white/10 transition-colors">
                                        <span className="material-symbols-outlined text-slate-400 text-3xl group-hover:text-white">pets</span>
                                    </div>
                                    <span className="text-[10px] font-medium text-slate-500 group-hover:text-slate-300">Companion</span>
                                </button>
                                <button className="snap-start shrink-0 flex flex-col items-center gap-2 group">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10 group-hover:bg-white/10 transition-colors">
                                        <span className="material-symbols-outlined text-slate-400 text-3xl group-hover:text-white">rocket_launch</span>
                                    </div>
                                    <span className="text-[10px] font-medium text-slate-500 group-hover:text-slate-300">Space</span>
                                </button>
                             </div>
                        </div>
                        <div className="h-px bg-white/5 mx-4"></div>
                        <div className="flex items-center justify-between p-5">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-slate-300">
                                    <span className="material-symbols-outlined">dark_mode</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium">Dark Mode</span>
                                    <span className="text-xs text-slate-500">Easier on the eyes</span>
                                </div>
                            </div>
                            <button 
                              onClick={() => updateSettings({ darkMode: !settings.darkMode })}
                              className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors focus:outline-none ${settings.darkMode ? 'bg-primary' : 'bg-slate-600'}`}
                            >
                                <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ease-in-out ${settings.darkMode ? 'translate-x-6' : 'translate-x-1'}`}></span>
                            </button>
                        </div>
                    </div>
                </section>
                
                <footer className="mt-4 flex flex-col items-center gap-4 pb-8">
                    <button onClick={() => toggleChat(true)} className="flex items-center gap-2 rounded-full bg-white/5 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-white/10 transition-colors">
                        Open Chat Manually
                    </button>
                    <p className="text-xs text-slate-500 font-medium">Chatty v2.4.0 (Build 302)</p>
                </footer>
            </main>
       </div>
    </div>
  );
};

export default SettingsHome;