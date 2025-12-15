import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SplashScreen: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/welcome');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-between overflow-hidden bg-background-light dark:bg-background-dark font-display">
      <div className="absolute top-[-10%] left-[-20%] w-[600px] h-[600px] bg-[#ffe4a0]/40 dark:bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-[30%] right-[-30%] w-[500px] h-[500px] bg-[#ffaa40]/20 dark:bg-[#ffaa40]/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="flex-1 w-full flex flex-col items-center justify-center z-10 p-8">
        <div className="relative flex flex-col items-center justify-center animate-float mb-10">
          <div className="absolute inset-0 bg-primary/40 rounded-full blur-3xl animate-breathe"></div>
          <div className="relative w-40 h-40 bg-white/60 dark:bg-white/5 backdrop-blur-xl rounded-[2.5rem] flex items-center justify-center shadow-[0_20px_40px_-10px_rgba(0,0,0,0.2)] border border-white/50 dark:border-white/10 ring-4 ring-white/20 dark:ring-white/5">
            <div 
              aria-label="Abstract chat mascot icon" 
              className="w-full h-full bg-center bg-contain bg-no-repeat rounded-[2rem] transform scale-75" 
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuABXwnUuIgwjGW7JdbuWk7oMLVyRIXlBYeKvyQJHEBxEUAkT-OuYodeKhaRF7n5vff2ayGCng4FvVzKtXNKQNQqA2g1L9uqg6ekKukZ8U9ee2TYtOA6oFtgJB3DSaXmIM-Tr_Tkv9RUwUF9TAnoebJNCwSQUfSwgzPyhiN8lYbNIFzuiV5TlPNNxilZz7a3hJ0sOd5ee5RM9MmRbOaspygjRvD9t5dFHUTjm8ZKRKylmvDFYXmoIwD7UZvDW0tmg7JNeO1oOGaHRGwC")' }}
            >
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-center gap-3 text-center">
          <h1 className="text-slate-900 dark:text-white tracking-tight text-6xl font-bold leading-none drop-shadow-sm">
            Chatty
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-xl font-medium tracking-wide">
            Your AI Companion
          </p>
        </div>
      </div>
      
      <div className="z-10 w-full max-w-[180px] pb-16 flex flex-col items-center gap-4 opacity-90">
        <div className="w-full h-1.5 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full w-[45%] animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite]"></div>
        </div>
        <p className="text-slate-400 dark:text-white/30 text-[10px] font-bold uppercase tracking-[0.2em]">
          Initializing
        </p>
      </div>
    </div>
  );
};

export default SplashScreen;