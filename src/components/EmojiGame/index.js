import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

class EmojiGame extends Component {
  state = {
    score: 0,
    topScore: 0,
    clickedEmojis: [],
    isGameOver: false,
    isWon: false,
  }

  shuffleEmojis = list => list.sort(() => Math.random() - 0.5)

  onClickEmoji = id => {
    const {clickedEmojis, score, topScore} = this.state
    const {emojisList} = this.props

    if (clickedEmojis.includes(id)) {
      this.setState({
        isGameOver: true,
        isWon: false,
        topScore: Math.max(score, topScore),
      })
    } else {
      const newScore = score + 1
      const isWon = newScore === emojisList.length

      this.setState({
        clickedEmojis: [...clickedEmojis, id],
        score: newScore,
        isGameOver: isWon,
        isWon: isWon,
        topScore: isWon ? newScore : topScore,
      })
    }
  }

  onResetGame = () => {
    this.setState({
      score: 0,
      clickedEmojis: [],
      isGameOver: false,
      isWon: false,
    })
  }

  render() {
    const {score, topScore, isGameOver, isWon} = this.state
    const {emojisList} = this.props

    const shuffledList = this.shuffleEmojis([...emojisList])

    return (
      <div className="app-container">
        <NavBar score={score} topScore={topScore} isGameOver={isGameOver} />

        {isGameOver ? (
          <WinOrLoseCard
            score={score}
            totalScore={emojisList.length}
            isWon={isWon}
            onResetGame={this.onResetGame}
          />
        ) : (
          <ul className="emoji-list">
            {shuffledList.map(each => (
              <EmojiCard
                key={each.id}
                emojiDetails={each}
                onClickEmoji={this.onClickEmoji}
              />
            ))}
          </ul>
        )}
      </div>
    )
  }
}

export default EmojiGame
