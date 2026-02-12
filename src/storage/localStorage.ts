import type { PlayerState, SessionState, TotalCoins } from '../game/types'

const PLAYER_STATE_KEY = 'mq.v1.playerState'
const SESSION_STATE_KEY = 'mq.v1.sessionState'

function createDefaultTotalCoins(): TotalCoins {
  return {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
  }
}

export function createDefaultPlayerState(): PlayerState {
  return {
    totalXP: 0,
    totalCoins: createDefaultTotalCoins(),
    inventory: {
      skins: ['classic-blue'],
      helpers: {
        extraTime: 0,
        hints: 0,
      },
    },
    selectedSkin: 'classic-blue',
    schemaVersion: 1,
  }
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function parseStoredJSON(rawValue: string | null): unknown {
  if (!rawValue) {
    return null
  }

  try {
    return JSON.parse(rawValue) as unknown
  } catch {
    return null
  }
}

function toNonNegativeNumber(value: unknown, fallback: number): number {
  if (typeof value !== 'number' || Number.isNaN(value) || value < 0) {
    return fallback
  }

  return Math.floor(value)
}

function toTotalCoins(value: unknown): TotalCoins {
  if (!isObject(value)) {
    return createDefaultTotalCoins()
  }

  return {
    1: toNonNegativeNumber(value[1], 0),
    2: toNonNegativeNumber(value[2], 0),
    3: toNonNegativeNumber(value[3], 0),
    4: toNonNegativeNumber(value[4], 0),
  }
}

function migratePlayerState(raw: unknown): PlayerState | null {
  if (!isObject(raw)) {
    return null
  }

  const totalXP = toNonNegativeNumber(raw.totalXP, 0)
  const totalCoins = toTotalCoins(raw.totalCoins)

  const inventory = isObject(raw.inventory) ? raw.inventory : {}
  const helpers = isObject(inventory.helpers) ? inventory.helpers : {}
  const skins = Array.isArray(inventory.skins)
    ? inventory.skins.filter((skin): skin is string => typeof skin === 'string')
    : []

  const safeSkins = skins.length > 0 ? skins : ['classic-blue']
  const selectedSkin =
    typeof raw.selectedSkin === 'string' && safeSkins.includes(raw.selectedSkin)
      ? raw.selectedSkin
      : safeSkins[0]

  return {
    totalXP,
    totalCoins,
    inventory: {
      skins: safeSkins,
      helpers: {
        extraTime: toNonNegativeNumber(helpers.extraTime, 0),
        hints: toNonNegativeNumber(helpers.hints, 0),
      },
    },
    selectedSkin,
    schemaVersion: 1,
  }
}

function migrateSessionState(raw: unknown): SessionState | null {
  if (!isObject(raw)) {
    return null
  }

  const seed = typeof raw.seed === 'string' ? raw.seed : ''
  const mode = raw.mode === 'freeplay' ? 'freeplay' : 'daily'
  const questionCount = toNonNegativeNumber(raw.questionCount, 0)
  const currentIndex = toNonNegativeNumber(raw.currentIndex, 0)

  const answers = Array.isArray(raw.answers)
    ? raw.answers.flatMap((answer): SessionState['answers'] => {
        if (!isObject(answer)) {
          return []
        }

        const questionId =
          typeof answer.questionId === 'string' ? answer.questionId : ''
        const attempts = answer.attempts === 2 ? 2 : 1

        return [
          {
            questionId,
            correct: answer.correct === true,
            attempts,
            timedOut: answer.timedOut === true,
          },
        ]
      })
    : []

  if (!seed) {
    return null
  }

  return {
    seed,
    mode,
    questionCount,
    currentIndex,
    answers,
    schemaVersion: 1,
  }
}

export function loadPlayerState(): PlayerState {
  if (typeof window === 'undefined') {
    return createDefaultPlayerState()
  }

  const parsed = parseStoredJSON(window.localStorage.getItem(PLAYER_STATE_KEY))
  return migratePlayerState(parsed) ?? createDefaultPlayerState()
}

export function savePlayerState(state: PlayerState): void {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(PLAYER_STATE_KEY, JSON.stringify(state))
}

export function loadSessionState(): SessionState | null {
  if (typeof window === 'undefined') {
    return null
  }

  const parsed = parseStoredJSON(window.localStorage.getItem(SESSION_STATE_KEY))
  return migrateSessionState(parsed)
}

export function saveSessionState(state: SessionState): void {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(SESSION_STATE_KEY, JSON.stringify(state))
}

export function clearSessionState(): void {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.removeItem(SESSION_STATE_KEY)
}
