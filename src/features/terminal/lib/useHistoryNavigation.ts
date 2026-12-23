import { useRef } from 'react'

export function useHistoryNavigation() {
    const items = useRef<string[]>([])
    const index = useRef(-1)
    const draft = useRef('')

    function resetIndex() {
        index.current = -1
    }

    function addToHistory(command: string) {
        resetIndex()
        if (command.trim()) items.current.push(command)
    }

    function navigateUp(current: string) {
        if (!items.current.length) return current
        if (index.current === -1) {
            draft.current = current
            index.current = items.current.length
        }
        index.current = Math.max(0, index.current - 1)
        return items.current[index.current]
    }

    function navigateDown(current: string) {
        if (index.current === -1) return current
        index.current++
        if (index.current < items.current.length) return items.current[index.current]
        resetIndex()
        return draft.current
    }

    return { addToHistory, navigateUp, navigateDown, resetIndex }
}
