import { useCallback, useEffect, useState } from 'react'
import { BOOT_SESSION_KEY, REDUCED_MOTION_QUERY } from '../model/constants'
import type { BootStatus } from '../model/types'

export function useBoot() {
    const [status, setStatus] = useState<BootStatus>('pending')
    const finish = useCallback(() => setStatus('ready'), [])

    useEffect(() => {
        const media = window.matchMedia(REDUCED_MOTION_QUERY)
        const frame = requestAnimationFrame(() => {
            try {
                const seen = sessionStorage.getItem(BOOT_SESSION_KEY) === '1'
                // Count a partial intro too, so a reload never restarts it.
                sessionStorage.setItem(BOOT_SESSION_KEY, '1')
                setStatus(seen || media.matches ? 'ready' : 'intro')
            } catch {
                // Storage may be disabled. Keep the CV accessible.
                finish()
            }
        })

        function handleChange() {
            if (media.matches) finish()
        }

        media.addEventListener('change', handleChange)
        return () => {
            cancelAnimationFrame(frame)
            media.removeEventListener('change', handleChange)
        }
    }, [finish])

    return { ready: status === 'ready', showIntro: status === 'intro', finish }
}
