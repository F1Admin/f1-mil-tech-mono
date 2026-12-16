import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/app/data/siteUrl';
import {
  getCourses,
  getSupportingCourses,
} from '@/sanity/sanity-military-utils';

const STATIC_ROUTES = [
  '',
  '/about',
  '/cadre',
  '/contact',
  '/courses',
  '/partners',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [courses, supportingCourses] = await Promise.all([
    getCourses(),
    getSupportingCourses(),
  ]);

  return [
    ...STATIC_ROUTES,
    ...courses.map(({ slug }) => `/courses/${slug}`),
    ...supportingCourses.map(
      ({ slug }) => `/courses/supporting-courses/${slug}`
    ),
  ].map((route) => ({ url: `${SITE_URL}${route}` }));
}
