// Struktur persis dari comp-c-sobek.html: lima pita CSS dengan border 5px,
// radius dan gradien yang sama. Mediumnya CSS, jadi digambar dengan CSS.
const band = '5px solid #1C1A17'

export default function SmashArt({ className = '', style }) {
  return (
    <div
      className={className}
      style={{ filter: 'drop-shadow(0 18px 0 rgba(28,26,23,.18))', ...style }}
      role="img"
      aria-label="Ilustrasi smash burger: roti, keju, patty, selada, roti bawah"
    >
      <div style={{ height: 92, background: 'linear-gradient(#EFB96A,#DB9C48)', border: band, borderRadius: '320px 320px 26px 26px' }} />
      <div
        style={{
          height: 34,
          background: '#E3A91B',
          border: band,
          clipPath:
            'polygon(0 0,100% 0,97% 50%,90% 100%,82% 52%,74% 100%,66% 52%,58% 100%,50% 52%,42% 100%,34% 52%,26% 100%,18% 52%,10% 100%,3% 52%,0 100%)',
        }}
      />
      <div style={{ height: 52, background: 'linear-gradient(#6A4329,#402414)', border: band }} />
      <div style={{ height: 30, background: '#4D6B3A', border: band, borderRadius: '0 0 24px 24px' }} />
      <div style={{ height: 56, background: 'linear-gradient(#EFB96A,#DB9C48)', border: band, borderRadius: '26px 26px 120px 120px' }} />
    </div>
  )
}
