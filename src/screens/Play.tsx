import { useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppState } from '../app/state/hooks'
import { generateQuestion } from '../game/questionBank'
import { XP_PER_CORRECT_ANSWER, getSessionEarnings } from '../game/scoring'
import {
  DEFAULT_QUESTION_COUNT,
  createSessionSeed,
  isCorrectAnswer,
} from '../game/session'
import type { SessionAnswer, SessionState } from '../game/types'

export function Play() {
  const { session } = useAppState()
  const dispatch = useAppDispatch()
  const [answerInput, setAnswerInput] = useState('')
  const [resultMessage, setResultMessage] = useState<string | null>(null)

  const startSession = (mode: SessionState['mode']) => {
    dispatch({
      type: 'session/set',
      session: {
        seed: createSessionSeed(mode),
        mode,
        questionCount: DEFAULT_QUESTION_COUNT,
        currentIndex: 0,
        answers: [],
        schemaVersion: 1,
      },
    })
    setAnswerInput('')
    setResultMessage(null)
  }

  const activeQuestion = useMemo(() => {
    if (!session) {
      return null
    }

    if (session.currentIndex >= session.questionCount) {
      return null
    }

    return generateQuestion(session.seed, session.currentIndex)
  }, [session])

  const submitAnswer = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!session || !activeQuestion) {
      return
    }

    const correct = isCorrectAnswer(activeQuestion, answerInput)
    const answerRecord: SessionAnswer = {
      questionId: activeQuestion.id,
      correct,
      attempts: 1,
      timedOut: false,
    }

    if (correct) {
      dispatch({ type: 'player/addXp', amount: XP_PER_CORRECT_ANSWER })
      dispatch({ type: 'player/addCoin', value: activeQuestion.difficulty })
    }

    dispatch({
      type: 'session/set',
      session: {
        ...session,
        currentIndex: session.currentIndex + 1,
        answers: [...session.answers, answerRecord],
      },
    })

    setResultMessage(
      correct
        ? `Correct. +${XP_PER_CORRECT_ANSWER} XP and +$${activeQuestion.difficulty} coin value.`
        : `Not quite. Correct answer: ${activeQuestion.answer}`,
    )
    setAnswerInput('')
  }

  const correctCount =
    session?.answers.filter((answer) => answer.correct).length ?? 0
  const sessionEarnings = getSessionEarnings(session)
  const isSessionComplete =
    !!session && session.currentIndex >= session.questionCount
  const isTextAnswer = activeQuestion?.type === 'geo'

  return (
    <section className="screen-card">
      <h2>Play Session</h2>
      <p>
        Milestone 4: deterministic questions from all six MVP types.
      </p>
      <div className="button-row">
        <button
          type="button"
          className="button-link button-ghost"
          onClick={() => startSession('daily')}
        >
          Start Daily Session
        </button>
        <button
          type="button"
          className="button-link button-ghost"
          onClick={() => startSession('freeplay')}
        >
          Start Freeplay Session
        </button>
      </div>
      {session && (
        <>
          <p className="meta-text">Current seed: {session.seed}</p>
          <p className="progress-text">
            Progress: {session.currentIndex}/{session.questionCount} | Correct:{' '}
            {correctCount}
          </p>
          <p className="meta-text">
            Session rewards: {sessionEarnings.earnedXP} XP, $
            {sessionEarnings.earnedCoinValue}
          </p>
        </>
      )}
      {activeQuestion && (
        <div className="question-block">
          <h3 className="question-prompt">{activeQuestion.prompt}</h3>
          <p className="meta-text">Type: {activeQuestion.type.toUpperCase()}</p>
          <form className="answer-form" onSubmit={submitAnswer}>
            <input
              type="text"
              inputMode={isTextAnswer ? 'text' : 'numeric'}
              className="answer-input"
              value={answerInput}
              onChange={(event) => setAnswerInput(event.target.value)}
              aria-label="Your answer"
              placeholder="Your answer"
            />
            {activeQuestion.choices && (
              <div className="choice-row">
                {activeQuestion.choices.map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    className="choice-button"
                    onClick={() => setAnswerInput(choice)}
                  >
                    {choice}
                  </button>
                ))}
              </div>
            )}
            {activeQuestion.hint && (
              <p className="hint-text">Hint: {activeQuestion.hint}</p>
            )}
            <button type="submit" className="button-link">
              Submit Answer
            </button>
          </form>
        </div>
      )}
      {resultMessage && <p className="result-banner">{resultMessage}</p>}
      {isSessionComplete && (
        <p className="result-banner">Session complete. Check your summary.</p>
      )}
      <Link to="/summary" className="button-link">
        View Summary
      </Link>
    </section>
  )
}
