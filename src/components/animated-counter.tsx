'use client'
import { useEffect, useState } from 'react'

export default function AnimatedCounter({
  value,
  suffix = '',
}: {
  value: number
  suffix?: string
}) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    let frameId: number
    const duration = 1200
    const startTime = performance.now()

    const updateValue = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1)
      const easedProgress = 1 - Math.pow(1 - progress, 3)
      setDisplayValue(Math.round(value * easedProgress))

      if (progress < 1) {
        frameId = requestAnimationFrame(updateValue)
      }
    }

    frameId = requestAnimationFrame(updateValue)

    return () => cancelAnimationFrame(frameId)
  }, [value])

  return (
    <>
      {displayValue}
      {suffix}
    </>
  )
}
