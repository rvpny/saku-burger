export default function BurgerMark({ className = 'size-6' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <path d="M5 19c0-5 5-9 11-9s11 4 11 9" fill="currentColor" opacity=".9" />
      <rect x="4" y="19" width="24" height="4" rx="2" fill="currentColor" />
      <path d="M5 23h22v2a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-2Z" fill="currentColor" opacity=".7" />
      <circle cx="11" cy="13" r="1" fill="var(--color-bun)" />
      <circle cx="16" cy="11" r="1" fill="var(--color-bun)" />
      <circle cx="21" cy="13" r="1" fill="var(--color-bun)" />
    </svg>
  )
}
