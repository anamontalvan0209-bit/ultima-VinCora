import {
  Backpack,
  Gauge,
  HeartHandshake,
  Home,
  PhoneCall,
  Scale,
  UserPlus,
} from 'lucide-react';

export default function FloatingDock() {
  return (
    <aside aria-label="Navegación rápida flotante" className="fixed bottom-4 left-3 sm:bottom-6 sm:left-6 z-40">
      <nav className="floating-dock p-1.5 flex flex-col items-center gap-1.5">
        <a
          href="#inicio"
          title="Inicio"
          aria-label="Ir a Inicio"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-purpura-800 hover:bg-purpura-600 hover:text-white transition-all"
        >
          <Home className="w-4 h-4" />
        </a>
        <a
          href="#habitos-familiares"
          title="Hábitos y Crianza"
          aria-label="Ir a Hábitos y Crianza"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-purpura-800 hover:bg-purpura-600 hover:text-white transition-all"
        >
          <HeartHandshake className="w-4 h-4" />
        </a>
        <a
          href="#termometro-armonia"
          title="Termómetro de Armonía"
          aria-label="Ir a Termómetro de Armonía"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-turquesa-700 hover:bg-turquesa-600 hover:text-white transition-all"
        >
          <Gauge className="w-4 h-4" />
        </a>
        <a
          href="#corresponsabilidad"
          title="Simulador de Equilibrio"
          aria-label="Ir a Simulador"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-celeste-700 hover:bg-celeste-600 hover:text-white transition-all"
        >
          <Scale className="w-4 h-4" />
        </a>
        <a
          href="#inscripciones-vincora"
          title="Inscripciones a VinCora"
          aria-label="Ir a Inscripciones"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-rosaCaliente-600 hover:bg-rosaCaliente-500 hover:text-white transition-all"
        >
          <UserPlus className="w-4 h-4" />
        </a>
        <a
          href="#directorio-bienestar"
          title="Red de Apoyo"
          aria-label="Ir a Red de Apoyo"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-coral-600 hover:bg-coral-500 hover:text-white transition-all"
        >
          <PhoneCall className="w-4 h-4" />
        </a>
        <a
          href="#caja-herramientas"
          title="Guías y Trivia"
          aria-label="Ir a Guías y Trivia"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-purpura-700 hover:bg-purpura-700 hover:text-white transition-all"
        >
          <Backpack className="w-4 h-4" />
        </a>
      </nav>
    </aside>
  );
}

