'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getEstadisticas, listCasos, type CasoItem, type EstadisticasResponse } from '@/lib/api';
import { StatCard } from '@/components/StatCard';
import { StatusBadge, PriorityBadge } from '@/components/Badge';

function UsersIcon() {
  return <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" /></svg>;
}
function FolderIcon() {
  return <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" /></svg>;
}
function ClockIcon() {
  return <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>;
}
function AlertIcon() {
  return <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" /></svg>;
}

function SkeletonRow() {
  return (
    <tr>
      {[...Array(6)].map((_, j) => (
        <td key={j} className="px-6 py-4">
          <div className="h-4 bg-slate-100 rounded animate-pulse" />
        </td>
      ))}
    </tr>
  );
}

function SkeletonCard() {
  return <div className="rounded-xl bg-white shadow-sm border border-violet-100 p-6 h-24 animate-pulse bg-slate-50" />;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<EstadisticasResponse>({});
  const [casos, setCasos] = useState<CasoItem[]>([]);
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingCasos, setLoadingCasos] = useState(true);

  useEffect(() => {
    getEstadisticas()
      .then(setStats)
      .catch(() => {})
      .finally(() => setLoadingStats(false));

    listCasos({ page: 1, page_size: 6 })
      .then((r) => setCasos(r.items))
      .catch(() => {})
      .finally(() => setLoadingCasos(false));
  }, []);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Resumen general de la plataforma</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {loadingStats ? (
          [...Array(4)].map((_, i) => <SkeletonCard key={i} />)
        ) : (
          <>
            <StatCard
              title="Adultos Mayores"
              value={stats.total_adultos_mayores ?? stats.adultos_mayores ?? '—'}
              icon={<UsersIcon />}
              color="violet"
              subtitle="Registros activos"
            />
            <StatCard
              title="Casos Totales"
              value={stats.total_casos ?? stats.casos ?? '—'}
              icon={<FolderIcon />}
              color="cyan"
              subtitle="Todos los períodos"
            />
            <StatCard
              title="Casos Abiertos"
              value={stats.casos_abiertos ?? stats.abiertos ?? '—'}
              icon={<ClockIcon />}
              color="amber"
              subtitle="Pendientes de cierre"
            />
            <StatCard
              title="Prioridad Alta"
              value={stats.casos_alta_prioridad ?? stats.alta ?? stats.criticos ?? '—'}
              icon={<AlertIcon />}
              color="red"
              subtitle="Requieren atención inmediata"
            />
          </>
        )}
      </div>

      {/* Recent cases table */}
      <div className="bg-white rounded-xl shadow-sm border border-violet-100">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="font-semibold text-slate-800">Casos recientes</h2>
          <Link
            href="/casos"
            className="text-sm text-violet-600 hover:text-violet-700 font-medium transition-colors"
          >
            Ver todos →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider border-b border-slate-100">
                <th className="px-6 py-3">N° Correlativo</th>
                <th className="px-6 py-3">Adulto Mayor</th>
                <th className="px-6 py-3">Tipología</th>
                <th className="px-6 py-3">Estado</th>
                <th className="px-6 py-3">Prioridad</th>
                <th className="px-6 py-3">Fecha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loadingCasos ? (
                [...Array(4)].map((_, i) => <SkeletonRow key={i} />)
              ) : casos.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-10 h-10 text-slate-300">
                        <FolderIcon />
                      </div>
                      <p className="text-slate-400 text-sm">No hay casos registrados</p>
                    </div>
                  </td>
                </tr>
              ) : (
                casos.map((caso) => (
                  <tr key={caso.id} className="hover:bg-violet-50/40 transition-colors">
                    <td className="px-6 py-4 text-sm font-semibold text-violet-700">
                      {caso.numero_correlativo}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-700">
                      {caso.adulto_mayor.nombres} {caso.adulto_mayor.apellidos}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-violet-50 px-2.5 py-0.5 text-xs font-medium text-violet-700">
                        {caso.tipologia.nombre}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge estado={caso.estado} />
                    </td>
                    <td className="px-6 py-4">
                      <PriorityBadge prioridad={caso.prioridad} />
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {new Date(caso.fecha_apertura).toLocaleDateString('es-ES')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
