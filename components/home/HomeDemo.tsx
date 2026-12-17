'use client'

import { Plane, BedDouble } from 'lucide-react'
import { TripMap, type DayGroup, DAY_COLORS } from '@/components/TripMap'

type SidebarItemType = 'flight' | 'hotel' | 'place'
const MAP_ITEMS: { n: number; name: string; time: string; tag: string; type: SidebarItemType }[] = [
  { n: 1, name: '파리 CDG 도착', time: '오전 10:30', tag: '비행기', type: 'flight' },
  { n: 2, name: '에펠탑',        time: '오후 6:00',  tag: '관광',   type: 'place'  },
  { n: 3, name: '오페라 호텔',   time: '오후 9:00',  tag: '숙소',   type: 'hotel'  },
]

const DEMO_DAY_GROUPS: DayGroup[] = [
  {
    dayId: 'd1', label: 'Day 1', color: DAY_COLORS[0],
    items: [
      { id: 'flight-in',  name: '파리 CDG 도착',   lat: 49.0097, lng: 2.5479, timeSlot: '비행기', cat: '비행기', markerType: 'special' },
      { id: 'p1',         name: '에펠탑',           lat: 48.8584, lng: 2.2945, timeSlot: '저녁',   cat: '장소'   },
      { id: 'hotel1',     name: '오페라 호텔',      lat: 48.8736, lng: 2.3322, timeSlot: '숙소',   cat: '숙소',  markerType: 'special' },
    ],
  },
  {
    dayId: 'd2', label: 'Day 2', color: DAY_COLORS[1],
    items: [
      { id: 'p2',     name: '루브르 박물관',   lat: 48.8606, lng: 2.3376, timeSlot: '아침', cat: '박물관'  },
      { id: 'p3',     name: '노트르담 대성당', lat: 48.8530, lng: 2.3499, timeSlot: '점심', cat: '장소'    },
      { id: 'p4',     name: '센 강 유람선',    lat: 48.8566, lng: 2.3522, timeSlot: '저녁', cat: '액티비티'},
      { id: 'hotel1', name: '오페라 호텔',     lat: 48.8736, lng: 2.3322, timeSlot: '숙소', cat: '숙소',   markerType: 'special' },
    ],
  },
  {
    dayId: 'd3', label: 'Day 3', color: DAY_COLORS[2],
    items: [
      { id: 'p5',        name: '몽마르트 언덕', lat: 48.8867, lng: 2.3431, timeSlot: '아침', cat: '장소'   },
      { id: 'p6',        name: '오르세 미술관', lat: 48.8600, lng: 2.3266, timeSlot: '점심', cat: '박물관' },
      { id: 'flight-out',name: '파리 CDG 출발', lat: 49.0097, lng: 2.5479, timeSlot: '비행기', cat: '비행기', markerType: 'special' },
    ],
  },
]

/* 홈의 지도 데모 — 구글맵은 브라우저에서만 그려짐 */
export function HomeDemo() {
  return (
    <div className="bg-white border border-gray-200 rounded-[28px] p-3 sm:p-4 flex flex-col lg:flex-row gap-4 shadow-[0_24px_60px_rgba(17,24,39,0.08)]">
      <div className="lg:w-[380px] flex-shrink-0 p-2 sm:p-3 flex flex-col gap-2.5">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div>
            <p className="text-xs text-gray-500">7월 15일 – 7월 17일 · 3일</p>
            <p className="mt-0.5 text-xl font-black">파리 여행</p>
          </div>
          <span className="text-xs font-bold text-gray-700 bg-gray-100 rounded-full px-2.5 py-1">Day 1</span>
        </div>
        {MAP_ITEMS.map(item => (
          <div key={item.n} className="flex items-center gap-3 p-3 rounded-2xl bg-gray-50">
            <span className="w-7 h-7 flex-shrink-0 rounded-full bg-gray-900 text-white text-xs font-bold flex items-center justify-center">
              {item.type === 'flight' ? <Plane className="w-3.5 h-3.5" />
                : item.type === 'hotel' ? <BedDouble className="w-3.5 h-3.5" />
                : item.n}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-bold">{item.name}</p>
              <p className="mt-0.5 text-xs text-gray-500">{item.time} · {item.tag}</p>
            </div>
          </div>
        ))}
        <p className="mt-1 text-[13px] text-gray-500">국내는 카카오맵, 해외는 구글맵으로 보여줘요.</p>
      </div>
      <div className="relative h-[360px] lg:h-auto lg:min-h-[440px] lg:flex-1 rounded-[20px] overflow-hidden">
        <TripMap city="파리, 프랑스" items={[]} dayGroups={DEMO_DAY_GROUPS} />
      </div>
    </div>
  )
}
