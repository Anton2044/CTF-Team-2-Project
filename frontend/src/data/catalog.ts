import type { Topic } from '../types/topics'

// Временные данные только для каталога тем. Когда появится API,
// достаточно заменить реализацию getTopics в src/api/topics.ts.
export const demoTopics: Topic[] = [
  { id: 'forensics', name: 'Forensics', icon: 'terminal', difficulty: 'Easy', description: 'Анализируй и восстанавливай утерянные данные.', solved: 3, total: 12 },
  { id: 'web', name: 'Web', icon: 'globe', difficulty: 'Medium', description: 'Ищи уязвимости в веб-приложениях и обходи защиту.', solved: 5, total: 15 },
  { id: 'cryptography', name: 'Cryptography', icon: 'lock', difficulty: 'Hard', description: 'Расшифровывай сообщения и ломай шифры.', solved: 2, total: 10 },
  { id: 'reverse-engineering', name: 'Reverse Engineering', icon: 'binary', difficulty: 'Medium', description: 'Изучай бинарные файлы и находи скрытую логику.', solved: 1, total: 8 },
  { id: 'networking', name: 'Networking', icon: 'network', difficulty: 'Easy', description: 'Анализируй сетевой трафик и находи флаги.', solved: 0, total: 7 },
  { id: 'misc', name: 'Misc', icon: 'puzzle', difficulty: 'Medium', description: 'Разные задачи на смекалку и нестандартное мышление.', solved: 1, total: 6 },
  { id: 'osint', name: 'OSINT', icon: 'search', difficulty: 'Easy', description: 'Собирай информацию из открытых источников.', solved: 2, total: 8 },
  { id: 'pwn', name: 'Pwn', icon: 'cpu', difficulty: 'Hard', description: 'Эксплуатируй уязвимости в бинарных программах.', solved: 0, total: 9 },
  { id: 'steganography', name: 'Steganography', icon: 'image', difficulty: 'Medium', description: 'Находи данные, спрятанные внутри файлов и картинок.', solved: 1, total: 5 },
  { id: 'mobile', name: 'Mobile', icon: 'phone', difficulty: 'Medium', description: 'Разбирай мобильные приложения и их защиту.', solved: 0, total: 7 },
]
