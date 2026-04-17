import { describe, expect, it } from 'vitest'
import { drawCard, endTurn, initializeGame, useCard } from './gameEngine'

describe('gameEngine', () => {
  it('게임 초기화 시 플레이어 2명과 손패 3장을 생성한다', () => {
    const state = initializeGame()
    expect(state.players).toHaveLength(2)
    expect(state.players[0].hand.length).toBe(3)
    expect(state.players[1].hand.length).toBe(3)
  })

  it('카드 뽑기 시 에너지가 1 소모된다', () => {
    const state = initializeGame()
    const next = drawCard(state)
    expect(next.players[0].energy).toBe(state.players[0].energy - 1)
  })

  it('턴 종료 시 다음 플레이어로 넘어간다', () => {
    const state = initializeGame()
    const next = endTurn(state)
    expect(next.currentPlayerIndex).toBe(1)
  })

  it('카드 사용 시 손패가 줄어든다', () => {
    let state = initializeGame()
    state.players[0].energy = 99
    const before = state.players[0].hand.length
    const next = useCard(state, 0)
    expect(next.players[0].hand.length).toBe(before - 1)
  })
})
