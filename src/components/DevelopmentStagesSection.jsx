import { Compass, Sprout, Sun, Users } from 'lucide-react';

export default function DevelopmentStagesSection() {
  return (
    <section id="desarrollo-integral" className="scroll-mt-32 py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-white text-turquesa-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
            <Sprout className="w-3.5 h-3.5" /> Crecimiento Integral
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-purpura-950 mb-4">
            Pilares del Desarrollo Saludable y Vínculos de Corazón
          </h2>
          <p className="text-slate-700 text-base sm:text-lg">
            Acompañar el bienestar físico, emocional y social en cada etapa fortalece la autoestima, el aprendizaje y los
            proyectos de vida en nuestra comunidad loretana.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          <div className="glass-card p-7 flex flex-col justify-between border-2 border-turquesa-200/80">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-turquesa-100 text-turquesa-700 flex items-center justify-center mb-5 shadow-sm">
                <Sun className="w-6 h-6 text-turquesa-600" />
              </div>
              <h3 className="font-display text-xl font-bold text-purpura-950 mb-2">Niñez: Juego, Apego y Curiosidad</h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                El juego libre al aire libre, el descanso adecuado, la lectura compartida y rutinas predecibles brindan
                seguridad emocional y estimulan el desarrollo cerebral saludable.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-turquesa-200/60">
              <p className="text-xs font-semibold text-turquesa-700">
                Reto semanal: Dedicar 30 minutos a jugar o leer juntos sin pantallas.
              </p>
            </div>
          </div>

          <div className="glass-card p-7 flex flex-col justify-between border-2 border-celeste-200/80">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-celeste-100 text-celeste-700 flex items-center justify-center mb-5 shadow-sm">
                <Compass className="w-6 h-6 text-celeste-600" />
              </div>
              <h3 className="font-display text-xl font-bold text-purpura-950 mb-2">
                Adolescencia: Autonomía y Proyecto de Vida
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Las y los jóvenes necesitan espacios para opinar, tomar decisiones progresivas, practicar deporte o arte
                y sentirse respaldados en sus metas educativas y vocacionales.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-celeste-200/60">
              <p className="text-xs font-semibold text-celeste-700">
                Reto semanal: Conversar sobre sus sueños y metas sin juzgar.
              </p>
            </div>
          </div>

          <div className="glass-card p-7 flex flex-col justify-between border-2 border-rosadoPastel-200/80">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-rosadoPastel-100 text-purpura-700 flex items-center justify-center mb-5 shadow-sm">
                <Users className="w-6 h-6 text-coral-500" />
              </div>
              <h3 className="font-display text-xl font-bold text-purpura-950 mb-2">
                Parejas, Adultos y Comunidad: Autocuidado
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Cultivar el respeto mutuo en pareja y mantener lazos con vecinos, escuelas y redes comunitarias en Iquitos
                reduce el estrés y enriquece la vida compartida.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-rosadoPastel-200/60">
              <p className="text-xs font-semibold text-purpura-700">
                Reto semanal: Compartir una actividad recreativa o caminata en armonía.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

