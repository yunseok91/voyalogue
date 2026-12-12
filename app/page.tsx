'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Globe, Menu, X, Star, Plane, BedDouble, Share2, Coins, CalendarDays, Sparkles } from 'lucide-react'
import { useAuthStore } from '@/features/auth/store'
import { AdUnit } from '@/components/AdUnit'
import { ServiceRatingModal } from '@/components/ServiceRatingModal'
import { getDocs, collection, query, where, limit } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { TripMap, type DayGroup, DAY_COLORS } from '@/components/TripMap'

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: '기능',          href: '#features' },
  { label: '후기',          href: '#reviews' },
  { label: '자주 묻는 질문', href: '#faq' },
]

type SidebarItemType = 'flight' | 'hotel' | 'place'
const MAP_ITEMS: { n: number; name: string; time: string; tag: string; type: SidebarItemType }[] = [
  { n: 1, name: '파리 CDG 도착', time: '오전 10:30', tag: '비행기', type: 'flight' },
  { n: 2, name: '에펠탑',        time: '오후 6:00',  tag: '관광',   type: 'place'  },
  { n: 3, name: '오페라 호텔',   time: '오후 9:00',  tag: '숙소',   type: 'hotel'  },
]

const DEMO_DAY_GROUPS: DayGroup[] = [
  {
    dayId: 'd1', label: 'Day 1', color: DAY_COLORS[0],
    items: [
      { id: 'flight-in',  name: '파리 CDG 도착',   lat: 49.0097, lng: 2.5479, timeSlot: '비행기', cat: '비행기', markerType: 'special' },
      { id: 'p1',         name: '에펠탑',           lat: 48.8584, lng: 2.2945, timeSlot: '저녁',   cat: '장소'   },
      { id: 'hotel1',     name: '오페라 호텔',      lat: 48.8736, lng: 2.3322, timeSlot: '숙소',   cat: '숙소',  markerType: 'special' },
    ],
  },
  {
    dayId: 'd2', label: 'Day 2', color: DAY_COLORS[1],
    items: [
      { id: 'p2',     name: '루브르 박물관',   lat: 48.8606, lng: 2.3376, timeSlot: '아침', cat: '박물관'  },
      { id: 'p3',     name: '노트르담 대성당', lat: 48.8530, lng: 2.3499, timeSlot: '점심', cat: '장소'    },
      { id: 'p4',     name: '센 강 유람선',    lat: 48.8566, lng: 2.3522, timeSlot: '저녁', cat: '액티비티'},
      { id: 'hotel1', name: '오페라 호텔',     lat: 48.8736, lng: 2.3322, timeSlot: '숙소', cat: '숙소',   markerType: 'special' },
    ],
  },
  {
    dayId: 'd3', label: 'Day 3', color: DAY_COLORS[2],
    items: [
      { id: 'p5',        name: '몽마르트 언덕', lat: 48.8867, lng: 2.3431, timeSlot: '아침', cat: '장소'   },
      { id: 'p6',        name: '오르세 미술관', lat: 48.8600, lng: 2.3266, timeSlot: '점심', cat: '박물관' },
      { id: 'flight-out',name: '파리 CDG 출발', lat: 49.0097, lng: 2.5479, timeSlot: '비행기', cat: '비행기', markerType: 'special' },
    ],
  },
]

const SETTLE_SAMPLE = [
  { name: '지수', amount: '+42,300원' },
  { name: '민준', amount: '-18,100원' },
  { name: '현아', amount: '-24,200원' },
]

const REVIEWS = [
  {
    name: '김지수',
    trip: '파리 5일',
    text: '구글맵이랑 노션이랑 카톡 다 열어놓고 짜다가 이거 쓰니까 훨씬 편했어요. 지도 보면서 동선 맞추는 게 직관적이에요.',
    stars: 5,
  },
  {
    name: '박민준',
    trip: '제주도 3일',
    text: '아침 점심 저녁 슬롯으로 나눠서 넣으니까 하루가 너무 빡빡해지는 걸 방지할 수 있었어요.',
    stars: 5,
  },
  {
    name: '이현아',
    trip: '오사카 4일',
    text: '여럿이 같이 쓰는 게 신기했어요. 각자 가고 싶은 곳 추가해서 합치는 식으로 쓰니까 의견 충돌도 없었고.',
    stars: 5,
  },
]

const FAQ = [
  { q: 'Voyalogue는 무료인가요?', a: '네, 지금은 모든 기능을 무료로 쓸 수 있어요. 구글 계정만 있으면 바로 시작해요.' },
  { q: '친구와 같이 편집할 수 있나요?', a: '초대 링크를 보내면 친구가 멤버로 들어와 함께 편집해요. 보기만 하는 링크도 따로 만들 수 있어요.' },
  { q: '어떤 통화를 쓸 수 있나요?', a: '원, 달러, 유로, 엔, 위안 등 주요 통화를 쓸 수 있어요. 환율은 자동으로 적용되고, 날짜별로 직접 정할 수도 있어요.' },
  { q: 'AI 일정은 어떻게 만들어지나요?', a: '여행지, 기간, 같이 가는 사람, 여행 스타일을 고르면 AI가 날짜별 코스 초안을 만들어요. 초안을 보고 자유롭게 고치면 돼요.' },
  { q: '휴대폰에서도 잘 되나요?', a: '네, 휴대폰 브라우저에 맞춰져 있어서 앱을 설치하지 않아도 돼요.' },
  { q: '일정 데이터는 안전한가요?', a: 'Google Firebase에 암호화해서 저장해요. 탈퇴하면 개인 데이터는 바로 지워져요.' },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

function maskName(name: string): string {
  if (!name || name === '익명') return '익명'
  if (name.length === 1) return name
  if (name.length === 2) return name[0] + '*'
  return name[0] + '*'.repeat(name.length - 2) + name[name.length - 1]
}

function Stars({ count }: { count: number }) {
  return (
    <span className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`w-3.5 h-3.5 ${i < count ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
      ))}
    </span>
  )
}

const TILE = 'min-w-0 bg-white border border-gray-200 rounded-3xl flex flex-col gap-3'

// ─── Page ─────────────────────────────────────────────────────────────────────

type LiveReview = { id: string; name: string; text: string; stars: number }

export default function LandingPage() {
  const [scrolled,      setScrolled]      = useState(false)
  const [mobileOpen,    setMobileOpen]    = useState(false)
  const [showRating,    setShowRating]    = useState(false)
  const [liveReviews,   setLiveReviews]   = useState<LiveReview[] | null>(null)
  const { user, resolvedPhotoURL } = useAuthStore()

  useEffect(() => {
    getDocs(query(
      collection(db, 'serviceReviews'),
      where('featured', '==', true),
      limit(12),
    )).then(snap => {
      if (snap.size > 0) {
        const sorted = snap.docs
          .map(d => {
            const data = d.data()
            return {
              id:    d.id,
              name:  data.displayName ?? '익명',
              text:  data.text ?? '',
              stars: data.rating ?? 5,
              ts:    data.createdAt?.toMillis?.() ?? 0,
            }
          })
          .sort((a, b) => b.ts - a.ts)
          .slice(0, 6)
        setLiveReviews(sorted)
      }
    }).catch(err => console.error('[reviews]', err))
  }, [])

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  const displayedReviews = liveReviews ?? REVIEWS
  const avgRating = displayedReviews.length
    ? (displayedReviews.reduce((s, r) => s + r.stars, 0) / displayedReviews.length).toFixed(1)
    : '5.0'

  const startHref  = user ? '/trips' : '/auth'
  const startLabel = user ? '내 여행 보러 가기' : '무료로 시작하기'

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-gray-900 overflow-x-hidden break-keep">
      {showRating && <ServiceRatingModal onClose={() => setShowRating(false)} />}

      {/* ── Navbar ────────────────────────────────────────────────────────── */}
      <header className={`fixed top-0 inset-x-0 z-50 h-[72px] flex items-center transition-all duration-200 ${scrolled ? 'bg-[#F6F7F9]/90 backdrop-blur border-b border-gray-200' : 'bg-[#F6F7F9]'}`}>
        <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center justify-between">

          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
              <Globe className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Voyalogue
            </span>
            <span className="text-[10px] font-bold px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded-full">BETA</span>
          </div>

          <nav className="hidden md:flex items-center gap-2">
            {NAV_LINKS.map(l => (
              <button key={l.href} onClick={() => scrollTo(l.href.slice(1))}
                className="h-12 px-3 text-[15px] text-gray-600 hover:text-gray-900 transition-colors">
                {l.label}
              </button>
            ))}
            {user && (
              <button onClick={() => setShowRating(true)}
                className="h-12 px-3 text-[15px] text-gray-600 hover:text-gray-900 transition-colors">
                후기 남기기
              </button>
            )}
            <Link href={startHref}
              className="ml-2 inline-flex items-center gap-2 h-11 px-5 bg-gray-900 hover:bg-gray-800 text-white text-[15px] font-bold rounded-full transition-colors">
              {user && (resolvedPhotoURL ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={resolvedPhotoURL} alt="" referrerPolicy="no-referrer" className="w-5 h-5 rounded-full object-cover" />
              ) : (
                <span className="w-5 h-5 rounded-full bg-white/30 flex items-center justify-center text-xs font-bold">
                  {(user.displayName ?? user.email ?? '?').charAt(0).toUpperCase()}
                </span>
              ))}
              {user ? '내 여행' : '시작하기'}
            </Link>
          </nav>

          <button className="md:hidden w-12 h-12 flex items-center justify-center text-gray-700" aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'} onClick={() => setMobileOpen(v => !v)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="absolute top-full inset-x-0 bg-white border-b border-gray-200 px-4 py-3 flex flex-col">
            {NAV_LINKS.map(l => (
              <button key={l.href} onClick={() => scrollTo(l.href.slice(1))}
                className="h-12 text-[15px] text-gray-700 text-left">{l.label}</button>
            ))}
            <Link href={startHref} className="mt-2 h-12 flex items-center justify-center bg-gray-900 text-white text-[15px] font-bold rounded-full">
              {user ? '내 여행' : '시작하기'}
            </Link>
          </div>
        )}
      </header>

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="pt-[72px]">
        <motion.div
          className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-14 sm:pt-20 pb-10 flex flex-col items-center text-center gap-6"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}>
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-[13px] font-bold text-gray-700">
            AI 일정 · 지도 · 정산을 한 곳에서
          </span>
          <h1 className="text-[42px] sm:text-6xl lg:text-[76px] font-black leading-[1.08] tracking-[-0.03em]">
            여행 일정은<br /><span className="text-blue-600">같이 짜야죠.</span>
          </h1>
          <p className="max-w-[560px] text-[17px] sm:text-lg leading-relaxed text-gray-600">
            어디 갈지만 정하면 AI가 날짜별 초안을 짜요. 지도에서 동선을 고치고, 링크로 친구를 부르고, 끝나면 정산까지.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Link href={startHref}
              className="inline-flex items-center justify-center h-[52px] px-7 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-base transition-colors">
              {startLabel}
            </Link>
            <button onClick={() => scrollTo('demo')}
              className="inline-flex items-center justify-center h-[52px] px-7 rounded-full bg-white border border-gray-300 hover:bg-gray-50 text-gray-900 font-bold text-base transition-colors">
              예시 일정 보기
            </button>
          </div>
          <p className="text-[13px] text-gray-500">구글 계정으로 바로 시작 · 카드 등록 없음</p>
        </motion.div>
      </section>

      {/* ── 예시 일정 + 실제 지도 ───────────────────────────────────────────── */}
      <section id="demo" className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-16 scroll-mt-24">
        <div className="bg-white border border-gray-200 rounded-[28px] p-3 sm:p-4 flex flex-col lg:flex-row gap-4 shadow-[0_24px_60px_rgba(17,24,39,0.08)]">
          <div className="lg:w-[380px] flex-shrink-0 p-2 sm:p-3 flex flex-col gap-2.5">
            <div className="flex items-start justify-between gap-2 mb-1">
              <div>
                <p className="text-xs text-gray-500">7월 15일 – 7월 17일 · 3일</p>
                <p className="mt-0.5 text-xl font-black">파리 여행</p>
              </div>
              <span className="text-xs font-bold text-gray-700 bg-gray-100 rounded-full px-2.5 py-1">Day 1</span>
            </div>
            {MAP_ITEMS.map(item => (
              <div key={item.n} className="flex items-center gap-3 p-3 rounded-2xl bg-gray-50">
                <span className="w-7 h-7 flex-shrink-0 rounded-full bg-gray-900 text-white text-xs font-bold flex items-center justify-center">
                  {item.type === 'flight' ? <Plane className="w-3.5 h-3.5" />
                    : item.type === 'hotel' ? <BedDouble className="w-3.5 h-3.5" />
                    : item.n}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-bold">{item.name}</p>
                  <p className="mt-0.5 text-xs text-gray-500">{item.time} · {item.tag}</p>
                </div>
              </div>
            ))}
            <p className="mt-1 text-[13px] text-gray-500">국내는 카카오맵, 해외는 구글맵으로 보여줘요.</p>
          </div>
          <div className="relative h-[360px] lg:h-auto lg:min-h-[440px] lg:flex-1 rounded-[20px] overflow-hidden">
            <TripMap city="파리, 프랑스" items={[]} dayGroups={DEMO_DAY_GROUPS} />
          </div>
        </div>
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
      <section id="reviews" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-20 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-[30px] sm:text-[40px] font-black tracking-[-0.02em]">써본 사람들 얘기</h2>
            <div className="mt-2 flex items-center gap-2">
              <Stars count={5} />
              <span className="text-[15px] font-bold">{avgRating}</span>
              <span className="text-sm text-gray-500">/ 5.0 · 후기 {displayedReviews.length}개</span>
            </div>
          </div>
          {user && (
            <button onClick={() => setShowRating(true)}
              className="h-12 px-5 rounded-full border border-gray-300 bg-white text-[15px] font-bold text-gray-800 hover:bg-gray-50 transition-colors">
              후기 남기기
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedReviews.map((r, i) => (
            <div key={'id' in r ? r.id : r.name + i} className="bg-white rounded-3xl p-7 border border-gray-200 flex flex-col gap-4 sm:odd:last:col-span-2 lg:odd:last:col-span-1">
              <Stars count={r.stars} />
              <p className="text-[15px] text-gray-700 leading-relaxed flex-1">&ldquo;{r.text}&rdquo;</p>
              <p className="text-[13px] font-semibold text-gray-500">
                {maskName(r.name)}{'trip' in r ? ` · ${r.trip}` : ''}
              </p>
            </div>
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
          <Link href={startHref}
            className="mt-2 inline-flex items-center justify-center h-[52px] px-8 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-base transition-colors">
            {startLabel}
          </Link>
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
