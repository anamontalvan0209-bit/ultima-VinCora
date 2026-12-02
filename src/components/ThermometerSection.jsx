import { useState } from 'react';
import { Compass, Gauge, Heart } from 'lucide-react';
import { TERMOMETRO_DATA } from '../data/vincoraData';

export default function ThermometerSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = TERMOMETRO_DATA[selectedIdx] || TERMOMETRO_DATA[0];

  const zone1Items = TERMOMETRO_DATA.map((item, idx) => ({ ...item, idx })).filter((item) => item.zone === 1);
  const zone2Items = TERMOMETRO_DATA.map((item, idx) => ({ ...item, idx })).filter((item) => item.zone === 2);
  const zone3Items = TERMOMETRO_DATA.map((item, idx) => ({ ...item, idx })).filter((item) => item.zone === 3);

  return (
    <section id="termometro-armonia" className="scroll-mt-32 py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-white text-turquesa-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
            <Gauge className="w-3.5 h-3.5" /> Termómetro de Vínculos de Corazón
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-purpura-950 mb-4">
            Termómetro de Convivencia y Armonía en el Hogar
          </h2>
          <p className="text-slate-700 text-base sm:text-lg">
            El clima emocional de una familia o pareja se construye todos los días.{' '}
            <strong>Haz clic en cualquier indicador</strong> para descubrir cómo influye en el desarrollo saludable y
            qué acción práctica puedes aplicar hoy.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            {/* NIVEL 1 */}
            <div className="glass-surface p-6 border-2 border-turquesa-200/80">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-2xl bg-turquesa-100 text-turquesa-800 font-display font-extrabold flex items-center justify-center">
                    1
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-lg text-turquesa-900">
                      Zona Turquesa: Hábitos que nutren el desarrollo
                    </h3>
                    <p className="text-xs text-turquesa-700">
                      Prácticas cotidianas que fortalecen la confianza, la autoestima y la unión
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-turquesa-100 text-turquesa-800 text-[11px] font-bold shrink-0">
                  Clima Saludable
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {zone1Items.map((item) => (
                  <button
                    key={item.idx}
                    type="button"
                    onClick={() => setSelectedIdx(item.idx)}
                    className={`p-3 rounded-2xl bg-white/75 hover:bg-turquesa-50 border border-turquesa-200 text-left text-xs sm:text-sm font-semibold text-turquesa-950 transition-all ${
                      selectedIdx === item.idx ? 'ring-2 ring-purpura-700 scale-[1.02]' : ''
                    }`}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </div>

            {/* NIVEL 2 */}
            <div className="glass-surface p-6 border-2 border-coral-200/80">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-2xl bg-coral-100 text-coral-800 font-display font-extrabold flex items-center justify-center">
                    2
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-lg text-coral-900">
                      Zona Coral: Señales de cansancio y desconexión
                    </h3>
                    <p className="text-xs text-coral-700">
                      Momentos de estrés cotidiano que piden una pausa y reajuste de rutinas
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-coral-100 text-coral-800 text-[11px] font-bold shrink-0">
                  Pausa y Ajuste
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {zone2Items.map((item) => (
                  <button
                    key={item.idx}
                    type="button"
                    onClick={() => setSelectedIdx(item.idx)}
                    className={`p-3 rounded-2xl bg-white/75 hover:bg-coral-50 border border-coral-200 text-left text-xs sm:text-sm font-semibold text-coral-950 transition-all ${
                      selectedIdx === item.idx ? 'ring-2 ring-purpura-700 scale-[1.02]' : ''
                    }`}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </div>

            {/* NIVEL 3 */}
            <div className="glass-surface p-6 border-2 border-purpura-300/80">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-2xl bg-purpura-100 text-purpura-800 font-display font-extrabold flex items-center justify-center">
                    3
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-lg text-purpura-900">
                      Zona Púrpura: Cuando conviene pedir orientación
                    </h3>
                    <p className="text-xs text-purpura-700">
                      Situaciones donde conversar con un psicólogo o tutor fortalece los vínculos
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-purpura-700 text-white text-[11px] font-bold shrink-0">
                  Red de Apoyo
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {zone3Items.map((item) => (
                  <button
                    key={item.idx}
                    type="button"
                    onClick={() => setSelectedIdx(item.idx)}
                    className={`p-3 rounded-2xl bg-white/75 hover:bg-purpura-50 border border-purpura-200 text-left text-xs sm:text-sm font-semibold text-purpura-950 transition-all ${
                      selectedIdx === item.idx ? 'ring-2 ring-purpura-700 scale-[1.02]' : ''
                    }`}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tarjeta Explicativa Dinámica */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="bg-gradient-to-br from-purpura-950/95 via-purpura-900/95 to-purpura-950/95 backdrop-blur-xl text-white rounded-[32px] p-7 sm:p-8 shadow-2xl border border-white/20 space-y-6">
              <div className="flex items-center justify-between">
                <span className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider ${current.color}`}>
                  {current.badge}
                </span>
                <Heart className="w-5 h-5 text-coral-400 fill-coral-400" />
              </div>

              <div>
                <h3 className="font-display text-2xl font-extrabold text-white mb-3">{current.title}</h3>
                <p className="text-sm sm:text-base text-rosadoPastel-100 leading-relaxed">{current.why}</p>
              </div>

              <div className="p-5 rounded-3xl bg-white/10 border border-white/15 space-y-2">
                <h4 className="font-display font-bold text-sm text-turquesa-300 flex items-center gap-2">
                  <Compass className="w-4 h-4 text-turquesa-400" /> Práctica sugerida para hoy
                </h4>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">{current.action}</p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href="#directorio-bienestar"
                  className="flex-1 py-3 px-4 rounded-full bg-coral-500 hover:bg-coral-600 text-white font-bold text-xs sm:text-sm text-center transition-colors"
                >
                  Orientación en Iquitos
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedIdx(6)}
                  className="py-3 px-4 rounded-full bg-white/15 hover:bg-white/25 text-white font-semibold text-xs sm:text-sm transition-colors"
                >
                  Ver señal de desgaste
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

