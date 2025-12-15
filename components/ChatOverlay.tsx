import React, { useEffect, useState } from 'react';
import { useTheme } from '../store/ThemeContext';

const ChatOverlay: React.FC = () => {
  const { isChatOpen, toggleChat } = useTheme();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isChatOpen) {
      setIsVisible(true);
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300); // Wait for animation
      return () => clearTimeout(timer);
    }
  }, [isChatOpen]);

  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 z-[101] bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${isChatOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={() => toggleChat(false)}
      ></div>

      {/* Slide-up Panel */}
      <div 
        className={`fixed inset-x-0 bottom-0 z-[102] flex flex-col h-[85vh] bg-background-dark/95 backdrop-blur-xl rounded-t-[2rem] border-t border-white/10 shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.5)] transition-transform duration-300 cubic-bezier(0.32, 0.72, 0, 1) ${isChatOpen ? 'translate-y-0' : 'translate-y-full'}`}
      >
            {/* Handle */}
            <div className="w-full flex justify-center pt-3 pb-1 cursor-pointer" onClick={() => toggleChat(false)}>
                <div className="h-1.5 w-12 rounded-full bg-white/20"></div>
            </div>

            {/* Header */}
            <div className="px-6 py-3 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="size-10 rounded-full bg-gradient-to-br from-primary to-transparent p-0.5 shadow-lg shadow-primary/20">
                            <div className="w-full h-full rounded-full bg-surface-dark flex items-center justify-center overflow-hidden">
                                <img alt="AI Avatar" className="w-full h-full object-cover opacity-90" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd8rPsAkaj1rOgTsHnP3C5xumHd4mydQzCXX4pPcHlzBVW3tfcfHMWLqjKcU3BKba0yaYky3WRJHdeGI6qxJxn18tcEvlNyeTnk2J1fDeTRhsMAZmgkJFMpvEQeu031kOCBaL8SW8sM27JWXwipFRDwSCkDpM4kSt1ul6mp39XSjl2C_YPpW2IHcxpCTrmSyq2PlSPkB39ChPI5o6KAWutdRl4iq9zNEQY1shPKRMmL5EGB67cV4o3aE7-FTzFc_rNQBDixejgXQeT"/>
                            </div>
                        </div>
                        <div className="absolute bottom-0 right-0 size-2.5 bg-primary border-2 border-background-dark rounded-full"></div>
                    </div>
                    <div>
                        <h2 className="text-white text-lg font-bold leading-tight tracking-tight">Chatty</h2>
                        <div className="flex items-center gap-1.5">
                            <span className="text-primary text-xs font-medium">Always here</span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => toggleChat(false)} className="size-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/70 transition-colors">
                        <span className="material-symbols-outlined text-[20px]">close</span>
                    </button>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-6">
                <div className="flex justify-center py-2">
                    <span className="text-[11px] font-medium text-white/30 bg-white/5 px-3 py-1 rounded-full">Today, 10:23 AM</span>
                </div>

                <div className="flex flex-col gap-2 items-start max-w-[85%]">
                    <div className="flex items-end gap-2 group">
                         <div className="size-8 rounded-full bg-surface-dark border border-white/10 shrink-0 overflow-hidden self-end mb-1">
                             <img className="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8MErzZLDu3oGBjBjZnDj4Th3GyHtp4W825S9zMfS6C4pji1fj9ctR1abDC0gjo4dX3BCyj_qvzRdwwdibSZLMfsK_c4eybT5e5E2tJuvA_JncHzl4nA7rS6qaSi5Wi5dQpoXOv_aHC-nqYmrjEb6D0tWvvyotm3sBwrrSCLY-Dfn8YMY-J8RQIyuM1DAgrywyUlgjgRhRY7nCfcskPA-KF9OteCNaZtoNPvKsAM0vGuy1kaWqnk_D92UBzx1c3XajZTlEA-YDkQmq"/>
                         </div>
                         <div className="bg-surface-dark border border-white/5 text-white/90 px-5 py-3.5 rounded-2xl rounded-bl-sm text-[15px] leading-relaxed shadow-sm">
                            <p>Hello! I noticed you were looking at healthy recipes earlier. Need help planning dinner tonight?</p>
                         </div>
                    </div>
                </div>

                <div className="flex flex-col gap-2 items-end max-w-[85%] ml-auto">
                     <div className="bg-primary text-background-dark font-medium px-5 py-3.5 rounded-2xl rounded-br-sm text-[15px] leading-relaxed shadow-lg shadow-primary/10">
                        <p>Yes actually! I have some chicken breast that needs to be used.</p>
                     </div>
                </div>

                <div className="flex flex-col gap-2 items-start max-w-[85%]">
                    <div className="flex items-end gap-2 group">
                        <div className="size-8 rounded-full bg-surface-dark border border-white/10 shrink-0 overflow-hidden self-end mb-1">
                             <img className="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA42py6Slh023cufzWIamXzndutT2ReB_-Q5ab7cU5qDVIx7OM7f402irWWnoB-yIrvO2p1HklznzeIRDEY2bkhN-TL90Qw0KnZzIhPL-yHtfjmCKPXYf1moVUqSh8XEDTFPa5fAF6Dn-nOrgYG7DUFKy0evP-yHoVWG8-29CBQHAf96WDXqNJrlw-kqun20DX6n5Z2K0udaDcDavWuJK9hEf6IDYTXfNy-nKrRA5brZB6p5LMJ8MAcKvoBBFO09bbWRi-QmUbYU1lp"/>
                        </div>
                        <div className="flex flex-col gap-1">
                            <div className="bg-surface-dark border border-white/5 text-white/90 px-5 py-3.5 rounded-2xl rounded-bl-sm text-[15px] leading-relaxed shadow-sm">
                                <p>Perfect. How about a Lemon Herb Chicken with roasted asparagus? It takes about 20 minutes.</p>
                            </div>
                            <div className="flex gap-2 mt-1 flex-wrap">
                                <button className="bg-white/5 hover:bg-white/10 border border-white/5 text-primary text-xs font-medium px-3 py-1.5 rounded-lg transition-colors">Show recipe</button>
                                <button className="bg-white/5 hover:bg-white/10 border border-white/5 text-primary text-xs font-medium px-3 py-1.5 rounded-lg transition-colors">Any other ideas?</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Typing Indicator */}
                <div className="flex items-end gap-2">
                    <div className="size-8 rounded-full bg-surface-dark border border-white/10 shrink-0 overflow-hidden self-end mb-1 opacity-50">
                         <img className="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNJW1hr7dn5kjG5R0mAhhou8u_m6Az97TYVyGKmLkLv2SnNDOG04qYDrkAcrfo1nKWJA9E_ByGdjlAkl3iFZY_q7wLsE2NyNkX45A0WqRU1LEVNeeTvsGok3Ba4TWP45pT37oF1SUVOl1C--tJx6fwUhKo5KDrlH_NnQXrP9ArhIdIn56FvNo19f4aJL4Y2MX8_atCoNEhYLI9n0lXvrAWGlCVoQS9cb7c2DN_1Qy083pbpJ7EzwPTGCfmvlnc2xfPL1l6epNIPEiN"/>
                    </div>
                    <div className="bg-surface-dark border border-white/5 px-4 py-3 rounded-2xl rounded-bl-sm w-16 h-10 flex items-center justify-center gap-1">
                        <div className="size-1.5 bg-primary/60 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                        <div className="size-1.5 bg-primary/60 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                        <div className="size-1.5 bg-primary/60 rounded-full animate-bounce"></div>
                    </div>
                </div>
                <div className="h-2"></div>
            </div>

            {/* Input */}
            <div className="p-4 pt-2 bg-background-dark border-t border-white/5 pb-8 relative z-20">
                <div className="flex items-center gap-3">
                    <button className="size-10 rounded-full bg-white/5 text-white/60 hover:text-primary hover:bg-white/10 flex items-center justify-center transition-all shrink-0">
                        <span className="material-symbols-outlined text-[24px]">add</span>
                    </button>
                    <div className="flex-1 bg-surface-dark border border-white/10 rounded-full flex items-center px-4 py-1.5 focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20 transition-all">
                        <input className="w-full bg-transparent border-none text-white placeholder-white/40 focus:ring-0 py-2 text-[15px]" placeholder="Type a message..." type="text"/>
                        <button className="text-white/40 hover:text-white transition-colors p-1">
                            <span className="material-symbols-outlined text-[20px]">sentiment_satisfied</span>
                        </button>
                    </div>
                    <button className="size-11 rounded-full bg-primary text-background-dark flex items-center justify-center hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 shrink-0 group">
                        <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">send</span>
                    </button>
                </div>
            </div>
      </div>
    </>
  );
};

export default ChatOverlay;