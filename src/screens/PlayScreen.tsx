import { CardView } from '../components/CardView'
import { GAME_CONSTANTS, drawCard, endTurn, getWinnerText, initializeGame, useCard } from '../lib/gameEngine'
import { GameState } from '../types/game'

interface PlayScreenProps {
  state: GameState
  setState: (next: GameState) => void
  onReset: () => void
}

export function PlayScreen({ state, setState, onReset }: PlayScreenProps) {
  const currentPlayer = state.players[state.currentPlayerIndex]

  const onDraw = () => setState(drawCard(state))
  const onUseCard = (index: number) => setState(useCard(state, index))
  const onEndTurn = () => setState(endTurn(state))

  return (
    <section className="space-y-4">
      <div className="rounded-xl bg-white p-4 shadow-sm">
        <h2 className="text-xl font-bold">플레이 화면</h2>
        <p className="text-sm text-slate-600">
          현재 턴: {state.turn} / {GAME_CONSTANTS.maxTurns} · 현재 차례: {currentPlayer.name}
        </p>
        {state.winnerId ? <p className="mt-2 text-lg font-semibold text-blue-700">{getWinnerText(state)}</p> : null}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {state.players.map((player) => (
          <div key={player.id} className="rounded-xl bg-white p-4 shadow-sm">
            <h3 className="font-semibold">{player.name}</h3>
            <p className="text-sm">점수: {player.score}</p>
            <p className="text-sm">에너지: {player.energy}</p>
            <p className="text-sm">집중력: {player.focus}</p>
            <p className="mt-1 text-xs text-slate-500">손패: {player.hand.length}장</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-white p-4 shadow-sm">
        <h3 className="font-semibold">행동</h3>
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={onDraw} className="rounded-lg bg-slate-800 px-3 py-2 text-sm text-white">
            카드 뽑기
          </button>
          <button type="button" onClick={onEndTurn} className="rounded-lg bg-accent px-3 py-2 text-sm text-white">
            턴 종료
          </button>
          <button type="button" onClick={onReset} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
            게임 재시작
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-white p-4 shadow-sm">
        <h3 className="font-semibold">현재 플레이어 손패</h3>
        <div className="mt-3 grid gap-3 lg:grid-cols-3">
          {currentPlayer.hand.map((card, idx) => (
            <CardView key={`${card.id}-${idx}`} card={card} actionLabel="카드 사용" onAction={() => onUseCard(idx)} disabled={Boolean(state.winnerId)} />
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-white p-4 shadow-sm">
        <h3 className="font-semibold">게임 로그</h3>
        <ul className="mt-2 max-h-52 list-disc space-y-1 overflow-y-auto pl-5 text-sm text-slate-700">
          {state.logs.slice(0, 12).map((log, idx) => (
            <li key={`${log}-${idx}`}>{log}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function createInitialState() {
  return initializeGame(['플레이어 1', '플레이어 2'])
}
