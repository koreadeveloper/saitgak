import { Mic, MicOff, PhoneOff } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Avatar from '../components/Avatar'
import { PEOPLE } from '../lib/data'
import { useApp } from '../lib/store'

const DURATION = 15 * 60

export default function LiveSession() {
  const { sessionId } = useParams()
  const nav = useNavigate()
  const session = useApp((s) => s.sessions.find((x) => x.id === sessionId))
  const finishSession = useApp((s) => s.finishSession)
  const person = PEOPLE.find((p) => p.id === session?.personId)

  const [startedAt] = useState(session?.startedAt ?? Date.now())
  const [left, setLeft] = useState(() => Math.max(0, DURATION - Math.floor((Date.now() - startedAt) / 1000)))
  const [recording, setRecording] = useState(session?.recordConsent === true)
  const timer = useRef<ReturnType<typeof setInterval>>(null)

  useEffect(() => {
    timer.current = setInterval(() => setLeft(Math.max(0, DURATION - Math.floor((Date.now() - startedAt) / 1000))), 1000)
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [startedAt])

  useEffect(() => {
    if (left === 0) end()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left])

  if (!session || !person) return <main className="p-8"><h1 className="text-xl font-bold">세션을 찾을 수 없습니다.</h1><button className="web-pill mt-4" onClick={() => nav('/sessions')}>예약으로 돌아가기</button></main>

  if (session.status !== 'in-progress') return <main className="p-8"><h1>진행 중인 세션이 아닙니다.</h1><button className="web-pill mt-4" onClick={() => nav('/sessions')}>예약 확인</button></main>

  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')

  function end() {
    if (!session || session.status !== 'in-progress') return
    finishSession(session.id)
    nav(
      session.recording || recording
        ? `/session/${session.id}/review`
        : `/session/${session.id}/record`,
      { replace: true },
    )
  }

  return (
    <div className="flex min-h-dvh flex-col items-center session-stage px-6 text-white">
      <header className="w-full border-b border-white/20 pt-[max(1.5rem,env(safe-area-inset-top))] pb-4"><h1 className="mt-2 text-lg font-bold">15분 세션</h1></header>
      <div className="mt-9 flex items-center gap-2 border border-white/20 px-4 py-2 text-[13px] font-semibold">
        {recording ? (
          <>
            <span className="animate-pulse-ring h-2.5 w-2.5 rounded-full bg-red-500" />
            녹음 상태 시뮬레이션
          </>
        ) : (
          <>
            <MicOff size={14} /> 녹음 없이 진행 중
          </>
        )}
      </div>

      <div className="mt-10 text-center">
        <div className="text-[56px] font-extrabold tracking-tight tabular-nums">
          {mm}:{ss}
        </div>
        <p className="mt-2 text-[15px] font-medium text-gray-400">
          대화에 집중하세요
        </p>
        <p className="mt-1 text-[13px] text-gray-500">
          메모는 잠시 내려놓으세요. 종료 후 회고 초안을 확인할 수 있어요.
        </p>
      </div>

      {recording && (
        <div className="mt-10 flex h-8 items-center gap-1">
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className="wave-bar w-1 rounded-full bg-blue-400/80"
              style={{
                height: `${10 + ((i * 29) % 22)}px`,
                animationDelay: `${(i % 8) * 0.12}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="mt-8 flex items-center gap-3">
        <Avatar name={person.name} gradient={person.gradient} size={48} />
        <div>
          <div className="text-[15px] font-bold">{person.name}</div>
          <div className="text-xs text-gray-400">{session.spot}</div>
        </div>
      </div>

      <div className="pb-safe mt-auto mb-10 flex w-full max-w-[320px] flex-col gap-3">
        {session.recordConsent && (
          <button
            onClick={() => setRecording(!recording)}
            className="flex w-full items-center justify-center gap-2 rounded-none border border-white/20 bg-white/10 py-3.5 text-[15px] font-bold backdrop-blur transition active:scale-[0.98]"
          >
            {recording ? <MicOff size={18} /> : <Mic size={18} />}
            {recording ? '녹음 중지' : '녹음 재개'}
          </button>
        )}
        <button
          onClick={end}
          className="flex w-full items-center justify-center gap-2 rounded-none bg-red-700 py-3.5 text-[15px] font-bold transition active:scale-[0.98]"
        >
          <PhoneOff size={18} /> 대화 종료하기
        </button>
      </div>
    </div>
  )
}
