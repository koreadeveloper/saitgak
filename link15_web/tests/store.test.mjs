import { test } from 'node:test'
import assert from 'node:assert/strict'
const storage = new Map()
Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
  getItem: (key) => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, value),
  removeItem: (key) => storage.delete(key),
} })
globalThis.window = { localStorage: globalThis.localStorage }
const { useApp } = await import('../src/lib/store.ts')

test('request acceptance, rejection, escrow and retries preserve balances', () => {
  const state = () => useApp.getState()
  state().reset()
  const draft = { raw: '발표 피드백 부탁드립니다.', category: 'presentation', dateLabel: '내일', time: '오후 3:00', spot: 'Link Spot A', reward: 5000 }
  state().setPendingRequest(draft)
  const requestId = state().submitRequest('p1')
  assert.equal(state().points, 10000)
  const sessionId = state().acceptRequest(requestId)
  assert.ok(sessionId)
  assert.equal(state().points, 5000)
  assert.equal(state().acceptRequest(requestId), sessionId)
  assert.equal(state().points, 5000)
  state().cancelSession(sessionId)
  state().cancelSession(sessionId)
  assert.equal(state().points, 10000)
  state().finishSession(sessionId)
  assert.equal(state().sessions.find(s => s.id === sessionId).status, 'cancelled')
  state().setPendingRequest(draft)
  const rejectedId = state().submitRequest('p2')
  state().rejectRequest(rejectedId)
  assert.equal(state().acceptRequest(rejectedId), '')
  assert.equal(state().points, 10000)
})

test('check-in requirements, completion and saved review are enforced', () => {
  const state = () => useApp.getState()
  state().reset()
  const id = 's-seed-1'
  state().startSession(id)
  assert.equal(state().sessions[0].status, 'confirmed')
  state().checkIn(id, 'me')
  state().checkIn(id, 'them')
  state().setRecordConsent(id, false)
  state().startSession(id)
  assert.equal(state().sessions[0].status, 'in-progress')
  state().finishSession(id)
  const ledgerCount = state().ledger.length
  state().finishSession(id)
  state().cancelSession(id)
  assert.equal(state().escrow, 0)
  assert.equal(state().ledger.length, ledgerCount)
  assert.equal(state().points, 10000)
  state().saveReview({ sessionId: id, rating: 5, text: '좋아요', chips: [] })
  state().saveReview({ sessionId: id, rating: 4, text: '수정', chips: [] })
  assert.equal(state().reviews.length, 1)
  assert.equal(state().reviews[0].rating, 4)
})

test('activity records are scoped to completed sessions and survive rehydration', async () => {
  const state = () => useApp.getState()
  state().reset()
  const record = { summary: '핵심 메시지를 한 문장으로 정리했다.', activities: '첫 페이지를 검토하고 제목과 작업 순서를 수정했다.', nextSteps: [{ text: '수정안 반영', due: '이번 주까지' }], source: 'manual' }
  state().saveActivityRecord('s-seed-1', record)
  assert.equal(state().sessions.find(s => s.id === 's-seed-1').record, undefined)
  state().saveActivityRecord('s-seed-2', record)
  state().checkIn('s-seed-1', 'me')
  state().checkIn('s-seed-1', 'them')
  state().setRecordConsent('s-seed-1', false)
  state().startSession('s-seed-1')
  state().finishSession('s-seed-1')
  state().saveActivityRecord('s-seed-1', { ...record, summary: '발표 흐름 검토', nextSteps: [{ text: '발표 연습', due: '오늘까지' }] })
  assert.equal(state().sessions.find(s => s.id === 's-seed-2').record.summary, record.summary)
  assert.equal(state().actionsDone.length, 2)
  await useApp.persist.rehydrate()
  assert.equal(state().sessions.find(s => s.id === 's-seed-2').record.activities, record.activities)
  assert.ok(state().sessions.find(s => s.id === 's-seed-1').completedAt)
  state().saveActivityRecord('s-seed-2', { ...record, summary: '수정한 요약' })
  assert.equal(state().actionsDone.length, 2)
  assert.equal(state().sessions.find(s => s.id === 's-seed-1').record.summary, '발표 흐름 검토')
})


test('completed consented sessions keep the original AI result and reminder progress', async () => {
  const state = () => useApp.getState()
  state().reset()
  const id = 's-seed-1'
  state().checkIn(id, 'me'); state().checkIn(id, 'them')
  state().setRecordConsent(id, true); state().startSession(id); state().finishSession(id)
  const original = structuredClone(state().sessions.find(s => s.id === id).aiSummary)
  assert.equal(original.source, 'example')
  assert.ok(original.points.length > 0)
  state().finishSession(id)
  assert.deepEqual(state().sessions.find(s => s.id === id).aiSummary, original)
  state().saveActivityRecord(id, { summary: '', activities: '', nextSteps: [{ text: original.suggestions[0], due: '이번 주까지' }], source: 'example' })
  state().toggleActivityReminder(id, 0)
  await useApp.persist.rehydrate()
  assert.deepEqual(state().sessions.find(s => s.id === id).aiSummary, original)
  assert.equal(state().sessions.find(s => s.id === id).record.nextSteps[0].completed, true)
  assert.equal(state().actionsDone.length, 0)
})

test('example activity is added once without changing points or actual history', () => {
  const state = () => useApp.getState()
  state().reset()
  const count = state().sessions.length
  const points = state().points
  state().ensureExampleActivity(); state().ensureExampleActivity()
  assert.equal(state().sessions.length, count + 1)
  assert.equal(state().points, points)
  assert.equal(state().sessions.find(s => s.id === 's-summary-example').isExample, true)
  assert.equal(state().sessions.find(s => s.id === 's-summary-example').aiSummary.source, 'example')
})

test('expanded fields support requests, matching and saved summaries', async () => {
  const { CATEGORIES, PEOPLE } = await import('../src/lib/data.ts')
  for (const category of CATEGORIES) {
    useApp.getState().reset()
    const person = PEOPLE.find(person => person.categories.includes(category.key))
    assert.ok(person, `No sample candidate for ${category.key}`)
    useApp.getState().setPendingRequest({ raw: `${category.label} 도움 요청`, category: category.key, dateLabel: '내일', time: '오후 3:00', spot: '학술정보원 2층 라운지', reward: 0 })
    const requestId = useApp.getState().submitRequest(person.id)
    const id = useApp.getState().acceptRequest(requestId)
    useApp.getState().checkIn(id, 'me'); useApp.getState().checkIn(id, 'them')
    useApp.getState().setRecordConsent(id, true); useApp.getState().startSession(id); useApp.getState().finishSession(id)
    const session = useApp.getState().sessions.find(session => session.id === id)
    assert.equal(session.category, category.key)
    assert.equal(session.status, 'done')
    assert.ok(session.aiSummary.points.length > 0)
  }
})
