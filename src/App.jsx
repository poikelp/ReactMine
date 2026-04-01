import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import GameController from './Components/GameController'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <GameController></GameController>
    </>
  )
}

export default App
