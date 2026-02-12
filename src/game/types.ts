export type CoinValue = 1 | 2 | 3 | 4
export type Difficulty = 1 | 2 | 3 | 4
export type QuestionType = 'add' | 'sub' | 'mul' | 'div' | 'word' | 'geo'

export type TotalCoins = {
  1: number
  2: number
  3: number
  4: number
}

export type PlayerInventory = {
  skins: string[]
  helpers: {
    extraTime: number
    hints: number
  }
}

export type PlayerState = {
  totalXP: number
  totalCoins: TotalCoins
  inventory: PlayerInventory
  selectedSkin: string
  schemaVersion: 1
}

export type SessionMode = 'daily' | 'freeplay'

export type SessionAnswer = {
  questionId: string
  correct: boolean
  attempts: 1 | 2
  timedOut: boolean
}

export type SessionState = {
  seed: string
  mode: SessionMode
  questionCount: number
  currentIndex: number
  answers: SessionAnswer[]
  schemaVersion: 1
}

export type Question = {
  id: string
  type: QuestionType
  difficulty: Difficulty
  prompt: string
  choices?: string[]
  answer: string
  hint?: string
  explanation?: string
}
