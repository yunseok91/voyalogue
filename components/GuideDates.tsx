import { getGuide, formatGuideDate } from '@/lib/guides'

/* 가이드 글 제목 아래 작성일·수정일 한 줄 */
export function GuideDates({ slug }: { slug: string }) {
  const g = getGuide(slug)
  if (!g) return null
  return (
    <p className="text-[13px] text-gray-500 mb-3">
      <time dateTime={g.published}>작성 {formatGuideDate(g.published)}</time>
      {g.updated !== g.published && (
        <> · <time dateTime={g.updated}>수정 {formatGuideDate(g.updated)}</time></>
      )}
    </p>
  )
}
