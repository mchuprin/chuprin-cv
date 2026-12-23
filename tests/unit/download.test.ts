import { expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { CV_FILES } from '../../src/features/download-cv/model/constants'

it.each(['ru', 'en'] as const)(
    'selects the %s resume and preserves the deployment path',
    (locale) => {
        const filename = locale === 'ru' ? 'Maksim_Chuprin_CV_ru.pdf' : 'Maksim_Chuprin_CV.pdf'
        expect(CV_FILES[locale]).toEqual({
            path: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/cv/${filename}`,
            downloadName: locale === 'ru' ? 'Максим_Чуприн_CV.pdf' : 'Maksim_Chuprin_CV.pdf'
        })
        expect(existsSync(`public/cv/${filename}`)).toBe(true)
    }
)
