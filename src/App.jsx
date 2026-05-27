import { useState } from 'react'
import SUSForm from './components/SUSForm'
import ScoreCard from './components/ScoreCard'
import ScoreHistory from './components/ScoreHistory'
import './App.css'

function App() {
  const [history, setHistory] = useState([])
  const [lastScore, setLastScore] = useState(null)
  const [systemName, setSystemName] = useState('')

  const handleSubmit = (responses, name) => {
    setSystemName(name)
    const score = calculateSUSScore(responses)
    setLastScore(score)
    setHistory([...history, { score, systemName: name }])
  }

  const calculateSUSScore = (responses) => {
    let sum = 0
    responses.forEach((response, index) => {
      if (index % 2 === 0) {
        sum += response - 1
      } else {
        sum += 5 - response
      }
    })
    return Math.round(sum * 2.5 * 10) / 10
  }

  const clearHistory = () => {
    setHistory([])
    setLastScore(null)
    setSystemName('')
  }

  const averageScore = history.length > 0
    ? Math.round((history.reduce((acc, item) => acc + item.score, 0) / history.length) * 10) / 10
    : 0

  return (
    <div className="app-container">
      <header className="header">
        <h1>SUS Calc</h1>
        <p className="subtitle">System Usability Scale Calculator</p>
      </header>

      <main className="main-content">
        <SUSForm onSubmit={handleSubmit} />

        {lastScore !== null && (
          <ScoreCard score={lastScore} systemName={systemName} />
        )}

        {history.length > 0 && (
          <ScoreHistory
            history={history}
            average={averageScore}
            onClear={clearHistory}
          />
        )}
      </main>
    </div>
  )
}

export default App
