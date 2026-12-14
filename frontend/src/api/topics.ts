import type { Category } from '../types/topics'

function isCategory(value: unknown): value is Category {
  if (typeof value !== 'object' || value === null) return false
  const item = value as Record<string, unknown>
  return typeof item.id === 'string' && typeof item.slug === 'string' && typeof item.name === 'string'
}

export async function getCategories(signal?: AbortSignal): Promise<Category[]> {
  let response: Response
  try {
    response = await fetch('/api/v1/categories', {
      headers: { Accept: 'application/json' },
      signal,
    })
  } catch (error) {
    if (signal?.aborted) throw error
    throw new Error('Не удалось связаться с бэкендом. Проверь, что он запущен на порту 8000.')
  }

  if (!response.ok) {
    throw new Error(`Не удалось загрузить категории (HTTP ${response.status}).`)
  }

  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('Бэкенд вернул ответ не в формате JSON.')
  }

  const data: unknown = await response.json()
  if (!Array.isArray(data) || !data.every(isCategory)) {
    throw new Error('Формат списка категорий не соответствует API.')
  }
  return data
}
