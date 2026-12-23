import type { SECTION_KEYS } from './constants'

export type SectionKey = (typeof SECTION_KEYS)[keyof typeof SECTION_KEYS]

export type NavSectionKey = Exclude<SectionKey, 'help' | 'cv' | 'unknown'>

export interface Section {
    id: string
    name: SectionKey
    command?: string
}
