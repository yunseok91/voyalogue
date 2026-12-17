import Link from 'next/link'
import { getGuide, formatGuideDate } from '@/lib/guides'
import { SAMPLE_PLANS } from '@/lib/samplePlans'

/* 가이드 글 제목 아래 작성일·수정일 한 줄 (+ 같은 여행지 예시 일정이 있으면 링크) */
export function GuideDates({ slug }: { slug: string }) {
  const g = getGuide(slug)
  if (!g) return null
  const plan = SAMPLE_PLANS.find(p => p.guide === slug)
  return (
    <>
      <p className="text-[13px] text-gray-500 mb-3">
        <time dateTime={g.published}>작성 {formatGuideDate(g.published)}</time>
        {g.updated !== g.published && (
          <> · <time dateTime={g.updated}>수정 {formatGuideDate(g.updated)}</time></>
        )}
      </p>
      {plan && (
        <Link href={`/plans/${plan.slug}`}
          className="inline-flex items-center gap-1 mb-4 text-[13px] font-semibold text-blue-600 hover:text-blue-800">
          {plan.emoji} 시간표와 1인 경비가 정리된 예시 일정 보기 →
        </Link>
      )}
    </>
  )
}
