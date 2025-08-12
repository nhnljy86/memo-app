import { Memo } from '@/types/memo'
import { localStorageUtils } from './localStorage'

export const sampleMemos: Memo[] = [
  {
    id: '1',
    title: '프로젝트 회의 준비',
    content:
      '다음 주 월요일 오전 10시 프로젝트 킥오프 미팅을 위한 준비사항:\n\n- 프로젝트 범위 정의서 작성\n- 팀원별 역할 분담\n- 일정 계획 수립\n- 필요한 리소스 정리',
    category: 'work',
    tags: ['회의', '프로젝트', '준비'],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2일 전
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    title: 'React 18 새로운 기능 학습',
    content:
      'React 18에서 새로 추가된 기능들을 학습해야 함:\n\n1. Concurrent Features\n2. Automatic Batching\n3. Suspense 개선사항\n4. useId Hook\n5. useDeferredValue Hook\n\n이번 주말에 공식 문서를 읽고 간단한 예제를 만들어보자.',
    category: 'study',
    tags: ['React', '학습', '개발'],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5일 전
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1일 전
  },
  {
    id: '3',
    title: '새로운 앱 아이디어: 습관 트래커',
    content:
      '매일 실천하고 싶은 습관들을 관리할 수 있는 앱:\n\n핵심 기능:\n- 습관 등록 및 관리\n- 일일 체크인\n- 진행 상황 시각화\n- 목표 달성 알림\n- 통계 분석\n\n기술 스택: React Native + Supabase\n출시 목표: 3개월 후',
    category: 'idea',
    tags: ['앱개발', '습관', 'React Native'],
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7일 전
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3일 전
  },
  {
    id: '4',
    title: '주말 여행 계획',
    content:
      '이번 주말 제주도 여행 계획:\n\n토요일:\n- 오전: 한라산 등반\n- 오후: 성산일출봉 관광\n- 저녁: 흑돼지 맛집 방문\n\n일요일:\n- 오전: 우도 관광\n- 오후: 쇼핑 및 기념품 구매\n- 저녁: 공항 이동\n\n준비물: 등산화, 카메라, 선크림',
    category: 'personal',
    tags: ['여행', '제주도', '주말'],
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10일 전
    updatedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(), // 8일 전
  },
  {
    id: '5',
    title: '독서 목록',
    content:
      '올해 읽고 싶은 책들:\n\n개발 관련:\n- 클린 코드 (로버트 C. 마틴)\n- 리팩토링 2판 (마틴 파울러)\n- 시스템 디자인 인터뷰 (알렉스 쉬)\n\n자기계발:\n- 아토믹 해빗 (제임스 클리어)\n- 데일 카네기 인간관계론\n\n소설:\n- 82년생 김지영 (조남주)\n- 미드나잇 라이브러리 (매트 헤이그)',
    category: 'personal',
    tags: ['독서', '책', '자기계발'],
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(), // 15일 전
    updatedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '6',
    title: '성능 최적화 아이디어',
    content:
      '웹 애플리케이션 성능 최적화 방법들:\n\n프론트엔드:\n- 이미지 최적화 (WebP, lazy loading)\n- 코드 스플리팅\n- 번들 크기 최적화\n- 캐싱 전략\n\n백엔드:\n- 데이터베이스 쿼리 최적화\n- CDN 활용\n- 서버 사이드 렌더링\n- API 응답 캐싱\n\n모니터링:\n- Core Web Vitals 측정\n- 성능 예산 설정',
    category: 'idea',
    tags: ['성능', '최적화', '웹개발'],
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(), // 20일 전
    updatedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(), // 12일 전
  },
  {
    id: '7',
    title: '마크다운 리스트 테스트',
    content: 
      '# 마크다운 리스트 테스트\n\n## 문제 상황\n현재 * 또는 -로 시작하는 문장이 보이지 않습니다.\n\n## 테스트 케이스들\n\n### 케이스 1: 일반 리스트 (보여야 함)\n* 첫 번째 항목\n* 두 번째 항목\n* 세 번째 항목\n\n### 케이스 2: 대시 리스트 (보여야 함)\n- 첫 번째 대시 항목\n- 두 번째 대시 항목\n- 세 번째 대시 항목\n\n### 케이스 3: 플러스 리스트 (보여야 함)\n+ 첫 번째 플러스 항목\n+ 두 번째 플러스 항목\n+ 세 번째 플러스 항목\n\n### 케이스 4: 이스케이프된 문자들\n\\* 이것은 별표 문자입니다\n\\- 이것은 대시 문자입니다\n\n### 케이스 5: 공백이 없는 경우\n*공백없는별표\n-공백없는대시\n\n### 케이스 6: 중첩 리스트\n* 메인 항목 1\n  * 서브 항목 1-1\n  * 서브 항목 1-2\n* 메인 항목 2\n  - 서브 항목 2-1\n  - 서브 항목 2-2',
    category: 'study',
    tags: ['마크다운', '테스트', '리스트'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '8',
    title: '운동 계획 및 건강 관리',
    content:
      '2024년 건강 목표 달성을 위한 운동 계획:\n\n주간 운동 스케줄:\n- 월/수/금: 웨이트 트레이닝 (1시간)\n- 화/목: 유산소 운동 (30분)\n- 토: 등산 또는 야외 활동\n- 일: 휴식 또는 가벼운 스트레칭\n\n목표:\n- 체중 5kg 감량\n- 벤치프레스 본인 체중만큼 들기\n- 10km 달리기 1시간 내 완주\n\n식단 관리:\n- 단백질 섭취량 늘리기\n- 가공식품 줄이기\n- 물 하루 2L 이상 마시기',
    category: 'personal',
    tags: ['운동', '건강', '루틴'],
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(), // 6일 전
    updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), // 4일 전
  },
  {
    id: '9',
    title: 'Rust 프로그래밍 언어 학습',
    content:
      'Rust 언어를 배우는 이유와 학습 계획:\n\n왜 Rust인가?\n- 메모리 안전성과 성능의 균형\n- 시스템 프로그래밍 영역 확장\n- WebAssembly 지원\n- 활발한 커뮤니티와 생태계\n\n학습 로드맵:\n1. The Rust Programming Language 책 완독\n2. Rustlings 연습 문제 풀기\n3. 간단한 CLI 도구 만들기\n4. 웹 서버 구현해보기\n5. WebAssembly 프로젝트 경험\n\n목표 프로젝트:\n- 파일 검색 도구\n- 간단한 웹 크롤러\n- 게임 엔진 기초',
    category: 'study',
    tags: ['Rust', '프로그래밍', '학습'],
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(), // 9일 전
    updatedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(), // 6일 전
  },
  {
    id: '10',
    title: '팀 빌딩 활동 기획안',
    content:
      '개발팀 소통 강화를 위한 팀 빌딩 활동:\n\n현재 상황:\n- 원격근무로 인한 소통 부족\n- 신입 개발자들의 적응 어려움\n- 프로젝트 협업 시 의견 충돌\n\n제안 활동들:\n\n1. 코드 리뷰 카페\n- 매주 금요일 오후 코드 리뷰 세션\n- 돌아가며 본인 코드 설명\n- 자유로운 피드백과 토론\n\n2. 기술 공유 런치\n- 격주 점심시간 기술 발표\n- 10분 라이트닝 토크 형식\n- 새로운 도구나 라이브러리 소개\n\n3. 해커톤 데이\n- 분기별 1일 해커톤\n- 자유 주제 또는 회사 과제\n- 팀 랜덤 배정으로 협업 경험',
    category: 'work',
    tags: ['팀빌딩', '업무', '소통'],
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), // 4일 전
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2일 전
  },
  {
    id: '11',
    title: '요리 레시피 관리 앱 아이디어',
    content:
      '개인 맞춤형 요리 레시피 앱 컨셉:\n\n핵심 기능:\n\n1. 레시피 관리\n- 개인 레시피 등록 및 편집\n- 사진과 함께 단계별 설명\n- 재료 및 분량 자동 계산\n- 난이도 및 조리시간 표시\n\n2. 스마트 추천\n- 냉장고 재료 기반 레시피 추천\n- 영양소 균형 고려한 메뉴 제안\n- 계절 재료 활용 레시피\n- 개인 선호도 학습\n\n3. 쇼핑 리스트\n- 레시피 선택 시 자동 장보기 목록\n- 근처 마트 가격 비교\n- 할인 정보 알림\n\n4. 커뮤니티\n- 레시피 공유 및 평점\n- 요리 팁 교환\n- 챌린지 이벤트\n\n기술 스택: React Native + Firebase + AI 추천 시스템',
    category: 'idea',
    tags: ['앱개발', '요리', '레시피'],
    createdAt: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000).toISOString(), // 11일 전
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7일 전
  },
  {
    id: '12',
    title: '2024년 연말 정리 및 2025년 목표',
    content:
      '올해 성과 돌아보기와 내년 계획:\n\n## 2024년 주요 성과\n\n기술적 성장:\n- React 18 및 Next.js 14 마스터\n- TypeScript 고급 기능 활용\n- Supabase를 활용한 풀스택 개발\n- 테스트 코드 작성 습관화\n\n프로젝트 경험:\n- 메모 앱 개발 완성\n- 팀 프로젝트 3건 성공적 완료\n- 오픈소스 기여 5회\n\n## 2025년 목표\n\n전문성 향상:\n- 시스템 설계 역량 강화\n- 클라우드 아키텍처 학습 (AWS/GCP)\n- 성능 최적화 전문성 개발\n\n개인 프로젝트:\n- SaaS 제품 런칭\n- 기술 블로그 월 2회 포스팅\n- 컨퍼런스 발표 도전\n\n라이프 밸런스:\n- 건강한 운동 습관 유지\n- 독서량 월 2권 이상\n- 새로운 취미 활동 시작',
    category: 'personal',
    tags: ['계획', '목표', '회고'],
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1일 전
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1일 전
  },
]

export const seedSampleData = () => {
  // 기존 데이터가 없을 때만 샘플 데이터 추가
  const existingMemos = localStorageUtils.getMemos()
  if (existingMemos.length === 0) {
    localStorageUtils.saveMemos(sampleMemos)
    console.log('Sample data seeded successfully!')
    return true
  }
  return false
}

export const clearAllData = () => {
  localStorageUtils.clearMemos()
  console.log('All data cleared!')
}

export const resetToSampleData = () => {
  localStorageUtils.saveMemos(sampleMemos)
  console.log('Data reset to sample data!')
}
