// Speculation Rules (doc 07 §4.2). Imported by astro.config.mjs (CSP hash) AND Head.astro
// (the inline <script type="speculationrules">), so the hash can never drift from the content.
import { createHash } from 'node:crypto';

export const SPECULATION_RULES = JSON.stringify({
  prerender: [
    {
      where: {
        and: [
          { href_matches: '/*' },
          { not: { href_matches: '/admin/*' } },
          { not: { href_matches: '/api/*' } },
          { not: { href_matches: '/thanks/*' } },
          { not: { selector_matches: '[data-no-prerender]' } },
          // Booking links open the in-page sheet when JS runs; prerendering /book/ on hover is wasted work.
          { not: { selector_matches: '[data-book]' } },
        ],
      },
      eagerness: 'moderate',
    },
  ],
});

export const SPECULATION_RULES_HASH = 'sha256-' + createHash('sha256').update(SPECULATION_RULES).digest('base64');
