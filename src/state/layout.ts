import { create } from 'zustand'
import { writePref } from '../lib/prefs'

/**
 * Раскладка окна (07.10.2026): «Лобби» — нынешняя, с персонажем и верхней
 * полосой; «Классика» — старая, с боковой панелью разделов и главной с героем
 * последней сборки. Новые разделы (магазин, топ, PLUS) живут в обеих.
 */
export type Layout = 'lobby' | 'classic'

// Ouken: the pixel "lobby" layout belonged to the original project's cloud features; the classic layout is the only one.
const initial = (): Layout => 'classic'

const apply = (l: Layout) => document.documentElement.classList.toggle('lay-classic', l === 'classic')

export const useLayout = create<{ layout: Layout; set: (l: Layout) => void }>((set) => ({
  layout: initial(),
  set: () => {
    writePref('m-layout', 'classic')
    apply('classic')
    set({ layout: 'classic' })
  },
}))

apply(useLayout.getState().layout)

