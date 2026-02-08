
import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Gallery } from './components/Gallery';
import { Message } from './components/Message';
import { MusicPlayer } from './components/MusicPlayer';
import { ConfettiCelebration } from './components/ConfettiCelebration';
import { IntroScreen } from './components/IntroScreen';

const App: React.FC = () => {
  const [hasStarted, setHasStarted] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const handleStart = () => {
    setHasStarted(true);

    // Initial celebration trigger
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    // Fade in effect for main container
    setTimeout(() => setShowContent(true), 100);
  };

  return (
    <>
      <ConfettiCelebration />

      {!hasStarted && <IntroScreen onStart={handleStart} />}

      {hasStarted && (
        <div className={`min-h-screen transition-opacity duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>

          {/* Hero Section */}
          <header className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img
                src="/img/1.jpg"
                alt="Background"
                className="w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950 to-slate-950"></div>
            </div>

            <div className="relative z-10 space-y-6 max-w-4xl">
              <p className="text-amber-500 font-semibold tracking-widest uppercase text-sm animate-pulse">
                Celebrando tu Vida
              </p>
              <h1 className="text-6xl md:text-8xl font-serif gold-text font-bold leading-tight">
                ¡Feliz Cumpleaños,<br />amada Tía Edith!
              </h1>
              <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full my-8"></div>

              <div className="bg-slate-900/60 backdrop-blur-md p-8 rounded-2xl border border-slate-800 shadow-2xl">
                <p className="text-xl md:text-2xl font-serif italic text-slate-300 leading-relaxed mb-4">
                  “Amado, te ruego que seas prosperado en todo y que tengas salud, así como prospera tu alma.”
                </p>
                <span className="text-amber-500 font-semibold text-lg">3 Juan 1:2</span>
              </div>
            </div>

            <div className="absolute bottom-10 animate-bounce">
              <svg className="w-6 h-6 text-slate-500" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </div>
          </header>

          {/* Main Content */}
          <main className="max-w-7xl mx-auto px-4 py-20 space-y-32">
            <Gallery />
            <Message />
          </main>

          {/* Music Control - AutoPlay enabled */}
          <MusicPlayer autoPlay={true} />

          {/* Footer */}
          <footer className="py-12 text-center border-t border-slate-900 bg-slate-950">
            <p className="text-slate-500 text-sm">
              Celebrando una vida plena &copy; {new Date().getFullYear()} - Con Amor, Tu Familia
            </p>
          </footer>
        </div>
      )}
    </>
  );
};

export default App;
