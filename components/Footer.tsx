import Image from 'next/image';
import Link from 'next/link';
import { legalPublished } from '@/lib/legal';

export default function Footer() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim();
  const whatsapp = process.env.NEXT_PUBLIC_CONTACT_WHATSAPP?.replace(/\D/g, '');
  const address = process.env.NEXT_PUBLIC_CONTACT_ADDRESS?.trim();
  const addressLines = address ? address.split('|').map(s => s.trim()).filter(Boolean) : [];
  const legal = legalPublished();

  const link =
    'inline-flex min-h-11 items-center text-bone/80 underline-offset-4 hover:text-gold hover:underline';
  const heading = 'mb-3 font-mono text-xs uppercase tracking-wider text-bone/60';

  return (
    <footer className="mt-24 border-t border-bone/10 bg-night text-bone">
      <div className="mx-auto max-w-4xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Image
              src="/arterra-logo-light.png"
              alt="ARTERRA"
              width={800}
              height={233}
              className="h-12 w-auto"
            />
            <p className="mt-4 font-display italic text-bone/70">Your vision. Made original.</p>
          </div>

          <div className="md:col-span-3">
            <h2 className={heading}>Visit us</h2>
            {addressLines.length > 0 ? (
              <address className="not-italic text-sm text-bone/80">
                {addressLines.map(line => (
                  <span key={line} className="block">{line}</span>
                ))}
              </address>
            ) : (
              <p className="text-sm text-bone/80">Based in Rwanda</p>
            )}
          </div>

          <div className="md:col-span-3">
            <h2 className={heading}>Contact us</h2>
            <div className="flex flex-col">
              {whatsapp && <a href={`https://wa.me/${whatsapp}`} className={link}>WhatsApp</a>}
              {email && <a href={`mailto:${email}`} className={link}>{email}</a>}
              {phone && <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className={link}>{phone}</a>}
              {!whatsapp && !email && !phone && (
                <p className="text-sm text-bone/80">Contact details coming soon.</p>
              )}
            </div>
          </div>

          <div className="md:col-span-2">
            <h2 className={heading}>Support us</h2>
            <Link
              href="/donate"
              className="inline-flex min-h-11 items-center rounded-full bg-bone px-6 text-sm font-semibold text-night transition-colors hover:bg-gold"
            >
              Donate
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-bone/10 pt-6 text-sm text-bone/70">
          <p>© {new Date().getFullYear()} ARTERRA</p>
          <div className="flex flex-wrap items-center gap-x-5">
            <Link href="/about" className={link}>About</Link>
            <Link href="/artist-login" className={link}>Artist login</Link>
            {legal && (
              <>
                <Link href="/terms" className={link}>Terms</Link>
                <Link href="/privacy" className={link}>Privacy</Link>
              </>
            )}
            <Link href="/studio/login" className={link}>Team</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}