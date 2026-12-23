'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Button } from '@_shared/ui/button'
import { CV_FILES } from '../model/constants'

interface DownloadButtonProps {
    className?: string
}

export const DownloadButton = ({ className }: DownloadButtonProps) => {
    const t = useTranslations('resume')
    const locale = useLocale()
    const { path, downloadName } = CV_FILES[locale]

    return (
        <Button href={path} download={downloadName} variant="green" className={className}>
            ↓ {t('button')}
        </Button>
    )
}
