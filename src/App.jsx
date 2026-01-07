import { useState } from 'react'
import WelcomeScreen from './components/WelcomeScreen'
import QuizScreen from './components/QuizScreen'
import './App.css'

function App() {
  const [gameStarted, setGameStarted] = useState(false)
  const [key, setKey] = useState(0)

  const handleStart = () => {
    setGameStarted(true)
  }

  const handleRestart = () => {
    setKey(prev => prev + 1)
    setGameStarted(false)
  }

  return (
    <>
      {!gameStarted ? (
        <WelcomeScreen onStart={handleStart} />
      ) : (
        <QuizScreen key={key} onRestart={handleRestart} />
      )}
    </>
  )
}

export default App
