'use client';

import { useCallback, useEffect, useState } from 'react';
import { listCasos, type CasoItem, type Paginated } from '@/lib/api';
import { PriorityBadge, StatusBadge } from '@/components/Badge';

const ESTADOS = ['abierto', 'en_proceso', 'cerrado', 'derivado'];
const PRIORIDADES = ['alta', 'media', 'baja'];

function SkeletonRow() {
  return (
    <tr>
      {[...Array(7)].map((_, j) => (
        <td key={j} className="px-6 py-4">
          <div className="h-4 bg-slate-100 rounded animate-pulse" />
        </td>
      ))}
    </tr>
  );
}

export default function CasosPage() {
  const [data, setData] = useState<Paginated<CasoItem> | null>(null);
  const [page, setPage] = useState(1);
  const [estado, setEstado] = useState('');
  const [prioridad, setPrioridad] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const result = await listCasos({
        page,
        page_size: 20,
        estado: estado || undefined,
        prioridad: prioridad || undefined,
      });
      setData(result);
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [page, estado, prioridad]);

  useEffect(() => { load(); }, [load]);

  function applyFilter(newEstado: string, newPrioridad: string) {
    setEstado(newEstado);
    setPrioridad(newPrioridad);
    setPage(1);
  }

  const hasFilters = estado !== '' || prioridad !== '';

  return (
    <div className="p-8">
      {/* Page header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Casos</h1>
          <p className="text-slate-500 text-sm mt-1">
            {data ? `${data.total} caso${data.total !== 1 ? 's' : ''} encontrado${data.total !== 1 ? 's' : ''}` : 'Cargando...'}
          </p>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-cyan-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:from-violet-700 hover:to-cyan-700 transition-all shadow-sm">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Nuevo caso
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <select
          value={estado}
          onChange={(e) => applyFilter(e.target.value, prioridad)}
          className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-700 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200 bg-white transition-colors cursor-pointer"
        >
          <option value="">Todos los estados</option>
          {ESTADOS.map((e) => (
            <option key={e} value={e}>{e.replace('_', ' ')}</option>
          ))}
        </select>

        <select
          value={prioridad}
          onChange={(e) => applyFilter(estado, e.target.value)}
          className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-700 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200 bg-white transition-colors cursor-pointer"
        >
          <option value="">Todas las prioridades</option>
          {PRIORIDADES.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>

        {hasFilters && (
          <button
            onClick={() => applyFilter('', '')}
            className="px-4 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-600 hover:bg-slate-50 transition-colors flex items-center gap-1.5"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-violet-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider bg-slate-50/70 border-b border-slate-100">
                <th className="px-6 py-3">N° Correlativo</th>
                <th className="px-6 py-3">Adulto Mayor</th>
                <th className="px-6 py-3">Tipología</th>
                <th className="px-6 py-3">Descripción</th>
                <th className="px-6 py-3">Estado</th>
                <th className="px-6 py-3">Prioridad</th>
                <th className="px-6 py-3">Fecha apertura</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                [...Array(5)].map((_, i) => <SkeletonRow key={i} />)
              ) : !data || data.items.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <svg className="w-10 h-10 text-slate-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" />
                      </svg>
                      <p className="text-slate-400 text-sm">No se encontraron casos</p>
                      {hasFilters && (
                        <button
                          onClick={() => applyFilter('', '')}
                          className="text-violet-600 text-sm hover:underline"
                        >
                          Quitar filtros
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                data.items.map((caso) => (
                  <tr key={caso.id} className="hover:bg-violet-50/40 transition-colors cursor-pointer">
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
                    <td className="px-6 py-4 text-sm text-slate-500 max-w-xs">
                      <span className="line-clamp-1">{caso.descripcion}</span>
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

        {/* Pagination */}
        {data && data.pages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100">
            <p className="text-sm text-slate-500">
              Página {data.page} de {data.pages} — {data.total} casos
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1 || loading}
                className="px-4 py-1.5 rounded-lg text-sm font-medium text-slate-600 border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                ← Anterior
              </button>
              <button
                onClick={() => setPage((p) => Math.min(data.pages, p + 1))}
                disabled={page === data.pages || loading}
                className="px-4 py-1.5 rounded-lg text-sm font-medium text-slate-600 border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Siguiente →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
