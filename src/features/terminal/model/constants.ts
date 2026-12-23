import type { Command } from './types'

// The id selects both the action and its localized help.commandsDesc entry.
export const AVAILABLE_COMMANDS: readonly Command[] = [
    { id: 'whoami', name: 'whoami' },
    { id: 'projects', name: 'projects' },
    { id: 'experience', name: 'experience' },
    { id: 'skills', name: 'skills' },
    { id: 'contact', name: 'contact', aliases: ['sudo hire-me'] },
    { id: 'help', name: 'help' },
    { id: 'cv', name: 'fetch cv' },
    { id: 'clear', name: 'clear' }
]
