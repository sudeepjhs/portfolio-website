"use client"

import { useEffect, useRef } from "react"

const GAP = 32
const REACH = 170
const LIME = "163, 230, 53"

type Point = { x: number; y: number }
type Signal = { path: Point[]; head: number }
type Ripple = Point & { radius: number }

/** Dot grid behind the hero: signals run along it, and it bends and lights up around the pointer. */
export const SignalField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const area = canvas?.parentElement
    const ctx = canvas?.getContext("2d")
    if (!canvas || !area || !ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const pointer = { x: 0, y: 0, strength: 0, inside: false }
    let signals: Signal[] = []
    let ripples: Ripple[] = []
    let width = 0
    let height = 0
    let frame = 0
    let last = 0
    let nextSignal = 0
    let visible = true

    // A route along the grid that heads right and turns at right angles.
    const createSignal = (): Signal => {
      const columns = Math.ceil(width / GAP)
      const rows = Math.ceil(height / GAP)
      let x = Math.floor(Math.random() * columns * 0.7)
      let y = Math.floor(Math.random() * rows)
      const path = [{ x: x * GAP, y: y * GAP }]
      for (let leg = 0; leg < 5; leg++) {
        const steps = 2 + Math.floor(Math.random() * 5)
        const turn = Math.random() < 0.5 ? -1 : 1
        for (let i = 0; i < steps; i++) {
          if (leg % 2) y += turn
          else x += 1
          path.push({ x: x * GAP, y: y * GAP })
        }
      }
      return { path, head: 0 }
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (let gx = 0; gx <= width; gx += GAP) {
        for (let gy = 0; gy <= height; gy += GAP) {
          const dx = gx - pointer.x
          const dy = gy - pointer.y
          const distance = Math.hypot(dx, dy) || 1
          const near = Math.max(0, 1 - distance / REACH) * pointer.strength
          let wave = 0
          for (const ripple of ripples) {
            const offset = Math.abs(Math.hypot(gx - ripple.x, gy - ripple.y) - ripple.radius)
            wave = Math.max(wave, Math.max(0, 1 - offset / 50) * Math.max(0, 1 - ripple.radius / 700))
          }
          const glow = Math.max(near, wave)
          const push = near * 14
          ctx.fillStyle = glow > 0.02 ? `rgba(${LIME}, ${0.18 + glow * 0.82})` : "rgba(255, 255, 255, 0.3)"
          ctx.beginPath()
          ctx.arc(gx + (dx / distance) * push, gy + (dy / distance) * push, 1 + glow * 1.8, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      ctx.lineWidth = 1.5
      for (const { path, head } of signals) {
        for (let i = 1; i < path.length; i++) {
          const age = head - i
          if (age < 0 || age > 9) continue
          ctx.strokeStyle = `rgba(${LIME}, ${(1 - age / 9) * 0.75})`
          ctx.beginPath()
          ctx.moveTo(path[i - 1].x, path[i - 1].y)
          ctx.lineTo(path[i].x, path[i].y)
          ctx.stroke()
        }
        const tip = path[Math.floor(head)]
        if (tip) {
          ctx.fillStyle = `rgb(${LIME})`
          ctx.beginPath()
          ctx.arc(tip.x, tip.y, 3, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const tick = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 0.05)
      last = now
      pointer.strength += ((pointer.inside ? 1 : 0) - pointer.strength) * Math.min(1, seconds * 8)
      signals.forEach((signal) => { signal.head += seconds * 14 })
      signals = signals.filter((signal) => signal.head < signal.path.length + 9)
      ripples.forEach((ripple) => { ripple.radius += seconds * 520 })
      ripples = ripples.filter((ripple) => ripple.radius < 700)
      if (now > nextSignal) {
        signals.push(createSignal())
        nextSignal = now + 900
      }
      draw()
      frame = requestAnimationFrame(tick)
    }

    const update = () => {
      cancelAnimationFrame(frame)
      if (reduced.matches) {
        signals = []
        ripples = []
        pointer.strength = 0
        draw()
      } else if (visible) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio, 2)
      width = area.clientWidth
      height = area.clientHeight
      canvas.width = width * scale
      canvas.height = height * scale
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      draw()
    }

    const locate = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      return { x: event.clientX - box.left, y: event.clientY - box.top }
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "mouse") Object.assign(pointer, locate(event), { inside: true })
    }
    const onLeave = () => { pointer.inside = false }
    const onDown = (event: PointerEvent) => {
      if (!reduced.matches) ripples.push({ ...locate(event), radius: 0 })
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(area)
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    visibility.observe(area)
    reduced.addEventListener("change", update)
    area.addEventListener("pointermove", onMove)
    area.addEventListener("pointerleave", onLeave)
    area.addEventListener("pointerdown", onDown)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibility.disconnect()
      reduced.removeEventListener("change", update)
      area.removeEventListener("pointermove", onMove)
      area.removeEventListener("pointerleave", onLeave)
      area.removeEventListener("pointerdown", onDown)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden className="signal-field" />
}
