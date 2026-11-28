import PageLead from '../components/PageLead'
import { Check, Loader2, Mic, MicOff } from 'lucide-react'
import { useEffect, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { useNavigate, useParams } from 'react-router-dom'
import Avatar from '../components/Avatar'
import SubHeader from '../components/SubHeader'
import { PEOPLE } from '../lib/data'
import { useApp } from '../lib/store'

export default function CheckIn() {
  const { sessionId } = useParams()
  const nav = useNavigate()
  const session = useApp((s) => s.sessions.find((x) => x.id === sessionId))
  const checkIn = useApp((s) => s.checkIn)
  const setConsent = useApp((s) => s.setRecordConsent)
  const startSession = useApp((s) => s.startSession)
  const person = PEOPLE.find((p) => p.id === session?.personId)

  const [scanned, setScanned] = useState(false)

  // 기기 스캔 + 상대방 체크인 시뮬레이션
  useEffect(() => {
    if (!session || scanned) return
    const t = setTimeout(() => setScanned(true), 2000)
    return () => clearTimeout(t)
  }, [session, scanned])

  useEffect(() => {
    if (!session || session.theirCheckIn) return
    const t = setTimeout(() => checkIn(session.id, 'them'), 3500)
    return () => clearTimeout(t)
  }, [session, checkIn])

  if (!session || !person) return <main className="p-8"><h1 className="text-xl font-bold">세션을 찾을 수 없습니다.</h1><button className="web-pill mt-4" onClick={() => nav('/sessions')}>예약으로 돌아가기</button></main>

  if (session.status !== 'confirmed') return <main className="p-8"><h1>체크인 가능한 예약이 아닙니다.</h1><button className="web-pill mt-4" onClick={() => nav('/sessions')}>예약 확인</button></main>

  const ready =
    session.myCheckIn && session.theirCheckIn && session.recordConsent !== null

  return (
    <div className="flex min-h-dvh flex-col">
      <SubHeader title="Link Spot 체크인" onBack={() => nav('/sessions')} />

      <main className="flex-1 px-5 pb-6">
        <PageLead label="03 / LINK SPOT" title="만남 전 체크인">아래 QR과 두 사람의 체크인 상태를 확인해 주세요.</PageLead>
        <div className="card flex flex-col items-center p-6">
          <div className="rounded-none border border-gray-100 p-3">
            <QRCodeSVG
              value={`link15://session/${session.id}`}
              size={170}
              fgColor="#1e293b"
            />
          </div>
          <p className="mt-3 text-[13px] text-gray-500">
            {scanned
              ? '데모 · 기기 연결 완료'
              : 'Link Spot 기기 화면의 카메라에 QR을 보여주세요'}
          </p>
          {!scanned && (
            <Loader2 size={16} className="mt-2 animate-spin text-blue-500" />
          )}
        </div>

        <div className="card mt-4 divide-y divide-gray-100">
          <div className="flex items-center gap-3 p-4">
            <Avatar name="김" gradient={['#60a5fa', '#4f46e5']} size={40} />
            <span className="flex-1 text-[14px] font-semibold">
              나 (김민준)
            </span>
            {session.myCheckIn ? (
              <span className="chip bg-emerald-50 text-[12px] font-bold text-emerald-600">
                <Check size={13} /> 체크인 완료
              </span>
            ) : (
              <button
                onClick={() => checkIn(session.id, 'me')}
                className="chip bg-blue-600 text-[12px] font-bold text-white"
              >
                체크인하기
              </button>
            )}
          </div>
          <div className="flex items-center gap-3 p-4">
            <Avatar
              name={person.name}
              gradient={person.gradient}
              size={40}
            />
            <span className="flex-1 text-[14px] font-semibold">
              {person.name}
            </span>
            {session.theirCheckIn ? (
              <span className="chip bg-emerald-50 text-[12px] font-bold text-emerald-600">
                <Check size={13} /> 체크인 완료
              </span>
            ) : (
              <span className="flex items-center gap-1 text-[12px] text-gray-400">
                <Loader2 size={12} className="animate-spin" /> 대기 중
              </span>
            )}
          </div>
        </div>

        <div className="card mt-4 p-5">
          <div className="flex items-center gap-2">
            <Mic size={18} className="text-blue-600" />
            <h2 className="text-[15px] font-bold">대화 녹음에 동의하시나요?</h2>
          </div>
          <p className="mt-2 text-[13px] leading-relaxed text-gray-500">
            데모에서는 녹음 동의 여부에 따른 흐름을 체험할 수 있어요. 실제 오디오는 저장하지 않아요.
          </p>
          <p className="mt-1 text-xs font-medium text-gray-400">
            동의하지 않아도 만남은 정상적으로 진행돼요.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              onClick={() => setConsent(session.id, true)}
              className={`flex items-center justify-center gap-2 rounded-none border py-3.5 text-[14px] font-bold transition ${
                session.recordConsent === true
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-500'
              }`}
            >
              <Mic size={16} /> 녹음 동의
            </button>
            <button
              onClick={() => setConsent(session.id, false)}
              className={`flex items-center justify-center gap-2 rounded-none border py-3.5 text-[14px] font-bold transition ${
                session.recordConsent === false
                  ? 'border-gray-500 bg-gray-100 text-gray-700'
                  : 'border-gray-200 bg-white text-gray-500'
              }`}
            >
              <MicOff size={16} /> 녹음 없이 진행
            </button>
          </div>
        </div>
      </main>

      <div className="detail-dock">
        <div className="mx-auto max-w-[430px]">
          <button
            disabled={!ready}
            onClick={() => {
              startSession(session.id)
              nav(`/session/${session.id}/live`)
            }}
            className="btn-primary"
          >
            {ready ? '15분 세션 시작하기' : '양쪽 체크인을 기다리고 있어요'}
          </button>
        </div>
      </div>
    </div>
  )
}
