import type { IconName } from '../components/Icon'

type Presentation = { icon: IconName; description: string }

const presentation: Record<string, Presentation> = {
  forensics: { icon: 'terminal', description: 'Анализируй и восстанавливай утерянные данные.' },
  web: { icon: 'globe', description: 'Ищи уязвимости в веб-приложениях и обходи защиту.' },
  cryptography: { icon: 'lock', description: 'Расшифровывай сообщения и ломай шифры.' },
  'reverse-engineering': { icon: 'binary', description: 'Изучай бинарные файлы и находи скрытую логику.' },
  networking: { icon: 'network', description: 'Анализируй сетевой трафик и находи флаги.' },
  misc: { icon: 'puzzle', description: 'Разные задачи на смекалку и нестандартное мышление.' },
  osint: { icon: 'search', description: 'Собирай информацию из открытых источников.' },
  pwn: { icon: 'cpu', description: 'Эксплуатируй уязвимости в бинарных программах.' },
  steganography: { icon: 'image', description: 'Находи данные, спрятанные внутри файлов и картинок.' },
  mobile: { icon: 'phone', description: 'Разбирай мобильные приложения и их защиту.' },
}

export function getCategoryPresentation(slug: string, name: string): Presentation {
  const normalizedSlug = slug.toLowerCase().replaceAll('_', '-')
  const normalizedName = name.toLowerCase().replaceAll(' ', '-')
  return presentation[normalizedSlug] ?? presentation[normalizedName] ?? { icon: 'shield', description: '' }
}
