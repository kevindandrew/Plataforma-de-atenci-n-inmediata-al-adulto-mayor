import type { ReactNode } from 'react';

type StatCardProps = {
  title: string;
  value: number | string;
  icon: ReactNode;
  color?: 'violet' | 'cyan' | 'amber' | 'red';
  subtitle?: string;
};

const COLOR_MAP: Record<string, string> = {
  violet: 'bg-violet-100 text-violet-700',
  cyan: 'bg-cyan-100 text-cyan-700',
  amber: 'bg-amber-100 text-amber-700',
  red: 'bg-red-100 text-red-700',
};

export function StatCard({ title, value, icon, color = 'violet', subtitle }: StatCardProps) {
  return (
    <div className="rounded-xl bg-white shadow-sm border border-violet-100 p-6 flex items-center gap-4">
      <div className={`flex-shrink-0 rounded-xl p-3 ${COLOR_MAP[color]}`}>
        <span className="w-6 h-6 block">{icon}</span>
      </div>
      <div>
        <p className="text-sm text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-slate-800 leading-tight">{value}</p>
        {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}
