'use client'

import { useState, useEffect } from 'react'
import { Star } from 'lucide-react'
import { getDocs, collection, query, where, limit } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { useAuthStore } from '@/features/auth/store'
import { ServiceRatingModal } from '@/components/ServiceRatingModal'

type LiveReview = { id: string; name: string; text: string; stars: number }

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

/* 실제 사용자 후기 (featured) — 불러온 후기가 없으면 섹션 자체를 숨김 */
export function HomeReviews() {
  const [reviews,    setReviews]    = useState<LiveReview[]>([])
  const [showRating, setShowRating] = useState(false)
  const { user } = useAuthStore()

  useEffect(() => {
    getDocs(query(
      collection(db, 'serviceReviews'),
      where('featured', '==', true),
      limit(12),
    )).then(snap => {
      setReviews(snap.docs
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
        .slice(0, 6))
    }).catch(err => console.error('[reviews]', err))
  }, [])

  if (reviews.length === 0) return null
  const avgRating = (reviews.reduce((s, r) => s + r.stars, 0) / reviews.length).toFixed(1)

  return (
    <section id="reviews" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-20 scroll-mt-24">
      {showRating && <ServiceRatingModal onClose={() => setShowRating(false)} />}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-[30px] sm:text-[40px] font-black tracking-[-0.02em]">써본 사람들 얘기</h2>
          <div className="mt-2 flex items-center gap-2">
            <Stars count={5} />
            <span className="text-[15px] font-bold">{avgRating}</span>
            <span className="text-sm text-gray-500">/ 5.0 · 후기 {reviews.length}개</span>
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
        {reviews.map(r => (
          <div key={r.id} className="bg-white rounded-3xl p-7 border border-gray-200 flex flex-col gap-4 sm:odd:last:col-span-2 lg:odd:last:col-span-1">
            <Stars count={r.stars} />
            <p className="text-[15px] text-gray-700 leading-relaxed flex-1">&ldquo;{r.text}&rdquo;</p>
            <p className="text-[13px] font-semibold text-gray-500">{maskName(r.name)}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
