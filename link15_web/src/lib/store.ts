import { exampleTimeline } from './summaryTimeline.ts'
import { AI_REVIEWS } from './data.ts'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  ActivityRecord,
  AppNotification,
  LedgerEntry,
  PendingRequest,
  Session,
} from './types'

const uid = () => crypto.randomUUID()

interface TestRequest {
  id: string
  personId: string
  draft: PendingRequest
  status: 'pending' | 'accepted' | 'rejected'
  sessionId?: string
}

interface AppState {
  requests: TestRequest[]
  reviews: { sessionId: string; rating: number; text: string; chips: string[] }[]
  submitRequest: (personId: string) => string
  acceptRequest: (id: string) => string
  rejectRequest: (id: string) => void
  saveReview: (review: { sessionId: string; rating: number; text: string; chips: string[] }) => void
  savedPeople: string[]
  toggleSavedPerson: (id: string) => void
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
  ensureExampleActivity: () => void
  toggleActivityReminder: (id: string, index: number) => void
  saveActivityRecord: (id: string, record: Omit<ActivityRecord, 'updatedAt'>) => void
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
    requests: [] as TestRequest[],
    reviews: [] as AppState['reviews'],
    savedPeople: [] as string[],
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

      submitRequest: (personId) => {
        const draft = get().pendingRequest
        if (!draft || draft.reward > get().points || !draft.raw.trim()) return ''
        const request: TestRequest = { id: uid(), personId, draft: { ...draft }, status: 'pending' }
        set((state) => ({ requests: [request, ...state.requests], pendingRequest: null }))
        return request.id
      },
      acceptRequest: (id) => {
        const request = get().requests.find((item) => item.id === id)
        if (!request || request.status === 'rejected') return ''
        if (request.status === 'accepted') return request.sessionId ?? ''
        if (request.draft.reward > get().points) return ''
        const previousDraft = get().pendingRequest
        set({ pendingRequest: request.draft })
        const sessionId = get().createSession(request.personId)
        set((state) => ({
          pendingRequest: previousDraft,
          requests: state.requests.map((item) => item.id === id && sessionId ? { ...item, status: 'accepted', sessionId } : item),
        }))
        return sessionId
      },
      rejectRequest: (id) => set((state) => ({
        requests: state.requests.map((item) => item.id === id && item.status === 'pending' ? { ...item, status: 'rejected' } : item),
      })),
      saveReview: (review) => set((state) => {
        const session = state.sessions.find((item) => item.id === review.sessionId)
        if (!session || session.status !== 'done' || review.rating < 1 || review.rating > 5) return state
        return { reviews: [...state.reviews.filter((item) => item.sessionId !== review.sessionId), review] }
      }),

      toggleSavedPerson: (id) => set((state) => ({
        savedPeople: state.savedPeople.includes(id)
          ? state.savedPeople.filter((personId) => personId !== id)
          : [...state.savedPeople, id],
      })),

      completeOnboarding: () => set({ onboarded: true }),

      setPendingRequest: (r) => set({ pendingRequest: r }),

      createSession: (personId) => {
        const { pendingRequest, points, sessions, notifications, ledger, escrow } = get()
        if (!pendingRequest || !Number.isInteger(pendingRequest.reward) || pendingRequest.reward < 0 || pendingRequest.reward > points) return ''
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
            s.id === id && s.status === 'confirmed'
              ? who === 'me'
                ? { ...s, myCheckIn: true }
                : { ...s, theirCheckIn: true }
              : s,
          ),
        })),

      setRecordConsent: (id, v) =>
        set((st) => ({
          sessions: st.sessions.map((s) =>
            s.id === id && s.status === 'confirmed' ? { ...s, recordConsent: v, recording: v } : s,
          ),
        })),

      startSession: (id) =>
        set((st) => ({
          sessions: st.sessions.map((s) =>
            s.id === id && s.status === 'confirmed' && s.myCheckIn && s.theirCheckIn && s.recordConsent !== null ? { ...s, status: 'in-progress', startedAt: Date.now() } : s,
          ),
        })),

      finishSession: (id) =>
        set((st) => {
          const s = st.sessions.find((x) => x.id === id)
          if (!s || s.status !== 'in-progress') return st
          const reward = s.reward
          return {
            sessions: st.sessions.map((x) =>
              x.id === id ? { ...x, status: 'done', recording: false, completedAt: Date.now(), aiSummary: x.recordConsent ? { ...structuredClone(AI_REVIEWS[x.category]), timeline: exampleTimeline(x.category), source: 'example', generatedAt: Date.now() } : undefined } : x,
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
              { id: uid(), type: 'review' as const, title: '활동 기록을 남겨보세요', body: '완료된 만남에 요약과 진행 내용을 저장할 수 있어요.', at: Date.now(), read: false },
              ...st.notifications,
            ],
          }
        }),

      cancelSession: (id) =>
        set((st) => {
          const s = st.sessions.find((x) => x.id === id)
          if (!s || s.status !== 'confirmed') return st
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

      ensureExampleActivity: () => set((state) => {
        const existing = state.sessions.find((session) => session.id === 's-summary-example')
        if (existing) {
          if (existing.aiSummary?.timeline || existing.aiSummary?.source !== 'example') return state
          return { sessions: state.sessions.map((session) => session.id === existing.id ? { ...session, aiSummary: { ...existing.aiSummary!, timeline: exampleTimeline('portfolio') } } : session) }
        }
        const now = Date.now()
        const example: Session = {
          id: 's-summary-example', isExample: true, personId: 'p2', category: 'portfolio',
          requestText: '포트폴리오 첫 페이지와 대표 프로젝트 구성 검토',
          dateLabel: '예시 활동', time: '오후 5:00', spot: '학술정보원 2층 라운지', reward: 0,
          status: 'done', myCheckIn: true, theirCheckIn: true, recordConsent: true, recording: false,
          createdAt: now, completedAt: now,
          aiSummary: { ...structuredClone(AI_REVIEWS.portfolio), timeline: exampleTimeline('portfolio'), source: 'example', generatedAt: now },
          record: { summary: '', activities: '', source: 'example', updatedAt: now,
            nextSteps: [{ text: AI_REVIEWS.portfolio.suggestions[0], due: '이번 주까지', completed: false }] },
        }
        return { sessions: [example, ...state.sessions] }
      }),

      toggleActivityReminder: (id, index) => set((state) => {
        const sessions = state.sessions.map((session) => session.id === id && session.status === 'done' && session.record
          ? { ...session, record: { ...session.record, nextSteps: session.record.nextSteps.map((action, i) => i === index ? { ...action, completed: !action.completed } : action) } }
          : session)
        return { sessions, actionsDone: sessions.flatMap((session) => session.record?.nextSteps.filter((action) => !action.completed) ?? []) }
      }),

      saveActivityRecord: (id, record) => set((state) => {
        if (!state.sessions.some((session) => session.id === id && session.status === 'done')) return state
        const saved = {
          summary: record.summary.trim().slice(0, 3000),
          activities: record.activities.trim().slice(0, 6000),
          nextSteps: record.nextSteps.filter((action) => action.text.trim()).map((action) => ({ text: action.text.trim().slice(0, 500), due: action.due, completed: action.completed ?? false })),
          source: record.source,
          updatedAt: Date.now(),
        }
        const sessions = state.sessions.map((session) => session.id === id ? { ...session, record: saved } : session)
        return { sessions, actionsDone: sessions.flatMap((session) => session.record?.nextSteps.filter((action) => !action.completed) ?? []) }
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
