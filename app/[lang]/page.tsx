import type { Metadata } from 'next'
import ParallaxHome from '../../components/parallax/ParallaxHome'
import { isLanguage } from '../../lib/language'
import { pageMetadata } from '../../lib/metadata'

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
    const { lang } = await params
    return isLanguage(lang) ? pageMetadata(lang, { page: 'home' }) : {}
}

export default async function Home({ params }: PageProps<'/[lang]'>) {
    const { lang } = await params
    if (!isLanguage(lang)) return null

    return <ParallaxHome language={lang} />
}
