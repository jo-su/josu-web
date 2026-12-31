import type {Metadata, Viewport} from 'next';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import './global.css'
import PHProvider from '../../lib/posthog';
import PostHogPageView from '../../lib/PostHogPageView';
import { Analytics } from "@vercel/analytics/react"
import '@fontsource-variable/instrument-sans';
import '@fontsource/instrument-serif';

export const metadata: Metadata = {
  title: 'Josu Garralda',
  description: 'Josu Garralda | Computer Engineer.',
  icons: {
    icon: '/favicon/favicon-96x96.png'
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1
};
 
export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();
 
  return (
    <html lang={locale}>
        <PHProvider>
            <NextIntlClientProvider messages={messages}>
                <body>
                    <div id="app">
                        <PostHogPageView />
                        {children}
                        <Analytics />
                    </div>
                </body>
            </NextIntlClientProvider>
        </PHProvider>
    </html>
  );
}