'use client'
import type { ReactNode } from 'react'
import { useBoot } from '../../lib/useBoot'
import { AppLoading } from '@_shared/ui/app-loading'
import { Header } from '@_widgets/header'
import { HorizontalTabs } from '@_widgets/horizontal-tabs'
import { Sidebar } from '@_widgets/sidebar'
import { TerminalInput } from '@_widgets/terminal-input'
import { CommandPalette } from '@_widgets/command-palette'
import { Footer } from '@_widgets/footer'
import { ASCII_LOGO } from '../../model/constants'
import styles from './DefaultLayout.module.scss'
import { classNames } from '@_shared/lib/classNames'

interface DefaultLayoutProps {
    children: ReactNode
}

export const DefaultLayout = ({ children }: DefaultLayoutProps) => {
    const { ready, showIntro, finish } = useBoot()

    return (
        <>
            <div className="viewport-glare" />
            <div className="scanlines" />
            {showIntro && <AppLoading logo={ASCII_LOGO} onDone={finish} />}
            <div
                inert={showIntro}
                className={classNames(styles.default, { [styles.hidden]: !ready })}
            >
                <Header logo={ASCII_LOGO} />

                <div className={styles.content}>
                    <Sidebar className={styles.desktopOnly} />
                    <HorizontalTabs className={styles.horizontalTabs} />

                    <div className={styles.mainWrapper}>
                        <main className={styles.main}>{children}</main>
                        {ready && <TerminalInput className={styles.desktopOnly} />}
                    </div>
                </div>

                {ready && <CommandPalette />}
                <Footer className={styles.notMobileOnly} />
            </div>
        </>
    )
}
