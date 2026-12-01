import type { Metadata } from 'next';
import HeroBackdrop from '@/components/HeroBackdrop';

export const metadata: Metadata = {
  title: 'Support our work',
  description: 'Support ARTERRA.',
};

export default function DonatePage() {
  const rawUrl = process.env.NEXT_PUBLIC_DONATE_URL?.trim() || '';
  const url = /^https:\/\//i.test(rawUrl) ? rawUrl : '';
  const note = process.env.NEXT_PUBLIC_DONATE_NOTE?.trim() || '';
  const paragraphs = note ? note.split('|').map(p => p.trim()).filter(Boolean) : [];
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  const whatsapp = process.env.NEXT_PUBLIC_CONTACT_WHATSAPP?.replace(/\D/g, '');
  const configured = !!url || paragraphs.length > 0;

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-night text-bone">
        <HeroBackdrop take={0} />
        <div className="relative mx-auto max-w-4xl px-6 pb-20 pt-20 md:pb-28 md:pt-28">
          <p className="mb-6 font-mono text-xs uppercase tracking-wider text-gold">Donate</p>
          <h1 className="max-w-2xl text-5xl leading-[1.04] md:text-6xl">
            Support{' '}
            <em className="font-display italic text-gold">our work.</em>
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16">
        {paragraphs.map((p, i) => (
          <p key={i} className="mb-4 max-w-prose text-lg text-ink">{p}</p>
        ))}

        {!configured && (
          <p className="mb-4 max-w-prose text-lg text-ink">
            We are setting up ways to donate. In the meantime, get in touch and we will tell you how.
          </p>
        )}

        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-12 items-center rounded-lg bg-brand px-7 font-medium text-cream hover:bg-brand-deep"
          >
            Donate now
          </a>
        )}

        {(email || whatsapp) && (
          <div className="mt-10 border-t border-line pt-8">
            <p className="mb-3 text-sm text-ink-soft">
              {url ? 'Questions about donating?' : 'To donate, or to ask a question:'}
            </p>
            <div className="flex flex-wrap gap-3">
              {whatsapp && (
                <a
                  href={`https://wa.me/${whatsapp}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-brand px-6 text-sm font-semibold text-brand hover:bg-brand hover:text-cream"
                >
                  WhatsApp us
                </a>
              )}
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-brand px-6 text-sm font-semibold text-brand hover:bg-brand hover:text-cream"
                >
                  Email us
                </a>
              )}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}