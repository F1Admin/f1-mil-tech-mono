import { SITE_URL } from '@/app/data/siteUrl';
import { getProducts } from '@/sanity/sanity-tech-utils';

// Built once and refreshed by the Sanity webhook, like the pages.
export const dynamic = 'force-static';

export async function GET() {
  const products = await getProducts();

  const productLinks = products.map(
    ({ productTitle, slug }) =>
      `- [${productTitle}](${SITE_URL}/products/${slug})`
  );

  const body = `# Flight-1 Tech

Flight-1 Tech makes parachute training and canopy flight technology for military and civilian jumpers. Its products include a VR parachute simulator (S1M), a laser-based landing aid that sounds tones to time the flare (PLA), and an air-to-air communications system (A2A).

## Products

${productLinks.join('\n')}

## About

- [About](${SITE_URL}/about): the Flight-1 Tech story
- [Partners](${SITE_URL}/partners)
- [Contact](${SITE_URL}/contact): sales and product inquiries

## Other Flight-1 sites

- [Flight-1 Sport](https://flight-1.com): canopy courses for sport skydivers
- [Flight-1 Military](https://military.flight-1.com): canopy control training for military teams
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
