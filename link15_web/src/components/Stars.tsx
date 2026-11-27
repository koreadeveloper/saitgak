import { Star } from 'lucide-react'

export function Stars({
  value,
  size = 14,
}: {
  value: number
  size?: number
}) {
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-400">
      <Star size={size} fill="currentColor" strokeWidth={0} />
      <span className="text-[13px] font-bold text-gray-800">
        {value.toFixed(1)}
      </span>
    </span>
  )
}

export function StarInput({
  value,
  onChange,
}: {
  value: number
  onChange: (v: number) => void
}) {
  return (
    <div className="flex justify-center gap-2">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          aria-label={i + '점'}
          aria-pressed={i === value}
          onClick={() => onChange(i)}
          className="transition active:scale-90"
        >
          <Star
            size={36}
            className={i <= value ? 'text-amber-400' : 'text-gray-200'}
            fill="currentColor"
            strokeWidth={0}
          />
        </button>
      ))}
    </div>
  )
}
