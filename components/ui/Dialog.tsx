'use client'

/* 로그인 후 화면 공용 창 — 바텀시트 금지 규칙.
   - CenterDialog: 보고 닫는 짧은 창. 화면 가운데, 제목·닫기(48px) 고정, 본문만 스크롤.
   - FormScreen:   입력이 많은 창. 휴대폰은 전체 화면(위 취소·제목 고정, 아래 저장 고정),
                   컴퓨터는 가운데 창.
   - InlineConfirm: 경고창(confirm) 대신 그 자리에서 펼쳐 묻는 확인. */

import { useEffect } from 'react'
import { X } from 'lucide-react'

function useEscape(onClose: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
}

export function CloseButton({ onClick, className = '', label = '닫기' }: { onClick: () => void; className?: string; label?: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label}
      className={`w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition-colors ${className}`}>
      <X className="w-5 h-5" />
    </button>
  )
}

export function CenterDialog({
  title, onClose, children, footer, z = 'z-[200]', maxW = 'max-w-md', bodyClassName = 'px-5 pb-5', closeOnBackdrop = true,
}: {
  title?:     React.ReactNode
  onClose:    () => void
  children:   React.ReactNode
  footer?:    React.ReactNode
  z?:         string
  maxW?:      string
  bodyClassName?: string
  closeOnBackdrop?: boolean
}) {
  useEscape(onClose)
  return (
    <div className={`fixed inset-0 ${z} flex items-center justify-center p-4`} role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeOnBackdrop ? onClose : undefined} />
      <div className={`relative w-full ${maxW} max-h-[85dvh] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden break-keep`}>
        {title !== undefined && (
          <div className="flex items-center justify-between gap-2 pl-5 pr-2 pt-2 pb-1 flex-shrink-0">
            <h3 className="text-[17px] font-bold text-gray-900 min-w-0">{title}</h3>
            <CloseButton onClick={onClose} />
          </div>
        )}
        <div className={`flex-1 min-h-0 overflow-y-auto overscroll-contain ${bodyClassName}`}>{children}</div>
        {footer && <div className="flex-shrink-0 px-5 pt-3 pb-5 border-t border-gray-100">{footer}</div>}
      </div>
    </div>
  )
}

export function FormScreen({
  title, onClose, children, footer, z = 'z-[200]', maxW = 'sm:max-w-md', bodyClassName = 'px-5 py-4', scrollBody = true,
}: {
  title:     React.ReactNode
  onClose:   () => void
  children:  React.ReactNode
  footer?:   React.ReactNode
  z?:        string
  maxW?:     string
  bodyClassName?: string
  /* false면 본문 스크롤을 안쪽에서 직접 처리 (고정 영역 + 스크롤 영역이 섞인 창) */
  scrollBody?: boolean
}) {
  useEscape(onClose)
  return (
    <div className={`fixed inset-0 ${z} flex sm:items-center sm:justify-center sm:p-4`} role="dialog" aria-modal="true">
      <div className="hidden sm:block absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative w-full h-full sm:h-auto ${maxW} sm:max-h-[90dvh] bg-white sm:rounded-3xl sm:shadow-2xl flex flex-col overflow-hidden break-keep`}>
        <div className="flex items-center h-14 px-1 border-b border-gray-100 flex-shrink-0 mt-[env(safe-area-inset-top)] sm:mt-0">
          <button type="button" onClick={onClose}
            className="min-w-16 h-12 px-3 text-[16px] font-bold text-gray-600 hover:text-gray-900 rounded-xl">
            취소
          </button>
          <h3 className="flex-1 min-w-0 text-center text-[17px] font-bold text-gray-900 truncate">{title}</h3>
          <span className="min-w-16" aria-hidden="true" />
        </div>
        {scrollBody
          ? <div className={`flex-1 min-h-0 overflow-y-auto overscroll-contain ${bodyClassName}`}>{children}</div>
          : <div className="flex-1 min-h-0 flex flex-col">{children}</div>}
        {footer && (
          <div className="flex-shrink-0 border-t border-gray-100 bg-white px-5 pt-3 pb-[max(16px,env(safe-area-inset-bottom))]">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

/* 스크롤 영역 맨 아래에 붙는 저장 줄 — 버튼을 form 안에 둔 채로 화면 아래 고정 */
export const STICKY_SAVE = 'sticky bottom-0 z-10 bg-white border-t border-gray-100 -mx-5 px-5 pt-3 pb-[max(16px,env(safe-area-inset-bottom))] mt-2'

/* 아래 고정 저장 버튼 — form 밖에 있어도 form 속성으로 제출 */
export function SaveButton({ form, onClick, disabled, children = '저장', tone = 'blue' }: {
  form?: string; onClick?: () => void; disabled?: boolean; children?: React.ReactNode; tone?: 'blue' | 'red' | 'dark'
}) {
  const color = tone === 'red' ? 'bg-red-600 hover:bg-red-700' : tone === 'dark' ? 'bg-gray-900 hover:bg-gray-800' : 'bg-blue-600 hover:bg-blue-700'
  return (
    <button type={form ? 'submit' : 'button'} form={form} onClick={onClick} disabled={disabled}
      className={`w-full h-14 rounded-2xl ${color} disabled:opacity-40 text-white text-[17px] font-bold transition-colors`}>
      {children}
    </button>
  )
}

export function InlineConfirm({
  title, desc, confirmLabel = '삭제', onCancel, onConfirm, busy, className = '',
}: {
  title:         React.ReactNode
  desc?:         React.ReactNode
  confirmLabel?: string
  onCancel:      () => void
  onConfirm:     () => void
  busy?:         boolean
  className?:    string
}) {
  return (
    <div className={`bg-red-50 border-t border-red-200 px-4 py-4 break-keep ${className}`}
      onClick={e => { e.preventDefault(); e.stopPropagation() }}>
      <p className="text-[16px] font-bold text-red-800">{title}</p>
      {desc && <p className="mt-1 text-[14px] text-red-900/80">{desc}</p>}
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={e => { e.preventDefault(); e.stopPropagation(); onCancel() }}
          className="flex-1 h-12 rounded-xl border border-gray-300 bg-white text-[16px] font-bold text-gray-900 hover:bg-gray-50">
          취소
        </button>
        <button type="button" disabled={busy} onClick={e => { e.preventDefault(); e.stopPropagation(); onConfirm() }}
          className="flex-1 h-12 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-[16px] font-bold text-white">
          {confirmLabel}
        </button>
      </div>
    </div>
  )
}
