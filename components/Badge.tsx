const PRIORITY_STYLES: Record<string, string> = {
  alta: 'bg-red-100 text-red-800',
  media: 'bg-amber-100 text-amber-800',
  baja: 'bg-emerald-100 text-emerald-800',
};

const STATUS_STYLES: Record<string, string> = {
  abierto: 'bg-cyan-100 text-cyan-800',
  en_proceso: 'bg-violet-100 text-violet-800',
  cerrado: 'bg-slate-100 text-slate-600',
  derivado: 'bg-blue-100 text-blue-800',
};

export function PriorityBadge({ prioridad }: { prioridad: string }) {
  const style = PRIORITY_STYLES[prioridad.toLowerCase()] ?? 'bg-slate-100 text-slate-600';
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${style}`}>
      {prioridad}
    </span>
  );
}

export function StatusBadge({ estado }: { estado: string }) {
  const style = STATUS_STYLES[estado.toLowerCase()] ?? 'bg-slate-100 text-slate-600';
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${style}`}>
      {estado.replace('_', ' ')}
    </span>
  );
}
