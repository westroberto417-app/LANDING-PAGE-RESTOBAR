import React, { useEffect, useState } from 'react';
import { Check, Clock, Copy, ExternalLink, ShieldCheck, X } from 'lucide-react';
import { buildWhatsAppUrl, COMMERCIAL_CONFIG } from '../config/commercial';

interface TrialRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface TrialFormData {
  fullName: string;
  restaurantName: string;
  city: string;
  whatsapp: string;
  establishmentType: string;
}

const INITIAL_FORM: TrialFormData = {
  fullName: '',
  restaurantName: '',
  city: '',
  whatsapp: '',
  establishmentType: 'Restobar',
};

const ESTABLISHMENT_TYPES = [
  'Restaurante',
  'Restobar',
  'Bar / Cervecería',
  'Pizzería / Hamburguesería',
  'Cafetería / Pastelería',
  'Rotisería / Delivery',
  'Otro negocio gastronómico',
];

export const TrialRequestModal: React.FC<TrialRequestModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [form, setForm] = useState<TrialFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof TrialFormData, string>>>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof TrialFormData, string>> = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Ingresá tu nombre y apellido.';
    }
    if (form.restaurantName.trim().length < 2) {
      nextErrors.restaurantName = 'Ingresá el nombre de tu restaurante o local.';
    }
    if (form.city.trim().length < 2) {
      nextErrors.city = 'Indicá la ciudad de tu negocio.';
    }
    const cleanDigits = form.whatsapp.replace(/\D/g, '');
    if (cleanDigits.length < 8) {
      nextErrors.whatsapp = 'Ingresá un número de WhatsApp válido (mínimo 8 dígitos).';
    }
    if (!form.establishmentType.trim()) {
      nextErrors.establishmentType = 'Seleccioná el tipo de establecimiento.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const fullMessage = [
      COMMERCIAL_CONFIG.trial.defaultWhatsappMessage,
      '',
      'Datos para solicitud y activación manual (48 horas):',
      `- Nombre y apellido: ${form.fullName.trim()}`,
      `- Restaurante: ${form.restaurantName.trim()}`,
      `- Ciudad: ${form.city.trim()}`,
      `- WhatsApp de contacto: ${form.whatsapp.trim()}`,
      `- Tipo de establecimiento: ${form.establishmentType}`,
    ].join('\n');

    setPreparedMessage(fullMessage);
  };

  const handleCopyMessage = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard restricted in sandboxed contexts
    }
  };

  const handleResetAndClose = () => {
    setPreparedMessage(null);
    setErrors({});
    setCopied(false);
    onClose();
  };

  const updateField = <K extends keyof TrialFormData>(field: K, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
    >
      <div className="relative w-full max-w-xl bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-4 bg-slate-50">
          <div>
            <p className="text-xs font-semibold tracking-wide uppercase text-amber-800">
              {COMMERCIAL_CONFIG.provider.name} · Evaluación 48 horas
            </p>
            <h2
              id="trial-modal-title"
              className="mt-1 text-xl font-display font-bold text-slate-900"
            >
              Solicitud de prueba gratuita de 48 horas
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Cerrar formulario"
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto">
          {!preparedMessage ? (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200/80 text-xs text-slate-700 leading-relaxed flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                <span>
                  Activación manual controlada: al enviar este formulario preparamos tu
                  solicitud por WhatsApp al{' '}
                  <strong className="font-tabular">
                    {COMMERCIAL_CONFIG.provider.whatsappDisplay}
                  </strong>
                  . Nuestro equipo habilita el acceso de evaluación por 48 horas y te
                  confirma las credenciales una vez verificada la solicitud.
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="trial-fullname"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Nombre y apellido
                  </label>
                  <input
                    id="trial-fullname"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Ej. Martín Gómez"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700/20 focus:border-amber-700"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="trial-restaurant"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Nombre del restaurante
                  </label>
                  <input
                    id="trial-restaurant"
                    type="text"
                    required
                    value={form.restaurantName}
                    onChange={(e) => updateField('restaurantName', e.target.value)}
                    placeholder="Ej. Bodegón del Centro"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700/20 focus:border-amber-700"
                  />
                  {errors.restaurantName && (
                    <p className="mt-1 text-xs text-red-700">{errors.restaurantName}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="trial-city"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Ciudad
                  </label>
                  <input
                    id="trial-city"
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="Ej. Buenos Aires / Córdoba"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700/20 focus:border-amber-700"
                  />
                  {errors.city && (
                    <p className="mt-1 text-xs text-red-700">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="trial-whatsapp"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Número de WhatsApp
                  </label>
                  <input
                    id="trial-whatsapp"
                    type="tel"
                    required
                    value={form.whatsapp}
                    onChange={(e) => updateField('whatsapp', e.target.value)}
                    placeholder="Ej. 11 5555 4444"
                    className="w-full px-3.5 py-2.5 text-sm font-tabular bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700/20 focus:border-amber-700"
                  />
                  {errors.whatsapp && (
                    <p className="mt-1 text-xs text-red-700">{errors.whatsapp}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="trial-type"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Tipo de establecimiento
                </label>
                <select
                  id="trial-type"
                  value={form.establishmentType}
                  onChange={(e) => updateField('establishmentType', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700/20 focus:border-amber-700"
                >
                  {ESTABLISHMENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.establishmentType && (
                  <p className="mt-1 text-xs text-red-700">{errors.establishmentType}</p>
                )}
              </div>

              <div className="pt-3 border-t border-slate-200 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors whitespace-nowrap"
                >
                  Preparar solicitud para WhatsApp
                </button>
              </div>
            </form>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
                  <span>Solicitud lista · Pendiente de activación manual</span>
                </div>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  Tu acceso todavía no fue habilitado automáticamente. Enviá este mensaje por
                  WhatsApp a <strong>{COMMERCIAL_CONFIG.provider.name}</strong> para que
                  registremos el alta manual y comience tu período de prueba controlada de 48
                  horas.
                </p>

                <ol className="mt-3 pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-slate-600">
                  <li>
                    <span className="font-semibold text-slate-900">1. Envío:</span> Abrí
                    WhatsApp con el mensaje preparado.
                  </li>
                  <li>
                    <span className="font-semibold text-slate-900">2. Validación:</span>{' '}
                    Alta manual por nuestro equipo comercial.
                  </li>
                  <li>
                    <span className="font-semibold text-slate-900">3. Control 48 hs:</span>{' '}
                    El reloj inicia al confirmarte el acceso.
                  </li>
                </ol>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-semibold text-slate-700">
                    Mensaje preparado para WhatsApp ({COMMERCIAL_CONFIG.provider.whatsappDisplay})
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3.5 rounded-lg bg-slate-900 text-slate-100 text-xs whitespace-pre-wrap font-sans leading-relaxed">
                  {preparedMessage}
                </pre>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setPreparedMessage(null)}
                  className="px-4 py-2.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
                >
                  Editar datos
                </button>
                <a
                  href={buildWhatsAppUrl(preparedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Enviar solicitud por WhatsApp</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
