import { AVAILABLE_COMMANDS } from '../model/constants'

function normalize(value: string) {
    return value.trim().toLowerCase().replace(/\s+/g, ' ')
}

export function parseCommand(raw: string) {
    const query = normalize(raw)
    return AVAILABLE_COMMANDS.find(
        ({ name, aliases }) => name === query || aliases?.includes(query)
    )
}

export function filterCommands(raw: string) {
    const query = normalize(raw)
    return AVAILABLE_COMMANDS.filter(
        ({ name, aliases }) =>
            name.includes(query) || aliases?.some((alias) => alias.includes(query))
    )
}

export function completeCommand(raw: string) {
    const query = normalize(raw)
    if (!query) return
    const matches = AVAILABLE_COMMANDS.flatMap(({ name, aliases = [] }) => [
        name,
        ...aliases
    ]).filter((name) => name.startsWith(query))
    if (matches.length === 1 && matches[0] !== raw) return matches[0]
}
