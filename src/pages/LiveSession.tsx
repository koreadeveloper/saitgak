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
  const person = PEOPLE.find((p) => p.id === session?.personId)

  const [left, setLeft] = useState(DURATION)
  const [recording, setRecording] = useState(session?.recordConsent === true)
  const timer = useRef<ReturnType<typeof setInterval>>(null)

  useEffect(() => {
    timer.current = setInterval(() => setLeft((v) => Math.max(0, v - 1)), 1000)
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [])

  useEffect(() => {
    if (left === 0) end()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left])

  if (!session || !person) return null

  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')

  const end = () => {
    nav(
      session.recording || recording
        ? `/session/${session.id}/review`
        : `/session/${session.id}/rating`,
      { replace: true },
    )
  }

  return (
    <div className="flex min-h-screen flex-col items-center bg-gray-950 px-6 text-white">
      <div className="mt-16 flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[13px] font-semibold">
        {recording ? (
          <>
            <span className="animate-pulse-ring h-2.5 w-2.5 rounded-full bg-red-500" />
            양쪽 동의 완료 · 녹음 중
          </>
        ) : (
          <>
            <MicOff size={14} /> 녹음 없이 진행 중
          </>
        )}
      </div>

      <div className="mt-16 text-center">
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
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white/10 py-3.5 text-[15px] font-bold backdrop-blur transition active:scale-[0.98]"
          >
            {recording ? <MicOff size={18} /> : <Mic size={18} />}
            {recording ? '녹음 중지' : '녹음 재개'}
          </button>
        )}
        <button
          onClick={end}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-500 py-3.5 text-[15px] font-bold transition active:scale-[0.98]"
        >
          <PhoneOff size={18} /> 대화 종료하기
        </button>
      </div>
    </div>
  )
}
