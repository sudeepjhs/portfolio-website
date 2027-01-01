"use client"

import { useEffect } from "react"

/** Gives the [data-glow] element under the pointer its position; globals.css draws the glow. */
export const PointerGlow = () => {
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-glow]") : null
      if (!target) return
      const box = target.getBoundingClientRect()
      target.style.setProperty("--glow-x", `${event.clientX - box.left}px`)
      target.style.setProperty("--glow-y", `${event.clientY - box.top}px`)
    }
    document.addEventListener("pointermove", onMove, { passive: true })
    return () => document.removeEventListener("pointermove", onMove)
  }, [])

  return null
}
