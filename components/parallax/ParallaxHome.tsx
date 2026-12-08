/* eslint-disable @next/next/no-img-element -- Layer files are the QA'd sources. The scroll engine gates the loader on img.naturalWidth. */
import type { CSSProperties, ReactNode } from 'react'
import { CONTACT_EMAIL } from '../../lib/site'
import type { Language } from '../../lib/language'
import { parallaxCopy } from './copy'
import ParallaxEngine from './ParallaxEngine'
import './parallax.module.css'

// s5-mid-3840.webp is part of the asset set and is intentionally unused.
const PANS = ['0.34', '0.40', '0.18', '0.30', '0.12'] as const

export default function ParallaxHome({ language }: { language: Language }) {
    const copy = parallaxCopy[language]

    return (
        <ParallaxEngine>
            <div id="stage">
                <Scene index={0} alt={copy.alts.cover}>
                    <div className="copy copy-cover">
                        <h1 className="cover-title">SEBICHE</h1>
                        <p className="cover-tag">{copy.coverBefore} <em>{copy.coverAccent}</em> {copy.coverAfter}</p>
                    </div>
                </Scene>
                <Scene index={1} alt={copy.alts.restos}>
                    <div className="copy copy-left">
                        <h2>RestOS</h2>
                        <p className="lead">{copy.restosLead}</p>
                        <p>{copy.restosBody}</p>
                    </div>
                </Scene>
                <Scene index={2} alt={copy.alts.tiptrack}>
                    <div className="copy copy-left">
                        <h2>TipTrack</h2>
                        <p className="lead">{copy.tipLead}</p>
                        <p>{copy.tipBody}</p>
                    </div>
                </Scene>
                <Scene index={3} alt={copy.alts.mise}>
                    <div className="copy copy-left copy-veiled">
                        <h2>86MISE</h2>
                        <p className="lead">{copy.miseLead}</p>
                        <p>{copy.miseBody}</p>
                    </div>
                </Scene>
                <Scene index={4} alt={copy.alts.finale}>
                    <div className="copy copy-left">
                        <h2>{copy.finaleTitle}</h2>
                        <p className="lead">{copy.finaleBefore} <em>{copy.finaleAccent}</em></p>
                        <button className="cta" type="button" data-open="contact">{copy.dialogTitle}</button>
                    </div>
                </Scene>
            </div>
            <div id="transition-veil" aria-hidden="true" />

            <header id="corner-header">
                <a className="wordmark" href="#" data-top="" aria-label={copy.wordmarkLabel}>
                    <img src="/parallax/sebiche-lockup-paper.svg" alt="SEBICHE" width={150} height={26} />
                </a>
                <button className="cta cta-small" type="button" data-open="contact">{copy.contact}</button>
            </header>

            <dialog id="contact">
                <form method="dialog" className="sheet">
                    <h2>{copy.dialogTitle}</h2>
                    <p>{copy.dialogBody}</p>
                    <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> · Dallas, Texas</p>
                    <button className="cta" value="close">{copy.close}</button>
                </form>
            </dialog>

            <div id="scroll-track" aria-hidden="true" />
            <div id="stage-loader"><span>SEBICHE</span></div>
        </ParallaxEngine>
    )
}

function Scene({ index, alt, children }: { index: number; alt: string; children: ReactNode }) {
    const file = index + 1
    const hasMid = index < 4
    return (
        <section className="scene" data-scene={index} style={{ '--pan-frac': PANS[index] ?? '0.36' } as CSSProperties}>
            <div className="frame">
                <div className="pan">
                    <img className="layer z-scene" src={`/parallax/layers/s${file}-scene-3840.webp`} alt={alt} />
                    {children}
                    {hasMid ? <img className="layer z-mid" src={`/parallax/layers/s${file}-mid-3840.webp`} alt="" /> : null}
                    <img className="layer z-near" src={`/parallax/layers/s${file}-near-3840.webp`} alt="" />
                </div>
            </div>
        </section>
    )
}
