import { CARD_LIBRARY, QUANTUM_CONCEPT_EXPLANATIONS } from '../data/cards'
import { CardView } from '../components/CardView'

export function CardDexScreen() {
  return (
    <section className="space-y-4 rounded-xl bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold">카드 도감</h2>
      <p className="text-sm text-slate-600">카드 효과와 각 카드가 대응하는 양자 개념의 교육적 해설입니다.</p>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        {CARD_LIBRARY.map((card) => (
          <CardView key={card.id} card={card} />
        ))}
      </div>
      <div className="rounded-lg bg-panel p-4 text-sm">
        <h3 className="font-semibold">개념 요약</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {Object.entries(QUANTUM_CONCEPT_EXPLANATIONS).map(([concept, text]) => (
            <li key={concept}>{text}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
