import { Download, X } from 'lucide-react';
import { RESOURCES_CONTENT } from '../data/vincoraData';

export default function ResourceModal({ resourceKey, onClose, onDownload }) {
  if (!resourceKey) return null;
  const resource = RESOURCES_CONTENT[resourceKey];
  if (!resource) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-purpura-950/50 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resource-modal-title"
    >
      <div className="glass-surface bg-white/90 max-w-lg w-full p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-purpura-100">
          <h3 id="resource-modal-title" className="font-display font-bold text-xl text-purpura-950">
            {resource.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="py-5 text-sm text-slate-600 space-y-3 max-h-[60vh] overflow-y-auto whitespace-pre-line leading-relaxed">
          {resource.content}
        </div>
        <div className="pt-4 border-t border-purpura-100 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-full text-sm font-semibold text-slate-600 hover:bg-slate-100"
          >
            Cerrar
          </button>
          <button
            type="button"
            onClick={() => onDownload(resourceKey)}
            className="px-5 py-2.5 rounded-full btn-morado-pill text-white text-sm font-semibold flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Descargar archivo
          </button>
        </div>
      </div>
    </div>
  );
}

