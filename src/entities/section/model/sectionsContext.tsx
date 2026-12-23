'use client'
import { createContext, ReactNode, useCallback, useContext, useRef, useState, useId } from 'react'
import { SECTION_KEYS } from './constants'
import type { Section, SectionKey } from './types'

interface ActiveComponentsContextType {
    sections: Section[]
    lastSection: SectionKey | ''
    addSection: (name: SectionKey) => void
    addUnknownCommand: (command: string) => void
    selectSection: (section: SectionKey) => void
    clear: () => void
}

const ActiveComponentsContext = createContext<ActiveComponentsContextType>({
    sections: [],
    lastSection: '',
    addSection: () => {},
    addUnknownCommand: () => {},
    selectSection: () => {},
    clear: () => {}
})

interface ActiveComponentsProviderProps {
    children: ReactNode
}

export function ActiveComponentsProvider({ children }: ActiveComponentsProviderProps) {
    const baseId = useId()
    const counterRef = useRef(1)
    const generateId = useCallback(() => `${baseId}-${counterRef.current++}`, [baseId])

    // Initial sections are part of the prerendered HTML, so the CV content is visible without JS
    const [sections, setSections] = useState<Section[]>(() => [
        { id: `${baseId}-${SECTION_KEYS.WHOAMI}`, name: SECTION_KEYS.WHOAMI },
        { id: `${baseId}-${SECTION_KEYS.HELP}`, name: SECTION_KEYS.HELP }
    ])
    const [lastSection, setLastSection] = useState<SectionKey | ''>(SECTION_KEYS.WHOAMI)

    const selectSection = useCallback(
        (name: SectionKey) => {
            setSections([{ id: generateId(), name }])
            setLastSection(name)
        },
        [generateId]
    )

    const addSection = useCallback(
        (name: SectionKey) => {
            const id = generateId()
            setSections((prev) => [...prev, { id, name }])
            setLastSection(name)
        },
        [generateId]
    )

    const addUnknownCommand = useCallback(
        (command: string) => {
            const id = generateId()
            setSections((prev) => [...prev, { id, name: 'unknown', command }])
        },
        [generateId]
    )

    const clear = useCallback(() => {
        setLastSection('')
        setSections([{ id: generateId(), name: 'help' }])
    }, [generateId])

    return (
        <ActiveComponentsContext.Provider
            value={{
                sections,
                lastSection,
                addSection,
                addUnknownCommand,
                selectSection,
                clear
            }}
        >
            {children}
        </ActiveComponentsContext.Provider>
    )
}

export const useActiveComponents = () => useContext(ActiveComponentsContext)
