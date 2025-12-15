import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../store/ThemeContext';

const PROFESSIONS = [
  "Designer", "Developer", "Student", "Entrepreneur", "Marketer", "Writer", "Product Manager"
];

const Profession: React.FC = () => {
  const navigate = useNavigate();
  const { updateSettings } = useTheme();
  const [selected, setSelected] = useState<string>("Designer");
  const [custom, setCustom] = useState("");

  const handleContinue = () => {
    updateSettings({ profession: custom || selected });
    navigate('/onboarding/accent');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white h-screen overflow-hidden flex flex-col justify-between">
      {/* Top Navigation */}
      <div className="flex w-full flex-col px-6 pt-6 pb-2">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="group flex h-12 w-12 items-center justify-center rounded-full border border-transparent bg-white hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 transition-all active:scale-95">
            <span className="material-symbols-outlined text-slate-500 dark:text-slate-300">arrow_back</span>
          </button>
          <div className="flex flex-row items-center justify-center gap-2">
            <div className="h-1.5 w-6 rounded-full bg-slate-300 dark:bg-white/10"></div>
            <div className="h-1.5 w-8 rounded-full bg-primary shadow-glow transition-all"></div>
            <div className="h-1.5 w-6 rounded-full bg-slate-300 dark:bg-white/10"></div>
            <div className="h-1.5 w-6 rounded-full bg-slate-300 dark:bg-white/10"></div>
          </div>
          <div className="h-12 w-12"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pt-4 pb-32">
        <div className="mb-8">
          <h1 className="text-3xl font-bold leading-tight tracking-tight pt-4">
             What is your <br/>
            <span className="text-primary relative inline-block">
               profession?
               <svg className="absolute -bottom-2 left-0 w-full h-2 text-primary opacity-60" preserveAspectRatio="none" viewBox="0 0 100 10">
                 <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="2"></path>
               </svg>
            </span>
          </h1>
          <p className="mt-4 text-base font-normal text-slate-500 dark:text-slate-400 leading-relaxed">
             Chatty creates better responses when it understands your daily context.
          </p>
        </div>

        <div className="mb-10">
          <div className="relative flex w-full items-center rounded-2xl bg-white dark:bg-surface-dark shadow-sm ring-1 ring-slate-200 dark:ring-transparent focus-within:ring-2 focus-within:ring-primary transition-all duration-300">
            <div className="pointer-events-none flex h-16 w-14 items-center justify-center pl-2">
              <span className="material-symbols-outlined text-slate-400 text-[24px]">search</span>
            </div>
            <input 
              className="h-16 w-full border-none bg-transparent pr-4 text-lg font-medium text-slate-900 placeholder-slate-400 focus:ring-0 dark:text-white" 
              placeholder="Search or type role..." 
              type="text" 
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 pl-1">Popular choices</h2>
          <div className="flex flex-wrap gap-3">
            {PROFESSIONS.map((prof) => (
              <button 
                key={prof}
                onClick={() => { setSelected(prof); setCustom(""); }}
                className={`group relative flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition-all duration-300 active:scale-95 ${
                  selected === prof && !custom 
                    ? "bg-primary text-background-dark shadow-glow"
                    : "bg-white dark:bg-surface-dark text-slate-600 dark:text-white shadow-sm ring-1 ring-slate-200 dark:ring-0"
                }`}
              >
                <span className="relative z-10">{prof}</span>
                {selected === prof && !custom && <span className="material-symbols-outlined relative z-10 text-[20px]">check</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 z-20 w-full bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark pt-12 pb-8 px-6">
        <button 
          onClick={handleContinue}
          className="group relative flex w-full items-center justify-center gap-3 rounded-2xl bg-primary py-4 text-lg font-bold text-background-dark shadow-glow transition-all duration-300 hover:-translate-y-1 active:translate-y-0 active:scale-[0.98]"
        >
          <span>Continue</span>
          <span className="material-symbols-outlined transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

export default Profession;