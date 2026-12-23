'use client'
import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { Overlay } from '@_shared/ui/overlay'
import { Input } from '@_shared/ui/input'
import { filterCommands, useProcessCommand } from '@_features/terminal'
import { useBreakpoint } from '@_shared/lib/hooks'
import { usePalette } from '@_shared/lib/contexts'
import styles from './CommandPalette.module.scss'

export const CommandPalette = () => {
    const { isOpen, toggle, close } = usePalette()
    const { isDesktop } = useBreakpoint()

    useEffect(() => {
        if (!isDesktop) {
            close()
            return
        }
        const handleKey = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault()
                toggle()
            } else if (e.key === 'Escape') {
                close()
            }
        }
        window.addEventListener('keydown', handleKey)
        return () => window.removeEventListener('keydown', handleKey)
    }, [isDesktop, toggle, close])

    return isDesktop && isOpen ? <PaletteDialog /> : null
}

function PaletteDialog() {
    const { close } = usePalette()
    const processCommand = useProcessCommand()
    const t = useTranslations('help')
    const [command, setCommand] = useState('')
    const [activeIndex, setActiveIndex] = useState(0)
    const dialog = useRef<HTMLDivElement>(null)
    const activeButton = useRef<HTMLButtonElement>(null)
    const query = command.trim().toLowerCase()
    const commands = filterCommands(query)

    useLayoutEffect(() => {
        const previous = document.activeElement
        dialog.current?.querySelector('input')?.focus()
        return () => {
            if (previous instanceof HTMLElement) previous.focus({ preventScroll: true })
        }
    }, [])

    useEffect(() => {
        activeButton.current?.scrollIntoView({ block: 'nearest' })
    }, [activeIndex, query])

    function handleSelect(name: string) {
        processCommand(name)
        close()
    }

    function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
        if (e.nativeEvent.isComposing || !commands.length) return
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault()
            const step = e.key === 'ArrowDown' ? 1 : -1
            setActiveIndex((index) => (index + step + commands.length) % commands.length)
        } else if (e.key === 'Enter') {
            e.preventDefault()
            handleSelect(commands[activeIndex].name)
        }
    }

    return (
        <Overlay isOpen onClose={close}>
            <div
                ref={dialog}
                className={styles.palette}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-label={t('title')}
            >
                <div className={styles.searchWrapper}>
                    <span className="prompt">&#36;</span>
                    <Input
                        label={t('search')}
                        value={command}
                        onChange={(value) => {
                            setCommand(value)
                            setActiveIndex(0)
                        }}
                        onKeyDown={handleInputKeyDown}
                        className={styles.input}
                    />
                </div>
                <div className={styles.list}>
                    {commands.map(({ id, name }, index) => (
                        <button
                            key={id}
                            type="button"
                            className={`${styles.item} ${index === activeIndex ? styles.itemActive : ''}`}
                            ref={index === activeIndex ? activeButton : null}
                            onClick={() => handleSelect(name)}
                        >
                            <span className={styles.name}>{name}</span>
                            <span className={styles.description}>{t(`commandsDesc.${id}`)}</span>
                        </button>
                    ))}
                </div>
                <div className={styles.footer}>
                    <span>↑↓ to navigate</span>
                    <span>Enter to run</span>
                    <span>ESC to close</span>
                </div>
            </div>
        </Overlay>
    )
}
