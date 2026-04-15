import './index.css'

const WinOrLoseCard = props => {
  const {score, totalScore, isWon, onResetGame} = props

  const imageUrl = isWon
    ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'

  const resultText = isWon ? 'You Won' : 'You Lose'

  return (
    <div className="result-container">
      <div>
        <h1>{resultText}</h1>

        {isWon ? (
          <>
            <p>Best Score</p>
            <p>
              {score}/{totalScore}
            </p>
          </>
        ) : (
          <>
            <p>Score</p>
            <p>
              {score}/{totalScore}
            </p>
          </>
        )}

        <button type="button" onClick={onResetGame}>
          Play Again
        </button>
      </div>

      <img src={imageUrl} alt="win or lose" className="result-img" />
    </div>
  )
}

export default WinOrLoseCard
