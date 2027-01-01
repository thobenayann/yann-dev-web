import { routes as routesConfig } from '@/config/routes';
import { SITE_URL } from '@/config/site';
import { routing } from '@/i18n/routing';
import { getPosts } from '@/lib/blog';
import { getProjects } from '@/lib/mdx';
import { MetadataRoute } from 'next';

/**
 * Generates the sitemap for the website following Next.js 15 standards
 * @returns A sitemap configuration object that Next.js will automatically transform to XML
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    // Blog posts per locale
    const postsPerLocale = await Promise.all(
        routing.locales.map(async (locale) => {
            const posts = await getPosts(locale);
            return posts.map((post) => ({
                url: `${SITE_URL}/${locale}/blog/${post.slug}`,
                lastModified: post.metadata.publishedAt,
                changeFrequency: 'monthly' as const,
                priority: 0.7,
            }));
        })
    );
    const blogs = postsPerLocale.flat();

    // Work projects per locale
    const worksPerLocale = await Promise.all(
        routing.locales.map(async (locale) => {
            const projects = await getProjects(locale);
            return projects.map((post) => ({
                url: `${SITE_URL}/${locale}/work/${post.slug}`,
                lastModified: post.metadata.publishedAt,
                changeFrequency: 'monthly' as const,
                priority: 0.7,
            }));
        })
    );
    const works = worksPerLocale.flat();

    // Active routes replicated per locale
    const now = new Date().toISOString().split('T')[0];
    const activeRoutes = routing.locales.flatMap((locale) =>
        Object.entries(routesConfig)
            .filter(([, route]) => route.isEnabled)
            .map(([path]) => ({
                url: `${SITE_URL}/${locale}${path === '/' ? '' : path}`,
                lastModified: now,
                changeFrequency: 'daily' as const,
                priority: path === '/' ? 1.0 : 0.9,
            }))
    );

    // Legal pages are noindex, so they are left out on purpose
    return [...activeRoutes, ...blogs, ...works];
}
