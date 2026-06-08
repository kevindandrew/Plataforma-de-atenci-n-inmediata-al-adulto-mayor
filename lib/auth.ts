export type StoredUser = {
  user_id: number;
  username: string;
  rol: string;
};

export function saveAuth(token: string, user: StoredUser): void {
  localStorage.setItem('access_token', token);
  localStorage.setItem('auth_user', JSON.stringify(user));
}

export function getAuthUser(): StoredUser | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem('auth_user');
  return raw ? (JSON.parse(raw) as StoredUser) : null;
}

export function clearAuth(): void {
  localStorage.removeItem('access_token');
  localStorage.removeItem('auth_user');
}
