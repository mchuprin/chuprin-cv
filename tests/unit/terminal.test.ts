import { afterEach, expect, it } from 'vitest'
import { act, cleanup, renderHook } from '@testing-library/react'
import {
    parseCommand,
    filterCommands,
    completeCommand
} from '../../src/features/terminal/lib/commands'
import { useHistoryNavigation } from '../../src/features/terminal/lib/useHistoryNavigation'
import { ActiveComponentsProvider, useActiveComponents } from '../../src/entities/section'

afterEach(cleanup)

it.each([
    ['  WhOaMi ', 'whoami'],
    ['sudo   hire-me', 'contact'],
    ['FETCH  CV', 'cv'],
    ['clear', 'clear'],
    ['whoami extra', undefined],
    ['  ', undefined]
])('parses %j', (input, expected) => {
    expect(parseCommand(input)?.id).toBe(expected)
})

it('filters aliases and completes only unambiguous prefixes', () => {
    expect(filterCommands('HIRE').map(({ id }) => id)).toEqual(['contact'])
    expect(completeCommand('pro')).toBe('projects')
    expect(completeCommand('c')).toBeUndefined()
    expect(completeCommand('clear')).toBeUndefined()
})

it('preserves the draft, ignores blanks and stops at history boundaries', () => {
    const { result } = renderHook(useHistoryNavigation)
    const history = result.current
    expect(history.navigateUp('draft')).toBe('draft')
    history.addToHistory('skills')
    history.addToHistory('projects')
    history.addToHistory('   ')
    expect(history.navigateDown('draft')).toBe('draft')
    expect(history.navigateUp('draft')).toBe('projects')
    expect(history.navigateUp('projects')).toBe('skills')
    expect(history.navigateUp('skills')).toBe('skills')
    expect(history.navigateDown('skills')).toBe('projects')
    expect(history.navigateDown('projects')).toBe('draft')
    history.navigateUp('draft')
    history.resetIndex()
    expect(history.navigateDown('edited')).toBe('edited')
})

it('appends repeated output, replaces mobile sections and clears to help', () => {
    const { result } = renderHook(useActiveComponents, { wrapper: ActiveComponentsProvider })
    const names = () => result.current.sections.map(({ name }) => name)
    expect(names()).toEqual(['whoami', 'help'])
    act(() => {
        result.current.addSection('whoami')
        result.current.addUnknownCommand('foo')
        result.current.addSection('whoami')
    })
    expect(names()).toEqual(['whoami', 'help', 'whoami', 'unknown', 'whoami'])
    expect(result.current.sections[3].command).toBe('foo')
    expect(new Set(result.current.sections.map(({ id }) => id)).size).toBe(5)
    act(() => result.current.selectSection('projects'))
    expect(names()).toEqual(['projects'])
    expect(result.current.lastSection).toBe('projects')
    act(() => result.current.clear())
    expect(names()).toEqual(['help'])
    expect(result.current.lastSection).toBe('')
})
