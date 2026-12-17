// Prices shown on service hubs, sub-city pages and in Service schema (2026-12-15).
// APPROVED (owner): bathroom remodel $6,500–$18,000; shower packages / shower replacement $5,000–$12,500+;
// tub-to-shower conversions use the Terms page tiers exactly; walk-in tubs $5,500–$11,000.
// AVERAGES: services with no approved range show published cost-guide averages, labeled as such (owner request
// 2026-12-15). They are not All-Star quotes. Sources are listed in SOURCES and in the PR description.
// "+" means the top of the range is open-ended: schema then carries minPrice only.
export const TERMS_TIERS = [
  { name: 'Premier Conversion', min: 5000, max: 7499 },
  { name: 'Signature Walk-In', min: 7500, max: 9999 },
  { name: 'Designer / ADA Safety', min: 10000, max: 12500, open: true },
];
const usd = (n) => '$' + n.toLocaleString('en-US');
export const range = (p) => p.unit ? usd(p.min) + '–' + usd(p.max) + ' ' + p.unit : usd(p.min) + '–' + usd(p.max) + (p.open ? '+' : '');
export const TIER_TEXT = TERMS_TIERS.map((t) => t.name + ' ' + range(t)).join(' · ');
export const SOURCES = {
  homeadvisorAccessible: { name: 'HomeAdvisor, "How Much Does Building an Accessible Bathroom Cost?"', url: 'https://www.homeadvisor.com/cost/additions-and-remodels/accessible-bathroom/' },
  homeguideGrabBar: { name: 'HomeGuide, "How Much Does Grab Bar Installation Cost?"', url: 'https://homeguide.com/costs/grab-bar-installation-cost' },
  homeguideReface: { name: 'HomeGuide, "How Much Does Cabinet Refacing Cost?"', url: 'https://homeguide.com/costs/cabinet-refacing-cost' },
  homeguideCabCounter: { name: 'HomeGuide, "Cost to Replace Kitchen Cabinets & Countertops"', url: 'https://homeguide.com/costs/cost-to-replace-kitchen-cabinets-and-countertops' },
  homeguideBacksplash: { name: 'HomeGuide, "Backsplash Installation Cost"', url: 'https://homeguide.com/costs/backsplash-installation-cost' },
  homeguideHandymanLR: { name: 'HomeGuide, "Handyman Services in Little Rock, AR"', url: 'https://homeguide.com/ar/little-rock/handyman/' },
};
// kind: 'approved' (our price) | 'avg' (published averages, not our quote)
export const PRICES = {
  'bathroom-remodeling': { kind: 'approved', name: 'Bathroom remodel', min: 6500, max: 18000 },
  'full-bathroom-remodel': { kind: 'approved', name: 'Bathroom remodel', min: 6500, max: 18000 },
  'shower-replacement': { kind: 'approved', name: 'Shower replacement (shower packages)', min: 5000, max: 12500, open: true },
  'all-star-shower-systems': { kind: 'approved', name: 'All-Star Shower Systems shower package', min: 5000, max: 12500, open: true },
  'walk-in-showers': { kind: 'approved', name: 'Walk-in shower (shower packages)', min: 5000, max: 12500, open: true },
  'tub-to-shower-conversions': { kind: 'approved', name: 'Tub-to-shower conversion', min: 5000, max: 12500, open: true, tiers: TERMS_TIERS },
  'walk-in-tubs': { kind: 'approved', name: 'Walk-in tub installation', min: 5500, max: 11000 },
  'aging-in-place-ada': { kind: 'avg', name: 'Accessible (ADA / aging-in-place) bathroom remodel', min: 5600, max: 12000, src: 'homeadvisorAccessible',
    note: 'HomeAdvisor reports a normal range of $5,600–$12,000 (average about $8,400) for an accessible bathroom remodel; HomeGuide puts a single grab bar at $100–$350 installed.' },
  'cabinet-refacing': { kind: 'avg', name: 'Cabinet refacing (average kitchen)', min: 5000, max: 13000, src: 'homeguideReface' },
  'cabinet-renovations': { kind: 'avg', name: 'Kitchen cabinet replacement (average kitchen)', min: 4500, max: 15000, src: 'homeguideCabCounter' },
  'countertop-replacement': { kind: 'avg', name: 'Kitchen countertop replacement (average kitchen)', min: 1500, max: 6000, src: 'homeguideCabCounter' },
  'backsplash-installation': { kind: 'avg', name: 'Kitchen backsplash installation', min: 500, max: 1700, src: 'homeguideBacksplash' },
  'handyman-services': { kind: 'avg', name: 'Handyman labor', min: 50, max: 80, unit: 'per hour', src: 'homeguideHandymanLR', note: 'HomeGuide puts Little Rock-area handyman rates at $50–$80 per hour, with most jobs costing $150–$600.' },
  repairs: { kind: 'avg', name: 'Handyman labor', min: 50, max: 80, unit: 'per hour', src: 'homeguideHandymanLR' },
  installation: { kind: 'avg', name: 'Handyman labor', min: 50, max: 80, unit: 'per hour', src: 'homeguideHandymanLR' },
  maintenance: { kind: 'avg', name: 'Handyman labor', min: 50, max: 80, unit: 'per hour', src: 'homeguideHandymanLR' },
};
export const priceFor = (key) => PRICES[key] || null;
// One-line price for spec cards on town pages.
export const priceLine = (p) => !p ? 'Free in-home quote' : p.kind === 'approved'
  ? (p.tiers ? TIER_TEXT : range(p)) + ' · free in-home quote'
  : 'Typical cost in Central Arkansas: ' + range(p) + ' (published cost-guide averages; your exact price comes from a free in-home quote)';
// Schema.org Offer for a Service node.
export function offerFor(p, areaServed) {
  if (!p) return null;
  const spec = p.unit
    ? { '@type': 'UnitPriceSpecification', priceCurrency: 'USD', minPrice: p.min, maxPrice: p.max, unitCode: 'HUR', unitText: 'hour' }
    : { '@type': 'PriceSpecification', priceCurrency: 'USD', minPrice: p.min, ...(p.open ? {} : { maxPrice: p.max }) };
  spec.description = p.kind === 'approved'
    ? (p.open ? range(p) + ' (top of range is open-ended)' : range(p)) + '; final price confirmed in writing at a free in-home quote.'
    : 'Typical cost range from published cost-guide averages (' + SOURCES[p.src].name + '), not a quote; exact price comes from a free in-home quote.';
  const o = { '@type': 'Offer', name: p.name, priceCurrency: 'USD', priceSpecification: spec, ...(areaServed ? { areaServed } : {}) };
  if (p.tiers) o.priceSpecification = [spec, ...p.tiers.map((t) => ({ '@type': 'PriceSpecification', name: t.name, priceCurrency: 'USD', minPrice: t.min, ...(t.open ? {} : { maxPrice: t.max }), description: range(t) }))];
  return o;
}
