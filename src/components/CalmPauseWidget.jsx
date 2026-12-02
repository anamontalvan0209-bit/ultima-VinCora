import { useEffect, useState } from 'react';
import { CheckCircle2, Pause, Play, RotateCcw, X } from 'lucide-react';
import { BREATH_PHASES } from '../data/vincoraData';

const TOTAL_CALM_SECONDS = 60;

function formatSecondsMMSS(totalSec) {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function CalmPauseWidget({ isOpen, onOpen, onClose }) {
  const [remainingSeconds, setRemainingSeconds] = useState(TOTAL_CALM_SECONDS);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsRunning(false);
      return;
    }
    setRemainingSeconds(TOTAL_CALM_SECONDS);
    setIsRunning(true);
  }, [isOpen]);

  useEffect(() => {
    if (!isRunning) return undefined;
    const interval = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  const elapsed = TOTAL_CALM_SECONDS - remainingSeconds;
  const phaseIndex = Math.floor(elapsed / 4) % BREATH_PHASES.length;
  const currentPhase = BREATH_PHASES[phaseIndex];

  let phaseBadge = 'Listo';
  let subText = '4 - 4 - 4 Guiado';
  let guideText = 'Presiona «Iniciar» o respira suavemente al ritmo del corazón.';

  if (remainingSeconds === 0) {
    phaseBadge = 'Calma';
    subText = 'Minuto completado';
    guideText = '¡Excelente! Tu mente y corazón están más serenos.';
  } else if (isRunning) {
    phaseBadge = currentPhase.label;
    subText = currentPhase.sub;
    guideText = currentPhase.guide;
  } else if (remainingSeconds < TOTAL_CALM_SECONDS) {
    phaseBadge = 'Pausado';
    subText = 'En pausa';
    guideText = 'Cronómetro en pausa. Presiona «Iniciar» para continuar.';
  }

  const handleStart = () => {
    if (remainingSeconds <= 0) {
      setRemainingSeconds(TOTAL_CALM_SECONDS);
    }
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setRemainingSeconds(TOTAL_CALM_SECONDS);
  };

  return (
    <>
      {/* Botón flotante Pausa de Calma */}
      <div className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-1">
        <button
          type="button"
          onClick={onOpen}
          title="Abrir Pausa de Calma con cronómetro dentro del corazón"
          className="group relative flex items-center gap-2.5 sm:gap-3 px-4 py-3 sm:px-5 sm:py-3.5 rounded-[24px] btn-pausa-pastel text-purpura-950 font-display font-bold text-xs sm:text-sm transition-all hover:scale-105 active:scale-95"
        >
          <div className="relative flex items-center justify-center shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/80 shadow-inner">
            <svg
              viewBox="0 0 32 32"
              className="w-5 h-5 sm:w-6 sm:h-6 text-rosaCaliente-500 animate-heartbeat drop-shadow-sm"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M16 28.5 C15.4 28.5 6.5 20.3 3.2 15.2 C-0.3 9.8 1.4 3.8 6.8 2.3 C11.2 1.1 14.5 4.5 16 6.5 C17.5 4.5 20.8 1.1 25.2 2.3 C30.6 3.8 32.3 9.8 28.8 15.2 C25.5 20.3 16.6 28.5 16 28.5 Z" />
            </svg>
          </div>

          <div className="flex flex-col text-left pr-1">
            <span className="leading-tight text-purpura-950 font-extrabold tracking-wide flex items-center gap-1.5">
              Pausa de Calma
              <span className="inline-block w-2 h-2 rounded-full bg-rosaCaliente-500 animate-ping" />
            </span>
            <span className="text-[10px] sm:text-[11px] text-purpura-800/85 font-semibold leading-tight">
              Respira al ritmo del corazón
            </span>
          </div>
        </button>
      </div>

      {/* Modal Pausa de Calma */}
      {isOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 bg-purpura-950/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="calm-modal-title"
        >
          <div className="glass-surface bg-gradient-to-br from-rosadoPastel-50/95 via-white/90 to-turquesa-50/95 max-w-md w-full p-5 sm:p-7 shadow-2xl border-2 border-white text-center relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="px-3 py-1 rounded-full bg-rosadoPastel-200/80 text-purpura-900 text-xs font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rosaCaliente-500 animate-ping" />
                Pausa de Calma • VinCora
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar ventana de calma"
                className="p-2 rounded-full bg-white/80 text-slate-500 hover:text-purpura-900 hover:bg-rosadoPastel-100 border border-rosadoPastel-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 id="calm-modal-title" className="font-display font-extrabold text-xl sm:text-2xl text-purpura-950">
              Respira al Latido de tu Corazón
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Sigue el ritmo suave de respiración 4 - 4 - 4 durante 1 minuto.
            </p>

            <div className="my-3 sm:my-4 flex flex-col items-center justify-center">
              <div
                className={`relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center animate-gentle-heart select-none ${
                  !isRunning || remainingSeconds === 0 ? 'heart-paused' : ''
                }`}
              >
                <svg viewBox="0 0 240 220" className="w-full h-full overflow-visible" aria-hidden="true">
                  <defs>
                    <linearGradient id="vincoraHeartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FF6F61" />
                      <stop offset="48%" stopColor="#FF007F" />
                      <stop offset="100%" stopColor="#7E22CE" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M120 202 C115 202 36 140 16 96 C-4 52 24 14 66 14 C92 14 110 30 120 46 C130 30 148 14 174 14 C216 14 244 52 224 96 C204 140 125 202 120 202 Z"
                    fill="url(#vincoraHeartGradient)"
                    opacity="0.18"
                    transform="scale(1.06) translate(-7, -5)"
                  />
                  <path
                    d="M120 202 C115 202 36 140 16 96 C-4 52 24 14 66 14 C92 14 110 30 120 46 C130 30 148 14 174 14 C216 14 244 52 224 96 C204 140 125 202 120 202 Z"
                    fill="url(#vincoraHeartGradient)"
                    stroke="#FFFFFF"
                    strokeWidth="5"
                    strokeLinejoin="round"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-8 pb-4 pointer-events-none">
                  <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-rosadoPastel-100 bg-white/15 px-3 py-0.5 rounded-full mb-1">
                    {phaseBadge}
                  </span>
                  <div className="font-display font-black text-4xl sm:text-5xl tracking-tight text-white drop-shadow-md font-mono leading-none">
                    {formatSecondsMMSS(remainingSeconds)}
                  </div>
                  <span className="text-[11px] sm:text-xs font-semibold text-pink-100 mt-1.5">{subText}</span>
                </div>
              </div>

              <p className="mt-2 text-xs sm:text-sm font-bold text-purpura-900 bg-white/85 px-4 py-2 rounded-2xl border border-rosadoPastel-200 shadow-sm">
                {guideText}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-2.5 pt-2">
              <button
                type="button"
                disabled={isRunning || remainingSeconds === 0}
                onClick={handleStart}
                className="py-2.5 px-3 rounded-full bg-turquesa-600 hover:bg-turquesa-700 disabled:opacity-45 disabled:pointer-events-none text-white font-display font-bold text-xs sm:text-sm shadow-sm transition-all flex items-center justify-center gap-1.5"
              >
                <Play className="w-4 h-4" /> Iniciar
              </button>
              <button
                type="button"
                disabled={!isRunning || remainingSeconds === 0}
                onClick={handlePause}
                className="py-2.5 px-3 rounded-full bg-coral-500 hover:bg-coral-600 disabled:opacity-45 disabled:pointer-events-none text-white font-display font-bold text-xs sm:text-sm shadow-sm transition-all flex items-center justify-center gap-1.5"
              >
                <Pause className="w-4 h-4" /> Pausar
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="py-2.5 px-3 rounded-full bg-white hover:bg-rosadoPastel-100 text-purpura-900 border border-rosadoPastel-300 font-display font-bold text-xs sm:text-sm shadow-sm transition-all flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" /> Reiniciar
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-3 w-full py-3 rounded-full btn-morado-pill text-white font-display font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-turquesa-300" /> Cerrar y volver a VinCora
            </button>
          </div>
        </div>
      )}
    </>
  );
}

