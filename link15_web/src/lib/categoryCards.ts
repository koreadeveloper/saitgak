import type { Category } from './types'

export const categoryPrompts: Record<Category, { question: string; tags: [string, string] }> = {
  presentation: { question: '발표의 핵심이 잘 전달되나요?', tags: ['발표 흐름', '전달력'] },
  portfolio: { question: '제 역할과 강점이 잘 보이나요?', tags: ['프로젝트 구성', '기여도'] },
  language: { question: '이 표현, 자연스럽게 들리나요?', tags: ['회화 연습', '표현 교정'] },
  study: { question: '이 개념, 제가 이해한 게 맞나요?', tags: ['개념 이해', '문제 풀이'] },
  coding: { question: '이 함수, 어디서부터 고치면 좋을까요?', tags: ['가독성', '예외 처리'] },
  writing: { question: '글의 주장과 근거가 이어지나요?', tags: ['문장 흐름', '논리 구조'] },
  interview: { question: '이 답변으로 제 경험이 전해질까요?', tags: ['자기소개', '예상 질문'] },
  design: { question: '처음 보는 사람도 쉽게 쓸 수 있나요?', tags: ['화면 구성', '사용 흐름'] },
}

