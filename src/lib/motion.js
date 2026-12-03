import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { Draggable } from 'gsap/Draggable'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText, Draggable, useGSAP)
gsap.defaults({ ease: 'power4.out', duration: 1 })

export let lenis = null
// 휴대폰·태블릿(터치 화면)은 Lenis 없이 기본 스크롤을 씁니다.
export const touch = typeof matchMedia !== 'undefined' && matchMedia('(hover: none), (pointer: coarse)').matches
let started = false
export function startScroll() {
  if (started) return
  started = true
  history.scrollRestoration = 'manual'
  window.scrollTo(0, 0)
  if (touch) { document.documentElement.classList.add('scroll-lock'); return }
  lenis = new Lenis({ lerp: 0.1 })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  lenis.stop()
}
export function releaseScroll() {
  document.documentElement.classList.remove('scroll-lock')
  lenis?.start()
}
export function goTo(target) {
  if (lenis) lenis.scrollTo(target, { offset: -30, duration: 1.4 })
  else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
}
export { gsap, ScrollTrigger, SplitText, Draggable, useGSAP }
