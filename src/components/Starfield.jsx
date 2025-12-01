import React, { useMemo } from 'react'

const Starfield = () => {
  // Yıldızların konumu/boyutu için sabit rastgele değerler
  const stars = useMemo(
    () =>
      Array.from({ length: 60 }).map((_, i) => ({
        id: i,
        size: Math.random() * 2 + 1, // 1px - 3px
        top: Math.random() * 100, // yüzde
        left: Math.random() * 100,
        duration: Math.random() * 15 + 15, // 15s - 30s
        delay: Math.random() * 10, // 0-10s
      })),
    []
  )

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {stars.map((s) => (
        <div
          key={s.id}
          className="star"
          style={{
            width: s.size,
            height: s.size,
            top: `${s.top}%`,
            left: `${s.left}%`,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

export default Starfield


