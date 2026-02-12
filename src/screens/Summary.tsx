import { Link } from 'react-router-dom'
import { useAppDispatch, useAppState } from '../app/state/hooks'
import { getCoinValueTotal, getLevelProgress, getSessionEarnings } from '../game/scoring'

export function Summary() {
  const { player, session } = useAppState()
  const dispatch = useAppDispatch()
  const levelProgress = getLevelProgress(player.totalXP)
  const correctCount =
    session?.answers.filter((answer) => answer.correct).length ?? 0
  const sessionEarnings = getSessionEarnings(session)
  const walletValue = getCoinValueTotal(player.totalCoins)

  return (
    <section className="screen-card">
      <h2>Session Summary</h2>
      <p>Session rewards now update XP, coins, and level progression.</p>
      <dl className="stats-grid">
        <div>
          <dt>Level</dt>
          <dd>{levelProgress.level}</dd>
        </div>
        <div>
          <dt>Total XP</dt>
          <dd>{player.totalXP}</dd>
        </div>
        <div>
          <dt>XP to next level</dt>
          <dd>{levelProgress.xpNeededForNextLevel}</dd>
        </div>
        <div>
          <dt>Wallet value</dt>
          <dd>${walletValue}</dd>
        </div>
        <div>
          <dt>Active mode</dt>
          <dd>{session?.mode ?? 'None'}</dd>
        </div>
        <div>
          <dt>Question count</dt>
          <dd>{session?.questionCount ?? 0}</dd>
        </div>
        <div>
          <dt>Answered</dt>
          <dd>{session?.answers.length ?? 0}</dd>
        </div>
        <div>
          <dt>Correct</dt>
          <dd>{correctCount}</dd>
        </div>
        <div>
          <dt>Session XP earned</dt>
          <dd>{sessionEarnings.earnedXP}</dd>
        </div>
        <div>
          <dt>Session coin value</dt>
          <dd>${sessionEarnings.earnedCoinValue}</dd>
        </div>
        <div>
          <dt>Coins ($1/$2/$3/$4)</dt>
          <dd>
            {player.totalCoins[1]}/{player.totalCoins[2]}/
            {player.totalCoins[3]}/{player.totalCoins[4]}
          </dd>
        </div>
      </dl>
      <button
        type="button"
        className="button-link button-ghost"
        onClick={() => dispatch({ type: 'session/clear' })}
      >
        Clear Active Session
      </button>
      <Link to="/workshop" className="button-link">
        Go to Workshop
      </Link>
    </section>
  )
}
