import { useState } from 'react';
import {
  Baby,
  Brain,
  Check,
  Copy,
  HeartPulse,
  Info,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  Sparkles,
} from 'lucide-react';
import { DIRECTORY_FILTERS } from '../data/vincoraData';

export default function DirectorySection({ copiedKey, onCopyNumber, onOpenServiceModal }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const isVisible = (categories) => activeCategory === 'all' || categories.includes(activeCategory);

  return (
    <section id="directorio-bienestar" className="scroll-mt-32 py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-white text-celeste-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-coral-500" /> Directorio Local • Iquitos - Loreto, Perú
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-purpura-950 mb-4">
            Centros de Orientación y Apoyo Comunitario
          </h2>
          <p className="text-slate-700 text-base sm:text-lg">
            Servicios gratuitos de acompañamiento psicológico, crianza, salud adolescente y fortalecimiento de vínculos
            disponibles en <strong>Iquitos, Maynas y toda la región Loreto</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {DIRECTORY_FILTERS.map((filter) => (
            <button
              key={filter.key}
              type="button"
              onClick={() => setActiveCategory(filter.key)}
              className={
                activeCategory === filter.key
                  ? 'px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold btn-morado-pill text-white transition-all'
                  : 'px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-white/75 text-slate-700 border border-white hover:bg-white transition-all'
              }
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Línea 113 */}
          {isVisible(['salud', 'familia', 'digital']) && (
            <div className="glass-card p-7 hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-turquesa-100 text-turquesa-700 text-xs font-bold">
                    Salud Integral • 24/7
                  </span>
                  <HeartPulse className="w-5 h-5 text-turquesa-600" />
                </div>
                <h3 className="font-display text-xl font-bold text-purpura-950 mb-1">
                  Línea 113 (Opción 5) - Apoyo Emocional
                </h3>
                <p className="text-xs font-semibold text-turquesa-700 mb-3">MINSA / GERESA Loreto</p>
                <p className="text-sm text-slate-700 mb-5">
                  Consejería psicológica gratuita las 24 horas sobre manejo del estrés, crianza, salud adolescente y
                  derivación a centros de salud en Iquitos.
                </p>
              </div>
              <div className="space-y-2.5">
                <div className="p-3.5 rounded-2xl bg-turquesa-50/90 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-turquesa-700 block">Marca gratis</span>
                    <span className="font-display font-extrabold text-xl text-slate-900">113 (Op. 5)</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onCopyNumber('113', 'Línea 113 (Opción 5)', 'card-113')}
                      className="px-3 py-2 rounded-xl bg-white border border-turquesa-200 text-turquesa-700 hover:bg-turquesa-100 text-xs font-bold transition-colors flex items-center gap-1"
                    >
                      {copiedKey === 'card-113' ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> <span>Copiar</span>
                        </>
                      )}
                    </button>
                    <a
                      href="tel:113"
                      onClick={() => onOpenServiceModal('linea113')}
                      className="px-3.5 py-2 rounded-xl bg-turquesa-600 hover:bg-turquesa-700 text-white text-xs font-bold transition-colors flex items-center gap-1"
                    >
                      <Phone className="w-3.5 h-3.5" /> Llamar
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenServiceModal('linea113')}
                  className="w-full py-2 px-3 rounded-xl bg-white/80 hover:bg-turquesa-50 border border-turquesa-200/80 text-turquesa-800 text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                >
                  <Info className="w-3.5 h-3.5" /> Ver detalles y canales en Iquitos
                </button>
              </div>
            </div>
          )}

          {/* Card 2: DEMUNA */}
          {isVisible(['ninez', 'familia']) && (
            <div className="glass-card p-7 hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-coral-100 text-coral-700 text-xs font-bold">
                    Niñez y Vínculos • Iquitos
                  </span>
                  <Baby className="w-5 h-5 text-coral-600" />
                </div>
                <h3 className="font-display text-xl font-bold text-purpura-950 mb-1">
                  DEMUNA Provincial de Maynas - Iquitos
                </h3>
                <p className="text-xs font-semibold text-coral-700 mb-3">Municipalidad Provincial de Maynas, Loreto</p>
                <p className="text-sm text-slate-700 mb-5">
                  Promoción del buen trato, talleres de crianza positiva, conciliación familiar sobre tenencia o alimentos
                  y defensa de derechos de niñas, niños y adolescentes.
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-coral-50/90 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-coral-700 block">Atención Presencial</span>
                  <span className="font-display font-extrabold text-sm text-slate-900">Iquitos Centro / Maynas</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenServiceModal('demuna')}
                  className="px-3.5 py-2 rounded-xl bg-coral-500 hover:bg-coral-600 text-white text-xs font-bold transition-colors"
                >
                  Ver servicios
                </button>
              </div>
            </div>
          )}

          {/* Card 3: CSMC */}
          {isVisible(['salud', 'ninez', 'familia']) && (
            <div className="glass-card p-7 hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-celeste-100 text-celeste-700 text-xs font-bold">
                    Atención Especializada
                  </span>
                  <Brain className="w-5 h-5 text-celeste-600" />
                </div>
                <h3 className="font-display text-xl font-bold text-purpura-950 mb-1">
                  Centros de Salud Mental Comunitarios
                </h3>
                <p className="text-xs font-semibold text-celeste-700 mb-3">
                  Iquitos, Punchana, Belén y San Juan Bautista
                </p>
                <p className="text-sm text-slate-700 mb-5">
                  Equipos interdisciplinarios (psicología, terapia de lenguaje, psiquiatría y trabajo social) para
                  acompañar el desarrollo infantil, juvenil y familiar en Loreto.
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-celeste-50/90 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-celeste-700 block">Red de Salud Loreto</span>
                  <span className="font-display font-extrabold text-sm text-slate-900">Atención con SIS o gratuita</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenServiceModal('csmc')}
                  className="px-3.5 py-2 rounded-xl bg-celeste-600 hover:bg-celeste-700 text-white text-xs font-bold transition-colors"
                >
                  Cómo acudir
                </button>
              </div>
            </div>
          )}

          {/* Card 4: Adolescentes */}
          {isVisible(['salud', 'ninez']) && (
            <div className="glass-card p-7 hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-turquesa-100 text-turquesa-700 text-xs font-bold">
                    Juventud Saludable
                  </span>
                  <Sparkles className="w-5 h-5 text-turquesa-600" />
                </div>
                <h3 className="font-display text-xl font-bold text-purpura-950 mb-1">
                  Consultorios Diferenciados para Adolescentes
                </h3>
                <p className="text-xs font-semibold text-turquesa-700 mb-3">
                  Establecimientos de Salud de Iquitos - Loreto
                </p>
                <p className="text-sm text-slate-700 mb-5">
                  Espacios amigables y confidenciales para adolescentes de 12 a 17 años con orientación en salud
                  integral, nutrición, autoestima y proyecto de vida.
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-turquesa-50/90 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-turquesa-700 block">Atención Juvenil</span>
                  <span className="font-display font-extrabold text-sm text-slate-900">Iquitos y distritos</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenServiceModal('adolescentes')}
                  className="px-3.5 py-2 rounded-xl bg-turquesa-600 hover:bg-turquesa-700 text-white text-xs font-bold transition-colors"
                >
                  Más info
                </button>
              </div>
            </div>
          )}

          {/* Card 5: Línea 100 */}
          {isVisible(['familia', 'digital']) && (
            <div className="glass-card p-7 hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-rosadoPastel-100 text-purpura-800 text-xs font-bold">
                    Consejería 24/7 • Gratis
                  </span>
                  <PhoneCall className="w-5 h-5 text-purpura-600" />
                </div>
                <h3 className="font-display text-xl font-bold text-purpura-950 mb-1">
                  Línea 100 - Orientación y Convivencia
                </h3>
                <p className="text-xs font-semibold text-purpura-700 mb-3">
                  Cobertura en Iquitos y toda la región Loreto
                </p>
                <p className="text-sm text-slate-700 mb-5">
                  Atención telefónica gratuita y confidencial con psicólogos y orientadores sociales para resolver dudas
                  sobre convivencia familiar, crianza y buen trato.
                </p>
              </div>
              <div className="space-y-2.5">
                <div className="p-3.5 rounded-2xl bg-rosadoPastel-50/90 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-purpura-700 block">Marca gratis</span>
                    <span className="font-display font-extrabold text-xl text-slate-900">100</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onCopyNumber('100', 'Línea 100', 'card-100')}
                      className="px-3 py-2 rounded-xl bg-white border border-rosadoPastel-200 text-purpura-700 hover:bg-rosadoPastel-100 text-xs font-bold transition-colors flex items-center gap-1"
                    >
                      {copiedKey === 'card-100' ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> <span>Copiar</span>
                        </>
                      )}
                    </button>
                    <a
                      href="tel:100"
                      onClick={() => onOpenServiceModal('linea100')}
                      className="px-3.5 py-2 rounded-xl btn-morado-pill text-white text-xs font-bold transition-colors flex items-center gap-1"
                    >
                      <Phone className="w-3.5 h-3.5" /> Llamar
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenServiceModal('linea100')}
                  className="w-full py-2 px-3 rounded-xl bg-white/80 hover:bg-rosadoPastel-50 border border-rosadoPastel-200 text-purpura-800 text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                >
                  <Info className="w-3.5 h-3.5" /> Ver detalles y derivación en Iquitos
                </button>
              </div>
            </div>
          )}

          {/* Card 6: Chat 100 */}
          {isVisible(['familia', 'digital', 'ninez']) && (
            <div className="glass-card p-7 hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-celeste-100 text-celeste-700 text-xs font-bold">
                    Chat en Línea
                  </span>
                  <MessageCircle className="w-5 h-5 text-celeste-600" />
                </div>
                <h3 className="font-display text-xl font-bold text-purpura-950 mb-1">
                  Chat 100 - Consejería Digital
                </h3>
                <p className="text-xs font-semibold text-celeste-700 mb-3">
                  Para jóvenes, parejas, madres y padres en Loreto
                </p>
                <p className="text-sm text-slate-700 mb-5">
                  Canal escrito confidencial atendido por especialistas para conversar sobre emociones, vínculos
                  saludables y orientación familiar desde cualquier dispositivo.
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-celeste-50/90 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-celeste-700 block">Plataforma Web</span>
                  <span className="font-display font-extrabold text-sm text-slate-900">chat100.warminan.gob.pe</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenServiceModal('chat100')}
                  className="px-3.5 py-2 rounded-xl bg-celeste-600 hover:bg-celeste-700 text-white text-xs font-bold transition-colors"
                >
                  Cómo usar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

