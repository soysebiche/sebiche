'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { mountParallax } from './engine'

export default function ParallaxEngine({ children }: { children: ReactNode }) {
    const rootRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const root = rootRef.current
        if (!root) return
        return mountParallax(root)
    }, [])

    return (
        <main id="main" ref={rootRef} className="parallax-home">
            {children}
        </main>
    )
}
