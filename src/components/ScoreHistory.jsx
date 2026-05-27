import './ScoreHistory.css'

function ScoreHistory({ history, average, onClear }) {
  const getRowColor = (score) => {
    if (score < 51) return '#C0392B'
    if (score < 70) return '#E67E22'
    if (score < 80) return '#F0A500'
    if (score < 90) return '#1E8449'
    return '#0E6655'
  }

  const getClassification = (score) => {
    if (score < 51) return 'Ruim'
    if (score < 70) return 'OK'
    if (score < 80) return 'Regular'
    if (score < 90) return 'Bom'
    return 'Excelente'
  }

  return (
    <div className="score-history">
      <div className="history-header">
        <h3>Histórico de Respondentes</h3>
        <button className="clear-btn" onClick={onClear}>
          Limpar Histórico
        </button>
      </div>

      <div className="history-table-wrapper">
        <table className="history-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Sistema/Produto</th>
              <th>Escore</th>
              <th>Classificação</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item, index) => (
              <tr key={index} className="history-row">
                <td className="row-number">{index + 1}</td>
                <td className="row-system">{item.systemName}</td>
                <td className="row-score">
                  <span style={{ color: getRowColor(item.score) }} className="score-highlight">
                    {item.score}
                  </span>
                </td>
                <td className="row-classification">
                  <span
                    className="classification-tag"
                    style={{ backgroundColor: getRowColor(item.score) }}
                  >
                    {getClassification(item.score)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="average-section">
        <p className="average-label">Média Geral dos Escores:</p>
        <p className="average-value">{average}</p>
      </div>
    </div>
  )
}

export default ScoreHistory
