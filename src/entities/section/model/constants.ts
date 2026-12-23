import type { NavSectionKey } from './types'

export const SECTION_KEYS = {
    WHOAMI: 'whoami',
    PROJECTS: 'projects',
    SKILLS: 'skills',
    EXPERIENCE: 'experience',
    CONTACT: 'contact',
    HELP: 'help',
    CV: 'cv',
    UNKNOWN: 'unknown'
} as const

export const SECTIONS: NavSectionKey[] = ['whoami', 'projects', 'experience', 'skills', 'contact']
