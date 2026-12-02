import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Backpack,
  Download,
  FileCheck2,
  FolderDown,
  Gamepad2,
  RotateCcw,
  School,
  Sprout,
  Trophy,
} from 'lucide-react';
import { QUIZ_DATA } from '../data/vincoraData';

export default function ToolboxSection({ onPreviewResource, onDownloadResource }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [completed, setCompleted] = useState(false);

  const q = QUIZ_DATA[currentQuestion];
  const answered = selectedOption !== null;

  const handleSelectOption = (idx) => {
    if (answered) return;
    setSelectedOption(idx);
    if (idx === q.correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion + 1 < QUIZ_DATA.length) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedOption(null);
    setCompleted(false);
  };

  return (
    <section id="caja-herramientas" className="scroll-mt-32 py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-white text-purpura-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
            <Backpack className="w-3.5 h-3.5 text-coral-500" /> Caja de Herramientas VinCora
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-purpura-950 mb-4">
            Aprende Jugando y Recursos para Familias, Parejas y Docentes
          </h2>
          <p className="text-slate-700 text-base sm:text-lg">
            Pon a prueba tus conocimientos sobre vínculos de corazón y desarrollo saludable, y descarga guías prácticas
            para aplicar en hogares y escuelas de Iquitos - Loreto.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* RETO EDUCATIVO INTERACTIVO */}
          <div className="lg:col-span-6 glass-surface p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-purpura-200/50">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl btn-morado-pill text-white flex items-center justify-center shadow-sm">
                  <Gamepad2 className="w-6 h-6 text-coral-300" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-purpura-950">
                    Trivia VinCora: Vínculos y Crianza
                  </h3>
                  <p className="text-xs text-slate-600">5 preguntas rápidas con retroalimentación</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-white text-purpura-800 text-xs font-bold border border-rosadoPastel-200">
                {completed ? 'Listo' : `${currentQuestion + 1} / ${QUIZ_DATA.length}`}
              </span>
            </div>

            {!completed ? (
              <div className="space-y-4">
                <h4 className="font-display font-bold text-base sm:text-lg text-slate-900 leading-snug">
                  {q.question}
                </h4>

                <div className="space-y-2.5">
                  {q.options.map((opt, idx) => {
                    let cls =
                      'w-full text-left p-3.5 rounded-2xl bg-white/80 hover:bg-white border-2 border-white text-xs sm:text-sm font-medium text-slate-800 transition-all flex items-center gap-3 shadow-sm';
                    if (answered) {
                      if (idx === q.correct) {
                        cls =
                          'w-full text-left p-3.5 rounded-2xl bg-turquesa-50/90 border-2 border-turquesa-500 text-xs sm:text-sm font-bold text-turquesa-800 flex items-center gap-3';
                      } else if (idx === selectedOption) {
                        cls =
                          'w-full text-left p-3.5 rounded-2xl bg-coral-50/90 border-2 border-coral-400 text-xs sm:text-sm font-medium text-coral-900 flex items-center gap-3';
                      } else {
                        cls =
                          'w-full text-left p-3.5 rounded-2xl bg-white/40 border-2 border-white/60 text-xs sm:text-sm text-slate-400 flex items-center gap-3';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() => handleSelectOption(idx)}
                        className={cls}
                      >
                        <span className="w-7 h-7 rounded-xl bg-rosadoPastel-100 text-purpura-800 font-bold text-xs flex items-center justify-center shrink-0">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed border ${
                      selectedOption === q.correct
                        ? 'bg-turquesa-50/90 border-turquesa-200 text-turquesa-900'
                        : 'bg-coral-50/90 border-coral-200 text-coral-950'
                    }`}
                  >
                    {q.explanation}
                  </div>
                )}

                <div className="flex items-center justify-between pt-3">
                  <span className="text-xs font-bold text-purpura-700">Aciertos: {score}</span>
                  {answered && (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-5 py-2.5 rounded-full btn-morado-pill text-white text-xs sm:text-sm font-semibold transition-all flex items-center gap-2"
                    >
                      {currentQuestion < QUIZ_DATA.length - 1 ? (
                        <>
                          Siguiente <ArrowRight className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          Ver resultado <Award className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-turquesa-100 text-turquesa-700 flex items-center justify-center mx-auto">
                  <Trophy className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-display text-2xl font-extrabold text-purpura-950">¡Reto completado!</h4>
                  <p className="text-base font-bold text-purpura-700 mt-1">
                    Obtuviste {score} de {QUIZ_DATA.length} aciertos
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mt-2">
                    {score >= 4
                      ? '¡Excelente! Tienes herramientas muy sólidas para cultivar vínculos de corazón y desarrollo saludable.'
                      : '¡Buen trabajo! Te invitamos a explorar el Termómetro y el Muro de Mitos y Realidades para seguir sumando ideas.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="px-5 py-2.5 rounded-full btn-morado-pill text-white text-xs sm:text-sm font-semibold transition-all inline-flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" /> Volver a jugar
                </button>
              </div>
            )}
          </div>

          {/* CAJA DE HERRAMIENTAS DESCARGABLES */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2.5 mb-1">
              <FolderDown className="w-6 h-6 text-coral-500" />
              <h3 className="font-display text-2xl font-bold text-purpura-950">Guías Descargables VinCora</h3>
            </div>
            <p className="text-sm text-slate-700 mb-3">
              Descarga estos materiales listos para imprimir o compartir en reuniones familiares, encuentros de pareja y
              tutorías escolares en Iquitos - Loreto.
            </p>

            <div className="glass-card p-5 hover:border-coral-300 transition-all">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-rosadoPastel-100 text-coral-600 flex items-center justify-center shrink-0">
                  <Sprout className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <span className="text-[11px] font-bold uppercase text-coral-600">
                    Para Familias y Parejas • Crianza Positiva
                  </span>
                  <h4 className="font-display font-bold text-base text-slate-900">
                    Guía de Crianza Positiva y Rutinas Saludables
                  </h4>
                  <p className="text-xs text-slate-600 mt-1">
                    Actividades y hábitos diarios para fortalecer la autoestima, el descanso y la curiosidad en casa.
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onPreviewResource('crianza')}
                      className="px-3.5 py-2 rounded-full bg-white border border-beige-300 hover:bg-beige-100 text-slate-700 text-xs font-semibold transition-colors"
                    >
                      Vista previa
                    </button>
                    <button
                      type="button"
                      onClick={() => onDownloadResource('crianza')}
                      className="px-4 py-2 rounded-full bg-coral-500 hover:bg-coral-600 text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" /> Descargar guía
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-5 hover:border-turquesa-300 transition-all">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-turquesa-100 text-turquesa-700 flex items-center justify-center shrink-0">
                  <School className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <span className="text-[11px] font-bold uppercase text-turquesa-700">
                    Para Docentes • Tutoría Escolar
                  </span>
                  <h4 className="font-display font-bold text-base text-slate-900">
                    Taller de Aula: Habilidades Socioemocionales y Vínculos
                  </h4>
                  <p className="text-xs text-slate-600 mt-1">
                    Sesión educativa paso a paso (45 min) para fomentar empatía, escucha activa y metas personales.
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onPreviewResource('docentes')}
                      className="px-3.5 py-2 rounded-full bg-white border border-beige-300 hover:bg-beige-100 text-slate-700 text-xs font-semibold transition-colors"
                    >
                      Vista previa
                    </button>
                    <button
                      type="button"
                      onClick={() => onDownloadResource('docentes')}
                      className="px-4 py-2 rounded-full bg-turquesa-600 hover:bg-turquesa-700 text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" /> Descargar taller
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-5 hover:border-celeste-300 transition-all">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-celeste-100 text-celeste-700 flex items-center justify-center shrink-0">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <span className="text-[11px] font-bold uppercase text-celeste-700">Acuerdo del Hogar • VinCora</span>
                  <h4 className="font-display font-bold text-base text-slate-900">
                    Pacto de Vínculos de Corazón y Corresponsabilidad
                  </h4>
                  <p className="text-xs text-slate-600 mt-1">
                    Plantilla imprimible para organizar tareas compartidas, horas sin pantallas y tiempo recreativo.
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onPreviewResource('pacto')}
                      className="px-3.5 py-2 rounded-full bg-white border border-beige-300 hover:bg-beige-100 text-slate-700 text-xs font-semibold transition-colors"
                    >
                      Vista previa
                    </button>
                    <button
                      type="button"
                      onClick={() => onDownloadResource('pacto')}
                      className="px-4 py-2 rounded-full bg-celeste-600 hover:bg-celeste-700 text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" /> Descargar pacto
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

