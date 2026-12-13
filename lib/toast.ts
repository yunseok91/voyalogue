/* 한 줄 알림 — toast('여행을 복제했어요'), toast.error('저장하지 못했어요', { action }) */
import { create } from 'zustand'

export type ToastItem = {
  id:      number
  text:    string
  tone:    'ok' | 'error'
  action?: { label: string; onClick: () => void }
}

type State = { items: ToastItem[]; push: (t: Omit<ToastItem, 'id'>) => void; remove: (id: number) => void }

let seq = 0
export const useToastStore = create<State>(set => ({
  items:  [],
  push:   t => {
    const id = ++seq
    set(s => ({ items: [...s.items.slice(-2), { ...t, id }] }))
    setTimeout(() => set(s => ({ items: s.items.filter(i => i.id !== id) })), t.action ? 5000 : 2200)
  },
  remove: id => set(s => ({ items: s.items.filter(i => i.id !== id) })),
}))

export function toast(text: string) {
  useToastStore.getState().push({ text, tone: 'ok' })
}
toast.error = (text: string, opts?: { action?: ToastItem['action'] }) => {
  useToastStore.getState().push({ text, tone: 'error', action: opts?.action })
}
