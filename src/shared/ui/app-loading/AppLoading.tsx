'use client'

import { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import styles from './AppLoading.module.scss'
import { classNames } from '@_shared/lib/classNames'
import { BOOT_LINES, type BootPhase } from '@_shared/model'

interface AppLoadingProps {
    logo: string
    onDone: () => void
}

export const AppLoading = ({ onDone, logo }: AppLoadingProps) => {
    const t = useTranslations('loading')
    const [phase, setPhase] = useState<BootPhase>('crt')
    const [lines, setLines] = useState<string[]>([])
    const [barPct, setBarPct] = useState(0)

    useEffect(() => {
        const timers = [setTimeout(() => setPhase('boot'), 480)]
        for (const { delay, text } of BOOT_LINES) {
            timers.push(setTimeout(() => setLines((prev) => [...prev, text]), 480 + delay))
        }
        const start = 480 + BOOT_LINES[BOOT_LINES.length - 1].delay + 280
        timers.push(setTimeout(() => setPhase('bar'), start))
        for (let step = 1; step <= 10; step++) {
            timers.push(setTimeout(() => setBarPct(step * 10), start + step * 60))
        }
        timers.push(setTimeout(() => setPhase('exit'), start + 900))
        timers.push(setTimeout(onDone, start + 1500))
        return () => timers.forEach(clearTimeout)
    }, [onDone])

    return (
        <div className={classNames(styles.root, { [styles.exiting]: phase === 'exit' })}>
            <div
                aria-hidden="true"
                className={classNames(styles.screen, { [styles.crt]: phase === 'crt' })}
            >
                <pre className={`ascii-logo ${styles.logo}`}>{logo}</pre>

                <div className={styles.lines}>
                    {lines.map((line) => (
                        <div key={line} className={styles.line}>
                            {line.startsWith('[OK]') ? (
                                <>
                                    <span className={styles.ok}>[OK]</span>
                                    {line.slice(4)}
                                </>
                            ) : (
                                <span className={styles.info}>{line}</span>
                            )}
                        </div>
                    ))}
                </div>

                {(phase === 'bar' || phase === 'exit') && (
                    <div className={styles.progress}>
                        <div className={styles.progressHeader}>
                            <span>{t('interface')}</span>
                            <span className={barPct === 100 ? styles.done : undefined}>
                                {Math.round(barPct)}%
                            </span>
                        </div>
                        <div className={styles.barTrack}>
                            <div className={styles.barFill} style={{ width: `${barPct}%` }} />
                        </div>
                    </div>
                )}
            </div>
            <button type="button" className={styles.skip} onClick={onDone} autoFocus>
                {t('skip')}
            </button>
        </div>
    )
}
