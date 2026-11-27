import type { Category } from './types'
export function peerApplicationError(data:{categories:Category[];motivation:string;experience:string;evidence:string[];links:string[]}):string|null {
  if (!data.categories.length) return '신청할 도움 분야를 한 개 이상 선택해 주세요.'
  if (data.motivation.trim().length < 20) return '도움 제공 계획을 20자 이상 작성해 주세요.'
  if (data.experience.trim().length < 20) return '경험·자격 설명을 20자 이상 작성해 주세요.'
  if (!data.evidence.length && !data.links.length) return '증빙 파일 또는 증빙 링크를 한 개 이상 첨부해 주세요.'
  if (data.evidence.length > 5 || data.links.length > 3) return '증빙 파일은 최대 5개, 링크는 최대 3개까지 제출할 수 있습니다.'
  for (const link of data.links) { try { if (new URL(link).protocol !== 'https:') return '증빙 링크는 https://로 시작하는 주소를 입력해 주세요.' } catch { return '증빙 링크 주소를 확인해 주세요.' } }
  return null
}
