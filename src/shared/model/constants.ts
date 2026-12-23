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

export const BOOT_LINES = [
    { delay: 0, text: 'BIOS v2.4.1  ·  VOID SYSTEMS INC.' },
    { delay: 320, text: '[OK] Initializing memory subsystem      ... 8192 MB' },
    { delay: 580, text: '[OK] Loading kernel modules              ... done' },
    { delay: 820, text: '[OK] Mounting encrypted filesystem       ... done' },
    { delay: 1060, text: '[OK] Starting network daemon             ... done' },
    { delay: 1280, text: '[OK] Establishing secure channel         ... done' },
    { delay: 1500, text: '[OK] Loading user profile: chuprin        ... done' },
    { delay: 1720, text: '[OK] System ready' }
]
