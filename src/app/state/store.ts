import { createContext, type Dispatch } from 'react'
import type { CoinValue, PlayerState, SessionState } from '../../game/types'
import { spendCoinValue } from '../../game/scoring'
import { createDefaultPlayerState, loadPlayerState, loadSessionState } from '../../storage/localStorage'

export type AppState = {
  player: PlayerState
  session: SessionState | null
}

export type AppAction =
  | { type: 'player/addXp'; amount: number }
  | { type: 'player/addCoin'; value: CoinValue }
  | { type: 'player/spendCoinValue'; amount: number }
  | { type: 'player/addOwnedSkin'; skinId: string }
  | { type: 'player/addHelperCharge'; helper: 'extraTime' | 'hints'; amount: number }
  | { type: 'player/selectSkin'; skinId: string }
  | { type: 'player/reset' }
  | { type: 'session/set'; session: SessionState }
  | { type: 'session/clear' }

export const AppStateContext = createContext<AppState | undefined>(undefined)
export const AppDispatchContext = createContext<Dispatch<AppAction> | undefined>(
  undefined,
)

export function createInitialState(): AppState {
  return {
    player: loadPlayerState(),
    session: loadSessionState(),
  }
}

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'player/addXp': {
      const amount = Math.max(0, Math.floor(action.amount))
      return {
        ...state,
        player: {
          ...state.player,
          totalXP: state.player.totalXP + amount,
        },
      }
    }

    case 'player/addCoin': {
      return {
        ...state,
        player: {
          ...state.player,
          totalCoins: {
            ...state.player.totalCoins,
            [action.value]: state.player.totalCoins[action.value] + 1,
          },
        },
      }
    }

    case 'player/spendCoinValue': {
      const updatedCoins = spendCoinValue(state.player.totalCoins, action.amount)

      if (!updatedCoins) {
        return state
      }

      return {
        ...state,
        player: {
          ...state.player,
          totalCoins: updatedCoins,
        },
      }
    }

    case 'player/addOwnedSkin': {
      if (state.player.inventory.skins.includes(action.skinId)) {
        return state
      }

      return {
        ...state,
        player: {
          ...state.player,
          inventory: {
            ...state.player.inventory,
            skins: [...state.player.inventory.skins, action.skinId],
          },
        },
      }
    }

    case 'player/addHelperCharge': {
      const amount = Math.max(0, Math.floor(action.amount))

      if (amount === 0) {
        return state
      }

      return {
        ...state,
        player: {
          ...state.player,
          inventory: {
            ...state.player.inventory,
            helpers: {
              ...state.player.inventory.helpers,
              [action.helper]:
                state.player.inventory.helpers[action.helper] + amount,
            },
          },
        },
      }
    }

    case 'player/selectSkin': {
      if (!state.player.inventory.skins.includes(action.skinId)) {
        return state
      }

      return {
        ...state,
        player: {
          ...state.player,
          selectedSkin: action.skinId,
        },
      }
    }

    case 'player/reset': {
      return {
        ...state,
        player: createDefaultPlayerState(),
      }
    }

    case 'session/set': {
      return {
        ...state,
        session: action.session,
      }
    }

    case 'session/clear': {
      return {
        ...state,
        session: null,
      }
    }

    default:
      return state
  }
}
