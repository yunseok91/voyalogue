'use client'

import { Check, AlertCircle } from 'lucide-react'
import { useToastStore } from '@/lib/toast'

export function Toaster() {
  const items  = useToastStore(s => s.items)
  const remove = useToastStore(s => s.remove)
  if (items.length === 0) return null
  return (
    <div className="fixed inset-x-0 bottom-0 z-[400] flex flex-col items-center gap-2 px-4 pb-[max(20px,env(safe-area-inset-bottom))] pointer-events-none" aria-live="polite">
      {items.map(t => (
        <div key={t.id}
          className={`pointer-events-auto w-full max-w-sm min-h-[52px] flex items-center gap-2.5 pl-4 pr-2 rounded-2xl shadow-xl text-[15px] font-bold break-keep ${
            t.tone === 'error' ? 'bg-white text-red-800 border border-red-200' : 'bg-gray-900 text-white'
          }`}>
          {t.tone === 'error'
            ? <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            : <Check className="w-5 h-5 text-emerald-400 flex-shrink-0" />}
          <span className="flex-1 py-3">{t.text}</span>
          {t.action && (
            <button type="button" onClick={() => { t.action!.onClick(); remove(t.id) }}
              className="h-10 px-3 rounded-xl bg-red-100 hover:bg-red-200 text-red-800 text-[14px] font-bold flex-shrink-0">
              {t.action.label}
            </button>
          )}
        </div>
      ))}
    </div>
  )
}
