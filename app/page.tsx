import Link from 'next/link'
import { Star, Share2, Coins, CalendarDays, Sparkles } from 'lucide-react'
import { AdUnit } from '@/components/AdUnit'
import { AdSenseScript } from '@/components/AdSenseScript'
import { HomeNav, StartLink } from '@/components/home/HomeNav'
import { HeroMarquee } from '@/components/home/HeroMarquee'
import { HomeDemo } from '@/components/home/HomeDemo'
import { HomeReviews } from '@/components/home/HomeReviews'
import { GUIDES, getGuide, type Guide } from '@/lib/guides'
import { SAMPLE_PLANS, planPerPersonKRW } from '@/lib/samplePlans'
import { formatKRW } from '@/app/plans/PlanChrome'

/* 서버 컴포넌트 — 글은 전부 서버 HTML에 들어감(애드센스·검색 로봇이 그대로 읽음).
   로그인 상태·스크롤·지도·후기처럼 브라우저가 필요한 부분만 components/home/의 클라이언트 컴포넌트로 분리 */

// ─── Data ────────────────────────────────────────────────────────────────────

const HOME_GUIDES = ['osaka-travel', 'jeju-travel', 'danang-travel', 'cheap-flights']
  .map(getGuide).filter((g): g is Guide => !!g)

/* "6월 10일 작성" — 고친 적 있으면 수정일 */
function guideDateLabel(g: Guide) {
  const [, m, d] = (g.updated > g.published ? g.updated : g.published).split('-').map(Number)
  return `${m}월 ${d}일 ${g.updated > g.published ? '수정' : '작성'}`
}

const SETTLE_SAMPLE = [
  { name: '지수', amount: '+42,300원' },
  { name: '민준', amount: '-18,100원' },
  { name: '현아', amount: '-24,200원' },
]

const FAQ = [
  { q: 'Voyalogue는 무료인가요?', a: '네, 지금은 모든 기능을 무료로 쓸 수 있어요. 구글 계정만 있으면 바로 시작해요.' },
  { q: '친구와 같이 편집할 수 있나요?', a: '초대 링크를 보내면 친구가 멤버로 들어와 함께 편집해요. 보기만 하는 링크도 따로 만들 수 있어요.' },
  { q: '어떤 통화를 쓸 수 있나요?', a: '원, 달러, 유로, 엔, 위안 등 주요 통화를 쓸 수 있어요. 환율은 자동으로 적용되고, 날짜별로 직접 정할 수도 있어요.' },
  { q: 'AI 일정은 어떻게 만들어지나요?', a: '여행지, 기간, 같이 가는 사람, 여행 스타일을 고르면 AI가 날짜별 코스 초안을 만들어요. 초안을 보고 자유롭게 고치면 돼요.' },
  { q: '휴대폰에서도 잘 되나요?', a: '네, 휴대폰 브라우저에 맞춰져 있어서 앱을 설치하지 않아도 돼요.' },
  { q: '일정 데이터는 안전한가요?', a: 'Google Firebase에 암호화해서 저장해요. 탈퇴하면 개인 데이터는 바로 지워져요.' },
]

const TILE = 'min-w-0 bg-white border border-gray-200 rounded-3xl flex flex-col gap-3'

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F6F7F9] text-gray-900 overflow-x-hidden break-keep">
      <AdSenseScript />
      <HomeNav />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative pt-[72px] overflow-hidden">
        {/* 비행기가 점선 따라 날아감 (움직임 줄이기 설정이면 숨김) */}
        <svg aria-hidden="true" className="absolute left-0 top-[120px] w-full h-[200px] pointer-events-none motion-reduce:hidden" viewBox="0 0 1440 200" preserveAspectRatio="xMidYMid slice">
          <path d="M-40 140 C 300 -20, 700 240, 1480 30" stroke="#93C5FD" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" fill="none" />
          <g>
            <path d="M14 10.7V9.3L8 5.6V1.6a1 1 0 0 0-2 0v4L0 9.3v1.4l6-1.8v3.6l-1.5 1.1v1.1L7 14l2.5.7v-1.1L8 12.5V8.9z" fill="#2563EB" transform="translate(-14,-16) scale(2) rotate(90 7 8)" />
            <animateMotion dur="11s" repeatCount="indefinite" rotate="auto" path="M-40 140 C 300 -20, 700 240, 1480 30" />
          </g>
        </svg>

        <div className="hero-fade relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-10 flex flex-col items-center text-center gap-6">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-[13px] font-bold text-gray-700">
            AI 일정 · 지도 · 정산을 한 곳에서
          </span>
          <h1 className="text-[52px] sm:text-[84px] lg:text-[112px] font-black leading-[1.1] tracking-[-0.045em]">
            <span className="sr-only">도쿄, 파리, 제주, 다낭 </span>
            <span aria-hidden="true" className="inline-block h-[1.1em] overflow-hidden align-bottom text-blue-600">
              <span className="hero-roll flex flex-col">
                {['도쿄', '파리', '제주', '다낭', '도쿄'].map((c, i) => <span key={i} className="h-[1.1em]">{c}</span>)}
              </span>
            </span>{' '}여행,<br />같이 짜요.
          </h1>
          <p className="max-w-[560px] text-[17px] sm:text-lg leading-relaxed text-gray-600">
            어디 갈지만 정하면 AI가 날짜별 초안을 짜요. 지도에서 동선을 고치고, 링크로 친구를 부르고, 끝나면 정산까지.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <StartLink
              className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-gray-900 hover:bg-gray-800 text-white font-bold text-[17px] transition-colors" />
            <Link href="/plans"
              className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-white border border-gray-300 hover:bg-gray-50 text-gray-900 font-bold text-[17px] transition-colors">
              예시 일정 보기
            </Link>
          </div>
          <p className="text-[13px] text-gray-500">구글 계정으로 바로 시작 · 카드 등록 없음</p>
        </div>

        {/* 실제 "내 여행" 카드와 같은 카드가 옆으로 흘러감 — 내용은 예시 */}
        <HeroMarquee />
      </section>

      {/* ── 예시 일정 + 실제 지도 ───────────────────────────────────────────── */}
      <section id="demo" className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-16 scroll-mt-24">
        <HomeDemo />
      </section>

      {/* ── 기능 (벤토) ─────────────────────────────────────────────────────── */}
      <section id="features" className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-16 sm:pb-20 scroll-mt-24">
        <h2 className="text-[30px] sm:text-[40px] font-black tracking-[-0.02em]">짜고, 고치고, 나누는 것까지</h2>
        <p className="mt-2 mb-8 text-[17px] text-gray-600">여행 준비에서 귀찮은 일은 Voyalogue가 대신해요.</p>

        <div className="grid grid-cols-1 sm:grid-cols-6 xl:grid-cols-12 gap-4">
          <div className="sm:col-span-6 xl:col-span-6 min-w-0 bg-gray-900 text-white rounded-3xl p-7 flex flex-col gap-3.5">
            <p className="flex items-center gap-1.5 text-[13px] font-bold text-blue-300">
              <Sparkles className="w-4 h-4" /> AI 일정 초안
            </p>
            <h3 className="text-[26px] font-black leading-snug">여행지와 날짜만 고르면<br />하루하루 코스가 나와요</h3>
            <p className="text-[15px] leading-relaxed text-gray-300">
              취향, 예산, 이동 수단, 같이 가는 사람(임산부·고령자·반려동물)까지 반영해요. 마음에 드는 것만 남기면 끝.
            </p>
            <div className="flex flex-wrap gap-2">
              {['먹방 중심', '느긋하게', '대중교통', '반려동물 동반'].map(t => (
                <span key={t} className="px-3 py-2 rounded-full bg-gray-800 text-[13px]">{t}</span>
              ))}
            </div>
            <Link href="/trips/new"
              className="mt-2 inline-flex items-center justify-center w-fit h-12 px-6 rounded-full bg-white text-gray-900 text-[15px] font-bold hover:bg-gray-100 transition-colors">
              AI로 일정 만들어보기
            </Link>
          </div>

          <div className={`sm:col-span-3 xl:col-span-3 p-7 ${TILE}`}>
            <Share2 className="w-8 h-8 text-[#2a78d6]" strokeWidth={1.8} />
            <h3 className="text-[21px] font-black">링크 하나로 같이 편집</h3>
            <p className="text-[15px] leading-relaxed text-gray-600">가입한 친구는 함께 고치고, 부모님께는 보기 전용 링크만.</p>
          </div>

          <div className={`sm:col-span-3 xl:col-span-3 p-7 ${TILE}`}>
            <p className="text-[13px] font-bold text-gray-500">정산 자동 계산</p>
            <div>
              {SETTLE_SAMPLE.map(s => (
                <div key={s.name} className="flex justify-between items-center py-2.5 border-b border-gray-100">
                  <span className="text-[15px]">{s.name}</span>
                  <span className="text-[15px] font-bold">{s.amount}</span>
                </div>
              ))}
            </div>
            <p className="text-[13px] text-gray-500">참석한 사람끼리만 나눠요</p>
          </div>

          <div className={`sm:col-span-2 xl:col-span-4 p-7 sm:p-5 lg:p-7 ${TILE}`}>
            <Coins className="w-8 h-8 text-[#eb6834]" strokeWidth={1.8} />
            <h3 className="text-[19px] lg:text-[21px] font-black">환율은 알아서</h3>
            <p className="text-[15px] leading-relaxed text-gray-600">엔·달러·유로로 써도 원화로 바꿔서 보여줘요. 날짜별 환율도 직접 정할 수 있어요.</p>
          </div>

          <div className={`sm:col-span-2 xl:col-span-4 p-7 sm:p-5 lg:p-7 ${TILE}`}>
            <Star className="w-8 h-8 text-[#1baf7a]" strokeWidth={1.8} />
            <h3 className="text-[19px] lg:text-[21px] font-black">맛집은 평점과 함께</h3>
            <p className="text-[15px] leading-relaxed text-gray-600">AI가 고른 식당마다 구글 평점과 리뷰 수를 붙여 보여줘요.</p>
          </div>

          <div className={`sm:col-span-2 xl:col-span-4 p-7 sm:p-5 lg:p-7 ${TILE}`}>
            <CalendarDays className="w-8 h-8 text-[#e87ba4]" strokeWidth={1.8} />
            <h3 className="text-[19px] lg:text-[21px] font-black">다녀와서 리포트</h3>
            <p className="text-[15px] leading-relaxed text-gray-600">날마다 무엇에 가장 많이 썼는지 한눈에 정리돼요.</p>
          </div>
        </div>
      </section>

      {/* ── 광고 1 ── */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-4">
        <AdUnit slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT ?? ''} format="horizontal" className="rounded-xl overflow-hidden" />
      </div>

      {/* ── 후기 ───────────────────────────────────────────────────────────── */}
      <HomeReviews />

      {/* ── 예시 일정 ──────────────────────────────────────────────────────── */}
      <section id="plans" className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-16 sm:pb-20 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-[30px] sm:text-[40px] font-black tracking-[-0.02em]">이렇게 짠 일정, 그대로 보세요</h2>
            <p className="mt-2 text-[17px] text-gray-600">몇 시에 어디로 가는지, 이동은 얼마나 걸리는지, 한 사람당 얼마가 드는지까지 들어 있어요.</p>
          </div>
          <Link href="/plans"
            className="h-12 px-5 inline-flex items-center rounded-full border border-gray-300 bg-white text-[15px] font-bold text-gray-800 hover:bg-gray-50 transition-colors">
            예시 일정 전체 보기
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SAMPLE_PLANS.map(p => (
            <Link key={p.slug} href={`/plans/${p.slug}`}
              className="group bg-white rounded-3xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-sm transition flex flex-col gap-3 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">{p.people}명 · {p.nights}박 {p.days.length}일</span>
                <span className="text-2xl" aria-hidden="true">{p.emoji}</span>
              </div>
              <h3 className="text-[18px] font-bold text-gray-900 leading-snug group-hover:underline underline-offset-4">{p.title}</h3>
              <ol className="flex flex-col gap-1.5 flex-1">
                {p.days.map((d, i) => (
                  <li key={i} className="text-[14px] text-gray-600 flex gap-2 min-w-0">
                    <span className="flex-shrink-0 font-bold text-gray-900">Day {i + 1}</span>
                    <span className="min-w-0">{d.title}</span>
                  </li>
                ))}
              </ol>
              <p className="text-[14px] text-gray-500 pt-3 border-t border-gray-100">
                1인 예상 경비 <span className="font-bold text-gray-900">{formatKRW(planPerPersonKRW(p))}</span>
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 여행 가이드 ─────────────────────────────────────────────────────── */}
      <section id="guides" className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-16 sm:pb-20 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-[30px] sm:text-[40px] font-black tracking-[-0.02em]">떠나기 전에 읽어보세요</h2>
            <p className="mt-2 text-[17px] text-gray-600">여행지별 코스와 준비 팁을 정리했어요.</p>
          </div>
          <Link href="/guide"
            className="h-12 px-5 inline-flex items-center rounded-full border border-gray-300 bg-white text-[15px] font-bold text-gray-800 hover:bg-gray-50 transition-colors">
            가이드 전체 보기 ({GUIDES.length}개)
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HOME_GUIDES.map(g => (
            <Link key={g.slug} href={`/guide/${g.slug}`}
              className="group bg-white rounded-3xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-sm transition flex flex-col gap-2 min-w-0">
              <span className="self-start text-[12px] font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700">{g.tags[1] ?? g.tags[0]}</span>
              <h3 className="text-[17px] font-bold text-gray-900 leading-snug group-hover:underline underline-offset-4">{g.title}</h3>
              <p className="text-[14px] text-gray-600 leading-relaxed flex-1">{g.desc}</p>
              <p className="text-[13px] text-gray-500">{guideDateLabel(g)}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 자주 묻는 질문 ─────────────────────────────────────────────────── */}
      <section id="faq" className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-16 sm:pb-20 flex flex-col lg:flex-row gap-6 lg:gap-12 scroll-mt-24">
        <h2 className="lg:w-[320px] flex-shrink-0 text-[30px] sm:text-[40px] font-black tracking-[-0.02em]">자주 묻는 질문</h2>
        <div className="flex-1 min-w-0">
          {FAQ.map((item, i) => (
            <details key={item.q} open={i === 0} className="group border-b border-gray-200">
              <summary className="flex items-center justify-between gap-4 min-h-[56px] py-3 cursor-pointer list-none text-[17px] font-bold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="flex-shrink-0 text-gray-400 text-xl transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="pb-4 text-[15px] leading-relaxed text-gray-600">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── 광고 2 ── */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-4">
        <AdUnit slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT ?? ''} format="horizontal" className="rounded-xl overflow-hidden" />
      </div>

      {/* ── 시작하기 ───────────────────────────────────────────────────────── */}
      <section id="start" className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-20 sm:pb-24">
        <div className="bg-white border border-gray-200 rounded-[28px] px-6 py-12 sm:py-14 flex flex-col items-center text-center gap-4">
          <h2 className="text-[28px] sm:text-[40px] font-black tracking-[-0.02em]">다음 여행, 여기서 시작하세요</h2>
          <p className="text-base text-gray-600">지금은 모든 기능이 무료예요.</p>
          <StartLink
            className="mt-2 inline-flex items-center justify-center h-[52px] px-8 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-base transition-colors" />
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────────────── */}
      <footer className="border-t border-gray-200 py-8 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-[18px] h-[18px] rounded-full bg-blue-600" />
            <span className="font-bold text-gray-900" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Voyalogue
            </span>
          </div>
          <p className="text-xs text-gray-500">© 2026 Voyalogue Inc. All rights reserved.</p>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-1">
            <Link href="/about" className="py-2 text-xs text-gray-600 hover:text-gray-900 transition-colors">서비스 소개</Link>
            <Link href="/plans" className="py-2 text-xs text-gray-600 hover:text-gray-900 transition-colors">예시 일정</Link>
            <Link href="/guide" className="py-2 text-xs text-gray-600 hover:text-gray-900 transition-colors">여행 가이드</Link>
            <Link href="/privacy" className="py-2 text-xs text-gray-600 hover:text-gray-900 transition-colors">개인정보처리방침</Link>
            <Link href="/terms" className="py-2 text-xs text-gray-600 hover:text-gray-900 transition-colors">이용약관</Link>
            <Link href="/contact" className="py-2 text-xs text-gray-600 hover:text-gray-900 transition-colors">문의하기</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
