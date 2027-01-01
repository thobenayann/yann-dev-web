import '@/app/globals.css';
import { ThemeProvider } from '@/components/theme/theme-provider';
import { fontInter } from '@/config/font';
import { cn } from '@/lib/utils';

type DocumentShellProps = Readonly<{
    children: React.ReactNode;
    locale: string;
}>;

/**
 * <html> and <body> shared by the localized pages and the root 404.
 * The locale is a prop: reading it from the request here would make
 * every page dynamic.
 */
export function DocumentShell({ children, locale }: DocumentShellProps) {
    return (
        <html
            lang={locale}
            className={cn(fontInter.variable, 'h-full font-family-sans')}
            suppressHydrationWarning
        >
            <body className='antialiased h-full flex flex-col gap-6 bg-background text-foreground'>
                <ThemeProvider
                    attribute='class'
                    defaultTheme='system'
                    enableSystem
                    disableTransitionOnChange
                >
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
