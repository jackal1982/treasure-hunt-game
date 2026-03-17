const API_BASE = '/api';

function getToken(): string | null {
  return localStorage.getItem('auth_token');
}

export async function apiRequest<T = any>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || '請求失敗');
  }
  return data;
}

export async function register(username: string, password: string) {
  const data = await apiRequest<{ token: string; user: { id: number; username: string } }>(
    '/register',
    { method: 'POST', body: JSON.stringify({ username, password }) }
  );
  localStorage.setItem('auth_token', data.token);
  return data.user;
}

export async function login(username: string, password: string) {
  const data = await apiRequest<{ token: string; user: { id: number; username: string } }>(
    '/login',
    { method: 'POST', body: JSON.stringify({ username, password }) }
  );
  localStorage.setItem('auth_token', data.token);
  return data.user;
}

export function logout() {
  localStorage.removeItem('auth_token');
}

export async function saveScore(score: number, treasureFound: boolean, boxesOpened: number) {
  return apiRequest('/scores', {
    method: 'POST',
    body: JSON.stringify({ score, treasureFound, boxesOpened }),
  });
}

export async function getScores() {
  return apiRequest<{ scores: Array<{
    id: number;
    score: number;
    treasure_found: number;
    boxes_opened: number;
    played_at: string;
  }> }>('/scores');
}
