import type { routing } from '../config'
import type messages from '../config/i18n/messages/en.json'

export type Locale = (typeof routing.locales)[number]

declare module 'next-intl' {
    interface AppConfig {
        Locale: Locale
        Messages: typeof messages
    }
}

export type BootPhase = 'crt' | 'boot' | 'bar' | 'exit'
