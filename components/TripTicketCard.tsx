'use client'

import type { CSSProperties, ReactNode } from 'react'
import { PersonAvatar } from '@/components/PersonAvatar'

/* 내 여행 목록 + 홈 히어로가 같이 쓰는 탑승권 모양 여행 카드.
   위: 표지(사진·색) + 도시 이름 / 절취선 / 아래: 제목·D-day, 가는 날·오는 날·기간, 같이 가는 사람·역할 */

export type TicketStatus = 'upcoming' | 'ongoing' | 'done'
export type TicketMember = { id: string; name: string; photoURL?: string; hexColor?: string; colorIndex?: number }
export type TicketRole   = 'owner' | 'treasurer' | 'driver' | 'guest'

const WEEK = ['일', '월', '화', '수', '목', '금', '토']
const DAY_MS = 86400000

function parseDay(s: string) {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}
function startOfToday() {
  const t = new Date()
  return new Date(t.getFullYear(), t.getMonth(), t.getDate())
}
export function ticketDate(s: string) {
  const d = parseDay(s)
  if (isNaN(d.getTime())) return s
  return `${d.getMonth() + 1}.${d.getDate()} (${WEEK[d.getDay()]})`
}

/** 오른쪽 큰 글자: D-12 / D-DAY / 2일째 / 완료 + 아래 작은 설명 */
export function ticketCountdown(status: TicketStatus, startDate: string, days: number) {
  const diff = Math.round((parseDay(startDate).getTime() - startOfToday().getTime()) / DAY_MS)
  if (status === 'ongoing') {
    const nth = Math.min(Math.max(1 - diff, 1), Math.max(days, 1))
    return { big: `${nth}일째`, small: `${days}일 중`, tone: 'text-green-700' }
  }
  if (status === 'done') return { big: '완료', small: '다녀온 여행', tone: 'text-gray-500' }
  if (diff <= 0) return { big: 'D-DAY', small: '오늘 출발', tone: 'text-orange-700' }
  if (diff === 1) return { big: 'D-1', small: '내일 출발', tone: 'text-orange-700' }
  return { big: `D-${diff}`, small: '출발까지', tone: 'text-blue-700' }
}

const ROLE_META: Record<TicketRole, { label: string; cls: string }> = {
  owner:     { label: '방장',   cls: 'bg-blue-100 text-blue-800' },
  treasurer: { label: '총무',   cls: 'bg-amber-100 text-amber-800' },
  driver:    { label: '운전자', cls: 'bg-emerald-100 text-emerald-800' },
  guest:     { label: '게스트', cls: 'bg-gray-100 text-gray-700' },
}

interface Props {
  city:          string            // "파리, 프랑스" 형태 그대로 받아서 나눔
  title?:        string
  startDate:     string
  endDate:       string
  nightsLabel:   string
  days:          number
  status:        TicketStatus
  coverStyle:    CSSProperties
  textDark?:     boolean           // 밝은 색 표지일 때 글자를 어둡게
  members:       TicketMember[]
  roles:         TicketRole[]
  notchColor?:   string            // 절취선 양쪽 홈 = 카드 뒤 바탕색
  size?:         'md' | 'sm'
  extraChips?:   ReactNode        // 상태 칩 옆에 붙는 칩 (샘플 등)
  coverTopRight?: ReactNode        // 수정·삭제 버튼 등
  overlay?:      ReactNode         // 삭제 예정 덮개
  footer?:       ReactNode         // 카드 아래 펼침 (삭제 확인 등)
  dim?:          boolean           // 지난 여행
  highlight?:    boolean           // 여행중 테두리
  onMembersClick?: () => void
}

export function TripTicketCard({
  city, title, startDate, endDate, nightsLabel, days, status, coverStyle, textDark,
  members, roles, notchColor = '#F8FAFC', size = 'md',
  extraChips, coverTopRight, overlay, footer, dim, highlight, onMembersClick,
}: Props) {
  const [cityName, country = ''] = city.split(',').map(s => s.trim())
  const cd   = ticketCountdown(status, startDate, days)
  const sm   = size === 'sm'
  const shown = members.slice(0, 4)
  const extra = Math.max(0, members.length - shown.length)
  const peopleLabel = members.length <= 1 ? '혼자' : `${members.length}명`
  const statusChip = status === 'ongoing'
    ? <span className="flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-green-600 text-white"><span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />여행중</span>
    : <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-black/40 text-white backdrop-blur-sm">{status === 'done' ? '지난 여행' : '다가오는 여행'}</span>

  const avatars = (
    <div className="flex items-center min-w-0">
      <div className="flex -space-x-2">
        {shown.map(m => (
          <PersonAvatar key={m.id} name={m.name || '?'} photoURL={m.photoURL} hexColor={m.hexColor} colorIndex={m.colorIndex}
            size={sm ? 24 : 28} stacked ringColor="white" />
        ))}
        {extra > 0 && (
          <span className={`${sm ? 'w-6 h-6 text-[10px]' : 'w-7 h-7 text-[11px]'} rounded-full bg-gray-200 border-2 border-white flex items-center justify-center font-bold text-gray-700`}>+{extra}</span>
        )}
      </div>
      <span className={`ml-2 ${sm ? 'text-xs' : 'text-[13px]'} text-gray-600 whitespace-nowrap`}>{peopleLabel}</span>
    </div>
  )

  return (
    <div className={`relative bg-white overflow-hidden ${sm ? 'rounded-[22px]' : 'rounded-3xl'} shadow-[0_1px_2px_rgba(17,24,39,.06),0_12px_32px_rgba(17,24,39,.08)] ${highlight ? 'ring-[3px] ring-green-300' : ''}`}>
      {/* 표지 */}
      <div className={`relative ${sm ? 'h-[112px] px-4 py-3' : 'h-[150px] px-4 py-3.5'} flex flex-col justify-between overflow-hidden`}>
        <div className="absolute inset-0" style={{ ...coverStyle, ...(dim ? { filter: 'grayscale(60%) brightness(0.85)' } : {}) }} />
        {coverStyle.backgroundImage && String(coverStyle.backgroundImage).startsWith('url(') && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
        )}
        <div className="relative z-10 flex items-start justify-between gap-2 min-h-[28px]">
          <div className="flex items-center gap-1.5 flex-wrap">{statusChip}{extraChips}</div>
          {coverTopRight}
        </div>
        <div className={`relative z-10 min-w-0 ${textDark ? 'text-gray-900' : 'text-white [text-shadow:0_1px_8px_rgba(0,0,0,.3)]'}`}>
          {country && !sm && <p className="text-[13px] font-bold opacity-90 truncate">{country}</p>}
          <p className={`${sm ? 'text-[28px]' : 'text-[34px]'} font-black leading-[1.1] tracking-[-0.02em] truncate`}>{cityName}</p>
        </div>
      </div>

      {/* 절취선 */}
      <div className="relative h-0" aria-hidden="true">
        <span className={`absolute ${sm ? '-left-2.5 -top-2.5 w-5 h-5' : '-left-3 -top-3 w-6 h-6'} rounded-full`} style={{ background: notchColor }} />
        <span className={`absolute ${sm ? '-right-2.5 -top-2.5 w-5 h-5' : '-right-3 -top-3 w-6 h-6'} rounded-full`} style={{ background: notchColor }} />
        <div className="absolute left-5 right-5 top-0 border-t-2 border-dashed border-gray-200" />
      </div>

      {/* 정보 */}
      {sm ? (
        <div className="px-4 py-3.5 flex flex-col gap-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[15px] font-black truncate">{title || `${cityName} 여행`}</p>
              <p className="mt-0.5 text-xs text-gray-500 truncate">{ticketDate(startDate)} · {nightsLabel}</p>
            </div>
            <p className={`flex-shrink-0 text-[22px] font-bold leading-none ${cd.tone}`} style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{cd.big}</p>
          </div>
          <div className="flex items-center justify-between gap-2">
            {avatars}
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${ROLE_META[roles[0] ?? 'guest'].cls}`}>{ROLE_META[roles[0] ?? 'guest'].label}</span>
          </div>
        </div>
      ) : (
        <div className="px-5 pt-[18px] pb-[18px] flex flex-col gap-3.5">
          <div className="flex items-start justify-between gap-3">
            <p className="min-w-0 text-[17px] font-black leading-snug line-clamp-2 break-keep">{title || `${cityName} 여행`}</p>
            <div className="flex-shrink-0 text-right">
              <p className={`text-[26px] font-bold leading-none ${cd.tone}`} style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{cd.big}</p>
              <p className="mt-1 text-xs text-gray-500">{cd.small}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 py-3 border-y border-gray-100">
            <div className="min-w-0"><p className="text-[11px] text-gray-500">가는 날</p><p className="mt-0.5 text-sm font-bold truncate">{ticketDate(startDate)}</p></div>
            <div className="min-w-0"><p className="text-[11px] text-gray-500">오는 날</p><p className="mt-0.5 text-sm font-bold truncate">{ticketDate(endDate)}</p></div>
            <div className="min-w-0"><p className="text-[11px] text-gray-500">기간</p><p className="mt-0.5 text-sm font-bold truncate">{nightsLabel}</p></div>
          </div>
          <div className="flex items-center justify-between gap-2">
            {onMembersClick && members.length > 0 ? (
              <button type="button" onClick={e => { e.preventDefault(); e.stopPropagation(); onMembersClick() }}
                className="min-w-0 min-h-[36px] -my-1 rounded-full hover:opacity-80 transition-opacity" aria-label="같이 가는 사람 보기">
                {avatars}
              </button>
            ) : avatars}
            <div className="flex items-center gap-1 flex-shrink-0">
              {roles.map(r => (
                <span key={r} className={`text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap ${ROLE_META[r].cls}`}>{ROLE_META[r].label}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {footer}
      {overlay}
    </div>
  )
}
