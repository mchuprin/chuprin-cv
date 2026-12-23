import { useLayoutEffect, useRef } from 'react'

export function useCustomCursor(value: string) {
    const inputRef = useRef<HTMLInputElement>(null)
    const measureRef = useRef<HTMLSpanElement>(null)
    const caretRef = useRef<HTMLSpanElement>(null)

    function syncCursor() {
        const input = inputRef.current
        const measure = measureRef.current
        const caret = caretRef.current
        if (!input || !measure || !caret) return

        caret.hidden = input.selectionStart !== input.selectionEnd
        measure.textContent = input.value.slice(0, input.selectionStart ?? 0)
        caret.style.left = `${measure.getBoundingClientRect().width - input.scrollLeft}px`
    }

    useLayoutEffect(() => {
        syncCursor()
        const measure = measureRef.current
        if (!measure) return
        const observer = new ResizeObserver(syncCursor)
        observer.observe(measure)
        return () => observer.disconnect()
    }, [])

    useLayoutEffect(syncCursor, [value])

    return { inputRef, measureRef, caretRef, syncCursor }
}
