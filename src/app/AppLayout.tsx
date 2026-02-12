import { NavLink, Outlet } from 'react-router-dom'
import { useAppState } from './state/hooks'
import { calculateLevel, getCoinValueTotal } from '../game/scoring'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/play', label: 'Play' },
  { to: '/summary', label: 'Summary' },
  { to: '/workshop', label: 'Workshop' },
]

export function AppLayout() {
  const { player } = useAppState()
  const level = calculateLevel(player.totalXP)
  const walletValue = getCoinValueTotal(player.totalCoins)

  return (
    <div className="app-shell">
      <header className="app-header">
        <p className="app-subtitle">Math Quest</p>
        <h1 className="app-title">Learn, Play, Win Coins</h1>
        <div className="status-row" aria-label="Player status">
          <p className="status-chip">Level {level}</p>
          <p className="status-chip">XP {player.totalXP}</p>
          <p className="status-chip">Wallet ${walletValue}</p>
        </div>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <nav className="app-nav" aria-label="Primary">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `nav-link${isActive ? ' nav-link-active' : ''}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
