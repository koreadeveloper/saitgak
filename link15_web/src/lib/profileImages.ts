const sampleNames = ['김서연', '이준호', '박지은', '최민수', '정우진', '한지민']

export function profilePhoto(id: string) {
  const index = /^p[1-6]$/.test(id) ? Number(id.slice(1)) : 2
  return '/images/people/profile-' + index + '.webp'
}

export function avatarPhoto(name: string) {
  const index = sampleNames.findIndex((candidate) => candidate === name || candidate.startsWith(name))
  return profilePhoto('p' + (index < 0 ? 2 : index + 1))
}
