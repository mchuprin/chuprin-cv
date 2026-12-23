import { ActiveComponentsProvider } from "@_entities/section";
import { PaletteProvider } from "@_shared/lib/contexts";
import { NextIntlClientProvider, type Locale, type Messages } from "next-intl";
import { ReactNode } from "react";

interface AppProvidersProps {
    children: ReactNode
    locale: Locale
    messages: Messages
}

export const AppProviders = ({ children, locale, messages }: AppProvidersProps) => {
    return (
        <NextIntlClientProvider locale={locale} messages={messages}>
            <ActiveComponentsProvider>
                <PaletteProvider>
                    {children}
                </PaletteProvider>
            </ActiveComponentsProvider>
        </NextIntlClientProvider>
    );
};
