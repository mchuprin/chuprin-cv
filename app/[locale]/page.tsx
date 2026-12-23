import { MainPage, PersonJsonLd } from '@_pages/main'
import { routing } from '@_shared/config'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params
    if (!hasLocale(routing.locales, locale)) notFound()
    setRequestLocale(locale)

    return (
        <>
            <PersonJsonLd locale={locale} />
            <MainPage />
        </>
    )
}
