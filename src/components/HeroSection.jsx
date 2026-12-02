import { ArrowRight, Gauge, Heart, HeartHandshake, MapPin, Scale, Sparkles, Sprout } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="inicio" className="scroll-mt-32 pt-36 sm:pt-40 pb-16 lg:pt-44 lg:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="glass-hero-shell p-6 sm:p-10 lg:p-14">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* COLUMNA IZQUIERDA */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 px-4 py-2 rounded-full bg-white/75 backdrop-blur-md border border-purpura-200/80 text-purpura-900 text-xs sm:text-sm font-bold tracking-wide shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-coral-500 animate-pulse" />
                VinCora • Vínculos de Corazón y Hogares Saludables en Iquitos
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-purpura-900 leading-[1.12] tracking-tight">
                Cultivemos{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purpura-700 via-coral-500 to-turquesa-600">
                  Vínculos de Corazón
                </span>{' '}
                y Desarrollo Saludable
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Desde la Amazonía peruana, <strong>VinCora</strong> acompaña a familias, parejas, jóvenes, niñas, niños
                y docentes con herramientas interactivas para fortalecer la crianza con afecto, el diálogo empático, el
                equilibrio del hogar y la salud emocional en cada etapa de la vida.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/65 border border-white/80 text-xs font-semibold text-purpura-900 shadow-sm">
                  <span className="w-6 h-6 rounded-full bg-turquesa-100 text-turquesa-700 flex items-center justify-center">
                    <Heart className="w-3.5 h-3.5 text-coral-500 fill-coral-500" />
                  </span>
                  Vínculos de Corazón • VinCora
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/65 border border-white/80 text-xs font-semibold text-purpura-900 shadow-sm">
                  <span className="w-6 h-6 rounded-full bg-celeste-100 text-celeste-700 flex items-center justify-center">
                    <MapPin className="w-3.5 h-3.5 text-celeste-600" />
                  </span>
                  Comunidad Iquitos - Loreto
                </div>
              </div>
            </div>

            {/* COLUMNA DERECHA */}
            <div className="lg:col-span-6 space-y-5">
              <div className="relative clay-stage p-5 sm:p-7">
                <div className="absolute -top-3.5 right-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md border border-turquesa-200 flex items-center gap-2 z-10">
                  <span className="w-6 h-6 rounded-full bg-turquesa-100 flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 text-turquesa-600" />
                  </span>
                  <span className="text-[11px] font-bold text-purpura-900">Bienestar &amp; Afecto 3D</span>
                </div>

                <svg
                  viewBox="0 0 580 350"
                  className="w-full h-auto rounded-[22px]"
                  role="img"
                  aria-label="Ilustración estilo 3D suave de familia unida con valores de vínculos de corazón, diálogo y desarrollo saludable en VinCora"
                >
                  <defs>
                    <filter id="clayShadow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#581C87" floodOpacity="0.14" />
                    </filter>
                    <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
                      <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#F472B6" floodOpacity="0.35" />
                    </filter>
                    <radialGradient id="clayBg" cx="35%" cy="25%" r="85%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                      <stop offset="55%" stopColor="#FDF4FF" stopOpacity="0.88" />
                      <stop offset="100%" stopColor="#E6FFFA" stopOpacity="0.9" />
                    </radialGradient>
                    <radialGradient id="claySkin" cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#FFE0C2" />
                      <stop offset="65%" stopColor="#FDBA8C" />
                      <stop offset="100%" stopColor="#F59E72" />
                    </radialGradient>
                    <radialGradient id="clayLavender" cx="32%" cy="28%" r="72%">
                      <stop offset="0%" stopColor="#E9D5FF" />
                      <stop offset="60%" stopColor="#C084FC" />
                      <stop offset="100%" stopColor="#9333EA" />
                    </radialGradient>
                    <radialGradient id="clayMint" cx="32%" cy="28%" r="72%">
                      <stop offset="0%" stopColor="#CCFBF1" />
                      <stop offset="60%" stopColor="#5EEAD4" />
                      <stop offset="100%" stopColor="#14B8A6" />
                    </radialGradient>
                    <radialGradient id="clayPeach" cx="32%" cy="28%" r="72%">
                      <stop offset="0%" stopColor="#FFE4E6" />
                      <stop offset="60%" stopColor="#FDA4AF" />
                      <stop offset="100%" stopColor="#FF6F61" />
                    </radialGradient>
                    <radialGradient id="claySky" cx="32%" cy="28%" r="72%">
                      <stop offset="0%" stopColor="#E0F2FE" />
                      <stop offset="60%" stopColor="#7DD3FC" />
                      <stop offset="100%" stopColor="#0EA5E9" />
                    </radialGradient>
                    <radialGradient id="clayHeart" cx="35%" cy="25%" r="75%">
                      <stop offset="0%" stopColor="#FFD1DC" />
                      <stop offset="45%" stopColor="#FF6B9D" />
                      <stop offset="100%" stopColor="#C026D3" />
                    </radialGradient>
                    <linearGradient id="clayTable" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="100%" stopColor="#E9D5FF" />
                    </linearGradient>
                  </defs>

                  <rect width="580" height="350" rx="24" fill="url(#clayBg)" />

                  <circle cx="88" cy="78" r="46" fill="url(#clayPeach)" opacity="0.28" />
                  <circle cx="496" cy="84" r="38" fill="url(#clayMint)" opacity="0.35" />
                  <circle cx="484" cy="286" r="54" fill="url(#clayLavender)" opacity="0.22" />
                  <circle cx="110" cy="278" r="32" fill="url(#claySky)" opacity="0.25" />

                  <g filter="url(#clayShadow)">
                    <rect x="206" y="28" width="168" height="106" rx="24" fill="#F0FDFA" stroke="#FFFFFF" strokeWidth="5" />
                    <path d="M210 112 Q252 92 290 110 T370 108 L370 130 L210 130 Z" fill="url(#clayMint)" opacity="0.55" />
                    <circle cx="334" cy="60" r="15" fill="url(#clayPeach)" />
                    <ellipse cx="255" cy="58" rx="22" ry="10" fill="#FFFFFF" opacity="0.85" />
                  </g>

                  <g filter="url(#clayShadow)">
                    <rect x="115" y="248" width="350" height="26" rx="13" fill="url(#clayTable)" stroke="#FFFFFF" strokeWidth="3" />
                    <rect x="155" y="274" width="18" height="58" rx="9" fill="#C084FC" />
                    <rect x="407" y="274" width="18" height="58" rx="9" fill="#C084FC" />
                  </g>

                  <g filter="url(#clayShadow)">
                    <path d="M126 248 C126 190, 212 190, 212 248 Z" fill="url(#claySky)" />
                    <rect x="148" y="206" width="42" height="42" rx="14" fill="url(#clayPeach)" opacity="0.9" />
                    <circle cx="169" cy="150" r="30" fill="url(#claySkin)" />
                    <path d="M139 146 C139 112, 199 112, 199 146 C188 136, 150 136, 139 146 Z" fill="#6B21A8" />
                    <ellipse cx="158" cy="140" rx="7" ry="4" fill="#FFFFFF" opacity="0.45" />
                  </g>

                  <g filter="url(#clayShadow)">
                    <path d="M254 248 C254 202, 326 202, 326 248 Z" fill="url(#clayMint)" />
                    <rect x="268" y="220" width="44" height="28" rx="10" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="2.5" />
                    <circle cx="290" cy="172" r="25" fill="url(#claySkin)" />
                    <circle cx="269" cy="158" r="11" fill="#7E22CE" />
                    <circle cx="311" cy="158" r="11" fill="#7E22CE" />
                    <ellipse cx="282" cy="162" rx="6" ry="3.5" fill="#FFFFFF" opacity="0.45" />
                  </g>

                  <g filter="url(#clayShadow)">
                    <path d="M368 248 C368 190, 454 190, 454 248 Z" fill="url(#clayPeach)" />
                    <circle cx="411" cy="148" r="30" fill="url(#claySkin)" />
                    <path d="M380 148 C380 108, 442 108, 442 152 C442 164, 430 166, 428 152 Z" fill="#3B0764" />
                    <ellipse cx="400" cy="138" rx="7" ry="4" fill="#FFFFFF" opacity="0.45" />
                    <rect x="344" y="222" width="34" height="24" rx="8" fill="url(#claySky)" stroke="#FFFFFF" strokeWidth="2" />
                  </g>

                  <g filter="url(#softGlow)">
                    <circle cx="290" cy="116" r="24" fill="#FFFFFF" fillOpacity="0.92" />
                    <path
                      d="M290 128 C282 121, 278 114, 282 109 C285.5 105.5, 290 109, 290 111.5 C290 109, 294.5 105.5, 298 109 C302 114, 298 121, 290 128 Z"
                      fill="url(#clayHeart)"
                    />
                    <ellipse cx="285" cy="111" rx="2.5" ry="1.5" fill="#FFFFFF" opacity="0.7" />
                  </g>

                  <circle cx="215" cy="122" r="7" fill="url(#clayLavender)" opacity="0.8" />
                  <circle cx="366" cy="120" r="8" fill="url(#clayMint)" opacity="0.85" />
                </svg>
              </div>

              <a
                href="#inscripciones-vincora"
                className="w-full py-4 px-6 rounded-[24px] btn-morado-pill text-white font-display font-bold text-base sm:text-lg transition-all hover:scale-[1.015] active:scale-[0.99] flex items-center justify-center gap-2.5"
              >
                <span>Inscripciones a VinCora</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <a href="#corresponsabilidad" className="glass-tile-btn p-4 flex items-center gap-3.5 text-left">
                  <div className="w-11 h-11 rounded-2xl bg-celeste-100/90 text-celeste-600 flex items-center justify-center shrink-0 shadow-sm">
                    <Scale className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm sm:text-base text-purpura-950 leading-tight">Simulador</p>
                    <p className="text-xs text-slate-600 mt-0.5">Equilibrio del hogar</p>
                  </div>
                </a>

                <a href="#desarrollo-integral" className="glass-tile-btn p-4 flex items-center gap-3.5 text-left">
                  <div className="w-11 h-11 rounded-2xl bg-turquesa-100/90 text-turquesa-600 flex items-center justify-center shrink-0 shadow-sm">
                    <Sprout className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm sm:text-base text-purpura-950 leading-tight">Etapas</p>
                    <p className="text-xs text-slate-600 mt-0.5">Niñez y juventud</p>
                  </div>
                </a>

                <a href="#directorio-bienestar" className="glass-tile-btn p-4 flex items-center gap-3.5 text-left">
                  <div className="w-11 h-11 rounded-2xl bg-rosadoPastel-100/90 text-coral-500 flex items-center justify-center shrink-0 shadow-sm">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm sm:text-base text-purpura-950 leading-tight">Red de Apoyo</p>
                    <p className="text-xs text-slate-600 mt-0.5">Servicios en Iquitos</p>
                  </div>
                </a>

                <a href="#termometro-armonia" className="glass-tile-btn p-4 flex items-center gap-3.5 text-left">
                  <div className="w-11 h-11 rounded-2xl bg-purpura-100/90 text-purpura-700 flex items-center justify-center shrink-0 shadow-sm">
                    <Gauge className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm sm:text-base text-purpura-950 leading-tight">
                      Termómetro de Armonía
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">Clima emocional en casa</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

