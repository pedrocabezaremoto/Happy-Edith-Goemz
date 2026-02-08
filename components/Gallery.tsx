
import React, { useEffect, useState } from 'react';

const IMAGES = [
  "/img/1.jpg",
  "/img/2.jpg",
  "/img/3.jpg",
  "/img/4.jpg",
  "/img/5.jpg",
  "/img/6.jpg",
  "/img/7.jpg"
];

export const Gallery: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % IMAGES.length);
    }, 5000); // Cambia cada 5 segundos

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-serif text-slate-100 font-bold">Recuerdos Inolvidables</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Un recorrido por momentos especiales.
        </p>
      </div>

      {/* Frame Container */}
      <div className="relative w-full max-w-4xl mx-auto aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-800 bg-slate-950">

        {IMAGES.map((src, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
          >
            {/* Ken Burns Effect Container */}
            <div className={`w-full h-full ${index === currentIndex ? 'animate-ken-burns' : ''}`}>
              <img
                src={src}
                alt={`Recuerdo ${index + 1}`}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        ))}

        {/* Navigation Dots */}
        <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-2">
          {IMAGES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all ${idx === currentIndex ? 'bg-amber-500 w-6' : 'bg-slate-500 hover:bg-slate-400'
                }`}
            />
          ))}
        </div>

        {/* Cinematic Vignette */}
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] z-10"></div>
      </div>

      {/* CSS Animation defined locally for simplicity, or could be in index.css */}
      <style>{`
        @keyframes ken-burns {
          0% { transform: scale(1.0); }
          100% { transform: scale(1.15); }
        }
        .animate-ken-burns {
          animation: ken-burns 15s ease-out infinite alternate;
        }
      `}</style>
    </section>
  );
};
