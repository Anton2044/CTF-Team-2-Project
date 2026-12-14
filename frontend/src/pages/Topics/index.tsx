import { getTopics } from '../../api/topics'
import { Icon } from '../../components/Icon'
import { useAsync } from '../../hooks/useAsync'
import type { Topic } from '../../types/topics'
import { Badge, PageHeading, Progress } from './TopicParts'

function TopicCard({ topic, index }: { topic: Topic; index: number }) {
  return <li className="topic-enter" style={{ animationDelay: `${Math.min(index, 6) * 55}ms` }}>
    <article className="group flex h-full min-h-[204px] cursor-pointer flex-col rounded-2xl border border-line bg-surface p-6 shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg">
      <div className="mb-3 flex items-start justify-between gap-3">
        <span className="grid size-12 place-items-center rounded-xl bg-accent/10 text-accent-ink transition-colors duration-300 group-hover:bg-accent/20">
          <Icon name={topic.icon} size={26} />
        </span>
        <Badge difficulty={topic.difficulty} />
      </div>
      <h2 className="text-xl font-semibold text-fg">{topic.name}</h2>
      <p className="mb-4 mt-1 flex-1 text-base leading-relaxed text-muted">{topic.description}</p>
      <Progress solved={topic.solved} total={topic.total} />
    </article>
  </li>
}

export function Topics() {
  const { data, error } = useAsync(getTopics)
  return <div className="mx-auto w-full max-w-[1040px] px-6 py-14 sm:py-12">
    <PageHeading />
    <div role="status" className="mt-8">
      {error && <p className="text-base text-danger">{error}</p>}
      {!data && !error && <p className="text-base text-muted">Загрузка тем…</p>}
    </div>
    {data && <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((topic, index) => <TopicCard key={topic.id} topic={topic} index={index} />)}
    </ul>}
  </div>
}
