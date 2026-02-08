
import React, { useState } from 'react';

export const Message: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="flex flex-col items-center">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative px-8 py-4 bg-slate-100 text-slate-950 font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
      >
        <span className="relative z-10 flex items-center gap-2">
          {isOpen ? 'Cerrar Mensaje' : 'Ver Mensaje'}
          <svg
            className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
        <div className="absolute inset-0 bg-amber-500 translate-y-[102%] group-hover:translate-y-0 transition-transform duration-300"></div>
      </button>

      <div
        className={`w-full max-w-3xl mt-12 transition-all duration-700 ease-in-out overflow-hidden ${isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className="bg-slate-900/40 border border-slate-800 p-10 rounded-3xl backdrop-blur-sm relative">
          <div className="absolute -top-6 -left-6 text-6xl text-amber-500/20 font-serif">“</div>

          <div className="space-y-6 text-lg leading-relaxed text-slate-300 font-light italic">
            <p>
              Querida tía Edith Gómez, hoy celebramos con alegría no solo un año más de tu vida, sino la inmensa bendición que ha sido tenerte en la nuestra. En cada paso que he dado, tu amor incondicional y tu guía han sido el refugio donde siempre he encontrado fuerzas y apoyo.
            </p>
            <p>
              Más que una tía, has sido para mí una madre; un pilar fundamental que, con fe, ternura y un corazón generoso, ha sabido sembrar lo mejor en mí. Eres ese ejemplo de fortaleza y esa mano amiga que siempre está presente, iluminando nuestro camino con tu sabiduría y cariño.
            </p>
            <p>
              En este día tan especial, mi oración es que la paz de Dios inunde tu corazón hoy y siempre, que tu salud sea renovada y que sigas siendo prosperada en todo lo que emprendas. Gracias por cada abrazo, por cada consejo y por amarme con esa entrega única que te caracteriza. ¡Te amo profundamente!
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-800 text-right">
            <p className="font-serif text-2xl gold-text">De tu sobrino,</p>
            <p className="text-amber-500 font-bold uppercase tracking-widest text-sm">Pedro José</p>
          </div>

          <div className="absolute -bottom-6 -right-6 text-6xl text-amber-500/20 font-serif rotate-180">“</div>
        </div>
      </div>
    </section>
  );
};
