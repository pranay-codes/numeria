import { generateQuestion } from './questionBank'
import type { SessionState, TotalCoins } from './types'

export const XP_PER_CORRECT_ANSWER = 1

export function calculateLevel(totalXP: number): number {
  if (totalXP <= 0) {
    return 1
  }

  return Math.floor(totalXP / 10) + 1
}

export function getCoinValueTotal(totalCoins: TotalCoins): number {
  return (
    totalCoins[1] * 1 +
    totalCoins[2] * 2 +
    totalCoins[3] * 3 +
    totalCoins[4] * 4
  )
}

export function createEmptyCoinBucket(): TotalCoins {
  return {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
  }
}

export function normalizeCoinValueToBuckets(totalValue: number): TotalCoins {
  const safeValue = Math.max(0, Math.floor(totalValue))
  let remainder = safeValue

  const coinBuckets = createEmptyCoinBucket()
  coinBuckets[4] = Math.floor(remainder / 4)
  remainder %= 4
  coinBuckets[3] = Math.floor(remainder / 3)
  remainder %= 3
  coinBuckets[2] = Math.floor(remainder / 2)
  remainder %= 2
  coinBuckets[1] = remainder

  return coinBuckets
}

export function spendCoinValue(
  totalCoins: TotalCoins,
  spendAmount: number,
): TotalCoins | null {
  const cost = Math.max(0, Math.floor(spendAmount))
  const walletValue = getCoinValueTotal(totalCoins)

  if (cost > walletValue) {
    return null
  }

  if (cost === 0) {
    return totalCoins
  }

  return normalizeCoinValueToBuckets(walletValue - cost)
}

export function getLevelProgress(totalXP: number): {
  level: number
  xpIntoLevel: number
  xpNeededForNextLevel: number
} {
  const safeXP = Math.max(0, Math.floor(totalXP))
  const level = calculateLevel(safeXP)
  const levelStartXP = (level - 1) * 10
  const nextLevelXP = level * 10

  return {
    level,
    xpIntoLevel: safeXP - levelStartXP,
    xpNeededForNextLevel: nextLevelXP - safeXP,
  }
}

export function getSessionEarnings(session: SessionState | null): {
  earnedXP: number
  earnedCoins: TotalCoins
  earnedCoinValue: number
} {
  if (!session) {
    return {
      earnedXP: 0,
      earnedCoins: createEmptyCoinBucket(),
      earnedCoinValue: 0,
    }
  }

  const earnedCoins = createEmptyCoinBucket()
  let earnedXP = 0

  session.answers.forEach((answer, index) => {
    if (!answer.correct) {
      return
    }

    const question = generateQuestion(session.seed, index)
    earnedXP += XP_PER_CORRECT_ANSWER
    earnedCoins[question.difficulty] += 1
  })

  return {
    earnedXP,
    earnedCoins,
    earnedCoinValue: getCoinValueTotal(earnedCoins),
  }
}
