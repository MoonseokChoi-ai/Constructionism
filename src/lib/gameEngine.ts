import { CARD_LIBRARY } from '../data/cards'
import { Card, GameState, PlayerState } from '../types/game'

const STARTING_HAND = 3
const STARTING_ENERGY = 3
const STARTING_FOCUS = 2
const TARGET_SCORE = 15

export function shuffleCards(cards: Card[]): Card[] {
  const result = [...cards]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function normalizePlayer(player: PlayerState): PlayerState {
  return {
    ...player,
    energy: Math.max(0, player.energy),
    focus: Math.max(0, player.focus),
    score: Math.max(0, player.score),
  }
}

export function initializeGame(playerNames = ['플레이어 1', '플레이어 2']): GameState {
  const deck = shuffleCards([...CARD_LIBRARY, ...CARD_LIBRARY])
  const players: PlayerState[] = playerNames.map((name, idx) => ({
    id: idx + 1,
    name,
    energy: STARTING_ENERGY,
    score: 0,
    focus: STARTING_FOCUS,
    hand: deck.splice(0, STARTING_HAND),
  }))

  return {
    players,
    currentPlayerIndex: 0,
    deck,
    discardPile: [],
    logs: ['게임 시작! 각 플레이어는 초기 손패 3장으로 시작합니다.'],
    turn: 1,
    winnerId: null,
    maxTurns: 12,
  }
}

function drawFromDeck(state: GameState, playerIndex: number, count: number): GameState {
  const next = structuredClone(state)
  for (let i = 0; i < count; i += 1) {
    if (next.deck.length === 0) {
      if (next.discardPile.length === 0) {
        break
      }
      next.deck = shuffleCards(next.discardPile)
      next.discardPile = []
      next.logs.unshift('덱이 비어 버린 카드를 섞어 새 덱을 만들었습니다.')
    }
    const drawn = next.deck.shift()
    if (drawn) {
      next.players[playerIndex].hand.push(drawn)
    }
  }
  return next
}

function evaluateWinner(state: GameState): GameState {
  const next = structuredClone(state)
  const scoreWinner = next.players.find((player) => player.score >= TARGET_SCORE)
  if (scoreWinner) {
    next.winnerId = scoreWinner.id
    next.logs.unshift(`${scoreWinner.name}님이 목표 점수 ${TARGET_SCORE}점에 도달했습니다!`)
    return next
  }

  if (next.turn > next.maxTurns) {
    const sorted = [...next.players].sort((a, b) => b.score - a.score)
    if (sorted[0].score !== sorted[1].score) {
      next.winnerId = sorted[0].id
      next.logs.unshift(`최대 턴 종료! 점수 우위로 ${sorted[0].name}님이 승리했습니다.`)
    } else {
      next.logs.unshift('최대 턴 종료! 무승부입니다.')
    }
  }
  return next
}

export function drawCard(state: GameState): GameState {
  if (state.winnerId) return state
  const currentPlayer = state.players[state.currentPlayerIndex]
  if (currentPlayer.energy < 1) {
    return {
      ...state,
      logs: ['에너지가 부족하여 카드를 뽑을 수 없습니다.', ...state.logs],
    }
  }

  let next = structuredClone(state)
  next.players[next.currentPlayerIndex].energy -= 1
  next = drawFromDeck(next, next.currentPlayerIndex, 1)
  next.logs.unshift(`${currentPlayer.name}님이 카드를 1장 뽑았습니다. (에너지 -1)`)

  return next.players[next.currentPlayerIndex].hand.length ? next : state
}

export function useCard(state: GameState, handIndex: number): GameState {
  if (state.winnerId) return state
  const next = structuredClone(state)
  const activeIndex = next.currentPlayerIndex
  const opponentIndex = activeIndex === 0 ? 1 : 0
  const active = next.players[activeIndex]
  const opponent = next.players[opponentIndex]
  const card = active.hand[handIndex]

  if (!card) {
    next.logs.unshift('선택한 카드가 유효하지 않습니다.')
    return next
  }

  if (active.energy < card.cost) {
    next.logs.unshift(`${active.name}님은 에너지가 부족해 ${card.name} 카드를 사용할 수 없습니다.`)
    return next
  }

  active.energy -= card.cost
  active.energy += card.effect.energyDeltaSelf ?? 0
  active.score += card.effect.scoreDeltaSelf ?? 0
  active.focus += card.effect.focusDeltaSelf ?? 0

  opponent.energy += card.effect.energyDeltaOpponent ?? 0
  opponent.score += card.effect.scoreDeltaOpponent ?? 0
  opponent.focus += card.effect.focusDeltaOpponent ?? 0

  if (card.effect.forceDiscardOpponent && opponent.hand.length > 0) {
    const discardCount = Math.min(card.effect.forceDiscardOpponent, opponent.hand.length)
    const discarded = opponent.hand.splice(0, discardCount)
    next.discardPile.push(...discarded)
    next.logs.unshift(`${opponent.name}님이 카드 ${discardCount}장을 버렸습니다.`)
  }

  active.hand.splice(handIndex, 1)
  next.discardPile.push(card)

  if (card.effect.drawCards) {
    const afterDraw = drawFromDeck(next, activeIndex, card.effect.drawCards)
    afterDraw.logs.unshift(`${active.name}님이 ${card.name} 카드를 사용했습니다.`)
    afterDraw.players = afterDraw.players.map(normalizePlayer)
    return evaluateWinner(afterDraw)
  }

  next.logs.unshift(`${active.name}님이 ${card.name} 카드를 사용했습니다.`)
  next.players = next.players.map(normalizePlayer)
  return evaluateWinner(next)
}

export function endTurn(state: GameState): GameState {
  if (state.winnerId) return state
  const next = structuredClone(state)
  const active = next.players[next.currentPlayerIndex]
  active.energy += 2
  active.focus += 1

  next.currentPlayerIndex = next.currentPlayerIndex === 0 ? 1 : 0
  if (next.currentPlayerIndex === 0) {
    next.turn += 1
  }

  const current = next.players[next.currentPlayerIndex]
  next.logs.unshift(`${active.name}님 턴 종료. ${current.name}님 차례입니다.`)

  return evaluateWinner({
    ...next,
    players: next.players.map(normalizePlayer),
  })
}

export function getWinnerText(state: GameState): string {
  if (!state.winnerId) return ''
  const winner = state.players.find((player) => player.id === state.winnerId)
  return winner ? `🏁 게임 종료! ${winner.name} 승리` : '🏁 게임 종료!'
}

export const GAME_CONSTANTS = {
  targetScore: TARGET_SCORE,
  maxTurns: 12,
}
