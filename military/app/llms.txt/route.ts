import { SITE_URL } from '@/app/data/siteUrl';
import {
  getCourses,
  getSupportingCourses,
} from '@/sanity/sanity-military-utils';

// Built once and refreshed by the Sanity webhook, like the pages.
export const dynamic = 'force-static';

export async function GET() {
  const [courses, supportingCourses] = await Promise.all([
    getCourses(),
    getSupportingCourses(),
  ]);

  const courseLinks = courses.map(
    ({ courseNumber, courseTitle, slug }) =>
      `- [${courseNumber}M ${courseTitle}](${SITE_URL}/courses/${slug})`
  );
  const supportingCourseLinks = supportingCourses.map(
    ({ courseTitle, slug }) =>
      `- [${courseTitle}](${SITE_URL}/courses/supporting-courses/${slug})`
  );

  const body = `# Flight-1 Military

Flight-1 Military provides canopy control training for military canopy pilots and teams. Courses run from a foundational canopy course through accuracy, stack (formation) flying, lead jumper, and small, alpine and urban landing environments. Flight-1 is headquartered in DeLand, Florida, and can conduct courses anywhere in the world.

## Courses

- [All Courses](${SITE_URL}/courses): the Flight-1 Training System by series
${courseLinks.join('\n')}

## Supporting courses

${supportingCourseLinks.join('\n')}

## About

- [About](${SITE_URL}/about): history, facilities, and instructor selection and training
- [Cadre](${SITE_URL}/cadre): the Flight-1 Military instructor team
- [Partners](${SITE_URL}/partners)
- [Contact](${SITE_URL}/contact): inquiries and bookings

## Other Flight-1 sites

- [Flight-1 Sport](https://flight-1.com): canopy courses for sport skydivers
- [Flight-1 Tech](https://tech.flight-1.com): parachute training and canopy flight technology
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
