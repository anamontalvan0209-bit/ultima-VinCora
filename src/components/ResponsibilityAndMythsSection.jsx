import { useState } from 'react';
import {
  ArrowRightCircle,
  CheckCircle,
  CheckCircle2,
  Clock,
  GraduationCap,
  HeartHandshake,
  HeartOff,
  RefreshCw,
  RotateCw,
  Scale,
  ShieldAlert,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { MYTH_CARDS } from '../data/vincoraData';

const MYTH_ICONS = {
  'heart-off': HeartOff,
  'shield-alert': ShieldAlert,
  clock: Clock,
  'graduation-cap': GraduationCap,
};

export default function ResponsibilityAndMythsSection({ onShowToast }) {
  const [nameP1, setNameP1] = useState('Integrante 1');
  const [nameP2, setNameP2] = useState('Integrante 2');
  const [clean1, setClean1] = useState(10);
  const [clean2, setClean2] = useState(4);
  const [cook1, setCook1] = useState(11);
  const [cook2, setCook2] = useState(5);
  const [care1, setCare1] = useState(10);
  const [care2, setCare2] = useState(6);
  const [flippedIds, setFlippedIds] = useState({});

  const label1 = nameP1.trim() || 'Integrante 1';
  const label2 = nameP2.trim() || 'Integrante 2';
  const total1 = clean1 + cook1 + care1;
  const total2 = clean2 + cook2 + care2;
  const sum = total1 + total2;
  const pct1 = sum === 0 ? 50 : Math.round((total1 / sum) * 100);
  const pct2 = sum === 0 ? 50 : 100 - pct1;
  const isBalanced = Math.abs(pct1 - pct2) <= 12;
  const overloaded = pct1 > pct2 ? label1 : label2;
  const diffHrs = Math.abs(total1 - total2);

  const handlePresetBalanced = () => {
    setClean1(7);
    setClean2(7);
    setCook1(8);
    setCook2(8);
    setCare1(8);
    setCare2(8);
    onShowToast('¡Escenario 50/50 aplicado! Observa cómo se equilibra el tiempo semanal.');
  };

  const toggleMythCard = (id) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="corresponsabilidad" className="scroll-mt-32 py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-white text-celeste-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
            <Scale className="w-3.5 h-3.5 text-celeste-600" /> Equilibrio y Vínculos de Corazón
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-purpura-950 mb-4">
            Simulador de Corresponsabilidad y Tiempo Compartido
          </h2>
          <p className="text-slate-700 text-base sm:text-lg">
            Un hogar saludable cuida el descanso y desarrollo de todos sus integrantes. Ajusta las horas semanales
            dedicadas al hogar y al cuidado para visualizar el equilibrio.
          </p>
        </div>

        <div className="glass-surface p-6 sm:p-10 mb-16">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4 glass-card p-5">
                <div>
                  <label htmlFor="name-p1" className="block text-xs font-bold text-purpura-800 uppercase mb-1">
                    Integrante 1 (ej. Madre / Pareja A)
                  </label>
                  <input
                    type="text"
                    id="name-p1"
                    value={nameP1}
                    onChange={(e) => setNameP1(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-white/80 border border-purpura-200 text-sm font-semibold text-purpura-900 focus:outline-none focus:border-purpura-600"
                  />
                </div>
                <div>
                  <label htmlFor="name-p2" className="block text-xs font-bold text-celeste-700 uppercase mb-1">
                    Integrante 2 (ej. Padre / Pareja B)
                  </label>
                  <input
                    type="text"
                    id="name-p2"
                    value={nameP2}
                    onChange={(e) => setNameP2(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-white/80 border border-celeste-200 text-sm font-semibold text-celeste-700 focus:outline-none focus:border-celeste-500"
                  />
                </div>
              </div>

              <div className="glass-card p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-sm sm:text-base text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-coral-500" /> Orden, limpieza y ambiente saludable
                  </span>
                  <span className="text-xs text-slate-500 font-medium">Horas / semana</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-purpura-700 mb-1">
                      <span>{label1}</span>
                      <span>{clean1} h</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="25"
                      value={clean1}
                      onChange={(e) => setClean1(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-celeste-700 mb-1">
                      <span>{label2}</span>
                      <span>{clean2} h</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="25"
                      value={clean2}
                      onChange={(e) => setClean2(Number(e.target.value))}
                      className="w-full slider-celeste"
                    />
                  </div>
                </div>
              </div>

              <div className="glass-card p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-sm sm:text-base text-slate-900 flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-turquesa-500" /> Alimentación nutritiva y compras del hogar
                  </span>
                  <span className="text-xs text-slate-500 font-medium">Horas / semana</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-purpura-700 mb-1">
                      <span>{label1}</span>
                      <span>{cook1} h</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="25"
                      value={cook1}
                      onChange={(e) => setCook1(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-celeste-700 mb-1">
                      <span>{label2}</span>
                      <span>{cook2} h</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="25"
                      value={cook2}
                      onChange={(e) => setCook2(Number(e.target.value))}
                      className="w-full slider-celeste"
                    />
                  </div>
                </div>
              </div>

              <div className="glass-card p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-sm sm:text-base text-slate-900 flex items-center gap-2">
                    <HeartHandshake className="w-4 h-4 text-rosadoPastel-500" /> Acompañamiento escolar, juego y cuidado
                  </span>
                  <span className="text-xs text-slate-500 font-medium">Horas / semana</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-purpura-700 mb-1">
                      <span>{label1}</span>
                      <span>{care1} h</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="25"
                      value={care1}
                      onChange={(e) => setCare1(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-celeste-700 mb-1">
                      <span>{label2}</span>
                      <span>{care2} h</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="25"
                      value={care2}
                      onChange={(e) => setCare2(Number(e.target.value))}
                      className="w-full slider-celeste"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handlePresetBalanced}
                  className="px-5 py-2.5 rounded-full bg-turquesa-100 hover:bg-turquesa-200 text-turquesa-800 text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <CheckCircle className="w-4 h-4" /> Simular equilibrio saludable (50/50)
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 glass-card p-6 sm:p-8 space-y-6">
              <div className="text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-coral-600">
                  Balance Semanal de Vínculos
                </span>
                <h3 className="font-display text-2xl font-extrabold text-purpura-950 mt-1">Distribución en el Hogar</h3>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs sm:text-sm font-extrabold">
                  <span className="text-purpura-700">
                    {label1}: {pct1}% ({total1}h)
                  </span>
                  <span className="text-celeste-700">
                    {pct2}% ({total2}h)
                  </span>
                </div>
                <div className="w-full h-6 rounded-full bg-white/80 overflow-hidden flex p-1 border border-white shadow-inner">
                  <div
                    className="h-full bg-gradient-to-r from-purpura-600 to-coral-500 rounded-l-full transition-all duration-300"
                    style={{ width: `${pct1}%` }}
                  />
                  <div
                    className="h-full bg-gradient-to-r from-celeste-500 to-turquesa-500 rounded-r-full transition-all duration-300"
                    style={{ width: `${pct2}%` }}
                  />
                </div>
              </div>

              <div
                className={`p-5 rounded-3xl border space-y-2 ${
                  isBalanced ? 'bg-turquesa-50/90 border-turquesa-300' : 'bg-coral-50/90 border-coral-300'
                }`}
              >
                <h4
                  className={`font-display font-bold text-base ${
                    isBalanced ? 'text-turquesa-900' : 'text-coral-900'
                  }`}
                >
                  {isBalanced
                    ? '¡Excelente equilibrio en vínculos de corazón!'
                    : `Oportunidad de equilibrar tiempos en ${overloaded}`}
                </h4>
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    isBalanced ? 'text-turquesa-800' : 'text-coral-800'
                  }`}
                >
                  {isBalanced
                    ? `${label1} (${pct1}%) y ${label2} (${pct2}%) comparten de manera justa las rutinas y el cuidado del hogar, favoreciendo el descanso y la armonía.`
                    : `${overloaded} dedica ${diffHrs} horas más por semana a las tareas del hogar. Redistribuir estas actividades brindará más descanso y tiempo de calidad para todos.`}
                </p>
              </div>

              <div className="space-y-2">
                <p className="font-display font-bold text-xs uppercase text-slate-500">
                  Sugerencias para la familia o pareja:
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <ArrowRightCircle className="w-4 h-4 text-purpura-600 shrink-0 mt-0.5" />
                    <span>Turnen responsabilidades semanales e involucren a hijas e hijos según su edad.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRightCircle className="w-4 h-4 text-turquesa-600 shrink-0 mt-0.5" />
                    <span>Reserven un bloque fijo de descanso y recreación cada fin de semana.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* MURO INTERACTIVO MITOS Y REALIDADES */}
        <div id="mitos-crianza" className="scroll-mt-32 pt-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-white text-purpura-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
              <RefreshCw className="w-3.5 h-3.5 text-coral-500" /> Muro Educativo VinCora
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-purpura-950 mb-3">
              Mitos y Realidades sobre Vínculos y Desarrollo Saludable
            </h3>
            <p className="text-slate-700 text-sm sm:text-base">
              <strong>Haz clic o toca cada tarjeta</strong> para voltearla y conocer lo que favorece el crecimiento
              emocional y cognitivo en familia o pareja.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MYTH_CARDS.map((card) => {
              const IconComp = MYTH_ICONS[card.icon] || HeartOff;
              const isFlipped = Boolean(flippedIds[card.id]);
              return (
                <div
                  key={card.id}
                  onClick={() => toggleMythCard(card.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleMythCard(card.id);
                    }
                  }}
                  className={`flip-card min-h-[340px] sm:h-80 cursor-pointer group ${isFlipped ? 'flipped' : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-label={card.ariaLabel}
                  aria-pressed={isFlipped}
                >
                  <div className="flip-card-inner">
                    <div
                      className={`flip-card-front bg-gradient-to-br ${card.frontGradient} backdrop-blur-md text-white p-7 flex flex-col justify-between shadow-xl border border-white/25`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-coral-400/30 text-coral-200 text-xs font-bold uppercase">
                          {card.mitoTag}
                        </span>
                        <RotateCw className={`w-5 h-5 ${card.frontRotateColor} group-hover:rotate-45 transition-transform`} />
                      </div>
                      <div className="my-auto text-center">
                        <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-4">
                          <IconComp className={`w-6 h-6 ${card.frontIconColor}`} />
                        </div>
                        <h4 className="font-display text-xl font-extrabold leading-snug">{card.myth}</h4>
                      </div>
                      <p className={`text-xs text-center ${card.frontHintColor} font-medium`}>
                        Toca para descubrir la realidad →
                      </p>
                    </div>
                    <div
                      className={`flip-card-back bg-white/85 backdrop-blur-md p-7 flex flex-col justify-between shadow-xl border-2 ${card.backBorder}`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`px-3 py-1 rounded-full ${card.backBadgeBg} text-white text-xs font-bold uppercase`}
                        >
                          Realidad
                        </span>
                        <CheckCircle2 className={`w-5 h-5 ${card.backIconColor}`} />
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed my-auto">
                        <strong>{card.realityBold}</strong>
                        {card.realityBody}
                      </p>
                      <span className={`text-[11px] font-bold ${card.backFooterColor}`}>{card.footer}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

