export default function MatchRing({
  percent,
  size = 64,
}: {
  percent: number
  size?: number
}) {
  const r = (size - 8) / 2
  const c = 2 * Math.PI * r
  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={5}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#2563eb"
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - percent / 100)}
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-[15px] leading-none font-extrabold text-blue-600">
          {percent}%
        </div>
        <div className="text-[8px] font-semibold tracking-wider text-gray-400">
          MATCH
        </div>
      </div>
    </div>
  )
}
