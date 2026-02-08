
import React, { useState } from 'react';

interface IntroScreenProps {
    onStart: () => void;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({ onStart }) => {
    const [isFading, setIsFading] = useState(false);

    const handleStart = () => {
        setIsFading(true);
        setTimeout(() => {
            onStart();
        }, 800); // Wait for fade out animation
    };

    if (isFading && document.getElementById('root')) {
        // Optional: cleanup if needed, but App will remove this component based on state
    }

    return (
        <div
            className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 transition-opacity duration-1000 ${isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
        >
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-900/20 via-slate-950 to-slate-950"></div>
            </div>

            <div className="relative z-10 text-center space-y-8 p-4">
                <h1 className="text-4xl md:text-6xl font-serif gold-text font-bold mb-4 animate-fade-in-up">
                    Feliz Cumpleaños amada<br />Tía Edith
                </h1>

                <p className="text-slate-400 text-lg md:text-xl font-light tracking-wide animate-fade-in-up delay-200">
                    Una celebración de vida y sabiduría
                </p>

                <button
                    onClick={handleStart}
                    className="mt-8 px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-full text-lg transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(217,119,6,0.5)] animate-bounce-slow"
                >
                    Entrar a la Celebración
                </button>
            </div>
        </div>
    );
};
