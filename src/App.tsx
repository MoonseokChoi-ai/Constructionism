import { useState } from 'react'
import { Layout } from './components/Layout'
import { CardDexScreen } from './screens/CardDexScreen'
import { HomeScreen } from './screens/HomeScreen'
import { PlayScreen, createInitialState } from './screens/PlayScreen'
import { RulesScreen } from './screens/RulesScreen'
import { GameState } from './types/game'

type Screen = 'home' | 'rules' | 'play' | 'card-dex'

function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [gameState, setGameState] = useState<GameState>(() => createInitialState())

  const resetGame = () => {
    setGameState(createInitialState())
    setScreen('play')
  }

  return (
    <Layout
      title="양자 보드게임 규칙 시뮬레이터"
      subtitle="교육용 프로토타입 · 중학생/예비교사 수업 시연용 · 프론트엔드 단독 실행"
    >
      <nav className="flex gap-2">
        <button type="button" onClick={() => setScreen('home')} className="rounded-lg bg-white px-3 py-2 text-sm shadow-sm">
          홈
        </button>
        <button type="button" onClick={() => setScreen('rules')} className="rounded-lg bg-white px-3 py-2 text-sm shadow-sm">
          규칙 설명
        </button>
        <button type="button" onClick={() => setScreen('play')} className="rounded-lg bg-white px-3 py-2 text-sm shadow-sm">
          플레이
        </button>
        <button type="button" onClick={() => setScreen('card-dex')} className="rounded-lg bg-white px-3 py-2 text-sm shadow-sm">
          카드 도감
        </button>
      </nav>

      {screen === 'home' && <HomeScreen onStart={() => setScreen('play')} onOpenRules={() => setScreen('rules')} />}
      {screen === 'rules' && <RulesScreen onStart={() => setScreen('play')} />}
      {screen === 'play' && <PlayScreen state={gameState} setState={setGameState} onReset={resetGame} />}
      {screen === 'card-dex' && <CardDexScreen />}
    </Layout>
  )
}

export default App
