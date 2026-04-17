import { QUANTUM_CONCEPT_EXPLANATIONS } from '../data/cards'

interface RulesScreenProps {
  onStart: () => void
}

export function RulesScreen({ onStart }: RulesScreenProps) {
  return (
    <section className="space-y-4 rounded-xl bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold">게임 규칙</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg bg-panel p-4">
          <h3 className="font-semibold">게임 목표</h3>
          <p className="mt-2 text-sm">먼저 15점을 달성하거나, 12턴 종료 시 더 높은 점수를 얻으면 승리합니다.</p>
        </div>
        <div className="rounded-lg bg-panel p-4">
          <h3 className="font-semibold">준비물</h3>
          <p className="mt-2 text-sm">플레이어 2명, 카드 덱, 에너지/점수/집중력 표시판.</p>
        </div>
        <div className="rounded-lg bg-panel p-4">
          <h3 className="font-semibold">턴 진행 방식</h3>
          <ol className="mt-2 list-inside list-decimal space-y-1 text-sm">
            <li>카드 뽑기(에너지 1 소모) 또는 손패 카드 사용</li>
            <li>원한다면 추가 카드 사용</li>
            <li>턴 종료(에너지 +2, 집중력 +1)</li>
          </ol>
        </div>
        <div className="rounded-lg bg-panel p-4">
          <h3 className="font-semibold">카드 종류</h3>
          <p className="mt-2 text-sm">중첩, 얽힘, 측정, 간섭 4가지 개념 카드가 있습니다.</p>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 p-4">
        <h3 className="font-semibold">양자 개념 단순화 설명</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          {Object.entries(QUANTUM_CONCEPT_EXPLANATIONS).map(([key, value]) => (
            <li key={key}>{value}</li>
          ))}
        </ul>
      </div>

      <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm">
        ⚠️ 이 게임은 실제 물리학을 완전히 재현하는 계산기가 아니라, 수업 이해를 위한 교육용 모델입니다.
      </div>

      <button type="button" onClick={onStart} className="rounded-lg bg-accent px-4 py-2 text-white">
        플레이 시작
      </button>
    </section>
  )
}
