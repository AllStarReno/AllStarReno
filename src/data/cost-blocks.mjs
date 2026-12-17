// Answer-first cost blocks for service hubs, the new shower replacement hub and the expanded ADA hub (2026-12-15).
// Approved prices only for our own work; other services show labeled cost-guide averages (see pricing.mjs).
import { PRICES, SOURCES, TIER_TEXT, range } from './pricing.mjs';
const u = (href, t) => '<a class="underline underline-offset-2" href="' + href + '">' + t + '</a>';
const ext = (k) => '<a class="underline underline-offset-2" href="' + SOURCES[k].url + '" rel="noopener" target="_blank">' + SOURCES[k].name + '</a>';
const FIN = 'Financing is available through Acorn Finance, HFS Financial and RenoFi; rates, terms and approval are set by each lender.';
const tbl = (label, rows) => '<div class="sp-tbl" tabindex="0" role="region" aria-label="' + label + '"><table><thead><tr><th scope="col">Project</th><th scope="col">Typical price</th><th scope="col">What it covers</th></tr></thead><tbody>'
  + rows.map((r) => '<tr><th scope="row">' + r[0] + '</th><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>').join('') + '</tbody></table></div>';
const AVG = (p) => 'Typical cost in Central Arkansas: <strong>' + range(p) + '</strong> (published cost-guide averages; your exact price comes from a free in-home quote).';
const TIER_ROWS = [
  ['Premier Conversion', '$5,000–$7,499', 'Standard acrylic or composite wall surrounds, standard base, Moen chrome fixture package, typical 1–2 day installation'],
  ['Signature Walk-In', '$7,500–$9,999', 'Rigid Core Board (RCB) stone patterns, semi-frameless glass door, comfort corner bench, built-in recessed niche'],
  ['Designer / ADA Safety', '$10,000–$12,500+', 'Zero-threshold roll-in entry, commercial-grade grab bars, ADA fold-down teak seating, thermostatic valves'],
];
export const COST = {
  'bathroom-remodeling': { h: 'How much does a bathroom remodel cost in Conway and Central Arkansas?',
    html: '<p>A typical bathroom remodel with All-Star Renovations runs <strong>$6,500–$18,000</strong>. Shower replacements and shower packages run <strong>$5,000–$12,500+</strong>, walk-in tubs run <strong>$5,500–$11,000</strong>, and tub-to-shower conversions follow the tiers on our Terms page. Your exact price is confirmed in writing at a free in-home quote anywhere within 50 miles of Conway.</p>'
      + tbl('Bathroom remodeling prices in Central Arkansas', [
        [u('/bathroom-remodeling/full-bathroom-remodel', 'Bathroom remodel'), '$6,500–$18,000', 'The wet area plus the flooring, vanity, fixtures and lighting in your scope'],
        [u('/bathroom-remodeling/shower-replacement', 'Shower replacement'), '$5,000–$12,500+', 'New base, grout-free walls, door and fixtures in the space you already have'],
        [u('/bathroom-remodeling/tub-to-shower-conversions', 'Tub-to-shower conversion'), '$5,000–$12,500+', TIER_TEXT],
        [u('/bathroom-remodeling/walk-in-tubs', 'Walk-in tub'), '$5,500–$11,000', 'A walk-in tub with a sealed door and seat, plus the surround and plumbing work it needs'],
      ]) + '<p>' + FIN + ' See ' + u('/services-pricing', 'pricing &amp; shower packages') + '.</p>' },
  'bathroom-remodeling/all-star-shower-systems': { h: 'How much does an All-Star Shower System cost in Conway and Central Arkansas?',
    html: '<p>All-Star Shower Systems packages run <strong>$5,000–$12,500+</strong> installed, in three tiers. Most installs take 1-2 days once materials arrive (timing varies), and the final price is confirmed in writing at your free in-home quote.</p>' + tbl('All-Star Shower Systems package prices', TIER_ROWS) + '<p>' + FIN + '</p>' },
  'bathroom-remodeling/walk-in-showers': { h: 'How much does a walk-in shower cost in Conway and Central Arkansas?',
    html: '<p>Walk-in showers from All-Star Renovations run <strong>$5,000–$12,500+</strong> through our shower packages. The Signature Walk-In tier adds a semi-frameless glass door, a comfort corner bench and a recessed niche; a zero-threshold roll-in entry with fold-down teak seating is part of the Designer / ADA Safety tier. Your price is confirmed in writing at a free in-home quote.</p>' + tbl('Walk-in shower package prices', TIER_ROWS) + '<p>Replacing a worn shower without changing the entry? See ' + u('/bathroom-remodeling/shower-replacement', 'shower replacement') + '. ' + FIN + '</p>' },
  'bathroom-remodeling/tub-to-shower-conversions': { h: 'How much does a tub-to-shower conversion cost in Conway and Central Arkansas?',
    html: '<p>Tub-to-shower conversions with All-Star Renovations follow the three tiers published on our ' + u('/terms-and-conditions', 'Terms page') + ', from <strong>$5,000–$7,499</strong> for a Premier Conversion to <strong>$10,000–$12,500+</strong> for Designer / ADA Safety. Most conversions take 1-2 days once materials arrive (timing varies), and the final price is confirmed in writing at a free in-home quote.</p>' + tbl('Tub-to-shower conversion prices', TIER_ROWS) + '<p>' + FIN + '</p>' },
  'bathroom-remodeling/walk-in-tubs': { h: 'Walk-in tub prices in Conway and Central Arkansas',
    html: '<p>A walk-in tub installed by All-Star Renovations typically runs <strong>$5,500–$11,000</strong>. The price moves with the tub model, your plumbing, how much of the surround needs rebuilding and whether the water heater can fill the tub; we check the heater at the free in-home quote. Most walk-in tubs install in 1-2 days (timing varies). ' + FIN + '</p><p>Local pages: ' + u('/bathroom-remodeling/walk-in-tubs/conway', 'walk-in tubs in Conway') + ' · ' + u('/bathroom-remodeling/walk-in-tubs/cabot', 'walk-in tubs in Cabot') + '.</p>' },
  'bathroom-remodeling/shower-replacement': { h: 'How much does shower replacement cost in Conway and Central Arkansas?',
    html: '<p>Shower replacement with All-Star Renovations runs <strong>$5,000–$12,500+</strong> through the same three shower packages. Most replacements take 1-2 days once materials arrive (timing varies), and your price is confirmed in writing at a free in-home quote.</p>' + tbl('Shower replacement package prices', TIER_ROWS) + '<p>' + FIN + '</p>' },
  'bathroom-remodeling/full-bathroom-remodel': null,
  'bathroom-remodeling/aging-in-place-ada': { h: 'What does an accessible bathroom cost in Central Arkansas?',
    html: '<p>' + AVG(PRICES['aging-in-place-ada']) + ' ' + PRICES['aging-in-place-ada'].note + ' Sources: ' + ext('homeadvisorAccessible') + '; ' + ext('homeguideGrabBar') + '. These are national cost-guide figures, not an All-Star price list. We price accessibility work after an in-home safety walkthrough, because it depends on the entry, the seating, where blocking can go and whether a doorway needs widening.</p>' },
  'kitchen-remodeling': { h: 'What does kitchen remodeling cost in Central Arkansas?',
    html: '<p>We price kitchen work by scope at a free in-home quote. For planning, these are published cost-guide averages for an average-size kitchen, not All-Star quotes:</p><ul style="margin:.5rem 0 0;padding-left:1.25rem;line-height:1.7">'
      + [['cabinet-refacing', 'Cabinet refacing', 'homeguideReface'], ['cabinet-renovations', 'Cabinet replacement', 'homeguideCabCounter'], ['countertop-replacement', 'Countertop replacement', 'homeguideCabCounter'], ['backsplash-installation', 'Backsplash installation', 'homeguideBacksplash']]
        .map(([k, n, s]) => '<li>' + u('/kitchen-remodeling/' + k, n) + ': typical cost in Central Arkansas <strong>' + range(PRICES[k]) + '</strong> (' + ext(s) + ')</li>').join('')
      + '</ul><p>Your exact price comes from a free in-home quote. ' + FIN + '</p>' },
  ...Object.fromEntries([['cabinet-refacing', 'cabinet refacing', 'homeguideReface'], ['cabinet-renovations', 'cabinet renovations', 'homeguideCabCounter'], ['countertop-replacement', 'countertop replacement', 'homeguideCabCounter'], ['backsplash-installation', 'a backsplash', 'homeguideBacksplash']]
    .map(([k, n, s]) => ['kitchen-remodeling/' + k, { h: (/s$/.test(n) ? 'What do ' : 'What does ') + n + ' cost in Central Arkansas?', html: '<p>' + AVG(PRICES[k]) + ' Source: ' + ext(s) + ', for an average-size kitchen. This is a planning figure, not an All-Star quote; we price your kitchen by scope at the free in-home visit. ' + FIN + '</p>' }])),
  ...Object.fromEntries(['handyman-services', 'handyman-services/repairs', 'handyman-services/installation', 'handyman-services/maintenance']
    .map((k) => [k, { h: 'What does handyman work cost in Central Arkansas?', html: '<p>' + AVG(PRICES['handyman-services']) + ' ' + PRICES['handyman-services'].note + ' Source: ' + ext('homeguideHandymanLR') + '. This is a planning figure, not an All-Star rate; we quote your list after a free visit and group small jobs when we can.</p>' }])),
};

// ADA / aging-in-place hub expansion (no price beyond the labeled averages above).
export const ADA_SECTIONS = [
  { id: 'ada-vs-aip', h: 'ADA vs. aging-in-place: what is the difference?',
    html: '<p><strong>ADA</strong> refers to the 2010 ADA Standards for Accessible Design, the federal rules for public accommodations and commercial facilities. They set exact dimensions, such as grab bars mounted 33–36 inches above the floor, toilet seats 17–19 inches high, a 60-inch turning circle and doorways with at least 32 inches of clear width. A private home is generally not required to meet them.</p>'
      + '<p><strong>Aging-in-place</strong> means planning your own bathroom so you can keep using it safely as needs change. We borrow ADA dimensions where the room allows, then fit the plan to the person: which side they transfer from, whether they use a walker, wheelchair or shower chair, and who helps them. Source: <a class="underline underline-offset-2" href="https://www.ada.gov/law-and-regs/design-standards/2010-stds/" rel="noopener" target="_blank">ADA.gov, 2010 ADA Standards for Accessible Design</a>.</p>' },
  { id: 'ada-features', h: 'Accessibility upgrades we install',
    html: '<ul style="margin:0;padding-left:1.25rem;line-height:1.75">'
      + '<li><strong>Grab bars</strong> anchored into studs or added blocking, never drywall alone. The grab bars we install are rated to 500 lbs.</li>'
      + '<li><strong>Curbless or roll-in showers</strong> with a zero-threshold entry, a sloped floor to the drain and room for a shower chair or wheelchair.</li>'
      + '<li><strong>Comfort-height toilets</strong> with a seat in the 17–19 inch range, easier to sit on and stand up from than a standard bowl.</li>'
      + '<li><strong>Wider doorways</strong>, planned toward the 32-inch clear width ADA uses; we check the wall framing first, since widening can mean a new header.</li>'
      + '<li><strong>Non-slip flooring</strong>: slip-resistant tile or vinyl in place of slick glazed tile, reviewed at the walkthrough.</li>'
      + '<li><strong>Handheld showers</strong> on a slide bar, so a seated bather or a caregiver can reach the spray.</li>'
      + '<li><strong>Shower seats</strong>: built-in benches or fold-down teak seats rated to 400 lbs.</li>'
      + '</ul><p style="margin-top:.75rem">Fixtures can come from brands such as Kohler, Moen and Delta. Related pages: ' + u('/bathroom-remodeling/walk-in-showers', 'walk-in showers') + ' · ' + u('/bathroom-remodeling/walk-in-tubs', 'walk-in tubs') + ' · ' + u('/bathroom-remodeling/tub-to-shower-conversions', 'tub-to-shower conversions') + '.</p>' },
];
export const ADA_FAQ = [
  { q: 'What is the difference between an ADA bathroom and an aging-in-place bathroom?', a: 'ADA refers to the 2010 ADA Standards for Accessible Design, which set exact dimensions for public and commercial buildings. A private home generally does not have to meet them. An aging-in-place bathroom borrows those dimensions where the room allows and is planned around the people who use it.' },
  { q: 'What height is a comfort-height toilet?', a: 'A comfort-height toilet has a seat about 17–19 inches from the floor, the same range the ADA Standards use, which makes sitting and standing easier than with a standard bowl.' },
  { q: 'How wide should a bathroom doorway be for a wheelchair?', a: 'The ADA Standards call for at least 32 inches of clear width. We check the wall framing at the in-home walkthrough, because widening a doorway can require a new header.' },
  { q: 'Do you install handheld showers and shower seats?', a: 'Yes. We install handheld showers on slide bars and built-in benches or fold-down teak seats rated to 400 lbs, with grab bars anchored into studs or blocking and rated to 500 lbs.' },
  { q: 'How much does an accessible bathroom cost in Central Arkansas?', a: 'Published cost guides put an accessible bathroom remodel at about $5,600–$12,000 (HomeAdvisor normal range; average about $8,400), and a single grab bar at $100–$350 installed (HomeGuide). Those are planning averages, not an All-Star quote; your exact price comes from a free in-home quote.' },
];
