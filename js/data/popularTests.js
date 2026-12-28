// The ten "Popular tests" tiles on the home page's first screen (owner notes 2026-12-28). Hand-picked
// for now: the same tests, in the same order, as the old "Most practiced" list. Edit freely: `slug`
// is a live test (js/data/certifications/_manifest.js), `name` is the short label on the tile.
// Once GA4 has a few weeks of quiz_start data, replace this with the ten most-started tests of the
// last 30 days and only then call the row "Most practiced".
export const POPULAR_TESTS = [
  { slug: 'comptia-security-plus', name: 'CompTIA Security+' },
  { slug: 'comptia-a-plus-core-1', name: 'CompTIA A+ Core 1' },
  { slug: 'cisco-ccna', name: 'Cisco CCNA' },
  { slug: 'aws-cloud-practitioner', name: 'AWS Cloud Practitioner' },
  { slug: 'aws-developer-associate', name: 'AWS Developer Associate' },
  { slug: 'isc2-cissp', name: 'CISSP' },
  { slug: 'cdl-class-a', name: 'CDL Class A' },
  { slug: 'cpr-aed', name: 'CPR and AED' },
  { slug: 'comptia-network-plus', name: 'CompTIA Network+' },
  { slug: 'personal-trainer-nasm', name: 'NASM CPT' },
];
