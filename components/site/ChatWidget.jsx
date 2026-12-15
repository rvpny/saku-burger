'use client'

import { useEffect, useRef, useState } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'

const adminReplies = [
  'Halo! Ada yang bisa kami bantu?',
  'Untuk reservasi malam ini masih ada meja kosong jam 19.00.',
  'Rekomendasi dapur hari ini: Saku Smash, patty baru digiling pagi.',
  'Pesanan kamu bisa dipantau di halaman keranjang, ya.',
  'Terima kasih! Kalau ada pertanyaan lain, chat saja.',
]

const initialMessages = [
  { from: 'admin', text: 'Halo, selamat datang di Saku Burger 🍔', time: '11:02' },
  { from: 'admin', text: 'Meja malam ini masih tersedia. Mau tanya apa dulu?', time: '11:02' },
]

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(initialMessages)
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const replyIdx = useRef(0)
  const listRef = useRef(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages, typing, open])

  const send = (e) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    const now = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    setMessages((m) => [...m, { from: 'me', text, time: now }])
    setDraft('')
    setTyping(true)
    setTimeout(() => {
      const reply = adminReplies[replyIdx.current % adminReplies.length]
      replyIdx.current += 1
      setTyping(false)
      setMessages((m) => [...m, { from: 'admin', text: reply, time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) }])
    }, 1400)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="chat-panel"
        className="fixed right-4 bottom-4 z-[65] inline-flex items-center gap-2 rounded-md border-2 border-char bg-mustard px-5 py-3.5 text-sm font-bold text-char shadow-[4px_4px_0_0_var(--color-char)] transition-transform hover:-translate-y-0.5"
      >
        {open ? <X className="size-4" /> : <MessageCircle className="size-4" />}
        {open ? 'Tutup chat' : 'Chat admin'}
        {!open && <span className="size-2 rounded-full bg-pickle" aria-label="admin online" />}
      </button>

      {open && (
        <div
          id="chat-panel"
          className="fixed right-4 bottom-[4.8rem] z-[65] flex h-[min(70vh,460px)] w-[min(92vw,360px)] flex-col overflow-hidden border-2 border-char bg-bun shadow-[6px_6px_0_0_var(--color-char)]"
        >
          <div className="flex items-center justify-between border-b-2 border-char bg-char px-4 py-3 text-bun">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-md bg-mustard font-display text-sm font-bold text-char">S</span>
              <div>
                <p className="text-sm font-semibold leading-tight">Admin Saku</p>
                <p className="font-mono text-[10px] tracking-wide text-bun/50 uppercase">Online · balas cepat</p>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Tutup chat" className="text-bun/70 hover:text-mustard">
              <X className="size-4" />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] border-2 px-3.5 py-2.5 text-sm ${
                  m.from === 'me'
                    ? 'rounded-md rounded-br-none border-char bg-mustard text-char'
                    : 'rounded-md rounded-bl-none border-char bg-paper text-char'
                }`}>
                  <p>{m.text}</p>
                  <p className={`mt-1 font-mono text-[9px] ${m.from === 'me' ? 'text-char/50' : 'text-smoke'}`}>{m.time}</p>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="rounded-md rounded-bl-none border-2 border-char bg-paper px-4 py-3 text-sm">
                  <span className="inline-flex gap-1">
                    <span className="size-1.5 animate-bounce rounded-full bg-smoke" />
                    <span className="size-1.5 animate-bounce rounded-full bg-smoke [animation-delay:.15s]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-smoke [animation-delay:.3s]" />
                  </span>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={send} className="flex items-center gap-2 border-t-2 border-char bg-paper p-3">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Tulis pesan…"
              aria-label="Pesan chat"
              className="min-w-0 flex-1 rounded-md border-2 border-char bg-bun px-4 py-2.5 text-sm outline-none focus:border-chili"
            />
            <button
              type="submit"
              aria-label="Kirim pesan"
              className="grid size-10 shrink-0 place-items-center rounded-md border-2 border-char bg-char text-bun transition-colors hover:bg-chili"
            >
              <Send className="size-4" />
            </button>
          </form>
        </div>
      )}
    </>
  )
}
