'use client'
import { useTranslations } from 'next-intl'
import { Navlink } from '@_shared/ui/navlink'
import { DownloadButton } from '@_features/download-cv'
import { SECTIONS, useActiveComponents } from '@_entities/section'
import styles from './Sidebar.module.scss'
import { classNames } from '@_shared/lib/classNames'

interface SidebarProps {
    className?: string
}

export const Sidebar = ({ className }: SidebarProps) => {
    const { addSection, lastSection } = useActiveComponents()
    const t = useTranslations('nav')

    return (
        <aside className={classNames(styles.sidebar, {}, [className])}>
            <h1 className={styles.title}>{t('title')}</h1>
            <div className={styles.navigation}>
                {SECTIONS.map((section) => (
                    <Navlink
                        key={section}
                        isActive={lastSection === section}
                        label={section.toUpperCase()}
                        onClick={() => addSection(section)}
                    />
                ))}
            </div>
            <div className={styles.downloadButton}>
                <DownloadButton />
            </div>
            <div className={styles.hints}>
                <div>
                    <span className={styles.hintKey}>↑↓</span> — {t('history')}
                </div>
                <div>
                    <span className={styles.hintKey}>clear</span> — {t('clear')}
                </div>
            </div>
        </aside>
    )
}
