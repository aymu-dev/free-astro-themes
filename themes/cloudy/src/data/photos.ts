/**
 * Photos used on the template pages: free Unsplash photos, hotlinked from
 * images.unsplash.com (never shipped as files). Each id is credited in
 * PHOTO-CREDITS.md. The people shown are not the people named on the pages.
 *
 * To use your own photos, replace a `url(...)` call on a content page with any
 * image URL or a file in public/ (e.g. '/images/team/ana.jpg'), or change the
 * id below. Sections fall back to a neutral photo slot when a photo is omitted.
 */
export interface Photo {
  /** Unsplash image id (the part after images.unsplash.com/). */
  id: string;
  alt: string;
  /** Optional focal point (0–1) the crop keeps in view. */
  focus?: { x: number; y: number };
}

export const photos = {
  // Portraits (avatars, testimonials, mockups)
  suit: { id: 'photo-1600878459138-e1123b37cb30', alt: 'Smiling man in a black suit jacket' },
  glasses: { id: 'photo-1701980889802-55ff39e2e973', alt: 'Smiling man with glasses in a checked shirt' },
  curly: { id: 'photo-1762753674498-73ec49feafc4', alt: 'Young man with curly hair' },
  beardBlue: { id: 'photo-1758523671918-cfe797ba54cb', alt: 'Smiling man with short brown hair and a beard' },
  blueShirt: { id: 'photo-1746813627978-02ecacd2e572', alt: 'Smiling man in a blue shirt' },
  bald: { id: 'photo-1579983926774-399a9cb765c3', alt: 'Smiling bald man with a beard' },
  navy: { id: 'photo-1757744705465-ea08b0ddc38a', alt: 'Smiling young man in a navy sweater' },
  tee: { id: 'photo-1771584969936-571ef1c3f130', alt: 'Smiling young man in a T-shirt' },
  plaid: { id: 'photo-1758600432277-5c76801e584a', alt: 'Smiling older man in a plaid shirt' },
  beardGlasses: { id: 'photo-1676989880361-091e12efc056', alt: 'Man with a beard and glasses in a dark jacket' },
  crewNeck: { id: 'photo-1590086782792-42dd2350140d', alt: 'Man in a blue crew-neck shirt' },
  lightJacket: { id: 'photo-1655801856582-6e0d4fcb5990', alt: 'Man with a beard in a light jacket' },
  henley: { id: 'photo-1500648767791-00dcc994a43e', alt: 'Man with a beard in a henley top' },
  greyShirt: { id: 'photo-1506794778202-cad84cf45f1d', alt: 'Man with a beard in a grey shirt' },
  curlyGlasses: { id: 'photo-1568602471122-7832951cc4c5', alt: 'Smiling man with curly hair and glasses' },
  darkBg: { id: 'photo-1764546373114-2d7a87221733', alt: 'Smiling man with his arms crossed' },

  // Work scenes (blog covers, feature photo, mockups)
  deskMonitor: { id: 'photo-1551434678-e076c223a692', alt: 'Man in a grey sweater working at a desk with a large monitor' },
  tableLaptop: { id: 'photo-1695891583421-3cbbf1c2e3bd', alt: 'Two men at a table with a laptop' },
  lookLaptop: { id: 'photo-1704652070521-25391cdbbe79', alt: 'Two men at a table looking at a laptop' },
  collab: { id: 'photo-1758519288726-10e09a4af697', alt: 'Two men working together on a laptop' },
  charts: { id: 'photo-1758519289013-9442fb2aeac6', alt: 'Two men discussing charts on a laptop' },
  sideBySide: { id: 'photo-1791317771424-82cf79f51fb3', alt: 'Two men working side by side in an office' },
  lounge: { id: 'photo-1661983228566-db6f487206d1', alt: 'Bearded man in a lounge chair with a laptop' },
  coffee: { id: 'photo-1758519288372-045de3f65147', alt: 'Two men going over documents with coffee' },
  loft: { id: 'photo-1559523182-a284c3fb7cff', alt: 'Three men working on laptops on sofas in a bright loft office' },

} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** Hotlinked Unsplash URL for a photo, cropped to the given size (2x for sharp screens). */
export function url(key: PhotoKey, w: number, h?: number): string {
  const p: Photo = photos[key];
  const size = h ? `&w=${w * 2}&h=${h * 2}` : `&w=${w * 2}`;
  const focus = p.focus ? `&crop=focalpoint&fp-x=${p.focus.x}&fp-y=${p.focus.y}` : '';
  return `https://images.unsplash.com/${p.id}?auto=format&fit=crop${focus}${size}&q=75`;
}

/** Alt text of a photo. */
export const alt = (key: PhotoKey) => photos[key].alt;
