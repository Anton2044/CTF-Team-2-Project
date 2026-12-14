const API_BASE = 'http://localhost:8000/api/v1';

export type UserPublic = {
  id: string;
  username: string;
  email: string;
  role: string;
  created_at: string;
};

export async function registerUser(
  username: string,
  email: string,
  password: string
): Promise<UserPublic> {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
  });

  if (!res.ok) {
    // 409 — ник или email заняты
    if (res.status === 409) {
      const err = await res.json().catch(() => ({}));
      throw new Error(
        err.detail || 'Пользователь с таким ником или email уже существует'
      );
    }
    // 422 — ошибки валидации (пароль короткий, ник с плохими символами и т.п.)
    if (res.status === 422) {
      const err = await res.json().catch(() => ({}));
      // FastAPI возвращает массив ошибок в detail, берем первую
      const firstMsg = err.detail?.[0]?.msg || 'Некорректные данные';
      throw new Error(firstMsg);
    }
    throw new Error('Ошибка при регистрации');
  }

  return res.json();
}