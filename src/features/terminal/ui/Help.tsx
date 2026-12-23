import { useTranslations } from 'next-intl'
import { classNames } from '@_shared/lib/classNames'
import { TerminalSection } from '@_shared/ui/terminal-section'
import { AVAILABLE_COMMANDS } from '../model/constants'

interface HelpProps {
    className?: string
}

export const Help = ({ className }: HelpProps) => {
    const t = useTranslations('help')

    return (
        <div className={classNames('t-content', {}, [className])}>
            <TerminalSection text="help">
                <div className="t-row">
                    <p className="t-label">{t('title')}</p>
                </div>
                {AVAILABLE_COMMANDS.map(({ id, name }) => (
                    <div key={id} className="t-row">
                        <span className="t-cmd">{name}</span>
                        <span className="t-muted">{t(`commandsDesc.${id}`)}</span>
                    </div>
                ))}
            </TerminalSection>
        </div>
    )
}
