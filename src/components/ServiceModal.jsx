import { Check, Copy, ExternalLink, MapPin, Phone, X } from 'lucide-react';
import { SERVICES_MODAL_DATA } from '../data/vincoraData';

export default function ServiceModal({ serviceKey, copiedKey, onCopyNumber, onClose }) {
  if (!serviceKey) return null;
  const service = SERVICES_MODAL_DATA[serviceKey];
  if (!service) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-purpura-950/55 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <div className="glass-surface bg-white/95 max-w-xl w-full p-5 sm:p-7 shadow-2xl border-2 border-white flex flex-col max-h-[90vh]">
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-purpura-100">
          <div className="space-y-1.5">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${service.badgeClass}`}
            >
              <MapPin className="w-3.5 h-3.5" /> {service.badge}
            </span>
            <h3 id="service-modal-title" className="font-display font-extrabold text-lg sm:text-xl text-purpura-950 leading-snug">
              {service.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="p-2 rounded-full text-slate-400 hover:text-purpura-900 hover:bg-purpura-50 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-4 space-y-3.5 overflow-y-auto pr-1 text-sm text-slate-700 leading-relaxed">
          {serviceKey === 'linea113' && (
            <>
              <div className="p-4 rounded-2xl bg-turquesa-50/80 border border-turquesa-100 space-y-1">
                <p className="text-xs font-extrabold uppercase tracking-wide text-turquesa-800">¿Cómo funciona?</p>
                <p className="text-slate-700">
                  Marca gratis el <strong>113</strong> desde cualquier celular o teléfono fijo en Iquitos y elige la{' '}
                  <strong>Opción 5 (Salud Mental y Psicología)</strong>.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <p className="text-xs font-extrabold uppercase tracking-wide text-purpura-900">Horario</p>
                <p className="text-slate-700">{service.schedule}</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <p className="text-xs font-extrabold uppercase tracking-wide text-purpura-900">
                  Canales alternativos del MINSA
                </p>
                <p className="text-slate-700">
                  WhatsApp/Telegram al <strong>955 557 000</strong> o <strong>952 842 623</strong>, o correo a{' '}
                  <a
                    href={`mailto:${service.email}`}
                    className="font-semibold text-turquesa-700 underline hover:text-turquesa-900"
                  >
                    {service.email}
                  </a>
                  .
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {service.extraPhones.map((item) => {
                    const key = `modal-113-${item.number}`;
                    return (
                      <button
                        key={item.number}
                        type="button"
                        onClick={() => onCopyNumber(item.number, item.label, key)}
                        className="px-2.5 py-1.5 rounded-xl bg-white border border-turquesa-200 text-turquesa-700 hover:bg-turquesa-100 text-xs font-bold transition-colors flex items-center gap-1"
                      >
                        {copiedKey === key ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> <span>Copiar {item.display}</span>
                          </>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-purpura-50/70 border border-purpura-100 flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wide text-purpura-900">Enlace oficial</p>
                  <p className="text-slate-700 font-medium">{service.externalLink.subtitle}</p>
                </div>
                <a
                  href={service.externalLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-white border border-purpura-200 text-purpura-800 hover:bg-purpura-100 text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> {service.externalLink.label}
                </a>
              </div>
            </>
          )}

          {serviceKey === 'demuna' && (
            <>
              <div className="p-4 rounded-2xl bg-coral-50/80 border border-coral-100 space-y-1">
                <p className="text-xs font-extrabold uppercase tracking-wide text-coral-800">Dirección en Iquitos</p>
                <p className="text-slate-700">{service.address}</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-purpura-900">Teléfono</p>
                  <p className="font-display font-bold text-base text-slate-900">{service.phone.display}</p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onCopyNumber(service.phone.number, service.phone.label, 'modal-demuna')}
                      className="px-2.5 py-1.5 rounded-xl bg-white border border-coral-200 text-coral-700 hover:bg-coral-50 text-xs font-bold transition-colors flex items-center gap-1"
                    >
                      {copiedKey === 'modal-demuna' ? (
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
                      href={`tel:${service.phone.number}`}
                      className="px-3 py-1.5 rounded-xl bg-coral-500 hover:bg-coral-600 text-white text-xs font-bold transition-colors flex items-center gap-1"
                    >
                      <Phone className="w-3.5 h-3.5" /> Llamar
                    </a>
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-purpura-900">Horario</p>
                  <p className="text-slate-700">{service.schedule}</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <p className="text-xs font-extrabold uppercase tracking-wide text-purpura-900">Servicios gratuitos</p>
                <p className="text-slate-700">{service.services}</p>
              </div>
              <div className="p-4 rounded-2xl bg-purpura-50/70 border border-purpura-100 flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wide text-purpura-900">Referencia</p>
                  <p className="text-slate-700 font-medium">{service.externalLink.subtitle}</p>
                </div>
                <a
                  href={service.externalLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-white border border-purpura-200 text-purpura-800 hover:bg-purpura-100 text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> {service.externalLink.label}
                </a>
              </div>
            </>
          )}

          {serviceKey === 'csmc' && (
            <>
              <div className="p-4 rounded-2xl bg-celeste-50/80 border border-celeste-100 space-y-1">
                <p className="text-xs font-extrabold uppercase tracking-wide text-celeste-800">Requisitos</p>
                <p className="text-slate-700">{service.requirements}</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <p className="text-xs font-extrabold uppercase tracking-wide text-purpura-900">Horario general</p>
                <p className="text-slate-700">{service.schedule}</p>
              </div>
              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wide text-purpura-900 px-1">
                  Sedes en Iquitos Metropolitano (GERESA Loreto)
                </p>
                {service.locations.map((loc) => (
                  <div key={loc.name} className="p-3.5 rounded-2xl bg-white border border-celeste-200 space-y-2">
                    <p className="text-slate-800">
                      <strong>{loc.name}:</strong> {loc.address}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {loc.phones.map((p) => {
                        const key = `csmc-${p.number}`;
                        return (
                          <span key={p.number} className="inline-flex gap-2">
                            {!p.copyOnlyFirst && (
                              <button
                                type="button"
                                onClick={() => onCopyNumber(p.number, p.label, key)}
                                className="px-2.5 py-1 rounded-lg bg-celeste-50 border border-celeste-200 text-celeste-800 hover:bg-celeste-100 text-xs font-bold flex items-center gap-1"
                              >
                                {copiedKey === key ? (
                                  <>
                                    <Check className="w-3 h-3" /> <span>Copiado</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" /> <span>{p.copyText || 'Copiar'}</span>
                                  </>
                                )}
                              </button>
                            )}
                            <a
                              href={`tel:${p.number}`}
                              className="px-2.5 py-1 rounded-lg bg-celeste-600 hover:bg-celeste-700 text-white text-xs font-bold flex items-center gap-1"
                            >
                              <Phone className="w-3 h-3" /> {p.callText}
                            </a>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {serviceKey === 'adolescentes' && (
            <>
              <div className="p-4 rounded-2xl bg-turquesa-50/80 border border-turquesa-100 space-y-1">
                <p className="text-xs font-extrabold uppercase tracking-wide text-turquesa-800">¿Qué ofrecen?</p>
                <p className="text-slate-700">{service.description}</p>
              </div>
              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wide text-purpura-900 px-1">
                  ¿Dónde acudir en Iquitos?
                </p>
                {service.places.map((place) => (
                  <div key={place.name} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <p className="text-slate-800">
                      <strong>{place.name}:</strong> {place.detail}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          {serviceKey === 'linea100' && (
            <>
              <div className="p-4 rounded-2xl bg-rosadoPastel-50/90 border border-rosadoPastel-200 space-y-1">
                <p className="text-xs font-extrabold uppercase tracking-wide text-purpura-900">¿Cómo funciona?</p>
                <p className="text-slate-700">
                  Marca gratis el <strong>100</strong> desde cualquier teléfono fijo o celular en Loreto.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <p className="text-xs font-extrabold uppercase tracking-wide text-purpura-900">¿Qué brinda?</p>
                <p className="text-slate-700">{service.provides}</p>
              </div>
              <div className="p-4 rounded-2xl bg-purpura-50/70 border border-purpura-100 space-y-1">
                <p className="text-xs font-extrabold uppercase tracking-wide text-purpura-900">
                  Derivación local en Iquitos
                </p>
                <p className="text-slate-700">{service.referral}</p>
              </div>
            </>
          )}

          {serviceKey === 'chat100' && (
            <>
              <div className="p-4 rounded-2xl bg-celeste-50/80 border border-celeste-100 space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wide text-celeste-800">Pasos para ingresar</p>
                <ol className="space-y-2 text-slate-700 list-decimal list-inside">
                  <li>
                    Entra desde tu celular o computadora a{' '}
                    <a
                      href={service.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-celeste-700 underline hover:text-celeste-900"
                    >
                      chat100.warminan.gob.pe
                    </a>
                    .
                  </li>
                  <li>{service.steps[1]}</li>
                  <li>{service.steps[2]}</li>
                </ol>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <p className="text-xs font-extrabold uppercase tracking-wide text-purpura-900">Horario y alcance</p>
                <p className="text-slate-700">{service.schedule}</p>
              </div>
            </>
          )}
        </div>

        <div className="pt-4 border-t border-purpura-100 flex flex-wrap items-center justify-end gap-2.5">
          {serviceKey === 'linea113' && (
            <>
              <button
                type="button"
                onClick={() => onCopyNumber('113', 'Línea 113 (Opción 5)', 'modal-footer-113')}
                className="px-4 py-2.5 rounded-full bg-white border border-turquesa-300 text-turquesa-800 hover:bg-turquesa-50 text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5"
              >
                {copiedKey === 'modal-footer-113' ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> <span>Copiar 113</span>
                  </>
                )}
              </button>
              <a
                href="tel:113"
                className="px-5 py-2.5 rounded-full bg-turquesa-600 hover:bg-turquesa-700 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5"
              >
                <Phone className="w-4 h-4" /> Llamar al 113
              </a>
            </>
          )}

          {serviceKey === 'demuna' && (
            <a
              href="tel:065241170"
              className="px-5 py-2.5 rounded-full bg-coral-500 hover:bg-coral-600 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5"
            >
              <Phone className="w-4 h-4" /> Llamar (065) 241-170
            </a>
          )}

          {(serviceKey === 'csmc' || serviceKey === 'adolescentes') && (
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full btn-morado-pill text-white text-xs sm:text-sm font-bold"
            >
              Entendido
            </button>
          )}

          {serviceKey === 'linea100' && (
            <>
              <button
                type="button"
                onClick={() => onCopyNumber('100', 'Línea 100', 'modal-footer-100')}
                className="px-4 py-2.5 rounded-full bg-white border border-rosadoPastel-300 text-purpura-800 hover:bg-rosadoPastel-50 text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5"
              >
                {copiedKey === 'modal-footer-100' ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> <span>Copiar 100</span>
                  </>
                )}
              </button>
              <a
                href="tel:100"
                className="px-5 py-2.5 rounded-full btn-morado-pill text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5"
              >
                <Phone className="w-4 h-4" /> Llamar al 100
              </a>
            </>
          )}

          {serviceKey === 'chat100' && (
            <a
              href={service.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-celeste-600 hover:bg-celeste-700 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5"
            >
              <ExternalLink className="w-4 h-4" /> Abrir Chat 100
            </a>
          )}

          {serviceKey !== 'csmc' && serviceKey !== 'adolescentes' && (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-100"
            >
              Cerrar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

