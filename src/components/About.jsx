import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { about, profile } from '../data'
import { Squiggle } from './Bits'
import Wave from './Wave'

/** The portrait on its card, with the caption underneath. */
function Portrait() {
  const [kicker, name] = about.role
  return (
    <div className="stack">
      <figure className="stack-card">
        <img src={about.photo} alt={`${profile.name} 사진`} />
        <figcaption><span className="role-kicker hand">{kicker}</span><span className="role-name">{name}</span></figcaption>
      </figure>
    </div>
  )
}

export default function About() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.from('.stack-card', { y: 80, rotate: 0, opacity: 0, stagger: 0.12, duration: 1.1, ease: 'back.out(1.4)', scrollTrigger: { trigger: root.current, start: 'top 72%' } })
    gsap.from('.ab-copy > *', { y: 40, opacity: 0, stagger: 0.1, duration: 1.1, scrollTrigger: { trigger: '.ab-copy', start: 'top 80%' } })
    gsap.to('.ab-title .squiggle path', { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: '.ab-title', start: 'top 80%' } })
  }, { scope: root })
  return (
    <section className="about section tint" id="about" ref={root}>
      <Wave />
      <div className="wrap ab-grid">
        <Portrait />
        <div className="ab-copy">
          <span className="pill">소개</span>
          <h2 className="h2 ab-title">저를 <span className="hl">소개합니다<Squiggle /></span></h2>
          {about.paragraphs.map((p, i) => (
            <p className={i ? 'ab-text' : 'lead'} key={p}>{p.split('**').map((t, k) => (k % 2 ? <b key={k}>{t}</b> : t))}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
