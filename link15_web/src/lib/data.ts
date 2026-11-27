import type { Category, Person } from './types'

export const CATEGORIES: {
  key: Category
  label: string
  emoji: string
  bg: string
}[] = [
  { key: 'presentation', label: '발표 피드백', emoji: '🎤', bg: 'bg-blue-100 text-blue-600' },
  { key: 'portfolio', label: '포트폴리오', emoji: '📁', bg: 'bg-indigo-100 text-indigo-600' },
  { key: 'language', label: '언어 연습', emoji: '💬', bg: 'bg-teal-100 text-teal-600' },
  { key: 'study', label: '학습 상담', emoji: '📚', bg: 'bg-amber-100 text-amber-600' },
  { key: 'coding', label: '코드 리뷰', emoji: '⌨️', bg: 'bg-indigo-100 text-indigo-600' },
  { key: 'writing', label: '글쓰기', emoji: '✍️', bg: 'bg-blue-100 text-blue-600' },
  { key: 'interview', label: '면접 연습', emoji: '💼', bg: 'bg-indigo-100 text-indigo-600' },
  { key: 'design', label: '디자인 피드백', emoji: '🎨', bg: 'bg-blue-100 text-blue-600' },
]

export const categoryLabel = (c: Category) =>
  CATEGORIES.find((x) => x.key === c)?.label ?? c

export const LINK_SPOTS = [
  'Link Spot A · 중앙도서관 2F',
  'Link Spot B · 학생회관 1F',
  'Link Spot C · 공학관 라운지',
]

export const TIME_SLOTS = [
  '오전 10:00',
  '오전 11:00',
  '오후 12:00',
  '오후 2:00',
  '오후 3:00',
  '오후 4:00',
  '오후 5:00',
  '오후 6:00',
]

export const REWARD_OPTIONS = [0, 3000, 5000, 8000]

const DAY = ['일', '월', '화', '수', '목', '금', '토']

export function nextDays(n = 7) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(Date.now() + i * 86400000)
    const label =
      i === 0 ? '오늘' : i === 1 ? '내일' : `${d.getMonth() + 1}/${d.getDate()}`
    return {
      key: i,
      label,
      full: `${d.getMonth() + 1}월 ${d.getDate()}일 (${DAY[d.getDay()]})`,
    }
  })
}

export function timeAgo(at: number) {
  const m = Math.floor((Date.now() - at) / 60000)
  if (m < 1) return '방금 전'
  if (m < 60) return `${m}분 전`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}시간 전`
  return `${Math.floor(h / 24)}일 전`
}

export const REFINED_REQUESTS: Record<Category, string> = {
  presentation:
    '3분 발표를 듣고, 이해가 어려운 부분 3가지를 알려주세요.',
  portfolio:
    '포트폴리오 첫 페이지의 핵심 메시지가 잘 전달되는지 봐주세요.',
  language:
    '영어 자기소개와 예상 질문 3개를 함께 연습하고 표현을 교정해주세요.',
  study:
    '프로세스와 스레드의 차이를 실제 예시로 설명해주세요.',
  coding: '이 함수의 예외 처리와 가독성을 보고, 개선할 부분을 알려주세요.',
  writing: '보고서의 첫 문단을 읽고, 주장과 근거가 명확하게 연결되는지 봐주세요.',
  interview: '지원 직무에 맞춰 자기소개를 듣고, 예상 질문 3개를 함께 연습해주세요.',
  design: '앱 화면의 정보 배치와 버튼이 이해하기 쉬운지 피드백해주세요.',

}

export const MATCH_REASONS: Record<Category, string[]> = {
  presentation: [
    '발표 피드백 경험 12회',
    '지금부터 30분 동안 가능',
    '같은 캠퍼스 (서울캠퍼스)',
    '최근 만족도 4.9',
  ],
  portfolio: [
    '포트폴리오 리뷰 경험 9회',
    '디자인 전공자 관점 제공',
    '요청한 시간대에 가능',
    '최근 만족도 4.8',
  ],
  language: [
    '영어 회화 세션 21회 진행',
    '교환학생 출신 (1년)',
    '요청한 시간대에 가능',
    '최근 만족도 4.9',
  ],
  study: [
    '해당 과목 A+ 수강 경험',
    '튜터링 활동 2학기',
    '요청한 시간대에 가능',
    '최근 만족도 4.7',
  ],
  coding: ['코드 리뷰 분야 샘플 프로필', '프로젝트 경험 확인'],
  writing: ['글쓰기 분야 샘플 프로필', '문서 검토 경험 확인'],
  interview: ['면접 연습 분야 샘플 프로필', '자기소개와 질의응답 연습'],
  design: ['디자인 피드백 분야 샘플 프로필', '시각 구성과 사용 흐름 검토'],

}

export const AI_REVIEWS: Record<
  Category,
  {
    points: { text: string; at: string }[]
    agreements: { text: string; at: string }[]
    openQuestions: string[]
    suggestions: string[]
  }
> = {
  presentation: {
    points: [
      { text: '도입에서 발표 목적이 늦게 제시된다는 의견이 나왔어요.', at: '04:12' },
      { text: '전달 속도는 적절하나 전문 용어 설명이 부족하다는 피드백이 있었어요.', at: '07:45' },
      { text: '시선 처리가 자료에 오래 머문다는 지적이 있었어요.', at: '10:03' },
    ],
    agreements: [
      { text: '첫 슬라이드에 핵심 질문을 넣어 수정하기로 했어요.', at: '11:05' },
      { text: '사례 슬라이드는 2개로 줄이기로 했어요.', at: '12:40' },
    ],
    openQuestions: ['발표 시간이 5분일 때 사례를 몇 개 남길지 결정하지 못했어요.'],
    suggestions: [
      '수정한 도입부를 1분 이내로 말해보고 시간을 측정해 보세요.',
      '전문 용어 3개에 한 줄 설명을 추가해 보세요.',
      '청중을 향해 말하는 구간을 정해 연습해 보세요.',
    ],
  },
  portfolio: {
    points: [
      { text: '첫 페이지의 직무 키워드가 프로젝트와 연결이 약하다는 의견이 나왔어요.', at: '03:20' },
      { text: '성과 수치가 있는 프로젝트가 뒤에 배치되어 있다는 지적이 있었어요.', at: '08:11' },
    ],
    agreements: [
      { text: '대표 프로젝트를 첫 페이지로 이동하기로 했어요.', at: '10:52' },
      { text: '각 프로젝트에 역할과 기여도를 한 줄로 표기하기로 했어요.', at: '13:02' },
    ],
    openQuestions: ['자격증 항목을 별도 페이지로 뺄지 결정하지 못했어요.'],
    suggestions: [
      '첫 페이지를 10초만 보여주고 기억나는 메시지를 물어보세요.',
      '성과 수치가 있는 문장을 볼드로 강조해 보세요.',
    ],
  },
  language: {
    points: [
      { text: '자기소개에서 "responsible for" 같은 추상 표현이 반복된다는 피드백이 있었어요.', at: '02:40' },
      { text: '예상 질문 답변이 암기한 느낌이라는 의견이 나왔어요.', at: '09:15' },
    ],
    agreements: [
      { text: '자기소개를 STAR 구조로 다시 구성하기로 했어요.', at: '11:30' },
    ],
    openQuestions: ['면접 질문 리스트를 어디까지 준비할지 정하지 못했어요.'],
    suggestions: [
      'STAR 구조로 자기소개를 90초 버전으로 줄여 보세요.',
      '암기 대신 키워드 3개만 보고 말하는 연습을 해보세요.',
    ],
  },
  study: {
    points: [
      { text: '개념 설명이 교과서적이라 예시가 필요하다는 의견이 나왔어요.', at: '05:08' },
      { text: '질문자가 자주 끼어들어 흐름이 끊긴다는 지적이 있었어요.', at: '09:44' },
    ],
    agreements: [
      { text: '개념당 실생활 예시 1개를 붙여 설명하기로 했어요.', at: '12:15' },
    ],
    openQuestions: ['다음 스터디 범위를 어디까지로 할지 정하지 못했어요.'],
    suggestions: [
      '오늘 다룬 개념 3개를 그림으로 다시 설명해 보세요.',
      '질문은 메모했다가 설명이 끝난 뒤 한 번에 해보세요.',
    ],
  },
  coding: {
    points: [{ text: '정상 입력과 예외 입력의 처리 흐름이 한 함수에 섞여 있어 읽기 어렵다는 의견이 나왔어요.', at: '04:10' }, { text: '빈 배열과 누락된 값의 처리 기준을 명확히 해야 한다는 피드백이 있었어요.', at: '08:20' }],
    agreements: [{ text: '입력 검증을 함수 앞부분으로 분리하고 경계값 테스트를 추가하기로 했어요.', at: '12:30' }],
    openQuestions: ['오류를 반환할지 예외로 던질지 프로젝트의 기존 규칙을 확인해야 해요.'],
    suggestions: ['빈 입력과 누락된 값에 대한 테스트 케이스를 작성해보세요.', '변경 전후 함수의 역할을 한 문장으로 설명해보세요.'],
  },
  writing: {
    points: [{ text: '도입부에서 핵심 주장이 뒤늦게 등장해 글의 방향을 파악하기 어렵다는 의견이 나왔어요.', at: '03:20' }, { text: '두 번째 근거가 첫 번째 근거와 비슷해 구분이 필요하다는 피드백이 있었어요.', at: '07:40' }],
    agreements: [{ text: '첫 문단에 핵심 주장을 배치하고, 근거를 문단별로 나누기로 했어요.', at: '12:00' }],
    openQuestions: ['추가로 사용할 근거 자료의 출처를 확인해야 해요.'],
    suggestions: ['각 문단의 첫 문장만 읽고 논리 흐름을 점검해보세요.', '주장을 뒷받침하는 구체적인 사례를 하나 추가해보세요.'],
  },
  interview: {
    points: [{ text: '자기소개에서 경험은 드러나지만 지원 직무와의 연결이 부족하다는 의견이 나왔어요.', at: '02:50' }, { text: '협업 질문에서 본인이 맡은 역할을 더 구체적으로 말할 필요가 있다는 피드백이 있었어요.', at: '08:10' }],
    agreements: [{ text: '대표 경험 하나를 중심으로 자기소개를 다시 구성하기로 했어요.', at: '12:20' }],
    openQuestions: ['지원 직무의 요구 역량과 경험의 연결을 더 확인해야 해요.'],
    suggestions: ['자기소개를 1분 버전으로 녹음해 길이를 확인해보세요.', '협업 경험을 상황·행동·결과로 나누어 정리해보세요.'],
  },
  design: {
    points: [{ text: '주요 버튼과 보조 버튼의 시각적 구분이 약하다는 의견이 나왔어요.', at: '04:00' }, { text: '화면 제목보다 장식 요소가 먼저 보여 정보의 우선순위가 불분명하다는 피드백이 있었어요.', at: '08:30' }],
    agreements: [{ text: '핵심 버튼을 하나로 정리하고 정보 사이의 간격을 조정하기로 했어요.', at: '12:40' }],
    openQuestions: ['작은 화면에서 같은 정보 순서가 유지되는지 확인해야 해요.'],
    suggestions: ['모바일 화면에서 핵심 동작을 찾는 데 걸리는 과정을 확인해보세요.', '버튼의 기본·선택·비활성 상태를 함께 비교해보세요.'],
  },

}

export const REVIEW_CHIPS = [
  '친절해요',
  '전문적이에요',
  '시간을 잘 지켜요',
  '설명이 쉬워요',
  '다시 만나고 싶어요',
  '준비를 잘 해와요',
]

export const PEOPLE: Person[] = [
  {
    id: 'p1',
    name: '김서연',
    major: '경영학과',
    year: '4학년',
    rating: 4.9,
    reviewCount: 28,
    sessions: 28,
    tags: ['발표 피드백', '스토리텔링', 'PPT 구성'],
    categories: ['presentation', 'writing'],
    bio: '발표의 핵심 메시지가 잘 전달되는지 청중 관점에서 피드백해드려요. 발표 경진대회 수상 경험을 바탕으로 구조부터 톤까지 봐드립니다.',
    gradient: ['#fbbf24', '#f97316'],
    online: true,
    matchReasons: MATCH_REASONS.presentation,
    reviews: [
      { author: '이민지', rating: 5.0, date: '3일 전', text: '발표 구조를 더 명확하게 정리할 수 있었어요. 실제 청중 입장에서 피드백해주셔서 정말 도움이 됐습니다!' },
      { author: '정하늘', rating: 4.9, date: '2주 전', text: '짧은 시간이었는데도 핵심을 정확히 짚어주셨어요. 진작하고 구체적인 조언이 큰 도움이 됐습니다.' },
    ],
  },
  {
    id: 'p2',
    name: '이준호',
    major: '컴퓨터공학과',
    year: '3학년',
    rating: 4.8,
    reviewCount: 34,
    sessions: 34,
    tags: ['포트폴리오', '진로 상담', '기술 면접'],
    categories: ['portfolio', 'study', 'coding', 'interview'],
    bio: '개발자 포트폴리오와 기술 면접 준비를 도와드려요. 실제 채용 면접 경험과 프로젝트 리뷰 경험을 바탕으로 피드백합니다.',
    gradient: ['#60a5fa', '#4f46e5'],
    online: true,
    matchReasons: MATCH_REASONS.portfolio,
    reviews: [
      { author: '박지우', rating: 5.0, date: '1주 전', text: '포트폴리오의 어떤 부분을 강조해야 하는지 명확해졌어요.' },
      { author: '최유진', rating: 4.7, date: '3주 전', text: '15분이 짧게 느껴질 만큼 밀도 있는 피드백이었습니다.' },
    ],
  },
  {
    id: 'p3',
    name: '박지은',
    major: '영어영문학과',
    year: '3학년',
    rating: 4.9,
    reviewCount: 19,
    sessions: 21,
    tags: ['영어 회화', '면접 준비', '발음 교정'],
    categories: ['language', 'interview'],
    bio: '교환학생 1년 경험으로 자연스러운 영어 표현을 연습해드려요. 면접 영어와 자기소개 교정이 특기입니다.',
    gradient: ['#34d399', '#0d9488'],
    online: true,
    matchReasons: MATCH_REASONS.language,
    reviews: [
      { author: '김태양', rating: 4.9, date: '5일 전', text: '표현 하나하나를 자연스럽게 고쳐주셔서 좋았어요.' },
    ],
  },
  {
    id: 'p4',
    name: '최민수',
    major: '산업디자인과',
    year: '4학년',
    rating: 4.8,
    reviewCount: 22,
    sessions: 22,
    tags: ['포트폴리오', '디자인 비평', '레이아웃'],
    categories: ['portfolio', 'design'],
    bio: '디자인 포트폴리오의 시각적 흐름과 메시지 전달을 함께 봐드려요. 졸업 전시 준비 경험을 공유합니다.',
    gradient: ['#f472b6', '#e11d48'],
    matchReasons: MATCH_REASONS.portfolio,
    reviews: [
      { author: '한소희', rating: 4.8, date: '1주 전', text: '눈에 띄지 않던 문제를 정확히 짚어주셨어요.' },
    ],
  },
  {
    id: 'p5',
    name: '정우진',
    major: '수학과',
    year: '2학년',
    rating: 4.7,
    reviewCount: 15,
    sessions: 15,
    tags: ['학습 상담', '시험 전략', '노트 정리'],
    categories: ['study'],
    bio: '수학·전산 과목 학습 방법과 시험 준비 전략을 상담해드려요. 튜터링 2학기 경험이 있습니다.',
    gradient: ['#a78bfa', '#7c3aed'],
    matchReasons: MATCH_REASONS.study,
    reviews: [
      { author: '오지훈', rating: 4.6, date: '2주 전', text: '개념을 쉬운 예시로 풀어 설명해줘서 이해가 잘 됐어요.' },
    ],
  },
  {
    id: 'p6',
    name: '한지민',
    major: '중국어학과',
    year: '3학년',
    rating: 4.8,
    reviewCount: 17,
    sessions: 17,
    tags: ['중국어 회화', '언어 교환', 'HSK'],
    categories: ['language', 'interview'],
    bio: '중국어 회화와 HSK 준비를 도와드려요. 언어 교환 파트너로 편하게 연습할 수 있어요.',
    gradient: ['#fb923c', '#ea580c'],
    matchReasons: MATCH_REASONS.language,
    reviews: [
      { author: '서예린', rating: 4.8, date: '4일 전', text: '발음 교정이 정말 꼼꼼했어요.' },
    ],
  },
]
