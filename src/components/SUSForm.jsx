import { useState } from 'react'
import './SUSForm.css'

const susQuestions = [
  'Eu acho que gostaria de usar este sistema com frequência.',
  'Eu acho o sistema desnecessariamente complexo.',
  'Eu achei o sistema fácil de usar.',
  'Eu acho que precisaria de apoio de uma pessoa técnica para usar este sistema.',
  'Eu acho que as várias funções deste sistema estão bem integradas.',
  'Eu acho que há muita inconsistência neste sistema.',
  'Eu imagino que a maioria das pessoas aprenderia a usar este sistema rapidamente.',
  'Eu achei o sistema muito complicado de usar.',
  'Eu me senti muito confiante usando o sistema.',
  'Eu precisaria aprender muitas coisas antes de conseguir usar este sistema.'
]

function SUSForm({ onSubmit }) {
  const [systemName, setSystemName] = useState('')
  const [responses, setResponses] = useState(Array(10).fill(0))
  const [error, setError] = useState('')

  const handleNameChange = (e) => {
    setSystemName(e.target.value)
    setError('')
  }

  const handleResponseChange = (index, value) => {
    const newResponses = [...responses]
    newResponses[index] = parseInt(value)
    setResponses(newResponses)
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!systemName.trim()) {
      setError('Por favor, informe o nome do sistema ou produto.')
      return
    }

    if (responses.includes(0)) {
      setError('Por favor, responda todas as dez afirmações.')
      return
    }

    onSubmit(responses, systemName.trim())
    setSystemName('')
    setResponses(Array(10).fill(0))
    setError('')
  }

  const isComplete = systemName.trim() && !responses.includes(0)

  return (
    <form className="sus-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h2>Questionário SUS</h2>
        <p className="form-instruction">Informe o sistema/produto a ser avaliado e responda às afirmações abaixo.</p>
      </div>

      <div className="system-name-group">
        <label htmlFor="systemName">Nome do Sistema/Produto</label>
        <input
          id="systemName"
          type="text"
          value={systemName}
          onChange={handleNameChange}
          placeholder="Ex: Meu Aplicativo, Website XYZ..."
          className="system-input"
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="questions-container">
        {susQuestions.map((question, index) => (
          <div key={index} className="question-item">
            <div className="question-number">
              {index + 1}. {question}
            </div>
            <div className="likert-scale">
              {[1, 2, 3, 4, 5].map((value) => (
                <label key={value} className="radio-option">
                  <input
                    type="radio"
                    name={`question-${index}`}
                    value={value}
                    checked={responses[index] === value}
                    onChange={() => handleResponseChange(index, value)}
                  />
                  <span className="radio-label">{value}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="form-footer">
        <p className="scale-legend">
          <strong>Escala:</strong> 1 = Discordo Totalmente | 5 = Concordo Totalmente
        </p>
        <button
          type="submit"
          className={`submit-btn ${isComplete ? 'enabled' : 'disabled'}`}
          disabled={!isComplete}
        >
          Calcular Escore SUS
        </button>
      </div>
    </form>
  )
}

export default SUSForm
