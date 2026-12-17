import type { Metadata } from 'next'
import Link from 'next/link'
import { SAMPLE_PLANS, planPerPersonKRW } from '@/lib/samplePlans'
import { PlanHeader, PlanFooter, formatKRW } from './PlanChrome'

export const metadata: Metadata = {
  title: '예시 여행 일정 | Voyalogue',
  description: '시간대별 동선, 이동 시간, 1인 예상 경비까지 정리한 여행 일정 예시. 도쿄, 제주, 다낭 일정을 Voyalogue 일정표 그대로 볼 수 있어요.',
}

export default function PlansPage() {
  return (
    <div className="min-h-screen bg-[#F9FAFB]" style={{ fontFamily: 'Inter, sans-serif' }}>
      <PlanHeader back={{ href: '/', label: '홈으로' }} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-10">
          <span className="inline-block text-xs font-semibold px-3 py-1 bg-blue-50 text-blue-600 rounded-full mb-3">Sample Plans</span>
          <h1 className="text-3xl font-extrabold text-gray-900" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>예시 여행 일정</h1>
          <p className="text-gray-600 text-sm mt-3 leading-relaxed max-w-2xl">
            Voyalogue로 짠 일정을 그대로 공개했어요. 몇 시에 어디로 가는지, 다음 장소까지 얼마나 걸리는지, 한 사람당 얼마가 드는지까지 들어 있어요.
            로그인하지 않아도 볼 수 있고, 마음에 들면 내 여행의 출발점으로 쓰면 돼요.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {SAMPLE_PLANS.map(p => (
            <Link key={p.slug} href={`/plans/${p.slug}`}
              className="bg-white rounded-2xl border border-gray-200 p-6 hover:border-blue-300 hover:shadow-md transition-all group flex flex-col">
              <span className="text-3xl mb-3 block">{p.emoji}</span>
              <h2 className="text-base font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{p.title}</h2>
              <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1">{p.summary}</p>
              <dl className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-gray-600 mb-4">
                <div><dt className="inline text-gray-400">인원 </dt><dd className="inline font-semibold">{p.people}명</dd></div>
                <div><dt className="inline text-gray-400">기간 </dt><dd className="inline font-semibold">{p.nights}박 {p.days.length}일</dd></div>
                <div><dt className="inline text-gray-400">1인 </dt><dd className="inline font-semibold">{formatKRW(planPerPersonKRW(p))}</dd></div>
              </dl>
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map(t => (
                  <span key={t} className="text-[11px] px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">{t}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>

        <p className="mt-8 text-xs text-gray-400 leading-relaxed">
          금액은 2026년 말 기준으로 잡은 대략적인 값이에요. 성수기, 환율, 현지 사정에 따라 달라질 수 있어요.
        </p>
      </main>

      <PlanFooter />
    </div>
  )
}
