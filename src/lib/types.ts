export type Category = 'presentation' | 'portfolio' | 'language' | 'study'

export interface Person {
  id: string
  name: string
  major: string
  year: string
  rating: number
  reviewCount: number
  sessions: number
  tags: string[]
  categories: Category[]
  bio: string
  reviews: { author: string; rating: number; date: string; text: string }[]
  gradient: [string, string]
  online?: boolean
  matchReasons: string[]
}

export type SessionStatus = 'confirmed' | 'in-progress' | 'done' | 'cancelled'

export interface Session {
  id: string
  personId: string
  category: Category
  requestText: string
  dateLabel: string
  time: string
  spot: string
  reward: number
  status: SessionStatus
  myCheckIn: boolean
  theirCheckIn: boolean
  recordConsent: boolean | null
  recording: boolean
  createdAt: number
}

export interface AppNotification {
  id: string
  type: 'match' | 'session' | 'review' | 'reward' | 'system'
  title: string
  body: string
  at: number
  read: boolean
}

export interface LedgerEntry {
  id: string
  label: string
  amount: number
  type: 'charge' | 'escrow' | 'transfer' | 'restore' | 'earn'
  at: number
}

export interface PendingRequest {
  raw: string
  category: Category
  dateLabel: string
  time: string
  spot: string
  reward: number
}
