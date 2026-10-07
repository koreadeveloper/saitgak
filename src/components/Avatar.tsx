export default function Avatar({
  name,
  gradient,
  size = 56,
  online,
}: {
  name: string
  gradient: [string, string]
  size?: number
  online?: boolean
}) {
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <div
        className="flex h-full w-full items-center justify-center rounded-full font-bold text-white"
        style={{
          background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`,
          fontSize: size * 0.38,
        }}
      >
        {name[0]}
      </div>
      {online && (
        <span className="absolute right-0 bottom-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
      )}
    </div>
  )
}
