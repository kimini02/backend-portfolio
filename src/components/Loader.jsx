import { useEffect, useRef } from 'react'
import { gsap } from '../lib/motion'

export default function Loader({ done, onFinish }) {
  const root = useRef(null)
  const finish = useRef(onFinish)
  finish.current = onFinish
  useEffect(() => {
    gsap.fromTo(root.current.querySelector('.ld-bar i'), { scaleX: 0 }, { scaleX: 0.85, duration: 2, ease: 'power2.out' })
  }, [])
  useEffect(() => {
    if (!done) return
    gsap.timeline()
      .to(root.current.querySelector('.ld-bar i'), { scaleX: 1, duration: 0.3 })
      .to(root.current.querySelector('.ld-bar'), { scale: 0.6, opacity: 0, duration: 0.4, ease: 'back.in(2)' })
      .add(() => finish.current?.())
      .to(root.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.1')
      .set(root.current, { display: 'none' })
  }, [done])
  return (
    <div className="loader" ref={root} role="status" aria-label="불러오는 중">
      <div className="ld-bar"><i /></div>
    </div>
  )
}
