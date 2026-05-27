import './ScoreCard.css'

function ScoreCard({ score, systemName }) {
  const getClassification = (score) => {
    if (score < 51) return { label: 'Ruim', color: '#C0392B' }
    if (score < 70) return { label: 'OK', color: '#E67E22' }
    if (score < 80) return { label: 'Regular', color: '#F0A500' }
    if (score < 90) return { label: 'Bom', color: '#1E8449' }
    return { label: 'Excelente', color: '#0E6655' }
  }

  const classification = getClassification(score)

  return (
    <div className="score-card" style={{ borderTopColor: classification.color }}>
      <div className="score-content">
        <div className="score-info">
          <p className="system-name">Sistema: <strong>{systemName}</strong></p>
          <p className="score-label">Escore SUS</p>
          <div className="score-value" style={{ color: classification.color }}>
            {score}
          </div>
        </div>
        <div className="classification-badge" style={{ backgroundColor: classification.color }}>
          <span className="badge-label">{classification.label}</span>
        </div>
      </div>
      <div className="score-interpretation">
        <p className="interpretation-text">
          {score < 51 && 'Este sistema necessita de melhorias significativas em usabilidade.'}
          {score >= 51 && score < 70 && 'Este sistema tem usabilidade aceitável, mas com pontos de melhoria.'}
          {score >= 70 && score < 80 && 'Este sistema apresenta usabilidade satisfatória.'}
          {score >= 80 && score < 90 && 'Este sistema possui boa usabilidade e experiência do usuário.'}
          {score >= 90 && 'Este sistema apresenta excelente usabilidade e experiência do usuário.'}
        </p>
      </div>
    </div>
  )
}

export default ScoreCard
