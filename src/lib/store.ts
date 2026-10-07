import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  AppNotification,
  LedgerEntry,
  PendingRequest,
  Session,
} from './types'

const uid = () => Math.random().toString(36).slice(2, 10)

interface AppState {
  onboarded: boolean
  points: number
  escrow: number
  ledger: LedgerEntry[]
  sessions: Session[]
  notifications: AppNotification[]
  pendingRequest: PendingRequest | null
  actionsDone: { text: string; due: string }[]

  completeOnboarding: () => void
  setPendingRequest: (r: PendingRequest) => void
  createSession: (personId: string) => string
  checkIn: (id: string, who: 'me' | 'them') => void
  setRecordConsent: (id: string, v: boolean) => void
  startSession: (id: string) => void
  finishSession: (id: string, rating?: number) => void
  cancelSession: (id: string) => void
  saveActions: (a: { text: string; due: string }[]) => void
  addNotification: (n: Omit<AppNotification, 'id' | 'at' | 'read'>) => void
  markAllRead: () => void
  reset: () => void
}

const seed = () => {
  const now = Date.now()
  const sessions: Session[] = [
    {
      id: 's-seed-1',
      personId: 'p1',
      category: 'presentation',
      requestText: '3분 발표를 듣고, 이해가 어려운 부분 3가지를 알려주세요.',
      dateLabel: '오늘',
      time: '오후 3:00',
      spot: 'Link Spot A · 중앙도서관 2F',
      reward: 5000,
      status: 'confirmed',
      myCheckIn: false,
      theirCheckIn: false,
      recordConsent: null,
      recording: false,
      createdAt: now - 3600000,
    },
    {
      id: 's-seed-2',
      personId: 'p2',
      category: 'portfolio',
      requestText: '포트폴리오 첫 페이지의 핵심 메시지가 잘 전달되는지 봐주세요.',
      dateLabel: '어제',
      time: '오후 5:00',
      spot: 'Link Spot B · 학생회관 1F',
      reward: 5000,
      status: 'done',
      myCheckIn: true,
      theirCheckIn: true,
      recordConsent: true,
      recording: false,
      createdAt: now - 172800000,
    },
  ]
  const notifications: AppNotification[] = [
    { id: uid(), type: 'match', title: '매칭이 확정되었어요!', body: '김서연님과의 세션이 오늘 오후 3:00에 예정되어 있어요.', at: now - 3600000, read: false },
    { id: uid(), type: 'session', title: '세션이 10분 후 시작돼요', body: 'Link Spot A에서 QR로 체크인해주세요.', at: now - 600000, read: false },
    { id: uid(), type: 'review', title: '이준호님이 리뷰를 남겼어요', body: '"15분이 짧게 느껴질 만큼 밀도 있는 세션이었어요"', at: now - 7200000, read: true },
    { id: uid(), type: 'reward', title: '보상 5,000P가 이전되었어요', body: '어제 진행된 세션의 리워드가 정산되었어요.', at: now - 90000000, read: true },
    { id: uid(), type: 'system', title: '새로운 추천 상대가 있어요!', body: '언어 연습 분야에 92% 매칭 상대가 등록됐어요.', at: now - 100000000, read: true },
  ]
  const ledger: LedgerEntry[] = [
    { id: uid(), label: '데모 마일리지 충전', amount: 20000, type: 'charge', at: now - 604800000 },
    { id: uid(), label: '세션 보상 보류 · 김서연', amount: -5000, type: 'escrow', at: now - 3600000 },
    { id: uid(), label: '세션 보상 이전 · 이준호', amount: -5000, type: 'transfer', at: now - 90000000 },
  ]
  return {
    onboarded: false,
    points: 10000,
    escrow: 5000,
    ledger,
    sessions,
    notifications,
    pendingRequest: null,
    actionsDone: [],
  }
}

export const useApp = create<AppState>()(
  persist(
    (set, get) => ({
      ...seed(),

      completeOnboarding: () => set({ onboarded: true }),

      setPendingRequest: (r) => set({ pendingRequest: r }),

      createSession: (personId) => {
        const { pendingRequest, points, sessions, notifications, ledger, escrow } = get()
        if (!pendingRequest) return ''
        const reward = pendingRequest.reward
        const s: Session = {
          id: uid(),
          personId,
          category: pendingRequest.category,
          requestText: pendingRequest.raw,
          dateLabel: pendingRequest.dateLabel,
          time: pendingRequest.time,
          spot: pendingRequest.spot,
          reward,
          status: 'confirmed',
          myCheckIn: false,
          theirCheckIn: false,
          recordConsent: null,
          recording: false,
          createdAt: Date.now(),
        }
        set({
          sessions: [s, ...sessions],
          points: reward > 0 ? points - reward : points,
          escrow: escrow + reward,
          ledger:
            reward > 0
              ? [
                  { id: uid(), label: `세션 보상 보류`, amount: -reward, type: 'escrow', at: Date.now() },
                  ...ledger,
                ]
              : ledger,
          notifications: [
            { id: uid(), type: 'match', title: '매칭이 확정되었어요!', body: `${s.dateLabel} ${s.time}에 세션이 예정되어 있어요.`, at: Date.now(), read: false },
            ...notifications,
          ],
          pendingRequest: null,
        })
        return s.id
      },

      checkIn: (id, who) =>
        set((st) => ({
          sessions: st.sessions.map((s) =>
            s.id === id
              ? who === 'me'
                ? { ...s, myCheckIn: true }
                : { ...s, theirCheckIn: true }
              : s,
          ),
        })),

      setRecordConsent: (id, v) =>
        set((st) => ({
          sessions: st.sessions.map((s) =>
            s.id === id ? { ...s, recordConsent: v, recording: v } : s,
          ),
        })),

      startSession: (id) =>
        set((st) => ({
          sessions: st.sessions.map((s) =>
            s.id === id ? { ...s, status: 'in-progress' } : s,
          ),
        })),

      finishSession: (id) =>
        set((st) => {
          const s = st.sessions.find((x) => x.id === id)
          if (!s) return st
          const reward = s.reward
          return {
            sessions: st.sessions.map((x) =>
              x.id === id ? { ...x, status: 'done', recording: false } : x,
            ),
            escrow: Math.max(0, st.escrow - reward),
            ledger:
              reward > 0
                ? [
                    { id: uid(), label: '세션 보상 이전', amount: -reward, type: 'transfer', at: Date.now() },
                    ...st.ledger,
                  ]
                : st.ledger,
            notifications: [
              ...(reward > 0
                ? [{ id: uid(), type: 'reward' as const, title: `보상 ${reward.toLocaleString()}P가 이전되었어요`, body: '세션이 완료되어 보류된 리워드가 정산되었어요.', at: Date.now(), read: false }]
                : []),
              { id: uid(), type: 'review' as const, title: 'AI 회고가 도착했어요', body: '오늘 세션의 회고 초안을 검토해주세요.', at: Date.now(), read: false },
              ...st.notifications,
            ],
          }
        }),

      cancelSession: (id) =>
        set((st) => {
          const s = st.sessions.find((x) => x.id === id)
          if (!s) return st
          const reward = s.reward
          return {
            sessions: st.sessions.map((x) =>
              x.id === id ? { ...x, status: 'cancelled' } : x,
            ),
            points: st.points + reward,
            escrow: Math.max(0, st.escrow - reward),
            ledger:
              reward > 0
                ? [
                    { id: uid(), label: '세션 취소 · 보상 복원', amount: reward, type: 'restore', at: Date.now() },
                    ...st.ledger,
                  ]
                : st.ledger,
          }
        }),

      saveActions: (a) => set({ actionsDone: a }),

      addNotification: (n) =>
        set((st) => ({
          notifications: [
            { id: uid(), at: Date.now(), read: false, ...n },
            ...st.notifications,
          ],
        })),

      markAllRead: () =>
        set((st) => ({
          notifications: st.notifications.map((n) => ({ ...n, read: true })),
        })),

      reset: () => set(seed()),
    }),
    { name: 'link15-store' },
  ),
)
