import { useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, Heart, HeartHandshake, Lock, Mail, MapPin, Phone, ShieldCheck, UserPlus } from 'lucide-react';
import {
  ALLOWED_PARTICIPANT_TYPES,
  fetchServerRegistrationCount,
  loadSavedRegistrations,
  sanitizePlainText,
  saveRegistrationsSafely,
  submitRegistrationToServer,
} from '../utils/storage';

export default function RegistrationSection({ onShowToast }) {
  const [nombres, setNombres] = useState('');
  const [email, setEmail] = useState('');
  const [ciudad, setCiudad] = useState('Iquitos');
  const [tipoParticipante, setTipoParticipante] = useState('');
  const [privacidad, setPrivacidad] = useState(false);
  const [errors, setErrors] = useState({});
  const [savedCount, setSavedCount] = useState(() => loadSavedRegistrations().length);
  const [confirmation, setConfirmation] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const nombresInputRef = useRef(null);
  const confirmationRef = useRef(null);

  useEffect(() => {
    let active = true;
    fetchServerRegistrationCount().then((serverTotal) => {
      if (active && typeof serverTotal === 'number') {
        setSavedCount((localCount) => Math.max(localCount, serverTotal));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const cleanNombres = sanitizePlainText(nombres);
    const cleanEmail = sanitizePlainText(email).toLowerCase();
    const cleanCiudad = sanitizePlainText(ciudad);
    const cleanTipo = ALLOWED_PARTICIPANT_TYPES.includes(tipoParticipante) ? tipoParticipante : '';

    const nextErrors = {};
    if (cleanNombres.length < 2) {
      nextErrors.nombres = 'Por favor ingresa tus nombres o el nombre de tu familia/pareja.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(cleanEmail)) {
      nextErrors.email = 'Ingresa un correo electrónico válido.';
    }
    if (cleanCiudad.length < 2) {
      nextErrors.ciudad = 'Indica tu ciudad.';
    }
    if (!cleanTipo) {
      nextErrors.tipo = 'Selecciona el tipo de participante.';
    }
    if (!privacidad) {
      nextErrors.privacidad = 'Debes aceptar la participación voluntaria y el aviso de privacidad.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      onShowToast('Revisa los campos obligatorios para completar tu inscripción a VinCora.');
      return;
    }

    setSubmitting(true);
    const refCode = `VC-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Date.now().toString().slice(-4)}`;
    const record = {
      codigo: refCode,
      nombres: cleanNombres,
      email: cleanEmail,
      ciudad: cleanCiudad,
      tipoParticipante: cleanTipo,
      consentimiento: true,
      fechaRegistro: new Date().toISOString(),
    };

    const existing = loadSavedRegistrations();
    existing.push(record);
    saveRegistrationsSafely(existing);

    const serverResult = await submitRegistrationToServer(record);
    if (serverResult && typeof serverResult.total === 'number') {
      setSavedCount(Math.max(existing.length, serverResult.total));
    } else {
      setSavedCount(existing.length);
    }

    setConfirmation({
      summary: `Gracias, ${cleanNombres}. Tu inscripción voluntaria como «${cleanTipo}» desde ${cleanCiudad} (${cleanEmail}) ha sido registrada de forma segura en VinCora • Vínculos de Corazón.`,
      code: `Código de registro: ${refCode}`,
    });
    setSubmitting(false);
    onShowToast('¡Inscripción a VinCora confirmada y guardada de forma segura!');

    setTimeout(() => {
      confirmationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  };

  const handleReset = () => {
    setNombres('');
    setEmail('');
    setCiudad('Iquitos');
    setTipoParticipante('');
    setPrivacidad(false);
    setErrors({});
    setConfirmation(null);
    nombresInputRef.current?.focus();
  };

  return (
    <section id="inscripciones-vincora" className="scroll-mt-32 py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md text-purpura-800 border border-white text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
            <UserPlus className="w-3.5 h-3.5 text-rosaCaliente-600" /> Participación Voluntaria • VinCora
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-purpura-950 mb-4">
            Inscripciones a VinCora
          </h2>
          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            Invitamos a <strong>familias y parejas</strong> a registrarse voluntariamente para participar en nuestros
            talleres, encuentros de diálogo, dinámicas de crianza y actividades comunitarias de{' '}
            <strong>Vínculos de Corazón</strong>.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Columna izquierda */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-surface p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-rosadoPastel-100 text-rosaCaliente-600 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-purpura-950">
                    ¿Qué vivirás al inscribirte?
                  </h3>
                  <p className="text-xs text-slate-600 font-medium">Espacios acogedores y participativos</p>
                </div>
              </div>

              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-turquesa-100 text-turquesa-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </span>
                  <span>
                    <strong>Encuentros para familias y parejas:</strong> Dinámicas prácticas para fortalecer la escucha,
                    el afecto y los acuerdos cotidianos.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-celeste-100 text-celeste-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </span>
                  <span>
                    <strong>Actividades adaptadas a cada etapa:</strong> Rutinas saludables, prevención del desgaste y
                    acompañamiento cercano.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-rosadoPastel-100 text-purpura-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </span>
                  <span>
                    <strong>Registro 100% voluntario:</strong> Tú decides en qué actividades participar y a tu propio
                    ritmo.
                  </span>
                </li>
              </ul>

              <div className="pt-4 border-t border-purpura-200/50 flex items-center justify-between text-xs text-slate-600">
                <span className="flex items-center gap-1.5 font-semibold text-purpura-900">
                  <ShieldCheck className="w-4 h-4 text-turquesa-600" /> Almacenamiento protegido
                </span>
                <span className="px-3 py-1 rounded-full bg-turquesa-100 text-turquesa-800 font-bold">
                  {savedCount === 1 ? '1 inscripción guardada' : `${savedCount} inscripciones guardadas`}
                </span>
              </div>
            </div>

            <div className="bg-purpura-950/92 backdrop-blur-xl text-rosadoPastel-100 rounded-[28px] p-6 sm:p-7 border border-white/20 shadow-xl space-y-3">
              <div className="flex items-center gap-2.5">
                <Lock className="w-5 h-5 text-turquesa-300 shrink-0" />
                <h4 className="font-display font-bold text-base sm:text-lg text-white">Aviso de Privacidad VinCora</h4>
              </div>
              <p className="text-xs sm:text-sm text-rosadoPastel-100/90 leading-relaxed">
                Tus datos (nombres, correo electrónico, ciudad y tipo de participante) se recopilan de manera{' '}
                <strong>voluntaria</strong> únicamente para organizar actividades educativas y comunitarias de{' '}
                <strong>VinCora • Vínculos de Corazón</strong>.
              </p>
              <p className="text-xs text-turquesa-200 leading-relaxed">
                No se comparten con terceros ni se utilizan con fines comerciales. Se almacenan de manera protegida con
                validación de integridad para cuidar tu privacidad.
              </p>
            </div>

            {/* Ubicación y Mapa Interactivo (Iquitos - Loreto) */}
            <div className="glass-surface p-5 sm:p-6 space-y-3">
              <div className="space-y-1.5">
                <p className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-purpura-950">
                  <MapPin className="w-4 h-4 text-coral-500 shrink-0" />
                  <span>Iquitos, Maynas • Loreto, Perú</span>
                </p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-purpura-800">
                  <a
                    href="tel:113"
                    className="inline-flex items-center gap-1.5 underline decoration-purpura-400 hover:text-purpura-950 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-turquesa-600 shrink-0" />
                    <span>Línea 113</span>
                  </a>
                  <span className="text-slate-400">•</span>
                  <a
                    href="mailto:contacto@vincora-iquitos.pe"
                    className="inline-flex items-center gap-1.5 underline decoration-purpura-400 hover:text-purpura-950 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-celeste-600 shrink-0" />
                    <span>contacto@vincora-iquitos.pe</span>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-white/85 shadow-inner bg-white/60">
                <iframe
                  title="Mapa de Iquitos, Maynas - Loreto, Perú"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-73.285%2C-3.770%2C-73.220%2C-3.726&layer=mapnik&marker=-3.7491%2C-73.2538"
                  className="w-full h-56 border-0 block"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Columna derecha: Formulario */}
          <div className="lg:col-span-7 glass-surface p-6 sm:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="pb-4 border-b border-purpura-200/40">
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-purpura-950">
                  Completa tu Registro Voluntario
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Todos los campos marcados con <span className="text-rosaCaliente-600 font-bold">*</span> son
                  necesarios para confirmar tu inscripción.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="reg-nombres" className="block text-xs sm:text-sm font-bold text-purpura-950 mb-1.5">
                    Nombres <span className="text-rosaCaliente-600">*</span>
                  </label>
                  <input
                    ref={nombresInputRef}
                    type="text"
                    id="reg-nombres"
                    name="nombres"
                    required
                    maxLength={100}
                    value={nombres}
                    onChange={(e) => setNombres(e.target.value)}
                    placeholder="Ej. Camila y Diego / Familia Ríos"
                    className={`w-full px-4 py-3 rounded-2xl bg-white/80 border-2 ${
                      errors.nombres ? 'border-coral-400' : 'border-rosadoPastel-200'
                    } text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-purpura-600 transition-all`}
                  />
                  {errors.nombres && <p className="text-xs font-semibold text-coral-600 mt-1">{errors.nombres}</p>}
                </div>

                <div>
                  <label htmlFor="reg-email" className="block text-xs sm:text-sm font-bold text-purpura-950 mb-1.5">
                    Correo electrónico <span className="text-rosaCaliente-600">*</span>
                  </label>
                  <input
                    type="email"
                    id="reg-email"
                    name="email"
                    required
                    maxLength={120}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ej. familia.vincora@correo.com"
                    className={`w-full px-4 py-3 rounded-2xl bg-white/80 border-2 ${
                      errors.email ? 'border-coral-400' : 'border-rosadoPastel-200'
                    } text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-purpura-600 transition-all`}
                  />
                  {errors.email && <p className="text-xs font-semibold text-coral-600 mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="reg-ciudad" className="block text-xs sm:text-sm font-bold text-purpura-950 mb-1.5">
                    Ciudad <span className="text-rosaCaliente-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="reg-ciudad"
                    name="ciudad"
                    required
                    maxLength={80}
                    value={ciudad}
                    onChange={(e) => setCiudad(e.target.value)}
                    placeholder="Ej. Iquitos, Punchana, San Juan, Lima..."
                    className={`w-full px-4 py-3 rounded-2xl bg-white/80 border-2 ${
                      errors.ciudad ? 'border-coral-400' : 'border-rosadoPastel-200'
                    } text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-turquesa-600 transition-all`}
                  />
                  {errors.ciudad && <p className="text-xs font-semibold text-coral-600 mt-1">{errors.ciudad}</p>}
                </div>

                <div>
                  <label htmlFor="reg-tipo" className="block text-xs sm:text-sm font-bold text-purpura-950 mb-1.5">
                    Tipo de participante <span className="text-rosaCaliente-600">*</span>
                  </label>
                  <select
                    id="reg-tipo"
                    name="tipoParticipante"
                    required
                    value={tipoParticipante}
                    onChange={(e) => setTipoParticipante(e.target.value)}
                    className={`w-full px-4 py-3 rounded-2xl bg-white/80 border-2 ${
                      errors.tipo ? 'border-coral-400' : 'border-rosadoPastel-200'
                    } text-sm font-semibold text-purpura-950 focus:outline-none focus:bg-white focus:border-purpura-600 transition-all`}
                  >
                    <option value="">Selecciona una opción...</option>
                    {ALLOWED_PARTICIPANT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.tipo && <p className="text-xs font-semibold text-coral-600 mt-1">{errors.tipo}</p>}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/65 border border-white">
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={privacidad}
                    onChange={(e) => setPrivacidad(e.target.checked)}
                    required
                    className="mt-1 w-4 h-4 rounded border-purpura-400 text-purpura-700 focus:ring-purpura-600 shrink-0"
                  />
                  <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Confirmo mi participación <strong>voluntaria</strong> y acepto el{' '}
                    <strong>Aviso de Privacidad de VinCora</strong> para el registro de mis datos en nuestras
                    actividades comunitarias. <span className="text-rosaCaliente-600 font-bold">*</span>
                  </span>
                </label>
                {errors.privacidad && (
                  <p className="text-xs font-semibold text-coral-600 mt-1.5 ml-7">{errors.privacidad}</p>
                )}
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 px-6 rounded-full btn-rosa-caliente text-white font-display font-black text-sm sm:text-base tracking-wider uppercase border-2 border-white/90 transition-all hover:scale-[1.015] active:scale-[0.99] flex items-center justify-center gap-2.5 disabled:opacity-70"
                >
                  <Heart className="w-5 h-5 fill-white text-white" />
                  {submitting ? 'GUARDANDO INSCRIPCIÓN...' : 'INSCRIBIRME A VINCORA'}
                </button>
              </div>
            </form>

            {confirmation && (
              <div
                ref={confirmationRef}
                className="mt-6 p-6 rounded-3xl bg-white/85 border-2 border-turquesa-400 shadow-md space-y-4"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-turquesa-600 text-white flex items-center justify-center shrink-0 shadow">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-turquesa-100 text-turquesa-800 text-[11px] font-extrabold uppercase tracking-wider">
                      Inscripción Guardada de Forma Segura
                    </span>
                    <h4 className="font-display text-xl sm:text-2xl font-extrabold text-purpura-950">
                      ¡Bienvenidos/as a VinCora!
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{confirmation.summary}</p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-turquesa-200/70 text-xs text-slate-600">
                  <span className="font-mono font-bold text-purpura-800">{confirmation.code}</span>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2 rounded-full bg-white hover:bg-rosadoPastel-100 text-purpura-900 border border-rosadoPastel-300 font-bold transition-colors"
                  >
                    Registrar otra familia o pareja
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

