import type { Difficulty, Question, QuestionType } from './types'

type RNG = () => number

function xmur3(seed: string): () => number {
  let hash = 1779033703 ^ seed.length

  for (let index = 0; index < seed.length; index += 1) {
    hash = Math.imul(hash ^ seed.charCodeAt(index), 3432918353)
    hash = (hash << 13) | (hash >>> 19)
  }

  return () => {
    hash = Math.imul(hash ^ (hash >>> 16), 2246822507)
    hash = Math.imul(hash ^ (hash >>> 13), 3266489909)
    hash ^= hash >>> 16
    return hash >>> 0
  }
}

function mulberry32(seed: number): RNG {
  let state = seed

  return () => {
    state += 0x6d2b79f5
    let output = state
    output = Math.imul(output ^ (output >>> 15), output | 1)
    output ^= output + Math.imul(output ^ (output >>> 7), output | 61)
    return ((output ^ (output >>> 14)) >>> 0) / 4294967296
  }
}

function createRngForQuestion(seed: string, questionIndex: number): RNG {
  const hashSeed = xmur3(`${seed}:${questionIndex}`)()
  return mulberry32(hashSeed)
}

const QUESTION_TYPES: QuestionType[] = ['add', 'sub', 'mul', 'div', 'word', 'geo']

function toDifficulty(questionIndex: number): Difficulty {
  return ((questionIndex % 4) + 1) as Difficulty
}

function toQuestionType(seed: string, questionIndex: number): QuestionType {
  const offset = xmur3(`${seed}:question-type`)() % QUESTION_TYPES.length
  return QUESTION_TYPES[(offset + questionIndex) % QUESTION_TYPES.length]
}

function randomInt(rng: RNG, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min
}

function getAddRangeByDifficulty(difficulty: Difficulty): [number, number] {
  if (difficulty === 1) {
    return [1, 9]
  }

  if (difficulty === 2) {
    return [10, 30]
  }

  if (difficulty === 3) {
    return [20, 70]
  }

  return [100, 400]
}

function getSubRangeByDifficulty(difficulty: Difficulty): [number, number] {
  if (difficulty === 1) {
    return [1, 12]
  }

  if (difficulty === 2) {
    return [10, 40]
  }

  if (difficulty === 3) {
    return [30, 90]
  }

  return [120, 500]
}

function getMulRangeByDifficulty(difficulty: Difficulty): [number, number] {
  if (difficulty === 1) {
    return [1, 6]
  }

  if (difficulty === 2) {
    return [3, 10]
  }

  if (difficulty === 3) {
    return [4, 12]
  }

  return [6, 20]
}

function getDivRangeByDifficulty(difficulty: Difficulty): [number, number] {
  if (difficulty === 1) {
    return [2, 5]
  }

  if (difficulty === 2) {
    return [3, 8]
  }

  if (difficulty === 3) {
    return [4, 10]
  }

  return [6, 12]
}

function buildAdditionQuestion(
  seed: string,
  questionIndex: number,
  difficulty: Difficulty,
  rng: RNG,
): Question {
  const [min, max] = getAddRangeByDifficulty(difficulty)
  const left = randomInt(rng, min, max)
  const right = randomInt(rng, min, max)
  const answer = left + right

  return {
    id: `${seed}-q${questionIndex}-add-${difficulty}-${left}-${right}`,
    type: 'add',
    difficulty,
    prompt: `${left} + ${right} = ?`,
    answer: String(answer),
    hint: 'Add the ones first, then combine the tens.',
    explanation: `${left} plus ${right} equals ${answer}.`,
  }
}

function buildSubtractionQuestion(
  seed: string,
  questionIndex: number,
  difficulty: Difficulty,
  rng: RNG,
): Question {
  const [min, max] = getSubRangeByDifficulty(difficulty)
  const left = randomInt(rng, min, max)
  const right = randomInt(rng, min, left)
  const answer = left - right

  return {
    id: `${seed}-q${questionIndex}-sub-${difficulty}-${left}-${right}`,
    type: 'sub',
    difficulty,
    prompt: `${left} - ${right} = ?`,
    answer: String(answer),
    hint: 'Count backward or break the number into tens and ones.',
    explanation: `${left} take away ${right} equals ${answer}.`,
  }
}

function buildMultiplicationQuestion(
  seed: string,
  questionIndex: number,
  difficulty: Difficulty,
  rng: RNG,
): Question {
  const [min, max] = getMulRangeByDifficulty(difficulty)
  const left = randomInt(rng, min, max)
  const right = randomInt(rng, min, max)
  const answer = left * right

  return {
    id: `${seed}-q${questionIndex}-mul-${difficulty}-${left}-${right}`,
    type: 'mul',
    difficulty,
    prompt: `${left} x ${right} = ?`,
    answer: String(answer),
    hint: 'Use skip counting or split into smaller groups.',
    explanation: `${left} multiplied by ${right} equals ${answer}.`,
  }
}

function buildDivisionQuestion(
  seed: string,
  questionIndex: number,
  difficulty: Difficulty,
  rng: RNG,
): Question {
  const [min, max] = getDivRangeByDifficulty(difficulty)
  const divisor = randomInt(rng, min, max)
  const quotient = randomInt(rng, min, max + difficulty * 2)
  const dividend = divisor * quotient

  return {
    id: `${seed}-q${questionIndex}-div-${difficulty}-${dividend}-${divisor}`,
    type: 'div',
    difficulty,
    prompt: `${dividend} / ${divisor} = ?`,
    answer: String(quotient),
    hint: 'Think: what number times the divisor gives the dividend?',
    explanation: `${dividend} divided by ${divisor} equals ${quotient}.`,
  }
}

function buildWordQuestion(
  seed: string,
  questionIndex: number,
  difficulty: Difficulty,
  rng: RNG,
): Question {
  const [smallMin, smallMax] = getAddRangeByDifficulty(difficulty)
  const [bigMin, bigMax] = getSubRangeByDifficulty(difficulty)
  const templateIndex = randomInt(rng, 0, 3)

  if (templateIndex === 0) {
    const first = randomInt(rng, smallMin, smallMax)
    const second = randomInt(rng, smallMin, smallMax)
    const answer = first + second

    return {
      id: `${seed}-q${questionIndex}-word-add-${difficulty}-${first}-${second}`,
      type: 'word',
      difficulty,
      prompt: `Ava has ${first} marbles and gets ${second} more. How many marbles does Ava have now?`,
      answer: String(answer),
      hint: 'Add both amounts together.',
      explanation: `${first} + ${second} = ${answer}.`,
    }
  }

  if (templateIndex === 1) {
    const total = randomInt(rng, bigMin, bigMax)
    const removed = randomInt(rng, smallMin, Math.min(smallMax, total))
    const answer = total - removed

    return {
      id: `${seed}-q${questionIndex}-word-sub-${difficulty}-${total}-${removed}`,
      type: 'word',
      difficulty,
      prompt: `Leo had ${total} stickers and gave ${removed} to a friend. How many stickers are left?`,
      answer: String(answer),
      hint: 'Subtract the amount given away.',
      explanation: `${total} - ${removed} = ${answer}.`,
    }
  }

  if (templateIndex === 2) {
    const groups = randomInt(rng, smallMin, smallMax)
    const eachGroup = randomInt(rng, smallMin, smallMax)
    const answer = groups * eachGroup

    return {
      id: `${seed}-q${questionIndex}-word-mul-${difficulty}-${groups}-${eachGroup}`,
      type: 'word',
      difficulty,
      prompt: `There are ${groups} bags with ${eachGroup} stars in each bag. How many stars in total?`,
      answer: String(answer),
      hint: 'Multiply number of bags by stars in each bag.',
      explanation: `${groups} x ${eachGroup} = ${answer}.`,
    }
  }

  const divisor = randomInt(rng, smallMin, smallMax)
  const quotient = randomInt(rng, smallMin, smallMax)
  const total = divisor * quotient

  return {
    id: `${seed}-q${questionIndex}-word-div-${difficulty}-${total}-${divisor}`,
    type: 'word',
    difficulty,
    prompt: `${total} pencils are shared equally among ${divisor} kids. How many pencils does each kid get?`,
    answer: String(quotient),
    hint: 'Divide total pencils by number of kids.',
    explanation: `${total} / ${divisor} = ${quotient}.`,
  }
}

function buildGeometryQuestion(
  seed: string,
  questionIndex: number,
  difficulty: Difficulty,
  rng: RNG,
): Question {
  const geometryType = randomInt(rng, 0, 2)

  if (geometryType === 0) {
    const shapes = [
      { name: 'triangle', sides: 3 },
      { name: 'square', sides: 4 },
      { name: 'pentagon', sides: 5 },
      { name: 'hexagon', sides: 6 },
    ]
    const selected = shapes[randomInt(rng, 0, shapes.length - 1)]

    return {
      id: `${seed}-q${questionIndex}-geo-name-${difficulty}-${selected.name}`,
      type: 'geo',
      difficulty,
      prompt: `What shape has ${selected.sides} sides?`,
      choices: ['triangle', 'square', 'pentagon', 'hexagon'],
      answer: selected.name,
      hint: 'Match the shape name to its number of sides.',
      explanation: `A ${selected.name} has ${selected.sides} sides.`,
    }
  }

  if (geometryType === 1) {
    const sideLength = randomInt(rng, 2 + difficulty, 4 + difficulty * 2)
    const perimeter = sideLength * 4

    return {
      id: `${seed}-q${questionIndex}-geo-perimeter-${difficulty}-${sideLength}`,
      type: 'geo',
      difficulty,
      prompt: `A square has side length ${sideLength}. What is its perimeter?`,
      answer: String(perimeter),
      hint: 'Perimeter of a square is 4 x side length.',
      explanation: `4 x ${sideLength} = ${perimeter}.`,
    }
  }

  const length = randomInt(rng, 2 + difficulty, 4 + difficulty * 2)
  const width = randomInt(rng, 2, 3 + difficulty)
  const area = length * width

  return {
    id: `${seed}-q${questionIndex}-geo-area-${difficulty}-${length}-${width}`,
    type: 'geo',
    difficulty,
    prompt: `A rectangle is ${length} units long and ${width} units wide. What is its area?`,
    answer: String(area),
    hint: 'Area of a rectangle is length x width.',
    explanation: `${length} x ${width} = ${area}.`,
  }
}

export function generateQuestion(seed: string, questionIndex: number): Question {
  const rng = createRngForQuestion(seed, questionIndex)
  const difficulty = toDifficulty(questionIndex)
  const questionType = toQuestionType(seed, questionIndex)

  if (questionType === 'add') {
    return buildAdditionQuestion(seed, questionIndex, difficulty, rng)
  }

  if (questionType === 'sub') {
    return buildSubtractionQuestion(seed, questionIndex, difficulty, rng)
  }

  if (questionType === 'mul') {
    return buildMultiplicationQuestion(seed, questionIndex, difficulty, rng)
  }

  if (questionType === 'div') {
    return buildDivisionQuestion(seed, questionIndex, difficulty, rng)
  }

  if (questionType === 'word') {
    return buildWordQuestion(seed, questionIndex, difficulty, rng)
  }

  return buildGeometryQuestion(seed, questionIndex, difficulty, rng)
}

