'use client'

import { useState, useEffect } from 'react'
import { TripTicketCard, type TicketRole } from '@/components/TripTicketCard'

/* 히어로에 흐르는 예시 여행 카드 — start: 오늘 기준 며칠 뒤 출발 */
const HERO_TRIPS: { city: string; title: string; start: number; days: number; cover: string; members: string; role: TicketRole; tilt: number }[] = [
  { city: '도쿄, 일본',   title: '먹방 도쿄',       start: 12,  days: 4, cover: 'linear-gradient(160deg,#1E3A8A,#2563EB 55%,#60A5FA)', members: '지민현수', role: 'owner',     tilt: -2 },
  { city: '제주',         title: '가족 렌터카 여행', start: -1,  days: 3, cover: 'linear-gradient(160deg,#9A3412,#F97316 60%,#FDBA74)', members: '엄아동',   role: 'driver',    tilt: 1.5 },
  { city: '파리, 프랑스', title: '미술관 투어',      start: 48,  days: 7, cover: 'linear-gradient(160deg,#5B21B6,#7C3AED 55%,#C4B5FD)', members: '수아',     role: 'treasurer', tilt: -1 },
  { city: '다낭, 베트남', title: '아이랑 리조트',    start: 80,  days: 5, cover: 'linear-gradient(160deg,#0F766E,#14B8A6 60%,#99F6E4)', members: '엄아빠',   role: 'guest',     tilt: 2 },
  { city: '방콕, 태국',   title: '야시장 투어',      start: 59,  days: 5, cover: 'linear-gradient(160deg,#BE123C,#F43F5E 60%,#FDA4AF)', members: '지현',     role: 'owner',     tilt: -1.5 },
  { city: '오사카, 일본', title: '유니버설 + 교토',  start: 139, days: 4, cover: 'linear-gradient(160deg,#4338CA,#6366F1 60%,#A5B4FC)', members: '민수현지우', role: 'treasurer', tilt: 1 },
]
function heroDay(offset: number) {
  const t = new Date(); t.setDate(t.getDate() + offset)
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`
}

/* D-day가 오늘 기준이라 브라우저에서만 그림 (미리 만든 페이지와 날짜 어긋남 방지) */
export function HeroMarquee() {
  const [ready, setReady] = useState(false)
  useEffect(() => { setReady(true) }, [])
  return (
    <div aria-hidden="true" className="relative pt-6 pb-16 min-h-[300px] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="hero-marquee flex gap-5 w-max px-2.5">
        {ready && [...HERO_TRIPS, ...HERO_TRIPS].map((t, i) => (
          <div key={i} className="w-[280px] sm:w-[300px] flex-shrink-0 py-2" style={{ transform: `rotate(${t.tilt}deg)` }}>
            <TripTicketCard size="sm" city={t.city} title={t.title}
              startDate={heroDay(t.start)} endDate={heroDay(t.start + t.days - 1)}
              nightsLabel={t.days === 1 ? '당일치기' : `${t.days - 1}박 ${t.days}일`} days={t.days}
              status={t.start <= 0 ? 'ongoing' : 'upcoming'}
              coverStyle={{ background: t.cover }} members={t.members.split('').map((n, k) => ({ id: n + k, name: n }))}
              roles={[t.role]} notchColor="#F6F7F9" />
          </div>
        ))}
      </div>
    </div>
  )
}
