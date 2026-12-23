import type { Messages } from 'next-intl'

export interface SkillCategory {
    key: keyof Messages['skills']['categories']
    items: string[]
}
