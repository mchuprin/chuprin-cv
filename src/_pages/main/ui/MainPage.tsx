'use client'
import { Projects } from '@_entities/projects'
import { Skills } from '@_entities/skills'
import { Whoami } from '@_entities/whoami'
import { Experience } from '@_entities/experience'
import { Contact } from '@_entities/contact'
import { SECTION_KEYS, useActiveComponents, type SectionKey } from '@_entities/section'
import { ComponentType, useRef, useEffect } from 'react'
import styles from './MainPage.module.scss'
import { CV } from '@_entities/cv'
import { Help, UnknownCommand } from '@_features/terminal'
import { DownloadButton } from '@_features/download-cv'
import { classNames } from '@_shared/lib/classNames'

interface MainPageProps {
    className?: string
}

const componentsMap: Record<Exclude<SectionKey, 'unknown'>, ComponentType> = {
    [SECTION_KEYS.WHOAMI]: Whoami,
    [SECTION_KEYS.PROJECTS]: Projects,
    [SECTION_KEYS.EXPERIENCE]: Experience,
    [SECTION_KEYS.SKILLS]: Skills,
    [SECTION_KEYS.CONTACT]: () => (
        <Contact renderDownload={(className) => <DownloadButton className={className} />} />
    ),
    [SECTION_KEYS.HELP]: Help,
    [SECTION_KEYS.CV]: CV
}

export const MainPage = ({ className }: MainPageProps) => {
    const { sections } = useActiveComponents()
    const sectionsRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const container = sectionsRef.current
        if (container) {
            const lastChild = container.lastElementChild
            if (lastChild) {
                lastChild.scrollIntoView({ block: sections.length === 1 ? 'start' : 'end' })
            }
        }
    }, [sections])

    return (
        <div className={classNames(styles.main, {}, [className])}>
            <div className={styles.sections} ref={sectionsRef}>
                {sections.map((item) => {
                    if (item.name === SECTION_KEYS.UNKNOWN) {
                        return (
                            <div key={item.id} className={styles.sectionItem}>
                                <UnknownCommand command={item.command} />
                            </div>
                        )
                    }

                    const Component = componentsMap[item.name]
                    return (
                        <div
                            key={item.id}
                            className={classNames(styles.sectionItem, {
                                [styles.help]: item.name === SECTION_KEYS.HELP
                            })}
                        >
                            <Component />
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
