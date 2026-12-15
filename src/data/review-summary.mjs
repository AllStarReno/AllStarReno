// Public review profiles (rewritten 2026-12-15). Lead with Google; per-platform counts only where verified.
// REVIEW_TOTAL = the Google review count and drives the business aggregateRating (Google only, owner-approved 2026-12-15).
// Never sum platforms into one total, never use "20+"-style totals, and never output individual Review schema.
import { BUSINESS } from './business.mjs';
export const GOOGLE_COUNT = 10;
export const GOOGLE_RATING = '5.0';
export const REVIEW_TOTAL = GOOGLE_COUNT;
export const REVIEW_CHECKED = 'December 2026';
export const GOOGLE_REVIEW_LINK = 'https://g.page/r/CaWnV-VVVJEQEBM/review';
// count/rating null = not verified this check: show the link only.
export const REVIEW_PLATFORMS = [
  { name: 'Google', count: GOOGLE_COUNT, rating: GOOGLE_RATING, url: BUSINESS.gbp },
  { name: 'TrustIndex', count: 19, rating: '5.0', url: 'https://www.trustindex.io/reviews/allstarreno.com', note: 'TrustIndex’s own total; it can include reviews collected from other sites' },
  { name: 'Bark', count: 5, rating: null, url: 'https://www.bark.com/en/us/company/all-star-renovations/QwA6A4/', note: 'some are shown on Bark as reviewed on Google Maps or Facebook' },
  { name: 'BuildZoom', count: 1, rating: '5.0', url: 'https://www.buildzoom.com/contractor/all-star-renovations-conway-ar' },
  { name: 'Allbiz', count: 1, rating: '5.0', url: 'https://www.allbiz.com/business/all-star-renovations_50-501-504-3398' },
  { name: 'Facebook', count: null, rating: null, url: 'https://www.facebook.com/allstarreno1/' },
  { name: 'BBB', count: null, rating: null, url: 'https://www.bbb.org/us/ar/conway/profile/bathroom-remodel/all-star-renovations-0935-90368635' },
];
export const REVIEW_FAQS = [
  { q: 'What is All-Star Renovations’ Google rating?', a: 'All-Star Renovations of Conway, AR is rated 5.0 on Google from 10 reviews (checked December 2026).' },
  { q: 'Where else can I read All-Star Renovations reviews?', a: 'On TrustIndex (5.0 from 19 reviews), Bark (5 reviews), BuildZoom (1 review, 5.0) and Allbiz (1 review, 5.0), plus our Facebook and BBB profiles. Each one is linked on allstarreno.com/reviews so you can read the reviews on the original site. Some sites show reviews collected from other platforms, so we do not add the counts together.' },
  { q: 'Are the reviews on this page real?', a: 'Yes. Every quote is copied word for word from a public review page and links to the original. We never edit the wording.' },
  { q: 'How do I leave a review for All-Star Renovations?', a: 'The quickest way is our Google review link: g.page/r/CaWnV-VVVJEQEBM/review. You can also review us on Facebook, BBB or Bark.' },
  { q: 'Is this the All-Star Renovations in Arizona?', a: 'No. These reviews are for All-Star Renovations of Conway, Arkansas, serving Central Arkansas. We are not affiliated with any other All-Star Renovations.' },
];
