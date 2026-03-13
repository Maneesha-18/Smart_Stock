import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SplashScreen() {
    const navigate = useNavigate();

    useEffect(() => {
        // Auto-redirect to login after 3 seconds
        const timer = setTimeout(() => {
            navigate('/login');
        }, 3000);

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="fixed inset-0 bg-[#0a0c10] flex flex-col items-center justify-center z-50 overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-600/10 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>

            <div className="relative flex flex-col items-center animate-in fade-in zoom-in duration-1000">
                {/* Logo Container */}
                <div className="mb-8 relative">
                    <div className="absolute inset-0 bg-white/5 rounded-3xl blur-2xl transform scale-150"></div>
                    <div className="relative text-center select-none">
                        <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-0 flex flex-col leading-none">
                            <span>SmartStock</span>
                            <span className="text-orange-600 text-3xl md:text-5xl mt-2 font-bold tracking-widest uppercase">Enterprise</span>
                        </h1>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden mt-8">
                    <div className="h-full bg-orange-600 animate-progress"></div>
                </div>

                <p className="mt-6 text-gray-500 font-medium tracking-widest uppercase text-xs animate-pulse">
                    Initializing Logistics Engine
                </p>
            </div>

            <style jsx>{`
                @keyframes progress {
                    0% { width: 0%; }
                    100% { width: 100%; }
                }
                .animate-progress {
                    animation: progress 3s linear forwards;
                }
            `}</style>
        </div>
    );
}
