interface HomeScreenProps {
  onStart: () => void
  onOpenRules: () => void
}

export function HomeScreen({ onStart, onOpenRules }: HomeScreenProps) {
  return (
    <section className="grid grid-cols-1 gap-4 rounded-xl bg-white p-6 shadow-sm lg:grid-cols-2">
      <div>
        <h2 className="text-2xl font-bold">양자 보드게임 규칙 시뮬레이터</h2>
        <p className="mt-3 text-sm leading-6 text-slate-700">
          이 앱은 중첩, 얽힘, 측정, 간섭 개념을 교육용 규칙으로 단순화해 체험하는 수업 시연용 프로토타입입니다.
        </p>
      </div>
      <div className="space-y-3 lg:pl-8">
        <button
          type="button"
          onClick={onStart}
          className="w-full rounded-lg bg-accent px-4 py-3 text-left text-white"
        >
          시작하기
        </button>
        <button
          type="button"
          onClick={onOpenRules}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-left text-slate-700"
        >
          규칙 보기
        </button>
      </div>
    </section>
  )
}
