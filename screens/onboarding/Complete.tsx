import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../store/ThemeContext';

const Complete: React.FC = () => {
  const navigate = useNavigate();
  const { toggleChat } = useTheme();

  const handleStart = () => {
      // Navigate to home (background)
      navigate('/home');
      // Automatically open the chat overlay
      setTimeout(() => toggleChat(true), 500);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased text-slate-900 dark:text-white h-screen w-full overflow-hidden flex flex-col relative">
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-[10%] -left-[10%] w-[70vw] h-[70vw] rounded-full bg-primary/20 blur-[120px] mix-blend-screen opacity-60"></div>
            <div className="absolute -bottom-[10%] -right-[10%] w-[80vw] h-[80vw] rounded-full bg-[#e2aa36]/10 blur-[130px] mix-blend-screen opacity-40"></div>
        </div>

        <main className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 w-full max-w-md mx-auto">
            <div className="w-full relative animate-float">
                <div className="absolute inset-0 bg-white/5 backdrop-blur-2xl rounded-[2.5rem] border border-white/10 shadow-2xl"></div>
                <div className="relative p-8 flex flex-col items-center text-center">
                    <div className="relative w-40 h-40 mb-8 flex items-center justify-center">
                        <div className="absolute inset-0 rounded-full border border-primary/20 animate-[ping_3s_ease-in-out_infinite]"></div>
                        <div className="absolute inset-4 rounded-full border border-primary/40 animate-[ping_3s_ease-in-out_infinite_0.5s]"></div>
                        <div className="absolute inset-0 bg-primary/30 rounded-full blur-2xl animate-breathe"></div>
                        <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/10 shadow-inner bg-background-dark z-10 group">
                            <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBeQDTuNbm2QPOONx7QELc1EhdlmlU_8Lxe8WGHhsM5B_w2XUWgPnXixRnULQ4qSAZPQh88edb3FRVIDcLtVqLk_1gO6J5KdLx-l4SvSVTv-6W8u79LJIHycj4Jnfphme8WwZ5yp7wDks33-DtClOzg6tqhJotg8Bc3G8uLV3FgHdrS1WydvjPdq1u8MN6Ni77_JOws4TjJ_F5UPhM8s65ftgZfFfGUCaX3RnBKzUa_fpp09OgH1K7uL1soKFnPDMz3SxOTk0tyYK5d")' }}></div>
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-background-dark rounded-full p-1.5 border border-white/10 z-20 shadow-lg">
                            <div className="bg-primary text-background-dark rounded-full w-8 h-8 flex items-center justify-center">
                                <span className="material-symbols-outlined text-xl font-bold">check</span>
                            </div>
                        </div>
                    </div>
                    <h1 className="text-slate-900 dark:text-white tracking-tight text-[32px] font-bold leading-tight pb-3">Chatty is ready</h1>
                    <p className="text-slate-600 dark:text-white/70 text-base font-normal leading-relaxed pb-4 px-2">
                        Your personal companion is set up and listening. Let's start a conversation.
                    </p>
                </div>
            </div>
        </main>

        <footer className="relative z-10 w-full max-w-md mx-auto p-6 pb-10">
            <button 
              onClick={handleStart}
              className="group relative w-full flex cursor-pointer items-center justify-center overflow-hidden rounded-full h-16 px-6 bg-primary text-[#122118] text-lg font-bold leading-normal tracking-[0.015em] transition-all duration-300 hover:shadow-[0_0_30px_rgba(54,226,123,0.4)] hover:scale-[1.02] active:scale-[0.98]"
            >
                <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-10"></div>
                <span className="relative z-20 flex items-center gap-2">
                    Start Chatting
                    <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
                </span>
            </button>
            <div className="flex justify-center gap-2 mt-6">
                <div className="w-2 h-2 rounded-full bg-primary/30"></div>
                <div className="w-2 h-2 rounded-full bg-primary/30"></div>
                <div className="w-8 h-2 rounded-full bg-primary"></div>
            </div>
        </footer>
        <style>{`
            @keyframes shimmer {
                100% { transform: translateX(100%); }
            }
        `}</style>
    </div>
  );
};

export default Complete;