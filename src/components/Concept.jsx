import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { concept } from '../data'
import Wave from './Wave'

// **text** → green highlight
const rich = (t) => t.split('**').map((x, k) => (k % 2 ? <em key={k}>{x}</em> : x))

/** Why a three-leaf clover, and why green: the idea behind the portfolio. */
export default function Concept() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.from('.cc-head > *', { y: 40, opacity: 0, stagger: 0.1, duration: 1, scrollTrigger: { trigger: root.current, start: 'top 75%' } })
    gsap.from('.cc-item', { y: 60, opacity: 0, stagger: 0.15, duration: 1.1, scrollTrigger: { trigger: '.cc-grid', start: 'top 80%' } })
    gsap.from('.cc-leaf', { scale: 0.6, rotate: -30, opacity: 0, duration: 1.6, ease: 'back.out(1.4)', scrollTrigger: { trigger: root.current, start: 'top 70%' } })
  }, { scope: root })
  return (
    <section className="concept section" id="concept" ref={root}>
      <Wave />
      <img className="cc-leaf" src="img/clover/clover-soft.webp" alt="" aria-hidden="true" />
      <div className="wrap">
        <div className="sec-head cc-head">
          <span className="pill pill-dark">포트폴리오의 콘셉트</span>
          <h2 className="h2">{concept.title[0]}<br /><span className="hl">{concept.title[1]}</span></h2>
        </div>
        <div className="cc-grid">
          {concept.items.map((it, i) => (
            <article className="cc-item" key={it.q[1]}>
              <span className="cc-no">{i + 1}.</span>
              <h3>{it.q[0]}<span>{it.q[1]}</span>{it.q[2]}</h3>
              {it.paragraphs.map((p) => <p key={p}>{rich(p)}</p>)}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
