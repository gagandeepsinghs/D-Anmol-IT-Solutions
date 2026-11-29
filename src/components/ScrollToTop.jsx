import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export default function ScrollToTop() {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let frame = 0
    let scrollableHeight = 0
    const updateScrollProgress = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const scrollProgress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0
        setProgress(Math.min(1, Math.max(0, scrollProgress)))
        setVisible(window.scrollY > 280)
      })
    }
    const updateScrollHeight = () => {
      scrollableHeight = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      updateScrollProgress()
    }

    updateScrollHeight()
    window.addEventListener('scroll', updateScrollProgress, { passive: true })
    window.addEventListener('resize', updateScrollHeight)
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(updateScrollHeight)
    resizeObserver?.observe(document.body)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateScrollProgress)
      window.removeEventListener('resize', updateScrollHeight)
      resizeObserver?.disconnect()
    }
  }, [])

  if (!visible) return null

  return (
    <button
      className="scroll-to-top"
      type="button"
      style={{ '--scroll-progress': `${progress * 360}deg` }}
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <span><ArrowUp size={20} aria-hidden="true" /></span>
    </button>
  )
}
