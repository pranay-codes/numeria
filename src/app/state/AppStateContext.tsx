import { useEffect, useMemo, useReducer, type ReactNode } from 'react'
import {
  clearSessionState,
  savePlayerState,
  saveSessionState,
} from '../../storage/localStorage'
import {
  AppDispatchContext,
  AppStateContext,
  appReducer,
  createInitialState,
} from './store'

type AppStateProviderProps = {
  children: ReactNode
}

export function AppStateProvider({ children }: AppStateProviderProps) {
  const [state, dispatch] = useReducer(appReducer, undefined, createInitialState)

  useEffect(() => {
    savePlayerState(state.player)
  }, [state.player])

  useEffect(() => {
    if (state.session) {
      saveSessionState(state.session)
      return
    }

    clearSessionState()
  }, [state.session])

  const value = useMemo(() => state, [state])

  return (
    <AppStateContext.Provider value={value}>
      <AppDispatchContext.Provider value={dispatch}>
        {children}
      </AppDispatchContext.Provider>
    </AppStateContext.Provider>
  )
}
