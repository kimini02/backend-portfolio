import { useEffect, useRef } from 'react'
import { gsap } from '../lib/motion'
import { clover } from '../data'

/**
 * Opening scene: "세잎클로버 같이 초록색의 사람." on a dark stage.
 * Once the page is loaded and the line has had time to land, a green circle
 * grows out of the clover, then the whole curtain lifts to reveal the hero.
 */
export default function Loader({ done, onFinish }) {
  const root = useRef(null)
  const finish = useRef(onFinish)
  finish.current = onFinish
  const state = useRef({ intro: false, done: false, left: false })

  const leave = () => {
    const s = state.current
    if (!s.intro || !s.done || s.left) return
    s.left = true
    const q = gsap.utils.selector(root)
    const box = q('.in-clover')[0].getBoundingClientRect()
    const cx = box.left + box.width / 2, cy = box.top + box.height * 0.4
    gsap.timeline()
      .to(q('.in-line > span'), { yPercent: -110, duration: 0.6, stagger: 0.06, ease: 'power3.in' })
      .to(q('.in-clover'), { scale: 1.25, rotate: 25, opacity: 0, duration: 0.7, ease: 'power2.in' }, 0)
      .fromTo(q('.in-wipe'), { clipPath: `circle(0px at ${cx}px ${cy}px)` },
        { clipPath: `circle(${Math.hypot(innerWidth, innerHeight)}px at ${cx}px ${cy}px)`, duration: 0.9, ease: 'expo.inOut' }, 0.25)
      .add(() => finish.current?.(), '-=0.05')
      .to(root.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' })
      .set(root.current, { display: 'none' })
  }

  useEffect(() => {
    const q = gsap.utils.selector(root)
    const quick = matchMedia('(prefers-reduced-motion: reduce)').matches
    gsap.timeline({ onComplete: () => { state.current.intro = true; leave() } })
      .from(q('.in-clover'), { scale: 0.4, rotate: -60, opacity: 0, duration: quick ? 0.3 : 1.3, ease: 'back.out(1.6)' })
      .from(q('.in-line > span'), { yPercent: 110, duration: quick ? 0.3 : 1, stagger: 0.14, ease: 'power4.out' }, quick ? 0 : 0.35)
      .from(q('.in-name'), { opacity: 0, y: 12, duration: 0.6 }, '-=0.3')
      .to({}, { duration: quick ? 0.4 : 1.1 }) // hold so the line can be read
  }, [])

  useEffect(() => {
    if (!done) return
    state.current.done = true
    leave()
  }, [done])

  return (
    <div className="loader intro" ref={root} role="status" aria-label="세잎클로버 같이 초록색의 사람. 불러오는 중">
      <div className="in-stage">
        <img className="in-clover" src={clover} alt="" />
        <div>
          <h1 className="in-title" aria-hidden="true">
            <span className="in-line"><span><em>세잎클로버</em> 같이</span></span>
            <span className="in-line"><span><em>초록색</em>의</span></span>
            <span className="in-line"><span><em>사람.</em></span></span>
          </h1>
          <p className="in-name"><b>김민희</b> Backend Developer · Portfolio</p>
        </div>
      </div>
      <div className="in-wipe" />
    </div>
  )
}
