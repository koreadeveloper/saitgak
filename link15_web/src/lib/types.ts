export type Category = 'presentation' | 'portfolio' | 'language' | 'study' | 'coding' | 'writing' | 'interview' | 'design'

export interface Person {
  photoUrl?: string
  isExample?: boolean
  availability?: string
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

export interface SummarySegment {
  start: string
  end?: string
  title: string
  overview: string
  details: string[]
  takeaway?: string
  kind: 'discussion' | 'feedback' | 'agreement'
}

export interface SessionSummary {
  timeline?: SummarySegment[]
  points: { text: string; at: string }[]
  agreements: { text: string; at: string }[]
  openQuestions: string[]
  suggestions: string[]
  source: 'example' | 'speech'
  generatedAt: number
}

export interface ActivityRecord {
  summary: string
  activities: string
  nextSteps: { text: string; due: string; completed?: boolean }[]
  source: 'manual' | 'example'
  updatedAt: number
}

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
  isExample?: boolean
  aiSummary?: SessionSummary
  record?: ActivityRecord
  completedAt?: number
  startedAt?: number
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
  dateISO?: string
  raw: string
  category: Category
  dateLabel: string
  time: string
  spot: string
  reward: number
}
