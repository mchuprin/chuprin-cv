'use client'
import { classNames } from '@_shared/lib/classNames'
import { Navlink } from '@_shared/ui/navlink'
import { SECTIONS, useActiveComponents } from '@_entities/section'
import styles from './HorizontalTabs.module.scss'
import { ICONS } from '../model/constants'

interface HorizontalTabsProps {
    className?: string
}

export const HorizontalTabs = ({ className }: HorizontalTabsProps) => {
    const { selectSection, lastSection } = useActiveComponents()

    return (
        <div className={className}>
            <nav className={styles.tabsTablet}>
                {SECTIONS.map((section) => (
                    <Navlink
                        key={section}
                        variant="horizontal"
                        isActive={lastSection === section}
                        label={section.toUpperCase()}
                        className={styles.navlink}
                        onClick={() => selectSection(section)}
                    />
                ))}
            </nav>

            <nav className={styles.tabsMobile}>
                {SECTIONS.map((section) => {
                    const isActive = lastSection === section
                    return (
                        <button
                            key={section}
                            type="button"
                            aria-current={isActive ? 'true' : undefined}
                            className={classNames(styles.tab, { [styles.active]: isActive })}
                            onClick={() => selectSection(section)}
                        >
                            <span aria-hidden="true" className={styles.icon}>
                                {ICONS[section]}
                            </span>
                            <span className={styles.label}>{section.toUpperCase()}</span>
                        </button>
                    )
                })}
            </nav>
        </div>
    )
}
