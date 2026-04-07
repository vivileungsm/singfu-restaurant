const BASE = 'https://images.unsplash.com/photo-';

export const IMAGES = {
  // Ambiance & restaurant
  restaurantInterior: `${BASE}1517248135467-4c7edcad34c4`,   // Dark modern dining room
  waterfrontTerrace:  `${BASE}1559339352-11d035aa65de`,      // Terrace over lake at dusk
  diningTable:        `${BASE}1414235077428-338989a2e8c0`,   // Plated dish, wine glasses

  // Geneva & Switzerland
  swissAlps:          `${BASE}1506905925346-21bda4d32df4`,   // Alps above clouds at sunset
  genevaWaterfront:   `${BASE}1491557345352-5929e343eb89`,   // European lakeside town

  // Chef & kitchen
  chefPlating:        `${BASE}1577219491135-ce391730fb2c`,   // Chef under copper lamps

  // Dishes
  darkPlate:          `${BASE}1482049016688-2d3e1b311543`,   // Elegant dark-plate dish
  asianPlatter:       `${BASE}1611143669185-af224c5e3252`,   // Sushi/Asian platter on slate
  dimSum:             `${BASE}1563245372-f21724e3856d`,       // Dim sum bamboo steamers
  rendang:            `${BASE}1596797038530-2c107229654b`,   // Rendang/curry in pan
  tomatoSoup:         `${BASE}1547592166-23ac45744acd`,      // Orange-hued soup (laksa stand-in)
} as const;

/** Unsplash URL with size, crop and quality params */
export function img(
  id: string,
  opts: { w?: number; h?: number; q?: number; fit?: string } = {}
) {
  const { w = 1600, h, q = 85, fit = 'crop' } = opts;
  const params = new URLSearchParams({ w: String(w), q: String(q), fit, auto: 'format' });
  if (h) params.set('h', String(h));
  return `${id}?${params}`;
}
