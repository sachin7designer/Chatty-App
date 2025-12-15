import React from 'react';
import { useNavigate } from 'react-router-dom';

const Welcome: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-screen w-full flex-col justify-between overflow-hidden bg-background-light dark:bg-background-dark font-display">
        {/* Background blobs */}
        <div className="fixed top-[-20%] left-[-20%] h-[600px] w-[600px] rounded-full bg-primary/10 blur-[120px] pointer-events-none z-0"></div>
        <div className="fixed bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[100px] pointer-events-none z-0"></div>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-8">
            <div className="flex flex-1 w-full items-center justify-center animate-breathe">
                <div className="relative flex items-center justify-center">
                    <div className="relative h-64 w-64 md:h-80 md:w-80 overflow-hidden rounded-full border border-white/20 dark:border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-white/20 opacity-60"></div>
                        <img 
                          className="absolute inset-0 w-full h-full opacity-0" 
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNUiRjnHBwV6QYEzf_dHNfwUugZtPvLEl6mU6-1hwG0VrkDYxnfYyDzR20JDXrt4npgm0b_G6IMaBTkFh6WkkHXiEJ38d9NvOFWMvPUwRUO561Ijl4lbhO_3OcTUuzLDJIpkiBvdLjkmkzpp9svqmJeg3PQbqTx2movTiir2XBDgo--qUZka_WW54m34v3iNgRMIKHU7xkgvbsbaOZAU5_VciP1JkUMaTbEmgDfsgQk-Rh_wDmHBhvk5GKHY_Rh0UN1OhKZipihVhL"
                        />
                         <div 
                           aria-label="Abstract glowing orb" 
                           className="absolute inset-0 flex items-center justify-center" 
                           style={{ 
                             backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBSbG4RuJVh5bFUSuMLGINkIrE7Q6sHGhHIHZdgnWgC_DVjpgNq-UivCgxB8PSeE2POw4bJtNA8E1tUPL90O8N1FyTAdrSihwfyrFCnclYkVkJ1lb7fIz1BlZnHWW5D8jLdbY97Go8bfIXU9xP9sqAHgoR0FQyhVnSo38_5y-bRUppKTn9oJ-ii_OkL6guipdfdEBvunJtOB7Fs4axp4IAqsXOUoGFNctdo0vu5DyBI3XAFjApf3VM5u-sIWvPGtxQQf0CtUvlqXe4m")', 
                             backgroundSize: 'cover', 
                             backgroundPosition: 'center', 
                             mixBlendMode: 'overlay', 
                             opacity: 0.8 
                            }}
                        ></div>
                    </div>
                </div>
            </div>

            <div className="w-full max-w-md rounded-[2.5rem] bg-white/60 dark:bg-white/5 border border-white/40 dark:border-white/10 shadow-xl backdrop-blur-md p-8 text-center mt-6">
                <div className="mb-2">
                    <h1 className="text-gray-900 dark:text-white tracking-tight text-[36px] font-bold leading-tight">
                        Meet Chatty
                    </h1>
                </div>
                <div className="mb-8 px-2">
                    <p className="text-gray-600 dark:text-gray-300 text-lg font-normal leading-relaxed">
                        Your friendly AI chat companion
                    </p>
                </div>
                <div className="flex flex-col gap-4">
                    <button 
                      onClick={() => navigate('/onboarding/profession')}
                      className="group relative flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 bg-primary text-background-dark text-[17px] font-bold leading-normal tracking-wide shadow-lg shadow-primary/30 transition-all hover:bg-primary/90 hover:shadow-primary/40 active:scale-[0.98]"
                    >
                        <span className="truncate drop-shadow-sm">Get Started</span>
                        <span className="material-symbols-outlined ml-2 text-[20px] transition-transform duration-300 group-hover:translate-x-1 drop-shadow-sm">arrow_forward</span>
                    </button>
                    <p className="text-gray-500 dark:text-[#92a4c9] text-sm font-medium leading-normal pt-2">
                        Already have an account? 
                        <span className="text-gray-600 dark:text-gray-300 hover:text-primary underline decoration-transparent hover:decoration-primary/40 underline-offset-4 transition-all ml-1 cursor-pointer">Log in</span>
                    </p>
                </div>
            </div>
            <div className="h-6 w-full"></div>
        </div>
    </div>
  );
};

export default Welcome;