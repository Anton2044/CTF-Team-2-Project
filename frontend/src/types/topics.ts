import type { IconName } from '../components/Icon'

export type Difficulty = 'Easy' | 'Medium' | 'Hard'

export type Topic = {
  id: string
  name: string
  icon: IconName
  description: string
  difficulty: Difficulty
  solved: number
  total: number
}
