import { Sunrise, Sun, Moon, Clock } from 'lucide-react'
import type { TimeSlot } from '@/lib/tripSlots'

/* 일정 패널의 시간대 머리글 (아침·점심·저녁·미정).
   여행 상세와 공유 페이지가 같이 씀 — 시안의 "해 뜨는 모양 / 해 / 달" 아이콘 */

const SLOT_ICON = { 아침: Sunrise, 점심: Sun, 저녁: Moon, 미정: Clock } as const
const SLOT_ICON_CLS: Record<TimeSlot, string> = {
  아침: 'bg-amber-100 text-amber-700',
  점심: 'bg-green-100 text-green-700',
  저녁: 'bg-violet-100 text-violet-700',
  미정: 'bg-gray-200 text-gray-600',
}
const SLOT_LABEL: Record<TimeSlot, string> = { 아침: '아침', 점심: '점심', 저녁: '저녁', 미정: '시간 미정' }

export function SlotHeader({ slot, count, amount, subAmount }: {
  slot:       TimeSlot
  count:      number
  amount?:    string   // 이 시간대에 쓴 돈 (현지 통화 또는 원)
  subAmount?: string   // 해외일 때 원화 환산
}) {
  const Icon = SLOT_ICON[slot]
  return (
    <div className="flex items-center gap-2.5 pt-2 pb-0.5 min-w-0">
      <span className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${SLOT_ICON_CLS[slot]}`} aria-hidden="true">
        <Icon className="w-[18px] h-[18px]" strokeWidth={2.2} />
      </span>
      <span className="text-[16px] font-extrabold text-gray-900 whitespace-nowrap">{SLOT_LABEL[slot]}</span>
      <span className="text-[13px] text-gray-500 whitespace-nowrap">{count}곳</span>
      <span className="flex-1 h-px bg-gray-200 min-w-[12px]" />
      {amount && (
        <span className="text-right leading-tight flex-shrink-0">
          <span className="block text-[14px] font-bold text-gray-900 tabular-nums">{amount}</span>
          {subAmount && <span className="block text-[11px] text-gray-500 tabular-nums">약 {subAmount}</span>}
        </span>
      )}
    </div>
  )
}
