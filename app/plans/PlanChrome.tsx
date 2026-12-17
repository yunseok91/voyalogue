import Link from 'next/link'

/* 예시 일정 페이지 공통 머리·꼬리 (서버 컴포넌트) */
export function PlanHeader({ back }: { back: { href: string; label: string } }) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-5 h-5 rounded-full bg-blue-600" />
          <span className="font-bold text-gray-900" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Voyalogue</span>
        </Link>
        <Link href={back.href} className="text-sm text-gray-500 hover:text-gray-900 transition-colors truncate">← {back.label}</Link>
      </div>
    </header>
  )
}

export function PlanFooter() {
  return (
    <footer className="text-center py-8 px-4 text-xs text-gray-400">
      <nav className="flex flex-wrap justify-center gap-x-6 gap-y-1 mb-2">
        <Link href="/about" className="py-1 hover:text-gray-600 transition-colors">서비스 소개</Link>
        <Link href="/plans" className="py-1 hover:text-gray-600 transition-colors">예시 일정</Link>
        <Link href="/guide" className="py-1 hover:text-gray-600 transition-colors">여행 가이드</Link>
        <Link href="/privacy" className="py-1 hover:text-gray-600 transition-colors">개인정보처리방침</Link>
        <Link href="/terms" className="py-1 hover:text-gray-600 transition-colors">이용약관</Link>
      </nav>
      <p>© 2026 Voyalogue. All rights reserved.</p>
    </footer>
  )
}

export function formatKRW(n: number) {
  if (n >= 10000) {
    const man = n / 10000
    return `약 ${man >= 10 ? Math.round(man) : Math.round(man * 10) / 10}만 원`
  }
  return `약 ${(Math.round(n / 100) * 100).toLocaleString('ko-KR')}원`
}
