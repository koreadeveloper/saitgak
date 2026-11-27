import type { Category } from './types'

export const editions: { category: Category; title: string; intro: string; prompt: string; tone: string }[] = [
  { category: 'presentation', title: '발표 전, 리허설 한 번', intro: '슬라이드가 다 완성되지 않아도 괜찮아요. 첫 3분을 들려주고, 듣는 사람이 어디서 궁금해지는지 확인해 보세요.', prompt: '발표 도입부 3분을 듣고, 이해가 어려웠던 부분을 알려주세요.', tone: 'coral' },
  { category: 'portfolio', title: '내 작업을 설명하는 법', intro: '프로젝트를 처음 보는 사람과 포트폴리오를 펼쳐보세요. 무엇을 만들었는지부터 어떤 선택을 했는지까지, 15분 동안 이야기합니다.', prompt: '프로젝트 한 편을 보고 제 역할이 잘 드러나는지 피드백해 주세요.', tone: 'olive' },
  { category: 'language', title: '말이 트이는 15분', intro: '외운 문장 한 줄을 실제 대화에서 써 보세요. 자기소개, 면접, 교환학생 준비에 필요한 표현을 편하게 연습합니다.', prompt: '영어 자기소개를 듣고 자연스럽게 고칠 표현을 짚어주세요.', tone: 'blue' },
  { category: 'study', title: '공부의 막힌 지점', intro: '풀리지 않는 문제 하나를 들고 오세요. 어디까지 이해했는지 설명하고, 다음에 무엇을 공부할지 함께 정리합니다.', prompt: '제가 풀어본 풀이를 보고 어디서부터 다시 생각하면 좋을지 알려주세요.', tone: 'sand' },
]
