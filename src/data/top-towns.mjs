// Top-8 towns (2026-12-15): extra verified local facts for the bathroom town pages, the new shower replacement
// town pages and the Conway/Cabot walk-in tub pages. Verified facts only; sources in the PR description:
// - Conway water: City of Conway 2025 Annual Drinking Water Quality Report (Arkansas Dept. of Health, system 189).
// - Cabot water: Cabot Water Works 2025 Annual Drinking Water Quality Report (cabotwaterworks.com).
// - Hawks Senior Wellness & Activity Center: Faulkner County Council on Aging (fcseniors.com).
// - Veterans Park Community Center: Cabot Parks & Recreation (cabotparks.com).
// - Central Arkansas Water hardness, history, ACS housing figures, permits: existing hyperlocal.mjs sources.
export const TOP8 = ['conway', 'cabot', 'maumelle', 'sherwood', 'north-little-rock', 'little-rock', 'greenbrier', 'vilonia'];
export const isTop8 = (slug) => TOP8.includes(slug);

// Extra facts per town, used to build unique local paragraphs on top-8 bathroom pages.
export const FACTS = {
  conway: [
    'The City of Conway’s 2025 drinking water report lists Brewer Lake as the main source and notes that the system also bought water from Community Water System, which draws from Greers Ferry Lake.',
    'The Faulkner County Council on Aging runs the Hawks Senior Wellness & Activity Center at 705 East Siebenmorgen in Conway, open weekdays with lunch served at 11:30 a.m.',
  ],
  cabot: [
    'Cabot Water Works’ 2025 drinking water report lists six wells that pump from the alluvial aquifer to a treatment plant in Cabot, plus water purchased from Central Arkansas Water, whose supply comes from Lake Winona and Lake Maumelle.',
    'The Veterans Park Community Center at 508 N Lincoln, across from Cabot High School, opened in 2006 and has a therapy pool and SilverSneakers, Silver & Fit and Renew Active programs.',
  ],
  maumelle: [
    'Maumelle was laid out as a planned community: developer Jess P. Odom bought about 5,000 acres in 1967, the first residents arrived in 1974 and the city incorporated in 1985.',
    'Central Arkansas Water serves Maumelle and reports its water at 17–29 mg/L hardness, which it calls soft, so scale buildup on shower glass and fixtures is less of a factor here than in hard-water areas.',
  ],
  sherwood: [
    'Sherwood annexed the Gravel Ridge community in 2008, so a Sherwood address can mean an older Gravel Ridge house as well as a subdivision near North Hills or Kiehl Avenue.',
    'On March 31, 2023, a tornado that touched down in Little Rock tracked through Sherwood and damaged homes.',
  ],
  'north-little-rock': [
    'North Little Rock was founded as Argenta in 1871 and reincorporated under its current name in 1901; the Argenta Historic District downtown still has some of the city’s oldest houses.',
    'About 57% of North Little Rock homes were built before 1980 and the median home dates to 1975, so in older neighborhoods such as Park Hill, Lakewood and Indian Hills we check supply lines and subfloors before new walls go in.',
  ],
  'little-rock': [
    'Little Rock’s housing ranges from the Victorian houses of the Quapaw Quarter and the 1920s–1940s streets of the Heights and Hillcrest to newer homes in Chenal Valley and West Little Rock.',
    'About 53% of Little Rock homes predate 1980 and the median home was built in 1978; federal lead-safe work rules apply to renovations in homes built before 1978.',
  ],
  greenbrier: [
    'Greenbrier grew from 4,706 residents in 2010 to 5,707 in 2020, and about 65% of its homes were built in 2000 or later, the newest housing stock of the towns we serve most.',
    'Greenbrier Waterworks buys treated water from Community Water System, which draws from Greers Ferry Lake.',
  ],
  vilonia: [
    'An EF4 tornado struck Vilonia on April 27, 2014, three years after the April 2011 storms, and many homes and businesses were rebuilt afterward, so the town mixes newer rebuilt houses with older homes on rural acreage.',
    'Vilonia Waterworks buys its water from regional suppliers, including Community Water System on Greers Ferry Lake.',
  ],
};

// Shower replacement: one authored sentence per top-8 town (verified facts only).
export const SR_OWN = {
  conway: 'With a median build year of 1998, many Conway showers are original fiberglass or tile stalls from the 1990s and 2000s subdivisions on the west and south sides, the kind of worn shower a 1-2 day replacement is built for.',
  cabot: 'About half of Cabot’s homes were built in 2000 or later (median 2000), so many showers in the subdivisions along Highway 89 and Highway 5 are now more than 20 years old.',
  maumelle: 'Maumelle’s first homes went up in the 1970s and about half its housing dates from 2000 or later, so showers here range from 1970s and 1980s originals to stalls installed in the 2000s.',
  sherwood: 'Sherwood’s median home was built in 1986 and about 38% of homes predate 1980, so many showers in Sherwood Forest and North Hills are original to the house.',
  'north-little-rock': 'In a city where the median home dates to 1975, a North Little Rock shower replacement often starts with checking the drain and supply lines behind decades-old tile in Park Hill or Lakewood.',
  'little-rock': 'In the Heights and Hillcrest, where many houses date from the 1920s–1940s, a Little Rock shower replacement often fits a new base and grout-free walls into an older, smaller alcove.',
  greenbrier: 'Most Greenbrier showers are in homes built since 2000 (median 2003), so a replacement here is usually about swapping a worn stall from the 2000s rather than fixing old plumbing.',
  vilonia: 'Vilonia mixes homes rebuilt after the 2014 tornado with older houses on rural acreage toward Mount Vernon, so a shower replacement here can mean either upgrading a newer stall or replacing an original one.',
};
export function srLocal(city, A) {
  if (!isTop8(city.slug) || !A) return null;
  const n = city.name;
  return { h: 'Shower Replacement in ' + n + ': What to Know', i: 5,
    paras: [SR_OWN[city.slug], n + ' housing: median build year ' + A.medYear + '; about ' + A.pre1980 + '% before 1980 and ' + A.since2000 + '% since 2000 (U.S. Census Bureau ACS 2020–2024).'],
    faq: { q: 'How long does a shower replacement take in ' + n + '?', a: 'Most of our shower replacements in ' + n + ' take 1-2 days once materials arrive; timing varies by project and is confirmed in your written quote. With a median build year of ' + A.medYear + ' in ' + n + ', we check the drain, subfloor and supply lines at the free in-home quote so any surprise is priced before work starts.' } };
}

// Walk-in tub enrichment (Conway, Cabot): extra paragraphs and FAQ.
export const WIT_EXTRA = {
  conway: { paras: [
      'For Conway homeowners planning to stay put, a walk-in tub is often part of a bigger plan: about 11% of residents are 65 or older (ACS 2020–2024), and the Faulkner County Council on Aging’s Hawks Senior Wellness & Activity Center on East Siebenmorgen serves older adults across the county.',
      'Conway water comes mainly from Brewer Lake, with some water bought from Community Water System on Greers Ferry Lake (City of Conway 2025 water report). A walk-in tub holds far more water than a shower uses, so we size the fill around your existing water heater.',
    ],
    faq: { q: 'How much does a walk-in tub cost in Conway, AR?', a: 'Walk-in tub installations by All-Star Renovations in Conway typically run $5,500–$11,000, depending on the tub, your plumbing and how much of the surround needs rebuilding. We check your water heater at the free in-home quote from our office at 11 Arnett Ln. Call (501) 504-3398.' } },
  cabot: { paras: [
      'About 14% of Cabot residents are 65 or older (ACS 2020–2024). The city’s Veterans Park Community Center on N Lincoln has a therapy pool and SilverSneakers, Silver & Fit and Renew Active programs, and a walk-in tub brings that kind of warm-water soak home.',
      'Cabot Water Works pumps from six alluvial-aquifer wells and also buys water from Central Arkansas Water (2025 water report). We check your water heater at the visit, since a walk-in tub needs enough hot water to fill it comfortably.',
    ],
    faq: { q: 'How much does a walk-in tub cost in Cabot, AR?', a: 'Walk-in tub installations by All-Star Renovations in Cabot typically run $5,500–$11,000, depending on the tub, your plumbing and the surround. Cabot is about 29 miles from our Conway office; we measure the space, doorway and water heater at the free in-home quote. Call (501) 504-3398.' } },
};
