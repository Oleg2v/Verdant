/**
 * Home FAQ items: the single source for the visible list (Faq.astro) and FAQPage JSON-LD (index.astro).
 *  - order: home.json faq.ids, then faq.hvacIds when hvacEnabled()
 *  - questionHvac / answerHvac when hvacEnabled() and present
 *  - production: drop items with a missing fact (preview keeps them: chips show)
 *  - JSON-LD: visible items whose facts are all known, Markdown links stripped to their label
 */
import home from '../../content/site/home.json';
import { getFaqs, type Faq } from '../../lib/content';
import { allowed, factsKnown, plainText } from '../../lib/copy';
import { hvacEnabled } from '../../lib/facts';
import type { QA } from '../../lib/schema';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  facts: string[];
}

type FaqData = Faq['data'] & { questionHvac?: string; answerHvac?: string; facts?: string[] };

export async function faqItems(): Promise<FaqItem[]> {
  const all = await getFaqs();
  const hvac = hvacEnabled();
  const ids = [...home.faq.ids, ...(hvac ? home.faq.hvacIds : [])];
  return ids
    .map((id) => all.find((f) => f.id === id))
    .filter((f): f is Faq => Boolean(f))
    .map((f) => {
      const d = f.data as FaqData;
      return {
        id: f.id,
        question: (hvac && d.questionHvac) || d.question,
        answer: (hvac && d.answerHvac) || d.answer,
        facts: d.facts ?? [],
      };
    })
    .filter((q) => allowed({ requires: { facts: q.facts } }));
}

/** Q&A for FAQPage JSON-LD: only items whose every fact is known, as plain text. */
export async function faqJsonLd(): Promise<QA[]> {
  const out: QA[] = [];
  for (const q of await faqItems()) {
    if (!factsKnown(q.facts)) continue;
    const answer = plainText(q.answer);
    const question = plainText(q.question);
    if (answer && question) out.push({ question, answer });
  }
  return out;
}
