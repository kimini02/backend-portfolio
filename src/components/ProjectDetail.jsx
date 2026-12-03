import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { lenis } from '../lib/motion'

function Section({ no, title, children }) {
  return (
    <section className="pd-sec">
      <header className="pd-sec-head"><span className="pd-sec-no">{no}</span><h2>{title}</h2></header>
      {children}
    </section>
  )
}

/** Shows the video's thumbnail; the YouTube player only loads once it is pressed. */
function Video({ id, title }) {
  const [on, setOn] = useState(false)
  return (
    <div className="pd-video">
      {on ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={`${title} 시연 영상`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      ) : (
        <button onClick={() => setOn(true)} aria-label={`${title} 시연 영상 재생`}>
          <img src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`} alt="" />
          <span className="pd-play" aria-hidden="true" />
          <span className="pd-video-label">시연 영상 보기</span>
        </button>
      )}
    </div>
  )
}

// one API path, or a list of them, drawn as method + path
const Api = ({ api }) => (
  <span className="pd-api">{[].concat(api).map((a) => { const [m, ...rest] = a.split(' '); return <code key={a}><i>{m}</i>{rest.join(' ')}</code> })}</span>
)

function Case({ c }) {
  const rows = [['문제', c.problem], ['해결', c.solution], ['결과', c.result]]
  return (
    <article className="pd-case">
      <h3>{c.title}</h3>
      {c.numbers && (
        <div className="pd-nums">
          {c.numbers.map(([label, before, after]) => (
            <div key={label}><span>{label}</span><b><i>{before}</i> → <em>{after}</em></b></div>
          ))}
        </div>
      )}
      {c.image && (
        <div className="pd-case-imgs">
          {[].concat(c.image).map((src) => <a key={src} href={src} target="_blank" rel="noreferrer" aria-label="그림 크게 보기"><img src={src} alt="" loading="lazy" /></a>)}
        </div>
      )}
      <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      {c.condition && <p className="pd-cond">{c.condition}</p>}
      {c.link && <a className="wk-link" href={c.link} target="_blank" rel="noreferrer">{c.linkLabel ?? '기술 블로그에서 자세히 보기'} <span>↗</span></a>}
    </article>
  )
}

/** Only the parts a project has, numbered in order. */
function sections(d) {
  const out = []
  if (d.background) out.push(['기획 배경', (
    <dl className="pd-meta pd-bg">{d.background.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  )])
  if (d.demo) out.push(['프로젝트 화면', (
    <figure className="pd-demo">
      <video src={d.demo.src} poster={d.demo.poster} controls preload="none" playsInline />
      {d.demo.text && <figcaption>{d.demo.text}</figcaption>}
    </figure>
  )])
  else if (d.screens?.length) out.push(['프로젝트 화면', (
    <div className="pd-shots">
      {d.screens.map((s) => (
        <figure className="pd-shot" key={s.src}>
          <a href={s.src} target="_blank" rel="noreferrer" aria-label={`${s.title} 크게 보기`}><img src={s.src} alt={s.title} /></a>
          <figcaption><h3>{s.title}</h3><p>{s.text}</p></figcaption>
        </figure>
      ))}
    </div>
  )])
  if (d.architecture?.length) out.push([d.architectureTitle ?? (d.stack ? '아키텍처 설계' : '콘텐츠 설계'), d.architecture.map((a) => (
    <figure className="pd-fig" key={a.title}>
      <figcaption><h3>{a.title}</h3><p>{a.text}</p></figcaption>
      {a.image && <a className="pd-fig-img" href={a.image} target="_blank" rel="noreferrer" aria-label={`${a.title} 크게 보기`}><img src={a.image} alt={a.title} /></a>}
      {a.flow && <ol className="pd-flow">{a.flow.map(([t, x]) => <li key={t}><b>{t}</b><span>{x}</span></li>)}</ol>}
    </figure>
  ))])
  if (d.stack?.length) out.push(['기술 스택', (
    <>
      <p className="pd-note">{d.stackNote}</p>
      <div className="pd-stack">
        {d.stack.map((g) => (
          <div className="pd-stack-row" key={g.group}>
            <div className="pd-stack-name">{g.group}{g.mine && <span className="pd-mine">담당</span>}</div>
            <div className="chips">{g.items.map((t) => <span key={t}>{t}</span>)}</div>
          </div>
        ))}
      </div>
    </>
  )])
  if (d.work?.length) out.push([d.stack ? '내가 구현한 것' : '내가 한 일', (
    <>
      <div className="pd-work">
        {d.work.map((g) => (
          <div key={g.group}>
            <h3>{g.group}</h3>
            <ul>{g.items.map(([t, x, api]) => <li key={t}><b>{t}</b><span>{api && <Api api={api} />}{x}</span></li>)}</ul>
          </div>
        ))}
      </div>
      {d.workNote && <p className="pd-cond">{d.workNote}</p>}
    </>
  )])
  if (d.troubles?.length) out.push([d.stack ? '트러블슈팅' : '기획 포인트', <div className="pd-cases">{d.troubles.map((c) => <Case key={c.title} c={c} />)}</div>])
  return out
}

/** Full-screen case study for one project. Sits above the page so closing returns to the same scroll position. */
export default function ProjectDetail({ project: p, onClose }) {
  const root = useRef(null)
  const d = p.detail

  useEffect(() => {
    const behind = [document.querySelector('main'), document.querySelector('.nav')]
    const returnTo = document.activeElement
    lenis?.stop()
    document.documentElement.classList.add('pd-open')
    behind.forEach((el) => { if (el) el.inert = true })
    root.current.focus({ preventScroll: true })
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    addEventListener('keydown', onKey)
    return () => {
      removeEventListener('keydown', onKey)
      behind.forEach((el) => { if (el) el.inert = false })
      lenis?.start()
      document.documentElement.classList.remove('pd-open')
      returnTo?.focus?.({ preventScroll: true })
    }
  }, [onClose])

  return createPortal(
    <div className="pd" ref={root} role="dialog" aria-modal="true" aria-label={`${p.title} 상세`} tabIndex={-1} data-lenis-prevent>
      <div className="pd-bar">
        <button className="pd-back" onClick={onClose}><span aria-hidden="true">←</span> 프로젝트 목록</button>
        <span className="pd-bar-title">{p.title}</span>
      </div>

      <div className="pd-wrap">
        <header className="pd-head">
          <span className="pill">{p.tag}</span>
          <h1>{p.title}</h1>
          <p className="pd-sub">{d.subtitle}</p>
          <p className="pd-summary">{d.summary}</p>
          <dl className="pd-meta">{d.meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          {p.links.length > 0 && (
            <div className="wk-links pd-links">
              {p.links.map(([label, href]) => <a className="wk-link" key={href} href={href} target="_blank" rel="noreferrer">{label} <span>↗</span></a>)}
            </div>
          )}
          {p.video && <Video id={p.video} title={p.title} />}
        </header>

        {sections(d).map(([title, body], i) => <Section key={title} no={String(i + 1).padStart(2, '0')} title={title}>{body}</Section>)}
      </div>
    </div>,
    document.body,
  )
}
