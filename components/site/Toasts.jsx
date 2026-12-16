'use client'

import { useShop } from '@/components/ShopProvider'

const tones = {
  success: 'border-l-pickle',
  info: 'border-l-mustard',
  error: 'border-l-chili',
}

export default function Toasts() {
  const { toasts, dismissToast } = useShop()

  return (
    <div aria-live="polite" className="pointer-events-none fixed right-4 bottom-24 z-[70] flex w-[min(92vw,340px)] flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`toast-in pointer-events-auto border-[3px] border-ink bg-paper p-4 shadow-[4px_10px_16px_rgba(28,26,23,0.35)] ${tones[t.tone] || tones.info} border-l-8`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-widest uppercase text-smoke">Notifikasi</p>
              <p className="mt-0.5 text-sm font-semibold leading-snug">{t.title}</p>
              {t.message && <p className="mt-0.5 text-xs text-smoke">{t.message}</p>}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              className="text-xs font-bold text-smoke hover:text-char"
              aria-label="Tutup notifikasi"
            >
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
