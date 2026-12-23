'use client'
import { classNames } from '@_shared/lib/classNames'
import styles from './TerminalInput.module.scss'
import { useState } from 'react'
import { completeCommand, useHistoryNavigation, useProcessCommand } from '@_features/terminal'
import { Input } from '@_shared/ui/input'

interface TerminalInputProps {
    className?: string
}

export const TerminalInput = ({ className }: TerminalInputProps) => {
    const [command, setCommand] = useState('')
    const processCommand = useProcessCommand()
    const { addToHistory, navigateUp, navigateDown, resetIndex } = useHistoryNavigation()

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.nativeEvent.isComposing) return
        if (
            event.key === 'Tab' &&
            !event.shiftKey &&
            !event.ctrlKey &&
            !event.metaKey &&
            !event.altKey
        ) {
            const completion = completeCommand(command)
            if (completion) {
                event.preventDefault()
                resetIndex()
                setCommand(completion)
            }
            return
        }
        if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
            event.preventDefault()
            setCommand(event.key === 'ArrowUp' ? navigateUp(command) : navigateDown(command))
        } else if (event.key === 'Enter') {
            const cmd = command.trim().toLowerCase()
            setCommand('')
            if (!cmd) return
            addToHistory(cmd)
            processCommand(cmd)
        }
    }

    return (
        <div className={classNames(styles.terminal, {}, [className])}>
            <span className="prompt">&#36;</span>
            <Input
                value={command}
                autoFocus
                onChange={(text) => {
                    resetIndex()
                    setCommand(text)
                }}
                onKeyDown={handleKeyDown}
                className={styles.input}
            />
        </div>
    )
}
