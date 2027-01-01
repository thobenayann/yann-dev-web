/**
 * Pass-through root layout, required by the root not-found.tsx.
 * <html> and <body> are rendered by DocumentShell, in [locale]/layout.tsx
 * and not-found.tsx, where the locale is known without reading the request.
 */
export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return children;
}
