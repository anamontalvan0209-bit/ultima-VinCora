import { useState } from 'react';
import {
  Backpack,
  Gauge,
  HeartHandshake,
  Home,
  MapPin,
  Menu,
  PhoneCall,
  RefreshCw,
  Scale,
  Sprout,
  UserPlus,
  X,
} from 'lucide-react';
import vincoraLogo from '../assets/vincora-logo.jpg';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      {/* FRANJA SUPERIOR INSTITUCIONAL */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-white/75 backdrop-blur-md text-[#FF007F] text-[11px] sm:text-xs py-1.5 px-4 border-b border-pink-300/60 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center text-center gap-1.5 sm:gap-4">
          <div className="flex items-center justify-center gap-2 flex-wrap text-center">
            <MapPin className="w-3.5 h-3.5 text-[#7E22CE] shrink-0" />
            <span className="font-extrabold text-[#7E22CE] tracking-wide">Iquitos - Loreto, Perú</span>
            <span className="hidden md:inline text-[#FF007F] font-bold">|</span>
            <span className="text-[#FF007F] font-bold">
              Plataforma Educativa de Vínculos de Corazón y Desarrollo Saludable
            </span>
          </div>
          <div className="flex items-center justify-center gap-2 text-center">
            <span className="hidden lg:inline text-[#FF007F] font-semibold">
              Orientación Familiar: <strong className="text-[#D9006C] font-extrabold">Línea 113 (Op. 5)</strong>
            </span>
            <a
              href="#inscripciones-vincora"
              className="px-2.5 py-0.5 rounded-full bg-coral-500 hover:bg-coral-600 text-white font-bold text-[11px] transition-colors flex items-center gap-1"
            >
              <HeartHandshake className="w-3 h-3" /> Inscripciones a VinCora
            </a>
          </div>
        </div>
      </div>

      {/* NAVEGACIÓN FLOTANTE DE CRISTAL */}
      <header className="fixed top-12 sm:top-9 left-0 right-0 z-30 px-3 sm:px-6 lg:px-8 transition-all">
        <div className="max-w-7xl mx-auto glass-navbar px-4 sm:px-6">
          <div className="flex justify-between items-center h-16 sm:h-[74px] gap-3">
            {/* Logo VinCora */}
            <a href="#inicio" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#EDE9FE] border border-[#DDD6FE] flex items-center justify-center shadow-md shadow-purpura-200/60 overflow-hidden p-0.5 group-hover:scale-105 transition-transform">
                <img src={vincoraLogo} alt="Logotipo VinCora" className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <div>
                <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-purpura-900">
                  Vin<span className="text-coral-500">Cora</span>
                </span>
                <span className="block text-[9px] sm:text-[10px] font-bold text-turquesa-700 uppercase tracking-wider -mt-1">
                  Vínculos de Corazón • Iquitos
                </span>
              </div>
            </a>

            {/* Enlaces Centrados Desktop */}
            <nav className="hidden xl:flex items-center justify-center flex-1 mx-2 gap-1 text-center">
              <a
                href="#inicio"
                className="px-2.5 py-1.5 rounded-full text-sm font-semibold text-slate-700 hover:text-purpura-800 hover:bg-white/75 transition-colors text-center"
              >
                Inicio
              </a>
              <a
                href="#habitos-familiares"
                className="px-2.5 py-1.5 rounded-full text-sm font-semibold text-slate-700 hover:text-purpura-800 hover:bg-white/75 transition-colors text-center"
              >
                Hábitos y Crianza
              </a>
              <a
                href="#termometro-armonia"
                className="px-2.5 py-1.5 rounded-full text-sm font-semibold text-slate-700 hover:text-purpura-800 hover:bg-white/75 transition-colors text-center"
              >
                Termómetro
              </a>
              <a
                href="#corresponsabilidad"
                className="px-2.5 py-1.5 rounded-full text-sm font-semibold text-slate-700 hover:text-purpura-800 hover:bg-white/75 transition-colors text-center"
              >
                Equilibrio en Casa
              </a>
              <a
                href="#mitos-crianza"
                className="px-2.5 py-1.5 rounded-full text-sm font-semibold text-slate-700 hover:text-purpura-800 hover:bg-white/75 transition-colors text-center"
              >
                Mitos y Realidades
              </a>
              <a
                href="#inscripciones-vincora"
                className="px-3 py-1.5 rounded-full text-sm font-semibold text-purpura-800 bg-rosadoPastel-100/80 hover:bg-rosadoPastel-200/80 transition-colors text-center"
              >
                Inscripciones
              </a>
              <a
                href="#directorio-bienestar"
                className="px-2.5 py-1.5 rounded-full text-sm font-semibold text-slate-700 hover:text-purpura-800 hover:bg-white/75 transition-colors text-center"
              >
                Red de Apoyo
              </a>
            </nav>

            {/* Botón Píldora Desktop */}
            <div className="hidden xl:flex items-center shrink-0">
              <a
                href="#caja-herramientas"
                className="px-5 py-2.5 rounded-full text-sm font-bold btn-morado-pill text-white transition-all hover:scale-[1.03] flex items-center gap-2"
              >
                <Backpack className="w-4 h-4" />
                Guías y Trivia
              </a>
            </div>

            {/* Botón Menú Móvil */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              className="xl:hidden p-2.5 rounded-2xl bg-white/60 text-purpura-900 hover:bg-white transition-colors border border-white/80"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Menú Desplegable Móvil y Tablet */}
        {mobileMenuOpen && (
          <div className="xl:hidden max-w-7xl mx-auto mt-2.5 glass-surface p-4 shadow-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-center">
              <a
                href="#inicio"
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white/55 text-slate-700 hover:bg-white hover:text-purpura-900 font-semibold"
              >
                <Home className="w-4 h-4 text-purpura-600" /> Inicio
              </a>
              <a
                href="#habitos-familiares"
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white/55 text-slate-700 hover:bg-white hover:text-purpura-900 font-semibold"
              >
                <HeartHandshake className="w-4 h-4 text-coral-500" /> Test de Hábitos y Crianza
              </a>
              <a
                href="#termometro-armonia"
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white/55 text-slate-700 hover:bg-white hover:text-purpura-900 font-semibold"
              >
                <Gauge className="w-4 h-4 text-turquesa-600" /> Termómetro de Armonía
              </a>
              <a
                href="#corresponsabilidad"
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white/55 text-slate-700 hover:bg-white hover:text-purpura-900 font-semibold"
              >
                <Scale className="w-4 h-4 text-celeste-600" /> Simulador de Equilibrio
              </a>
              <a
                href="#mitos-crianza"
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white/55 text-slate-700 hover:bg-white hover:text-purpura-900 font-semibold"
              >
                <RefreshCw className="w-4 h-4 text-rosadoPastel-500" /> Mitos y Realidades
              </a>
              <a
                href="#desarrollo-integral"
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white/55 text-slate-700 hover:bg-white hover:text-purpura-900 font-semibold"
              >
                <Sprout className="w-4 h-4 text-turquesa-600" /> Desarrollo Saludable
              </a>
              <a
                href="#inscripciones-vincora"
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-rosadoPastel-100/90 text-purpura-900 hover:bg-rosadoPastel-200 font-bold sm:col-span-2"
              >
                <UserPlus className="w-4 h-4 text-rosaCaliente-600" /> Inscripciones a VinCora
              </a>
              <a
                href="#directorio-bienestar"
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white/55 text-slate-700 hover:bg-white hover:text-purpura-900 font-semibold sm:col-span-2"
              >
                <PhoneCall className="w-4 h-4 text-coral-500" /> Red de Apoyo Iquitos - Loreto
              </a>
              <a
                href="#caja-herramientas"
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-2 p-3 rounded-full btn-morado-pill text-white font-bold sm:col-span-2 mt-1"
              >
                <Backpack className="w-4 h-4" /> Guías Descargables y Trivia
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

