import { useCallback } from 'react'
import { useActiveComponents } from '@_entities/section'
import { useBreakpoint } from '@_shared/lib/hooks'
import { parseCommand } from './commands'

export function useProcessCommand() {
    const { addSection, addUnknownCommand, clear, selectSection } = useActiveComponents()
    const { isDesktop } = useBreakpoint()

    return useCallback(
        (raw: string) => {
            const cmd = raw.trim().toLowerCase()

            if (!cmd) return
            const match = parseCommand(cmd)
            if (match?.id === 'clear') return clear()

            if (match) {
                if (isDesktop) {
                    addSection(match.id)
                } else {
                    selectSection(match.id)
                }
            } else {
                addUnknownCommand(cmd)
            }
        },
        [addSection, addUnknownCommand, clear, isDesktop, selectSection]
    )
}
