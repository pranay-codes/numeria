import { Link } from 'react-router-dom'
import { useAppState } from '../app/state/hooks'
import { getCoinValueTotal } from '../game/scoring'

export function Home() {
  const { player } = useAppState()
  const walletValue = getCoinValueTotal(player.totalCoins)

  return (
    <section className="screen-card">
      <h2>Welcome, Explorer</h2>
      <p>
        Start your daily challenge and practice maths with quick, fun
        questions.
      </p>
      <dl className="stats-grid">
        <div>
          <dt>Selected skin</dt>
          <dd>{player.selectedSkin}</dd>
        </div>
        <div>
          <dt>Wallet total</dt>
          <dd>${walletValue}</dd>
        </div>
        <div>
          <dt>+10s helpers</dt>
          <dd>{player.inventory.helpers.extraTime}</dd>
        </div>
        <div>
          <dt>Hint helpers</dt>
          <dd>{player.inventory.helpers.hints}</dd>
        </div>
      </dl>
      <Link to="/play" className="button-link">
        Start Playing
      </Link>
    </section>
  )
}
