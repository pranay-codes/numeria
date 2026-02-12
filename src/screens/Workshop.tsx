import { Link } from 'react-router-dom'
import { useAppDispatch, useAppState } from '../app/state/hooks'
import { getCoinValueTotal } from '../game/scoring'
import { WORKSHOP_HELPERS, WORKSHOP_SKINS } from '../game/workshop'

export function Workshop() {
  const { player } = useAppState()
  const dispatch = useAppDispatch()
  const walletValue = getCoinValueTotal(player.totalCoins)

  const [classicSkin] = WORKSHOP_SKINS
  const purchasableSkins = WORKSHOP_SKINS.filter((skin) => skin !== classicSkin)

  const purchaseSkin = (skinId: string, cost: number) => {
    if (player.inventory.skins.includes(skinId)) {
      dispatch({ type: 'player/selectSkin', skinId })
      return
    }

    if (walletValue < cost) {
      return
    }

    dispatch({ type: 'player/spendCoinValue', amount: cost })
    dispatch({ type: 'player/addOwnedSkin', skinId })
    dispatch({ type: 'player/selectSkin', skinId })
  }

  const purchaseHelper = (helper: 'extraTime' | 'hints', cost: number) => {
    if (walletValue < cost) {
      return
    }

    dispatch({ type: 'player/spendCoinValue', amount: cost })
    dispatch({ type: 'player/addHelperCharge', helper, amount: 1 })
  }

  return (
    <section className="screen-card">
      <h2>Workshop</h2>
      <p>Spend earned coin value on skins and helpers.</p>
      <p className="meta-text">
        Wallet: ${walletValue} | Coins ($1/$2/$3/$4): {player.totalCoins[1]}/
        {player.totalCoins[2]}/{player.totalCoins[3]}/{player.totalCoins[4]}
      </p>

      <h3 className="section-title">Owned Skins</h3>
      <div className="button-row">
        {player.inventory.skins.map((skinId) => (
          <button
            key={skinId}
            type="button"
            className={`button-link button-ghost${
              player.selectedSkin === skinId ? ' is-selected' : ''
            }`}
            onClick={() => dispatch({ type: 'player/selectSkin', skinId })}
          >
            {skinId}
          </button>
        ))}
      </div>

      <h3 className="section-title">Buy Skins</h3>
      <div className="shop-grid">
        {purchasableSkins.map((skin) => {
          const owned = player.inventory.skins.includes(skin.id)

          return (
            <div key={skin.id} className="shop-card">
              <p className="shop-name">{skin.label}</p>
              <p className="meta-text">Cost: ${skin.cost}</p>
              <button
                type="button"
                className="button-link button-ghost"
                onClick={() => purchaseSkin(skin.id, skin.cost)}
                disabled={!owned && walletValue < skin.cost}
              >
                {owned ? 'Select Skin' : 'Buy Skin'}
              </button>
            </div>
          )
        })}
      </div>

      <h3 className="section-title">Buy Helpers</h3>
      <div className="shop-grid">
        {WORKSHOP_HELPERS.map((helperItem) => (
          <div key={helperItem.id} className="shop-card">
            <p className="shop-name">{helperItem.label}</p>
            <p className="meta-text">{helperItem.description}</p>
            <p className="meta-text">Cost: ${helperItem.cost}</p>
            <p className="meta-text">
              Owned: {player.inventory.helpers[helperItem.id]}
            </p>
            <button
              type="button"
              className="button-link button-ghost"
              onClick={() => purchaseHelper(helperItem.id, helperItem.cost)}
              disabled={walletValue < helperItem.cost}
            >
              Buy {helperItem.label}
            </button>
          </div>
        ))}
      </div>

      <p className="meta-text">Selected: {player.selectedSkin}</p>
      <button
        type="button"
        className="button-link button-ghost"
        onClick={() => dispatch({ type: 'player/reset' })}
      >
        Reset Progress (Dev)
      </button>
      <Link to="/" className="button-link">
        Back Home
      </Link>
    </section>
  )
}
