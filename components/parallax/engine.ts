// Scroll engine from the static parallax bundle (app.js). Same timeline, layer
// travel, pointer parallax, and ?p= / ?screenshot=1 / ?reducedMotion=1 hooks.
// Mounted from a client effect so it starts on client navigations and cleans up.

type SceneConfig = { scene: number; mid: number; near: number; sceneScale: number }

const TRANSITIONS: Array<[number, number]> = [[0.15, 0.20], [0.35, 0.40], [0.55, 0.60], [0.75, 0.80]]
const SCENES: SceneConfig[] = [
    { scene: 1.0, mid: 3.0, near: 6.0, sceneScale: 1.06 },
    { scene: 1.0, mid: 3.2, near: 6.5, sceneScale: 1.06 },
    { scene: 1.0, mid: 3.0, near: 6.0, sceneScale: 1.06 },
    { scene: 1.0, mid: 3.0, near: 6.0, sceneScale: 1.06 },
    { scene: 1.0, mid: 0.0, near: 5.0, sceneScale: 1.06 },
]

function sceneWindows() {
    const windows: Array<[number, number]> = []
    let start = 0
    for (let i = 0; i < 5; i++) {
        const end = i < 4 ? TRANSITIONS[i][1] : 1
        windows.push([start, end])
        if (i < 4) start = TRANSITIONS[i][0]
    }
    return windows
}

export function mountParallax(root: HTMLElement) {
    const params = new URLSearchParams(location.search)
    const screenshot = params.get('screenshot') === '1'
    const forcedP = params.has('p') ? Math.min(1, Math.max(0, parseFloat(params.get('p') ?? ''))) : null
    const reducedParam = params.get('reducedMotion') === '1'
    const mqReduce = matchMedia('(prefers-reduced-motion: reduce)')
    const coarse = matchMedia('(pointer: coarse)')
    const reduced = () => reducedParam || mqReduce.matches
    const windows = sceneWindows()
    const ac = new AbortController()
    const { signal } = ac

    if (screenshot) document.documentElement.classList.add('screenshot')
    const previousScrollBehavior = document.documentElement.style.scrollBehavior
    document.documentElement.style.scrollBehavior = 'auto'

    const scenes = Array.from(root.querySelectorAll<HTMLElement>('.scene'))
    const header = root.querySelector<HTMLElement>('#corner-header')
    const loader = root.querySelector<HTMLElement>('#stage-loader')
    const veil = root.querySelector<HTMLElement>('#transition-veil')
    if (!header || !loader || !veil || scenes.length === 0) {
        return () => ac.abort()
    }
    // Nested functions don't keep the narrowing, so bind the elements once.
    const stageHeader: HTMLElement = header
    const stageLoader: HTMLElement = loader
    const stageVeil: HTMLElement = veil

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
    const smooth = (t: number) => t * t * (3 - 2 * t)

    function scrollP() {
        if (forcedP !== null && screenshot) return forcedP
        const max = document.documentElement.scrollHeight - innerHeight
        return max > 0 ? clamp01(scrollY / max) : 0
    }

    function setLayer(el: HTMLElement | null, tyPct: number, txPct: number, scale: number) {
        if (!el) return
        el.style.transform = `translate3d(${txPct.toFixed(3)}%, ${tyPct.toFixed(3)}%, 0) scale(${scale})`
    }

    function render(p: number) {
        const red = reduced()
        let outgoing = -1
        let incoming = -1
        let fade = 0
        for (let i = 0; i < TRANSITIONS.length; i++) {
            const [s, e] = TRANSITIONS[i]
            if (p >= s && p < e) {
                outgoing = i
                incoming = i + 1
                fade = smooth((p - s) / (e - s))
            }
        }
        let current = 0
        for (let i = 0; i < windows.length; i++) if (p >= windows[i][0]) current = i

        scenes.forEach((sc, i) => {
            let visible = false
            if (outgoing >= 0) {
                visible = fade < 0.5 ? i === outgoing : i === incoming
            } else {
                visible = i === current
            }
            sc.style.visibility = visible ? 'visible' : 'hidden'
            sc.style.opacity = '1'
            sc.inert = !visible
            sc.setAttribute('aria-hidden', String(!visible))

            const [ws, we] = windows[i]
            const local = clamp01((p - ws) / (we - ws))
            const cfg = SCENES[i]
            const px = red || coarse.matches ? 0 : pointer.x
            const py = red || coarse.matches ? 0 : pointer.y
            const travel = red ? 0 : (local - 0.5)

            const sceneL = sc.querySelector<HTMLElement>('.z-scene')
            const midL = sc.querySelector<HTMLElement>('.z-mid')
            const nearL = sc.querySelector<HTMLElement>('.z-near')
            const copy = sc.querySelector<HTMLElement>('.copy')
            setLayer(sceneL, -travel * cfg.scene, px * -0.25, cfg.sceneScale)
            setLayer(midL, -travel * cfg.mid, px * 0.6 + py * 0.0, 1.08)
            setLayer(nearL, -travel * cfg.near, px * 1.3, 1.1)
            if (copy) {
                const drift = red ? 0 : travel * 2.0
                const panX = getComputedStyle(sc).getPropertyValue('--pan-x').trim() || '0px'
                copy.style.transform = `translateX(calc(-1 * ${panX})) translate3d(0, ${(-drift).toFixed(3)}%, 0)`
                if (copy.classList.contains('copy-cover')) {
                    copy.style.opacity = (1 - clamp01((local - 0.55) / 0.35)).toFixed(3)
                } else {
                    copy.style.opacity = '1'
                }
            }
        })

        stageVeil.style.opacity = outgoing >= 0 ? Math.pow(Math.sin(Math.PI * fade), 1.4).toFixed(4) : '0'
        const showHeader = p > 0.025 || (forcedP !== null && forcedP > 0.025)
        stageHeader.classList.toggle('is-visible', showHeader)
        stageHeader.inert = !showHeader
    }

    let ticking = false
    function onScroll() {
        if (ticking) return
        ticking = true
        requestAnimationFrame(() => {
            render(scrollP())
            ticking = false
        })
    }
    addEventListener('scroll', onScroll, { passive: true, signal })
    addEventListener('resize', onScroll, { signal })

    let frame = 0
    if (!coarse.matches) {
        addEventListener('pointermove', (e) => {
            pointer.tx = (e.clientX / innerWidth - 0.5) * 2
            pointer.ty = (e.clientY / innerHeight - 0.5) * 2
        }, { passive: true, signal })
        const loop = () => {
            if (signal.aborted) return
            if (!reduced()) {
                pointer.x += (pointer.tx - pointer.x) * 0.06
                pointer.y += (pointer.ty - pointer.y) * 0.06
                if (Math.abs(pointer.tx - pointer.x) > 0.001) render(scrollP())
            }
            frame = requestAnimationFrame(loop)
        }
        frame = requestAnimationFrame(loop)
    }

    Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-top]')).forEach((a) => a.addEventListener('click', (e) => {
        e.preventDefault()
        scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' })
    }, { signal }))
    Array.from(root.querySelectorAll<HTMLElement>('[data-open]')).forEach((b) => b.addEventListener('click', () => {
        const id = b.dataset.open
        const d = id ? root.querySelector<HTMLDialogElement>(`#${CSS.escape(id)}`) : null
        if (d && typeof d.showModal === 'function') d.showModal()
    }, { signal }))

    function beat0Ready() {
        const imgs = Array.from(scenes[0].querySelectorAll('img'))
        return imgs.every((im) => im.complete && im.naturalWidth > 0)
    }
    function hideLoader() { stageLoader.classList.add('is-hidden') }

    const boot = async () => {
        if (signal.aborted) return
        if (forcedP !== null) {
            const max = document.documentElement.scrollHeight - innerHeight
            scrollTo(0, forcedP * max)
        }
        render(scrollP())
        const waitImgs = new Promise<void>((res) => {
            const check = () => { if (beat0Ready()) res() }
            Array.from(scenes[0].querySelectorAll('img')).forEach((im) => {
                im.addEventListener('load', check, { signal })
                im.addEventListener('error', check, { signal })
            })
            check()
            const timer = setTimeout(res, 8000)
            signal.addEventListener('abort', () => clearTimeout(timer), { once: true })
        })
        await Promise.all([waitImgs, document.fonts ? document.fonts.ready : Promise.resolve()])
        if (signal.aborted) return
        hideLoader()
        Array.from(root.querySelectorAll<HTMLImageElement>('.scene:not([data-scene="0"]) img')).forEach((im) => {
            if (im.decode) im.decode().catch(() => {})
        })
        if (screenshot) {
            render(forcedP !== null ? forcedP : scrollP())
            requestAnimationFrame(() => requestAnimationFrame(() => {
                if (!signal.aborted) document.body.id = 'screenshot-ready'
            }))
        }
    }
    void boot()

    return () => {
        ac.abort()
        cancelAnimationFrame(frame)
        document.documentElement.classList.remove('screenshot')
        document.documentElement.style.scrollBehavior = previousScrollBehavior
        if (document.body.id === 'screenshot-ready') document.body.removeAttribute('id')
    }
}
