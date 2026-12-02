import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle,
  ChevronRight,
  Download,
  HeartHandshake,
  MessagesSquare,
  RotateCcw,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { ASSERTIVE_TABS, HF_SCENARIOS } from '../data/vincoraData';

export default function HabitsAndCommunicationSection({ onDownloadResource }) {
  const [hfIndex, setHfIndex] = useState(0);
  const [hfCorrectCount, setHfCorrectCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [activeTab, setActiveTab] = useState('yo');

  const currentScenario = HF_SCENARIOS[hfIndex];
  const answered = selectedOption !== null;
  const currentTabData = ASSERTIVE_TABS.find((t) => t.key === activeTab) || ASSERTIVE_TABS[0];

  const handleSelectOption = (idx) => {
    if (answered) return;
    setSelectedOption(idx);
    if (currentScenario.options[idx].isCorrect) {
      setHfCorrectCount((prev) => prev + 1);
    }
  };

  const handleNextScenario = () => {
    if (hfIndex + 1 < HF_SCENARIOS.length) {
      setHfIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setHfIndex(0);
    setHfCorrectCount(0);
    setSelectedOption(null);
    setQuizCompleted(false);
  };

  return (
    <section id="habitos-familiares" className="scroll-mt-32 py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-white text-purpura-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
            <HeartHandshake className="w-3.5 h-3.5 text-coral-500" /> Convivencia y Crianza Positiva
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-purpura-950 mb-4">
            Hábitos de Vínculos de Corazón y Diálogo Asertivo
          </h2>
          <p className="text-slate-700 text-base sm:text-lg">
            El desarrollo emocional en el hogar florece cuando existe escucha activa, acuerdos claros y tiempo libre de
            pantallas.
          </p>
        </div>

        {/* BLOQUE A: TEST INTERACTIVO DE HÁBITOS */}
        <div className="glass-surface p-6 sm:p-10 mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-purpura-200/50">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-14 h-14 rounded-2xl btn-morado-pill text-white flex items-center justify-center shrink-0">
                <Sparkles className="w-7 h-7 text-turquesa-200" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-coral-600">
                  Autoevaluación Práctica • VinCora
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-purpura-950">
                  Test: ¿Qué tan saludables son nuestras rutinas en casa?
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Explora 6 situaciones cotidianas del hogar y recibe recomendaciones para fortalecer los vínculos de
                  corazón.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 self-start lg:self-center">
              <span className="px-4 py-2 rounded-full bg-white/85 border border-white font-display font-bold text-xs sm:text-sm text-purpura-900 shadow-sm">
                {quizCompleted ? 'Autoevaluación Completada' : `Escena ${hfIndex + 1} de ${HF_SCENARIOS.length}`}
              </span>
            </div>
          </div>

          <div className="w-full h-2.5 bg-white/70 rounded-full overflow-hidden mb-8 border border-white/80">
            <div
              className="h-full bg-gradient-to-r from-coral-500 via-purpura-600 to-turquesa-500 transition-all duration-500 rounded-full"
              style={{
                width: `${quizCompleted ? 100 : ((hfIndex + 1) / HF_SCENARIOS.length) * 100}%`,
              }}
            />
          </div>

          {!quizCompleted ? (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="glass-card p-6 sm:p-8">
                <span className="inline-block px-3.5 py-1 rounded-full bg-celeste-100 text-celeste-700 text-xs font-bold mb-3">
                  {currentScenario.category}
                </span>
                <h4 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                  {currentScenario.question}
                </h4>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                {currentScenario.options.map((opt, idx) => {
                  let btnClass =
                    'p-4 rounded-3xl bg-white/75 hover:bg-white border-2 border-white text-left text-xs sm:text-sm font-bold text-slate-800 transition-all flex items-center justify-between gap-2 shadow-sm';
                  if (answered) {
                    if (opt.isCorrect) {
                      btnClass =
                        'p-4 rounded-3xl bg-turquesa-50/90 border-2 border-turquesa-500 text-left text-xs sm:text-sm font-bold text-turquesa-800 flex items-center justify-between gap-2';
                    } else if (idx === selectedOption) {
                      btnClass =
                        'p-4 rounded-3xl bg-coral-50/90 border-2 border-coral-400 text-left text-xs sm:text-sm font-bold text-coral-900 flex items-center justify-between gap-2';
                    } else {
                      btnClass =
                        'p-4 rounded-3xl bg-white/40 border-2 border-white/60 text-left text-xs sm:text-sm text-slate-400 flex items-center justify-between gap-2';
                    }
                  }

                  return (
                    <button
                      key={opt.text}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSelectOption(idx)}
                      className={btnClass}
                    >
                      <span>{opt.text}</span>
                      <ChevronRight className="w-4 h-4 text-coral-500 shrink-0" />
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div
                  className={`p-5 rounded-3xl border-2 text-sm leading-relaxed ${
                    currentScenario.options[selectedOption].isCorrect
                      ? 'border-turquesa-300 bg-turquesa-50/90 text-turquesa-900'
                      : 'border-coral-300 bg-coral-50/90 text-coral-950'
                  }`}
                >
                  {currentScenario.feedback}
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-4 text-xs sm:text-sm font-semibold">
                  <span className="text-turquesa-700 flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" /> Hábitos fortalecidos: <strong>{hfCorrectCount}</strong>
                  </span>
                </div>
                {answered && (
                  <button
                    type="button"
                    onClick={handleNextScenario}
                    className="px-6 py-3 rounded-full btn-morado-pill text-white font-semibold text-sm transition-all flex items-center gap-2"
                  >
                    {hfIndex < HF_SCENARIOS.length - 1 ? (
                      <>
                        Siguiente escena <ArrowRight className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        Ver resumen de vínculos <Award className="w-4 h-4" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto text-center py-6 space-y-6">
              <div className="w-20 h-20 rounded-3xl bg-turquesa-100 text-turquesa-700 flex items-center justify-center mx-auto shadow-sm">
                <Award className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-turquesa-100 text-turquesa-800">
                  Diagnóstico de Vínculos de Corazón
                </span>
                <h4 className="font-display text-2xl sm:text-3xl font-extrabold text-purpura-950">
                  {hfCorrectCount >= 5
                    ? `¡Vínculos de corazón en armonía! (${hfCorrectCount}/${HF_SCENARIOS.length} prácticas saludables)`
                    : `Buen punto de partida (${hfCorrectCount}/${HF_SCENARIOS.length} prácticas saludables)`}
                </h4>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {hfCorrectCount >= 5
                    ? 'Reconoces con claridad las rutinas afectivas, los límites respetuosos y el acompañamiento que impulsan el desarrollo saludable.'
                    : 'Pequeños cambios cotidianos —como cenar sin pantallas o validar las emociones— transforman positivamente la convivencia.'}
                </p>
              </div>
              <div className="glass-card p-6 text-left space-y-2.5 text-sm text-slate-700">
                <p className="font-display font-bold text-purpura-900">3 hábitos clave VinCora para esta semana:</p>
                <p>
                  • <strong>Conexión diaria:</strong> Dediquen al menos 15 minutos sin teléfonos a conversar o jugar en
                  familia o pareja.
                </p>
                <p>
                  • <strong>Calma y claridad:</strong> Acompañen las emociones difíciles con paciencia antes de corregir.
                </p>
                <p>
                  • <strong>Equilibrio compartido:</strong> Distribuyan las tareas del hogar para que todos descansen y
                  crezcan.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRestartQuiz}
                  className="px-6 py-3 rounded-full btn-morado-pill text-white font-semibold text-sm flex items-center gap-2 transition-all"
                >
                  <RotateCcw className="w-4 h-4" /> Repetir Test
                </button>
                <a
                  href="#inscripciones-vincora"
                  className="px-6 py-3 rounded-full bg-coral-100 hover:bg-coral-200 text-coral-800 font-semibold text-sm flex items-center gap-2 transition-all"
                >
                  <UserPlus className="w-4 h-4" /> Ir a Inscripciones
                </a>
              </div>
            </div>
          )}
        </div>

        {/* BLOQUE B: GUÍAS DE COMUNICACIÓN AFECTIVA */}
        <div className="glass-surface p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-celeste-100/90 text-celeste-700 text-xs font-bold uppercase tracking-wider mb-2">
                <MessagesSquare className="w-3.5 h-3.5" /> Comunicación Asertiva y Vínculos de Corazón
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-purpura-950">
                Claves para conversar, escuchar y llegar a acuerdos en casa
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onDownloadResource('asertividad')}
              className="self-start md:self-center px-5 py-3 rounded-full bg-celeste-600 hover:bg-celeste-700 text-white text-xs sm:text-sm font-semibold shadow-md transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Descargar Guía de Diálogo
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-6" role="tablist">
            {ASSERTIVE_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={
                  activeTab === tab.key
                    ? 'px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold btn-morado-pill text-white transition-all'
                    : 'px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-white/75 text-purpura-900 hover:bg-white transition-all border border-white'
                }
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="glass-card p-6 sm:p-8">
            <div className="space-y-4">
              <h4 className="font-display text-xl font-extrabold text-purpura-950">{currentTabData.title}</h4>
              <p className="text-sm text-slate-700 leading-relaxed">{currentTabData.desc}</p>
              <div className="grid md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-coral-50/90 border border-coral-200 text-xs sm:text-sm text-coral-950 font-medium">
                  {currentTabData.bad}
                </div>
                <div className="p-4 rounded-2xl bg-turquesa-50/90 border border-turquesa-300 text-xs sm:text-sm text-turquesa-900 font-semibold">
                  {currentTabData.good}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/85 border border-rosadoPastel-200 text-xs font-bold text-purpura-800">
                💡 {currentTabData.formula}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

