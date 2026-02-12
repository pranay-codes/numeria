export type WorkshopSkinItem = {
  id: string
  label: string
  cost: number
}

export type WorkshopHelperItem = {
  id: 'extraTime' | 'hints'
  label: string
  cost: number
  description: string
}

export const WORKSHOP_SKINS: WorkshopSkinItem[] = [
  { id: 'classic-blue', label: 'Classic Blue', cost: 0 },
  { id: 'sunrise-orange', label: 'Sunrise Orange', cost: 12 },
  { id: 'forest-green', label: 'Forest Green', cost: 16 },
]

export const WORKSHOP_HELPERS: WorkshopHelperItem[] = [
  {
    id: 'extraTime',
    label: '+10 Seconds',
    cost: 5,
    description: 'Adds 10 seconds to one question.',
  },
  {
    id: 'hints',
    label: 'Hint',
    cost: 7,
    description: 'Unlocks one hint use during a question.',
  },
]
