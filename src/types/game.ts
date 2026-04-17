export type QuantumConcept = 'superposition' | 'entanglement' | 'measurement' | 'interference'

export type CardTarget = 'self' | 'opponent' | 'both'

export interface Card {
  id: string
  name: string
  concept: QuantumConcept
  cost: number
  target: CardTarget
  description: string
  educationalNote: string
  effect: {
    energyDeltaSelf?: number
    energyDeltaOpponent?: number
    scoreDeltaSelf?: number
    scoreDeltaOpponent?: number
    focusDeltaSelf?: number
    focusDeltaOpponent?: number
    drawCards?: number
    forceDiscardOpponent?: number
  }
}

export interface PlayerState {
  id: number
  name: string
  energy: number
  score: number
  focus: number
  hand: Card[]
}

export interface GameState {
  players: PlayerState[]
  currentPlayerIndex: number
  deck: Card[]
  discardPile: Card[]
  logs: string[]
  turn: number
  winnerId: number | null
  maxTurns: number
}
