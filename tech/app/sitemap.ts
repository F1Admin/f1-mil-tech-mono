import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/app/data/siteUrl';
import { getProducts } from '@/sanity/sanity-tech-utils';

const STATIC_ROUTES = ['', '/about', '/contact', '/partners'];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();

  return [
    ...STATIC_ROUTES,
    ...products.map(({ slug }) => `/products/${slug}`),
  ].map((route) => ({ url: `${SITE_URL}${route}` }));
}
