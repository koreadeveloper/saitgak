import { UserRound } from 'lucide-react'
import { avatarPhoto } from '../lib/profileImages'

export default function Avatar({
  name,
  gradient,
  size = 56,
  online,
  src,
}: {
  name: string
  gradient: [string, string]
  size?: number
  online?: boolean
  src?: string
}) {
  return (
    <div className="photo-avatar" style={{ width: size, height: size, background: 'linear-gradient(135deg,' + gradient.join(',') + ')' }}>
      <UserRound aria-hidden="true" className="photo-avatar-fallback" size={size * 0.45} />
      {src !== '' && <img src={src ?? avatarPhoto(name)} alt={name + ' 프로필 사진'} loading="lazy" onError={(event) => { event.currentTarget.style.visibility = 'hidden' }} />}
      {online && <span className="photo-avatar-online" aria-label="접속 중" />}
    </div>
  )
}
