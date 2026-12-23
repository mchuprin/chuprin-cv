import type { Locale } from './types'

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || ''

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const OG_IMAGE = {
    url: '/og.png',
    width: 1200,
    height: 630,
    type: 'image/png',
    alt: 'Maksim Chuprin — Frontend Developer'
}

export const OG_LOCALES: Record<Locale, string> = {
    ru: 'ru_RU',
    en: 'en_US'
}
