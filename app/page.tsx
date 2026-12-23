import { redirect } from 'next/navigation'
import { routing } from '@_shared/config'

export default function RootPage() {
    redirect(`/${routing.defaultLocale}`)
}
