import { ArrowUp, MapPin } from 'lucide-react';
import vincoraLogo from '../assets/vincora-logo.jpg';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-purpura-950/95 to-slate-950/95 backdrop-blur-xl text-rosadoPastel-100 pt-16 pb-28 sm:pb-16 border-t border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-purpura-800/80">
          <div className="md:col-span-5 space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EDE9FE] border border-[#DDD6FE] flex items-center justify-center shadow-sm overflow-hidden p-0.5">
                <img src={vincoraLogo} alt="Logotipo VinCora" className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <div>
                <span className="font-display font-extrabold text-2xl text-white">
                  Vin<span className="text-coral-400">Cora</span>
                </span>
                <span className="block text-xs text-turquesa-300 font-semibold">
                  Vínculos de Corazón • Iquitos - Loreto, Perú
                </span>
              </div>
            </div>
            <p className="text-sm text-rosadoPastel-200 leading-relaxed max-w-sm mx-auto md:mx-0">
              Plataforma educativa dedicada a impulsar los vínculos de corazón, el desarrollo saludable, la crianza
              positiva y el equilibrio del hogar en Iquitos, Loreto y todo el Perú.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3 text-center md:text-left">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">
              Herramientas Interactivas
            </h4>
            <ul className="space-y-2 text-sm text-rosadoPastel-200">
              <li>
                <a href="#habitos-familiares" className="hover:text-coral-300 transition-colors">
                  Test de Hábitos y Crianza Positiva
                </a>
              </li>
              <li>
                <a href="#termometro-armonia" className="hover:text-coral-300 transition-colors">
                  Termómetro de Vínculos de Corazón
                </a>
              </li>
              <li>
                <a href="#corresponsabilidad" className="hover:text-coral-300 transition-colors">
                  Simulador de Equilibrio en Casa
                </a>
              </li>
              <li>
                <a href="#inscripciones-vincora" className="hover:text-coral-300 transition-colors">
                  Inscripciones a VinCora
                </a>
              </li>
              <li>
                <a href="#directorio-bienestar" className="hover:text-coral-300 transition-colors">
                  Centros de Apoyo Iquitos - Loreto
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 text-center md:text-left">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">Pausa y Autocuidado</h4>
            <p className="text-xs text-rosadoPastel-200 leading-relaxed">
              ¿Sientes tensión o prisa? Toca el botón <strong>&quot;Pausa de Calma&quot;</strong> en la esquina
              inferior para abrir el corazón con cronómetro y respiración guiada.
            </p>
            <div className="pt-1 flex justify-center md:justify-start">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purpura-900 border border-purpura-700 text-xs font-semibold text-turquesa-300">
                <MapPin className="w-3.5 h-3.5 text-coral-400" /> Iquitos - Loreto, Perú
              </span>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-center gap-4 text-xs text-rosadoPastel-300">
          <p className="w-full sm:w-auto">
            © 2026 VinCora • Vínculos de Corazón y Desarrollo Saludable • Iquitos - Loreto, Perú.
          </p>
          <a
            href="#inicio"
            className="inline-flex items-center gap-1.5 text-white hover:text-coral-300 font-semibold transition-colors"
          >
            Volver arriba <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

