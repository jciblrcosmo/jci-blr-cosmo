const COLORS = ['#72b7b7', '#5c9e9e', '#1a183c', '#ffffff', '#fbbf24']

export function fireConfetti(options?: { x?: number; y?: number; count?: number }) {
  if (typeof window === 'undefined') return

  const originX = options?.x ?? window.innerWidth / 2
  const originY = options?.y ?? window.innerHeight / 3
  const count = options?.count ?? 45

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span')
    const size = Math.random() * 7 + 5
    const angle = Math.random() * Math.PI * 2
    const velocity = Math.random() * 220 + 90
    const dx = Math.cos(angle) * velocity
    const dy = Math.sin(angle) * velocity - 120
    const rotation = (Math.random() - 0.5) * 720

    piece.style.position = 'fixed'
    piece.style.left = `${originX}px`
    piece.style.top = `${originY}px`
    piece.style.width = `${size}px`
    piece.style.height = `${size * 0.6}px`
    piece.style.backgroundColor = COLORS[Math.floor(Math.random() * COLORS.length)]
    piece.style.borderRadius = Math.random() > 0.5 ? '9999px' : '2px'
    piece.style.pointerEvents = 'none'
    piece.style.zIndex = '9999'

    document.body.appendChild(piece)

    piece
      .animate(
        [
          { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
          {
            transform: `translate(${dx}px, ${dy + 260}px) rotate(${rotation}deg)`,
            opacity: 0,
          },
        ],
        {
          duration: 900 + Math.random() * 500,
          easing: 'cubic-bezier(0.16, 0.84, 0.44, 1)',
          fill: 'forwards',
        }
      )
      .onfinish = () => piece.remove()
  }
}
