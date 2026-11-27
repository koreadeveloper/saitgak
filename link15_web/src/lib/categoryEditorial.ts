import type { Category } from './types'

// Add an entry here when a category is added to CATEGORIES.
export const categoryEditorial: Record<Category, { title: string; description: string; image: string; alt: string }> = {
  presentation: {
    title: '발표 전, 리허설 한 번',
    description: '첫 3분을 들려주고 흐름과 전달력을 점검하세요.',
    image: '/images/categories/presentation.webp',
    alt: '발표 자료와 마이크',
  },
  portfolio: {
    title: '내 작업이 잘 보이도록',
    description: '프로젝트의 구성부터 나의 역할까지 함께 검토하세요.',
    image: '/images/categories/portfolio.webp',
    alt: '출력한 프로젝트 자료를 정리하는 손',
  },
  language: {
    title: '외운 문장을 실제 대화로',
    description: '자기소개와 면접 답변을 편하게 연습하세요.',
    image: '/images/categories/language.webp',
    alt: '대화를 위한 카페 테이블과 노트',
  },
  study: {
    title: '막힌 부분부터 차근차근',
    description: '풀리지 않는 문제와 개념을 함께 짚어보세요.',
    image: '/images/categories/study.webp',
    alt: '공부 중 펼쳐 놓은 교재와 필기 노트',
  },
  coding: { title: '다른 눈으로 코드를 읽기', description: '가독성·예외 처리·설계를 함께 살펴보세요.', image: '/images/categories/coding.webp', alt: '노트북의 코드와 작업 노트' },
  writing: { title: '내 글의 흐름을 점검해요', description: '보고서와 에세이의 주장과 근거를 검토하세요.', image: '/images/categories/writing.webp', alt: '인쇄한 글에 피드백을 적는 손' },
  interview: { title: '실전처럼 질문하고 답하기', description: '자기소개와 예상 질문을 소리 내어 연습하세요.', image: '/images/categories/interview.webp', alt: '모의 면접을 위한 두 의자와 테이블' },
  design: { title: '잘 보이고 쉽게 쓰이도록', description: '화면 구성과 사용 흐름을 함께 확인하세요.', image: '/images/categories/design.webp', alt: '디자인 시안과 색상 견본' },

}
