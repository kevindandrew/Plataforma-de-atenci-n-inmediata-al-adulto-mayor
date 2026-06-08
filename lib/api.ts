const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'https://secretaria-municipal-de-desarrollo-humano.onrender.com';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('access_token');
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail ?? `Error ${res.status}`);
  }

  return res.json() as Promise<T>;
}

// --- Auth ---

export type TokenResponse = {
  access_token: string;
  token_type: string;
  user_id: number;
  username: string;
  rol: string;
};

export const login = (username: string, password: string) =>
  request<TokenResponse>('/api/v1/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });

// --- Reportes ---

export type EstadisticasResponse = Record<string, number | string>;

export const getEstadisticas = () =>
  request<EstadisticasResponse>('/api/v1/reportes/estadisticas');

// --- Adultos Mayores ---

export type AdultoMayor = {
  id: number;
  nombres: string;
  apellidos: string;
  numero_ci: string;
  edad: number | null;
  sexo: string | null;
  direccion: string | null;
  telefono: string | null;
  created_at: string;
  updated_at: string | null;
};

export type Paginated<T> = {
  items: T[];
  total: number;
  page: number;
  page_size: number;
  pages: number;
};

export const listAdultosMayores = (page = 1, pageSize = 20, buscar?: string) => {
  const q = new URLSearchParams({ page: String(page), page_size: String(pageSize) });
  if (buscar) q.set('buscar', buscar);
  return request<Paginated<AdultoMayor>>(`/api/v1/adultos-mayores/?${q}`);
};

// --- Casos ---

export type CasoItem = {
  id: number;
  numero_correlativo: string;
  descripcion: string;
  estado: string;
  prioridad: string;
  fecha_apertura: string;
  fecha_cierre: string | null;
  tipologia: { id: number; nombre: string; activo: boolean };
  adulto_mayor: AdultoMayor;
};

export type CasosParams = {
  page?: number;
  page_size?: number;
  estado?: string;
  prioridad?: string;
};

export const listCasos = (params: CasosParams = {}) => {
  const q = new URLSearchParams();
  if (params.page) q.set('page', String(params.page));
  if (params.page_size) q.set('page_size', String(params.page_size));
  if (params.estado) q.set('estado', params.estado);
  if (params.prioridad) q.set('prioridad', params.prioridad);
  return request<Paginated<CasoItem>>(`/api/v1/casos/?${q}`);
};
