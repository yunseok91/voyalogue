import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  SAMPLE_PLANS, getPlan, planFixedKRW, planItemsKRW, planPerPersonKRW,
  type PlanCategory, type SamplePlan,
} from '@/lib/samplePlans'
import { getGuide, formatGuideDate } from '@/lib/guides'
import { PlanHeader, PlanFooter, formatKRW } from '../PlanChrome'

/* 앱 일정 화면(app/share/[code])과 같은 카테고리 색 */
const CAT_COLORS: Record<PlanCategory, string> = {
  식사: 'bg-orange-100 text-orange-700', 장소: 'bg-blue-100 text-blue-700',
  쇼핑: 'bg-pink-100 text-pink-700',     교통: 'bg-teal-100 text-teal-700',
  기타: 'bg-gray-100 text-gray-600',
}
const CAT_BARS: Record<PlanCategory, string> = {
  식사: 'bg-orange-500', 장소: 'bg-blue-500', 쇼핑: 'bg-pink-500', 교통: 'bg-teal-500', 기타: 'bg-gray-400',
}
const CATS: PlanCategory[] = ['식사', '장소', '쇼핑', '교통', '기타']

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return SAMPLE_PLANS.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getPlan((await params).slug)
  if (!p) return {}
  return {
    title: `${p.title} 일정표 | Voyalogue 예시 일정`,
    description: `${p.summary} 시간대별 동선과 1인 예상 경비 ${formatKRW(planPerPersonKRW(p))}까지 정리했어요.`,
  }
}

function localPrice(p: SamplePlan, n: number) {
  return `${n.toLocaleString('ko-KR')}${p.unit}`
}

export default async function PlanPage({ params }: Params) {
  const p = getPlan((await params).slug)
  if (!p) notFound()

  const perPerson  = planPerPersonKRW(p)
  const fixedKRW   = planFixedKRW(p)
  const itemsKRW   = planItemsKRW(p)
  const placeCount = p.days.reduce((s, d) => s + d.items.length, 0)
  const guide      = p.guide ? getGuide(p.guide) : undefined
  const others     = SAMPLE_PLANS.filter(o => o.slug !== p.slug)

  const byCat = CATS.map(c => ({
    cat: c,
    krw: p.days.reduce((s, d) => s + d.items.filter(i => i.cat === c).reduce((a, i) => a + i.cost, 0), 0) * p.rate,
  })).filter(x => x.krw > 0)
  const maxCat = Math.max(...byCat.map(x => x.krw), 1)

  return (
    <div className="min-h-screen bg-[#F9FAFB]" style={{ fontFamily: 'Inter, sans-serif' }}>
      <PlanHeader back={{ href: '/plans', label: '예시 일정 목록' }} />

      <main className="max-w-3xl mx-auto px-4 py-10 flex flex-col gap-6">

        {/* ── 요약 ── */}
        <section className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {p.tags.map(t => (
              <span key={t} className="text-[11px] px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full font-semibold">{t}</span>
            ))}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2 leading-tight">
            <span aria-hidden="true">{p.emoji} </span>{p.title}
          </h1>
          <p className="text-xs text-gray-400 mb-4">
            {formatGuideDate(p.published)} 작성
            {p.updated !== p.published && ` · ${formatGuideDate(p.updated)} 수정`}
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">{p.summary}</p>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
            {[
              ['여행지', p.city],
              ['누구와', p.who],
              ['기간', `${p.nights}박 ${p.days.length}일 · 장소 ${placeCount}곳`],
              ['1인 예상 경비', formatKRW(perPerson)],
            ].map(([k, v]) => (
              <div key={k} className="bg-gray-50 rounded-xl px-3 py-3 min-w-0">
                <dt className="text-[11px] text-gray-400 mb-1">{k}</dt>
                <dd className="text-sm font-bold text-gray-900 break-keep">{v}</dd>
              </div>
            ))}
          </dl>

          <h2 className="text-sm font-bold text-gray-900 mt-6 mb-2">이 일정의 핵심</h2>
          <ul className="flex flex-col gap-1.5">
            {p.points.map(pt => (
              <li key={pt} className="text-sm text-gray-600 leading-relaxed flex gap-2">
                <span className="text-blue-500 flex-shrink-0" aria-hidden="true">✓</span>{pt}
              </li>
            ))}
          </ul>
        </section>

        {/* ── 날짜별 일정 ── */}
        {p.days.map((day, di) => {
          const dayLocal = day.items.reduce((s, i) => s + i.cost, 0)
          return (
            <section key={di} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-5 sm:px-6 py-4 border-b border-gray-100 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="text-base font-bold text-gray-900">
                  <span className="text-blue-600 mr-2">Day {di + 1}</span>{day.title}
                </h2>
                {dayLocal > 0 && (
                  <p className="text-xs text-gray-500">
                    이날 체험비 1인 <span className="font-semibold text-gray-700">{formatKRW(dayLocal * p.rate / p.people)}</span>
                  </p>
                )}
              </div>
              {day.note && <p className="px-5 sm:px-6 pt-4 text-[13px] text-gray-500 leading-relaxed">{day.note}</p>}

              <ol className="px-5 sm:px-6 py-4">
                {day.items.map((it, ii) => (
                  <li key={ii} className="relative pl-16">
                    <span className="absolute left-0 top-0.5 text-[13px] font-bold text-gray-900 tabular-nums">{it.time}</span>
                    {/* 세로 타임라인 선 */}
                    <span className="absolute left-[52px] top-2 w-2 h-2 rounded-full bg-blue-500" aria-hidden="true" />
                    {ii < day.items.length - 1 && <span className="absolute left-[55px] top-4 bottom-0 w-px bg-gray-200" aria-hidden="true" />}

                    <div className="pb-2">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <h3 className="text-sm font-bold text-gray-900">{it.name}</h3>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${CAT_COLORS[it.cat]}`}>{it.cat}</span>
                      </div>
                      <p className="text-[13px] text-gray-600 leading-relaxed mt-1">{it.memo}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {it.cost > 0
                          ? <>{p.people}인 {localPrice(p, it.cost)}{p.rate !== 1 && <> · 1인 {formatKRW(it.cost * p.rate / p.people)}</>}</>
                          : '추가 비용 없음'}
                      </p>
                    </div>
                    {it.move && (
                      <p className="text-[11px] text-teal-700 bg-teal-50 inline-block rounded-md px-2 py-0.5 mb-4">↓ {it.move}</p>
                    )}
                    {!it.move && <div className="pb-3" />}
                  </li>
                ))}
              </ol>
            </section>
          )
        })}

        {/* ── 경비 ── */}
        <section className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-gray-900 mb-1">경비 정리</h2>
          <p className="text-xs text-gray-400 mb-5">{p.rateNote} 금액은 2026년 말 기준 대략적인 값이에요.</p>

          <h3 className="text-sm font-bold text-gray-900 mb-2">미리 내는 돈 (일행 전체)</h3>
          <ul className="divide-y divide-gray-100 mb-6">
            {p.fixed.map(f => (
              <li key={f.label} className="py-2.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                <div className="min-w-0">
                  <p className="text-sm text-gray-800">{f.label}</p>
                  <p className="text-xs text-gray-400">{f.memo}</p>
                </div>
                <p className="text-sm font-semibold text-gray-900 tabular-nums">{f.cost.toLocaleString('ko-KR')}원</p>
              </li>
            ))}
          </ul>

          <h3 className="text-sm font-bold text-gray-900 mb-3">여행 중 쓰는 돈 (카테고리별, 일행 전체)</h3>
          <ul className="flex flex-col gap-2.5 mb-6">
            {byCat.map(x => (
              <li key={x.cat} className="grid grid-cols-[3rem_1fr_auto] items-center gap-3">
                <span className="text-xs font-semibold text-gray-600">{x.cat}</span>
                <span className="h-2 rounded-full bg-gray-100 overflow-hidden">
                  <span className={`block h-full rounded-full ${CAT_BARS[x.cat]}`} style={{ width: `${(x.krw / maxCat) * 100}%` }} />
                </span>
                <span className="text-xs text-gray-700 tabular-nums">{formatKRW(x.krw)}</span>
              </li>
            ))}
          </ul>

          <div className="bg-blue-50 rounded-xl px-4 py-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="text-sm text-blue-900">
              {p.people}명 합계 {formatKRW(fixedKRW + itemsKRW)} ÷ {p.people}명
            </p>
            <p className="text-lg font-extrabold text-blue-700">1인 {formatKRW(perPerson)}</p>
          </div>
          {p.people > 1 && (
            <p className="text-xs text-gray-500 mt-3 leading-relaxed">
              Voyalogue에서는 항목마다 누가 냈는지 적어두면, 여행이 끝난 뒤 누가 누구에게 얼마를 보내면 되는지 자동으로 계산해 줘요.
            </p>
          )}
        </section>

        {/* ── 준비물 · 팁 ── */}
        <section className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <h2 className="text-base font-bold text-gray-900 mb-3">떠나기 전 체크리스트</h2>
            <ul className="flex flex-col gap-2">
              {p.checklist.map(c => (
                <li key={c} className="text-sm text-gray-600 flex gap-2">
                  <span className="w-4 h-4 mt-0.5 rounded border border-gray-300 flex-shrink-0" aria-hidden="true" />{c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900 mb-3">이렇게 짠 이유</h2>
            <ul className="flex flex-col gap-3">
              {p.tips.map(t => (
                <li key={t} className="text-sm text-gray-600 leading-relaxed">{t}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── 시작하기 ── */}
        <section className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 text-center">
          <h2 className="text-lg font-bold text-gray-900 mb-2">이런 일정표, 내 여행으로 만들어 보세요</h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-5">
            장소를 시간대별로 넣고, 친구를 초대해서 같이 고치고, 쓴 돈을 바로 나눠 계산할 수 있어요. 모든 기능이 무료예요.
          </p>
          <Link href="/auth"
            className="inline-flex items-center justify-center h-12 px-7 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-colors">
            무료로 일정 만들기
          </Link>
        </section>

        {/* ── 더 보기 ── */}
        <section className="flex flex-col gap-3">
          {guide && (
            <Link href={`/guide/${guide.slug}`}
              className="bg-white rounded-2xl border border-gray-200 px-5 py-4 hover:border-blue-300 transition-colors">
              <p className="text-[11px] text-gray-400 mb-0.5">더 자세한 여행 정보</p>
              <p className="text-sm font-bold text-gray-900">{guide.emoji} {guide.title}</p>
            </Link>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {others.map(o => (
              <Link key={o.slug} href={`/plans/${o.slug}`}
                className="bg-white rounded-2xl border border-gray-200 px-5 py-4 hover:border-blue-300 transition-colors">
                <p className="text-[11px] text-gray-400 mb-0.5">다른 예시 일정</p>
                <p className="text-sm font-bold text-gray-900">{o.emoji} {o.title}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <PlanFooter />
    </div>
  )
}
