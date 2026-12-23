import type { SectionKey } from '@_entities/section'

export interface Command {
    id: Exclude<SectionKey, 'unknown'> | 'clear'
    name: string
    aliases?: readonly string[]
}
