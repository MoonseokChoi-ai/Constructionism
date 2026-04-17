import { Card } from '../types/game'

const conceptLabel: Record<Card['concept'], string> = {
  superposition: '중첩',
  entanglement: '얽힘',
  measurement: '측정',
  interference: '간섭',
}

interface CardViewProps {
  card: Card
  actionLabel?: string
  onAction?: () => void
  disabled?: boolean
}

export function CardView({ card, actionLabel, onAction, disabled }: CardViewProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-lg font-semibold">{card.name}</h3>
        <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
          {conceptLabel[card.concept]}
        </span>
      </div>
      <p className="text-sm text-slate-700">{card.description}</p>
      <p className="mt-2 text-xs text-slate-500">💡 {card.educationalNote}</p>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-600">
        <span>비용: 에너지 {card.cost}</span>
      </div>
      {actionLabel && onAction ? (
        <button
          type="button"
          onClick={onAction}
          disabled={disabled}
          className="mt-4 rounded-lg bg-accent px-3 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-slate-400"
          aria-label={`${card.name} ${actionLabel}`}
        >
          {actionLabel}
        </button>
      ) : null}
    </article>
  )
}
