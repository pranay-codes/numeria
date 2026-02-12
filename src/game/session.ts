import type { Question, SessionMode } from './types'

export const DEFAULT_QUESTION_COUNT = 5

export function createSessionSeed(mode: SessionMode, now = new Date()): string {
  const timestamp = now.toISOString()

  if (mode === 'daily') {
    const day = timestamp.slice(0, 10)
    return `daily-${day}`
  }

  return `freeplay-${timestamp}`
}

export function isCorrectAnswer(question: Question, userInput: string): boolean {
  const normalizedInput = userInput.trim()

  if (!normalizedInput) {
    return false
  }

  if (
    question.type === 'add' ||
    question.type === 'sub' ||
    question.type === 'mul' ||
    question.type === 'div' ||
    question.type === 'word'
  ) {
    const userValue = Number(normalizedInput)
    const answerValue = Number(question.answer)
    return Number.isFinite(userValue) && userValue === answerValue
  }

  const normalizedAnswer = question.answer.trim().toLowerCase()
  return normalizedInput.toLowerCase() === normalizedAnswer
}
