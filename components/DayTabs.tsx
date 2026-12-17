'use client'

import Link from 'next/link'
import type { MouseEventHandler, Ref } from 'react'
import { ScrollText, List, Map } from 'lucide-react'
import { DAY_COLORS } from '@/components/TripMap'

/* 여행 상세(/trips/[tripId])와 공유 페이지(/share/[code])가 같이 쓰는 Day 탭.
   예전엔 두 파일에 따로 복사돼 있어서 한쪽만 고쳐지는 일이 잦았음 — 이제 여기만 고치면 됨.
   전체 탭 + Day 탭(지도와 같은 날짜 색 점) + 여행 리포트 + 모바일 일정/지도 전환 */

export type DayTabItem = {
  dayId:     string
  label:     string        // "Day 1"
  dateLabel: string        // "10/3(토)"
  amount:    string | null // 그날 쓴 돈 (없으면 null)
  isToday:   boolean
}

type Props = {
  days:            DayTabItem[]
  activeDayIdx:    number               // -1 = 전체
  onSelect:        (idx: number) => void
  totalAmount:     string | null
  reportHref:      string
  mobileTab:       'schedule' | 'map'
  onMobileTab:     (tab: 'schedule' | 'map') => void
  containerRef?:   Ref<HTMLDivElement>
  scrollRef?:      Ref<HTMLDivElement>
  scrollHandlers?: {
    onMouseDown?:  MouseEventHandler<HTMLDivElement>
    onMouseMove?:  MouseEventHandler<HTMLDivElement>
    onMouseUp?:    MouseEventHandler<HTMLDivElement>
    onMouseLeave?: MouseEventHandler<HTMLDivElement>
  }
}

const TAB = 'flex-shrink-0 min-h-[52px] px-4 py-1.5 rounded-2xl border text-left transition-colors'
const TAB_ON  = 'bg-gray-900 border-gray-900 text-white'
const TAB_OFF = 'bg-white border-gray-200 text-gray-900 hover:border-gray-400'

export function DayTabs({
  days, activeDayIdx, onSelect, totalAmount, reportHref,
  mobileTab, onMobileTab, containerRef, scrollRef, scrollHandlers,
}: Props) {
  const allOn = activeDayIdx === -1
  return (
    <div ref={containerRef} className="bg-[#F6F7F9] border-b border-gray-200 flex-shrink-0 z-10">
      <div className="flex items-center gap-2 py-2.5 pr-3 sm:pr-4">
        {/* 가로로 넘기는 탭 영역 */}
        <div
          ref={scrollRef}
          className="relative flex-1 min-w-0 overflow-x-auto scrollbar-hide pl-3 sm:pl-6"
          style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-x' }}
          {...scrollHandlers}
        >
          <div className="flex items-stretch gap-2 w-max pr-1">
            <button onClick={() => onSelect(-1)} aria-pressed={allOn} className={`${TAB} ${allOn ? TAB_ON : TAB_OFF}`}>
              <span className="block text-[15px] font-extrabold leading-tight">전체</span>
              <span className={`block text-[12px] leading-tight mt-0.5 tabular-nums ${allOn ? 'text-gray-300' : 'text-gray-500'}`}>
                {totalAmount ?? `${days.length}일 일정`}
              </span>
            </button>

            {days.map((d, i) => {
              const on = i === activeDayIdx
              return (
                <button key={d.dayId} onClick={() => onSelect(i)} aria-pressed={on} className={`${TAB} ${on ? TAB_ON : TAB_OFF}`}>
                  <span className="flex items-center gap-1.5 text-[15px] font-extrabold leading-tight whitespace-nowrap">
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: DAY_COLORS[i % DAY_COLORS.length] }} aria-hidden="true" />
                    {d.label}
                    <span className={`text-[13px] font-medium ${on ? 'text-gray-300' : 'text-gray-500'}`}>{d.dateLabel}</span>
                    {d.isToday && (
                      <span className="text-[11px] font-bold px-1.5 py-0.5 rounded-full bg-green-100 text-green-800">오늘</span>
                    )}
                  </span>
                  <span className={`block text-[12px] leading-tight mt-0.5 tabular-nums ${on ? 'text-gray-300' : 'text-gray-500'}`}>
                    {d.amount ?? '아직 지출 없음'}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 여행 리포트 */}
        <Link
          href={reportHref}
          className="flex-shrink-0 inline-flex items-center gap-1.5 h-11 px-3 sm:px-4 rounded-full bg-white border border-gray-300 hover:bg-gray-50 text-[14px] font-bold text-gray-900 transition-colors"
          title="여행 리포트"
        >
          <ScrollText className="w-4 h-4 flex-shrink-0" />
          <span className="hidden sm:inline whitespace-nowrap">여행 리포트</span>
          <span className="sm:hidden whitespace-nowrap">리포트</span>
        </Link>
      </div>

      {/* 모바일: 일정 / 지도 전환 */}
      <div className="lg:hidden px-3 pb-2.5">
        <div role="group" aria-label="보기 전환" className="flex p-1 rounded-full bg-white border border-gray-200">
          <button onClick={() => onMobileTab('schedule')} aria-pressed={mobileTab === 'schedule'}
            className={`flex-1 h-10 rounded-full text-[14px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${mobileTab === 'schedule' ? 'bg-gray-900 text-white' : 'text-gray-600'}`}>
            <List className="w-4 h-4" /> 일정
          </button>
          <button onClick={() => onMobileTab('map')} aria-pressed={mobileTab === 'map'}
            className={`flex-1 h-10 rounded-full text-[14px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${mobileTab === 'map' ? 'bg-gray-900 text-white' : 'text-gray-600'}`}>
            <Map className="w-4 h-4" /> 지도
          </button>
        </div>
      </div>
    </div>
  )
}
