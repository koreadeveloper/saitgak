import PageLead from '../components/PageLead'
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Plus,
  RotateCcw,
  Wallet,
} from 'lucide-react'
import SubHeader from '../components/SubHeader'
import { timeAgo } from '../lib/data'
import { useApp } from '../lib/store'
import type { LedgerEntry } from '../lib/types'

const ICONS: Record<LedgerEntry['type'], { icon: typeof Plus; bg: string }> = {
  charge: { icon: Plus, bg: 'bg-emerald-100 text-emerald-600' },
  escrow: { icon: ArrowUpFromLine, bg: 'bg-amber-100 text-amber-600' },
  transfer: { icon: ArrowUpFromLine, bg: 'bg-blue-100 text-blue-600' },
  restore: { icon: RotateCcw, bg: 'bg-gray-100 text-gray-500' },
  earn: { icon: ArrowDownToLine, bg: 'bg-indigo-100 text-indigo-600' },
}

export default function Points() {
  const points = useApp((s) => s.points)
  const escrow = useApp((s) => s.escrow)
  const ledger = useApp((s) => s.ledger)

  return (
    <div className="pb-6">
      <SubHeader title="활동 포인트" />
      <main className="px-5">
        <PageLead label="MY / POINTS" title="활동 포인트 내역">도움 활동의 적립·차감과 보류 내역을 확인하세요.</PageLead>
        <div className="editorial-ledger">
          <div className="flex items-center gap-2 text-[13px] font-medium text-blue-100">
            <Wallet size={15} /> 사용 가능한 활동 포인트
          </div>
          <div className="mt-2 text-3xl font-extrabold">
            {points.toLocaleString()}
            <span className="ml-1 text-lg">P</span>
          </div>
          {escrow > 0 && (
            <div className="mt-1 text-[13px] text-blue-200">
              진행 중 세션 보류 {escrow.toLocaleString()}P
            </div>
          )}
        </div>

        <h2 className="mt-6 text-[15px] font-bold">거래 내역</h2>
        <div className="mt-3 divide-y divide-stone-200 border-y border-stone-200">
          {ledger.map((e) => {
            const { icon: Icon, bg } = ICONS[e.type]
            return (
              <div key={e.id} className="flex items-center gap-3 p-4">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-none ${bg}`}
                >
                  <Icon size={17} />
                </span>
                <div className="flex-1">
                  <div className="text-[14px] font-semibold">{e.label}</div>
                  <div className="text-xs text-gray-400">{timeAgo(e.at)}</div>
                </div>
                <span
                  className={`text-[15px] font-bold ${
                    e.amount > 0 ? 'text-emerald-600' : 'text-gray-700'
                  }`}
                >
                  {e.amount > 0 ? '+' : ''}
                  {e.amount.toLocaleString()}P
                </span>
              </div>
            )
          })}
        </div>

        <p className="mt-4 text-center text-xs leading-relaxed text-gray-400">
          시연용 가상 활동 포인트예요. 실제 충전금이나 출금 가능한 금액이 아니에요.
        </p>
      </main>
    </div>
  )
}
