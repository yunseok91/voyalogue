'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Globe, Menu, X } from 'lucide-react'
import { useAuthStore } from '@/features/auth/store'
import { ServiceRatingModal } from '@/components/ServiceRatingModal'

/* 홈 상단 메뉴 — 스크롤 배경, 모바일 메뉴, 로그인 상태에 따라 바뀌는 부분만 브라우저에서 처리 */
const NAV_LINKS = [
  { label: '기능',          href: '#features' },
  { label: '예시 일정',      href: '/plans' },
  { label: '여행 가이드',    href: '/guide' },
  { label: '자주 묻는 질문', href: '#faq' },
]

export function HomeNav() {
  const [scrolled,   setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showRating, setShowRating] = useState(false)
  const { user, resolvedPhotoURL } = useAuthStore()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const startHref = user ? '/trips' : '/auth'

  return (
    <>
      {showRating && <ServiceRatingModal onClose={() => setShowRating(false)} />}
      <header className={`fixed top-0 inset-x-0 z-50 h-[72px] flex items-center transition-all duration-200 ${scrolled ? 'bg-[#F6F7F9]/90 backdrop-blur border-b border-gray-200' : 'bg-[#F6F7F9]'}`}>
        <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center justify-between">

          <Link href="/" className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
              <Globe className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Voyalogue
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            {NAV_LINKS.map(l => (
              <Link key={l.href} href={l.href}
                className="h-12 px-3 inline-flex items-center text-[15px] text-gray-600 hover:text-gray-900 transition-colors">
                {l.label}
              </Link>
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
              <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
                className="h-12 flex items-center text-[15px] text-gray-700">{l.label}</Link>
            ))}
            {user && (
              <button onClick={() => { setShowRating(true); setMobileOpen(false) }}
                className="h-12 text-[15px] text-gray-700 text-left">후기 남기기</button>
            )}
            <Link href={startHref} className="mt-2 h-12 flex items-center justify-center bg-gray-900 text-white text-[15px] font-bold rounded-full">
              {user ? '내 여행' : '시작하기'}
            </Link>
          </div>
        )}
      </header>
    </>
  )
}

/* 로그인 여부에 따라 "무료로 시작하기 → /auth" 또는 "내 여행 보러 가기 → /trips".
   서버 HTML에는 로그인 전 문구가 들어가고, 로그인한 사람은 브라우저에서 바뀜 */
export function StartLink({ className }: { className: string }) {
  const { user } = useAuthStore()
  return (
    <Link href={user ? '/trips' : '/auth'} className={className}>
      {user ? '내 여행 보러 가기' : '무료로 시작하기'}
    </Link>
  )
}
