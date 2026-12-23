import { DefaultLayout } from '@_app/layouts'
import { AppProviders } from '@_app/providers'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { routing } from '@_shared/config'
import { OG_IMAGE, OG_LOCALES, SITE_URL } from '@_shared/model'

import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "@_app/styles/styles.scss";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "optional",
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const messages = await getMessages({ locale });
  const { title, description } = messages.meta;
  const url = `/${locale}/`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}/`])),
        "x-default": `/${routing.defaultLocale}/`,
      },
    },
    openGraph: {
      type: "profile",
      locale: OG_LOCALES[locale],
      url,
      siteName: title,
      images: [OG_IMAGE],
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      images: [OG_IMAGE],
      title,
      description,
    },
  };
}

export const viewport: Viewport = {
  viewportFit: "cover",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <html
      lang={locale}
      className={`${jetbrainsMono.variable} ${inter.variable}`}
    >
      <body>
        <AppProviders locale={locale} messages={messages}>
          <DefaultLayout>
            {children}
          </DefaultLayout>
        </AppProviders>
      </body>
    </html>
  );
}
