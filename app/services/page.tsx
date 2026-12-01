import type { Metadata } from 'next';
import Link from 'next/link';
import HeroBackdrop from '@/components/HeroBackdrop';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Our Programs and Services',
  description:
    'Commission an artwork, buy art in house, or spend time painting with our artists.',
};

const included = [
  'A real person reads your request and chooses the artist',
  'A private tracking page that only you can open',
  'Progress photos at each stage, which you can approve',
  'One round of changes at the concept, sketch and colours stages',
  'Your approval of the final piece before the work is complete',
  'A review you can leave once your piece is delivered',
];

const programs = [
  {
    title: 'Painting experiences for kids and teens',
    body: 'Guided painting sessions led by one of our artists, for young people who want to try making something of their own.',
    topic: 'kids-teens',
  },
  {
    title: 'Birthday and wedding paintings',
    body: 'Paintings and painting sessions for the big days: a session for your guests, or a piece made for the occasion. Tell us what you have in mind.',
    topic: 'birthday-wedding',
  },
  {
    title: 'Live painting for tourists and hotels',
    body: 'Live painting experiences for visitors and hotel guests, arranged with hotels and venues.',
    topic: 'live-hotels',
  },
];

export default function ServicesPage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-night text-bone">
        <HeroBackdrop take={0} />
        <div className="relative mx-auto max-w-4xl px-6 pb-24 pt-20 md:pb-32 md:pt-28">
          <p className="mb-6 font-mono text-xs uppercase tracking-wider text-gold">Programs and services</p>
          <h1 className="mb-6 max-w-2xl text-5xl leading-[1.04] md:text-6xl">
            Our programs{' '}
            <span className="relative inline-block">
              <em className="font-display italic text-gold">and services.</em>
              <svg
                aria-hidden="true"
                viewBox="0 0 300 14"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full"
                fill="none"
              >
                <path d="M3 9 C 50 2, 100 13, 160 6 S 250 10, 297 4" stroke="#FBCD0D" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-bone/85">
            Three ways we can help: have a piece made for you, buy art we have in house, or spend time making art with our artists.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl divide-y divide-line px-6">
        <Reveal as="section" className="py-16" aria-labelledby="service-1">
          <div className="grid gap-6 md:grid-cols-12 md:gap-10">
            <p className="font-display text-6xl leading-none text-brand md:col-span-3">01</p>
            <div className="md:col-span-9">
              <h2 id="service-1" className="mb-3 text-3xl">Commission an order</h2>
              <p className="mb-6 max-w-prose text-ink-soft">
                Tell us the kind of artwork you want. Fill in a short form about your idea, size, budget and deadline, and we will match you with an artist.
              </p>
              <ul className="mb-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {included.map(item => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-brand"
                    >
                      <path d="m5 12 5 5 9-10" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/commission"
                className="inline-flex min-h-12 items-center rounded-lg bg-brand px-7 font-medium text-cream hover:bg-brand-deep"
              >
                Start a commission
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal as="section" className="py-16" aria-labelledby="service-2">
          <div className="grid gap-6 md:grid-cols-12 md:gap-10">
            <p className="font-display text-6xl leading-none text-brand md:col-span-3">02</p>
            <div className="md:col-span-9">
              <h2 id="service-2" className="mb-3 text-3xl">Buy art in house</h2>
              <p className="mb-8 max-w-prose text-ink-soft">
                Browse the original pieces and prints we have in house. Each piece shows its price and whether it is still available. Found one you love? Send an inquiry from its page.
              </p>
              <Link
                href="/explore"
                className="inline-flex min-h-12 items-center rounded-lg bg-brand px-7 font-medium text-cream hover:bg-brand-deep"
              >
                Browse our art
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal as="section" className="py-16" aria-labelledby="service-3">
          <div className="grid gap-6 md:grid-cols-12 md:gap-10">
            <p className="font-display text-6xl leading-none text-brand md:col-span-3">03</p>
            <div className="md:col-span-9">
              <h2 id="service-3" className="mb-3 text-3xl">Experiences with our artists</h2>
              <p className="mb-8 max-w-prose text-ink-soft">
                Spend time making art with the people who make it. Choose a program below and tell us what you have in mind.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                {programs.map(p => (
                  <div key={p.topic} className="flex flex-col rounded-xl border border-line bg-card p-5 shadow-sm">
                    <h3 className="mb-2 font-display text-lg leading-snug">{p.title}</h3>
                    <p className="mb-4 flex-1 text-sm text-ink-soft">{p.body}</p>
                    <Link
                      href={`/experiences/private?topic=${p.topic}`}
                      className="inline-flex min-h-11 items-center self-start text-sm font-semibold text-brand underline"
                    >
                      Enquire
                    </Link>
                  </div>
                ))}
              </div>
              <Link
                href="/experiences"
                className="mt-6 inline-flex min-h-11 items-center text-sm text-blue-deep underline"
              >
                See scheduled experiences you can reserve
              </Link>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal as="section" className="mx-auto max-w-4xl px-6 pb-4 pt-4" aria-labelledby="payment-title">
        <div className="border-l-4 border-gold pl-5">
          <h2 id="payment-title" className="mb-1 text-lg">How payment works today</h2>
          <p className="max-w-prose text-sm text-ink-soft">
            We do not take payments on the site yet. We confirm the price and timeline with you, then arrange payment directly. We will update this page when that changes.
          </p>
        </div>
      </Reveal>
    </main>
  );
}