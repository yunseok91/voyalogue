/* 여행 가이드 글 목록 — 가이드 목록 페이지, 홈 가이드 섹션, 글 날짜 표시가 같이 씀.
   글을 고치면 updated를 그날로 바꿀 것 (애드센스·검색엔진에 꾸준히 관리되는 사이트로 보이는 신호) */
export type Guide = {
  slug:      string
  emoji:     string
  title:     string
  desc:      string
  tags:      string[]
  published: string   // YYYY-MM-DD
  updated:   string   // YYYY-MM-DD
}

export const GUIDES: Guide[] = [
  { slug: 'tokyo-travel',            emoji: '🇯🇵', title: '도쿄 4박 5일 여행 코스',          desc: '아사쿠사, 시부야, 하라주쿠, 아키하바라, 신주쿠까지. 처음 도쿄 여행도 막히지 않는 실전 일정이에요.', tags: ['도쿄', '일본', '4박5일'],       published: '2026-06-10', updated: '2026-06-10' },
  { slug: 'osaka-travel',            emoji: '🇯🇵', title: '오사카 3박 4일 여행 코스',        desc: '도톤보리부터 유니버설, 교토 당일치기까지. 처음 가도 바로 따라할 수 있는 일정이에요.',            tags: ['오사카', '일본', '3박4일'],     published: '2026-06-10', updated: '2026-06-10' },
  { slug: 'japan-travel',            emoji: '🇯🇵', title: '일본 여행 완벽 가이드',           desc: '도쿄, 오사카, 교토를 중심으로 비자, 교통, 예산, 추천 코스까지 한 번에 정리했어요.',            tags: ['일본', '아시아', '도시여행'],   published: '2026-05-29', updated: '2026-06-11' },
  { slug: 'jeju-travel',             emoji: '🍊', title: '제주도 2박 3일 여행 코스',        desc: '성산일출봉, 만장굴, 협재해수욕장까지. 렌터카로 동쪽부터 서쪽까지 도는 동선이에요.',             tags: ['제주도', '국내여행', '렌터카'], published: '2026-06-10', updated: '2026-06-10' },
  { slug: 'danang-travel',           emoji: '🇻🇳', title: '다낭 3박 4일 여행 코스',          desc: '미케비치, 바나힐 황금교, 호이안 올드타운, 오행산까지. 처음 다낭 가는 분들을 위한 일정이에요.',     tags: ['다낭', '베트남', '해변여행'],   published: '2026-06-10', updated: '2026-06-10' },
  { slug: 'bangkok-travel',          emoji: '🇹🇭', title: '방콕 4박 5일 여행 코스',          desc: '왓포, 왓아룬, 짜뚜짝 시장, 아시아티크, 카오산로드. 처음 방콕 여행도 헷갈리지 않게 정리했어요.',  tags: ['방콕', '태국', '도시여행'],     published: '2026-06-10', updated: '2026-06-10' },
  { slug: 'bali-travel',             emoji: '🇮🇩', title: '발리 5박 6일 여행 코스',          desc: '우붓 논길 트레킹, 울루와투 절벽 사원, 스미냑 해변까지. 처음이라도 여유롭게 즐기는 코스예요.',    tags: ['발리', '인도네시아', '리조트여행'], published: '2026-06-10', updated: '2026-06-10' },
  { slug: 'europe-travel',           emoji: '🇪🇺', title: '유럽 여행 준비하기',              desc: '쉥겐 비자, 유레일 패스, 도시별 하이라이트까지 유럽 첫 여행자를 위한 가이드예요.',               tags: ['유럽', '장거리', '배낭여행'],   published: '2026-05-29', updated: '2026-06-11' },
  { slug: 'cheap-flights',           emoji: '✈️', title: '항공권 싸게 사는 법',             desc: '최저가 검색 사이트, 몇 달 전에 사야 하는지, 특가 잡는 방법까지 정리했어요.',                    tags: ['항공권', '최저가', '특가'],     published: '2026-06-10', updated: '2026-06-10' },
  { slug: 'travel-exchange-tips',    emoji: '💱', title: '해외여행 환전 완벽 가이드',        desc: '은행 우대환율, 공항 환전소, 현지 ATM, 트래블카드까지. 환전 손해 안 보는 방법이에요.',           tags: ['환전', '해외여행', '절약'],     published: '2026-06-10', updated: '2026-06-10' },
  { slug: 'sim-card-guide',          emoji: '📡', title: '해외 유심칩 vs 포켓와이파이',      desc: '나라별, 인원수에 따라 뭐가 이득인지 정리했어요. eSIM이 요즘 대세인 이유도 같이 설명해요.',      tags: ['유심', '통신', '여행준비'],     published: '2026-06-10', updated: '2026-06-10' },
  { slug: 'travel-insurance',        emoji: '🛡️', title: '여행자 보험 현실적인 가입 기준',   desc: '정말 필요한지, 얼마짜리 들면 되는지, 실제 청구는 어떻게 하는지 솔직하게 정리했어요.',          tags: ['보험', '의료비', '여행준비'],   published: '2026-06-10', updated: '2026-06-10' },
  { slug: 'duty-free-guide',         emoji: '🛍️', title: '면세점 이용 가이드',              desc: '시내면세점과 공항면세점 차이, 면세 한도, 실제로 이득인 품목과 아닌 것을 정리했어요.',           tags: ['면세점', '쇼핑', '세관'],       published: '2026-06-10', updated: '2026-06-10' },
  { slug: 'travel-packing',          emoji: '🧳', title: '여행 짐 싸는 법 완전 정복',        desc: '계절별·여행 타입별 필수 체크리스트와 짐을 최소화하는 패킹 노하우예요.',                        tags: ['짐싸기', '체크리스트', '준비'], published: '2026-05-29', updated: '2026-06-11' },
  { slug: 'travel-budget-tips',      emoji: '💰', title: '여행 예산 계획 가이드',            desc: '항목별 예산 배분부터 현지 식비 절약법, 귀국 후 정산까지 정리했어요.',                          tags: ['예산', '절약', '팁'],           published: '2026-05-29', updated: '2026-06-16' },
  { slug: 'couple-travel-budget',    emoji: '💑', title: '커플 여행 예산 계획',              desc: '예산 때문에 싸우지 않으려면 미리 정해야 할 것들. 현실적인 예산과 분담 방법이에요.',             tags: ['커플여행', '예산계획', '정산'], published: '2026-06-10', updated: '2026-06-10' },
  { slug: 'group-travel-planning',   emoji: '🗓️', title: '여럿이 함께 여행 일정 짜기',       desc: '의견 충돌 없이 여럿이 함께 일정을 만들 때 실제로 도움이 되는 방법들이에요.',                   tags: ['단체여행', '일정계획', '공유'], published: '2026-06-10', updated: '2026-06-10' },
  { slug: 'group-travel-settlement', emoji: '🧾', title: '친구들과 해외여행 돈 정산하는 법', desc: '엑셀로 하는 방법부터 앱 활용까지, 실제로 쓸 수 있는 정산 방법을 정리했어요.',                 tags: ['단체여행', '정산', '총무'],     published: '2026-06-10', updated: '2026-06-10' },
  { slug: 'how-to-use-voyalogue',    emoji: '📱', title: 'Voyalogue 사용 가이드',            desc: '일정 만들기부터 친구 초대, 정산까지 모든 기능을 단계별로 안내해요.',                            tags: ['사용법', '튜토리얼', '기능'],   published: '2026-05-29', updated: '2026-06-11' },
]

export function getGuide(slug: string) {
  return GUIDES.find(g => g.slug === slug)
}

/* "2026-06-10" → "2026년 6월 10일" */
export function formatGuideDate(d: string) {
  const [y, m, day] = d.split('-').map(Number)
  return `${y}년 ${m}월 ${day}일`
}
