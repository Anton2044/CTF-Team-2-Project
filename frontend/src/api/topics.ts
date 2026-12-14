import { demoTopics } from '../data/catalog'
import type { Topic } from '../types/topics'

// Пока API тем не доступен в присланном backend, используем данные макета.
export async function getTopics(): Promise<Topic[]> {
  return demoTopics
}
