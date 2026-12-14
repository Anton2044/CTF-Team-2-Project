import type { Difficulty } from '../../types/topics'
import './topics.css'

const badgeStyles: Record<Difficulty, string> = {
  Easy: 'bg-accent/12 text-accent-ink',
  Medium: 'bg-warning/12 text-warning',
  Hard: 'bg-danger/12 text-danger',
}

export function Badge({ difficulty }: { difficulty: Difficulty }) {
  return <span className={`inline-flex h-8 shrink-0 items-center rounded-md px-2.5 text-base font-semibold leading-none ${badgeStyles[difficulty]}`}>{difficulty}</span>
}

export function Progress({ solved, total }: { solved: number; total: number }) {
  const percent = total ? Math.round((solved / total) * 100) : 0
  return <div className="w-full">
    <div className="mb-2 flex justify-between text-base">
      <span className="font-medium text-fg">{solved} / {total} заданий</span>
      <span className="text-muted">{percent}%</span>
    </div>
    <div role="progressbar" aria-label="Решено заданий" aria-valuenow={solved} aria-valuemin={0} aria-valuemax={total}
      className="h-1.5 w-full overflow-hidden rounded-full bg-fg/10">
      <div className="topic-progress-fill h-full origin-left rounded-full bg-accent" style={{ width: `${percent}%` }} />
    </div>
  </div>
}

export function PageHeading() {
  return <div className="border-l-4 border-accent pl-5">
    <h1 className="text-4xl font-bold leading-tight text-fg sm:text-[40px]">Темы</h1>
    <p className="mt-1 text-base leading-relaxed text-muted">Выбирай тему и начинай решать задания!</p>
  </div>
}
