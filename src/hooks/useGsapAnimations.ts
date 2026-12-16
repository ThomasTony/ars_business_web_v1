
import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function useGsapAnimations() {
  useLayoutEffect(() => {
    const splitInstances: SplitText[] = []
    const ctx = gsap.context(() => {
      const jumpItems = gsap.utils.toArray<HTMLElement>(
        '.rts_jump_animation-wrapper .rts-jump__item',
      )

      if (jumpItems.length && window.innerWidth > 991) {
        gsap.fromTo(
          jumpItems,
          {
            opacity: 0,
            scale: 1.15,
          },
          {
            opacity: 1,
            scale: 1,
            duration: 1,
            stagger: 0.3,
            ease: 'bounce',
            scrollTrigger: {
              trigger: jumpItems[0],
              start: 'top 95%',
              once: true,
            },
          },
        )
      }

      const secondaryJumpItems =
        window.innerWidth > 991
          ? gsap.utils.toArray<HTMLElement>('.rts-jump__item-2')
          : []

      if (secondaryJumpItems.length) {
        gsap.fromTo(
          secondaryJumpItems,
          { opacity: 0, scale: 1.15, rotation: 0 },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 1.5,
            stagger: 0.9,
            ease: 'bounce',
            scrollTrigger: {
              trigger: secondaryJumpItems[0],
              start: 'top center+=200',
            },
          },
        )
      }

      const parallaxTargets = [
        { selector: '.images', x: -250, y: 0 },
        { selector: '.images-r', x: 250, y: 0 },
        { selector: '.images-2', x: 0, y: -290 },
      ]

      parallaxTargets.forEach(({ selector, x, y }) => {
        gsap.utils.toArray<HTMLElement>(selector).forEach((element) => {
          gsap.to(element, {
            x,
            y,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          })
        })
      })

      const animationFrom: Record<string, gsap.TweenVars> = {
        fadeInUp: { y: 50 },
        fadeInRight: { x: 100 },
        fadeInLeft: { x: -100 },
        fadeInDown: { y: -50 },
        zoomIn: { scale: 0.5 },
        zoomOut: { scale: 1.5 },
      }

      gsap.utils.toArray<HTMLElement>('[data-animation]').forEach((element) => {
        const from = animationFrom[element.dataset.animation ?? '']
        if (!from) return

        const duration = Number.parseFloat(element.dataset.duration ?? '') || 1
        const delay = Number.parseFloat(element.dataset.delay ?? '') || 0

        gsap.fromTo(
          element,
          { opacity: 0, ...from },
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 95%',
            },
          },
        )
      })

      gsap.utils
        .toArray<HTMLElement>('.rts-text-anime-style-1')
        .forEach((element) => {
          const split = new SplitText(element, {
            type: 'lines,words,chars',
            linesClass: 'split-line',
          })
          splitInstances.push(split)

          gsap.set(element, { perspective: 400 })
          gsap.fromTo(
            split.chars,
            { opacity: 0, x: 50 },
            {
              opacity: 1,
              x: 0,
              duration: 1,
              ease: 'back.out',
              stagger: 0.02,
              scrollTrigger: {
                trigger: element,
                start: 'top 95%',
              },
            },
          )
        })
    })

    const refreshFrame = window.requestAnimationFrame(() =>
      ScrollTrigger.refresh(),
    )

    return () => {
      window.cancelAnimationFrame(refreshFrame)
      ctx.revert()
      splitInstances.forEach((split) => split.revert())
    }
  }, [])
}
