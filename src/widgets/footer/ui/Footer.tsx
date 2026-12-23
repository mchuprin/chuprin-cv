'use client'
import { useSyncExternalStore } from 'react'
import { useTranslations } from 'next-intl'
import { useActiveComponents } from '@_entities/section'
import styles from './Footer.module.scss'
import { classNames } from '@_shared/lib/classNames'

function subscribe() {
    return () => {}
}

function getTimeZone() {
    return Intl.DateTimeFormat().resolvedOptions().timeZone
}

interface FooterProps {
    className?: string
}

export const Footer = ({ className }: FooterProps) => {
    const { lastSection } = useActiveComponents()
    const t = useTranslations('footer')
    const tz = useSyncExternalStore(subscribe, getTimeZone, () => '')

    return (
        <footer className={classNames(styles.footer, {}, [className])}>
            <div className={styles.left}>
                <span className={styles.normal}>NORMAL</span>
                <span className={styles.muted}>
                    {t('section')}:{' '}
                    <span className={styles.sectionValue}>{lastSection || 'help'}</span>
                </span>
                <span className={styles.muted}>{t('enc')}</span>
            </div>
            <div className={styles.right}>
                <span className={styles.muted}>
                    <span className={styles.dot}>●</span> {t('connected')}
                </span>
                <span className={styles.muted}>{tz}</span>
            </div>
        </footer>
    )
}
