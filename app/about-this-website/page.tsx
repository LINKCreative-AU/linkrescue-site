import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionHead } from "@/components/SectionHead";
import { JsonLd, breadcrumbSchema } from "@/components/Schema";
import { CREDIT, CREDIT_PATH, CREDIT_SECTIONS, LINK_URL, RANK_URL } from "@/lib/credit";
import { SITE } from "@/lib/site";

// The page the footer credit opens: a short case note about this website, in
// two sections the footer's two names open (#built-by-link, #powered-by-rank).
// Indexable, canonical to itself, in the sitemap, not in the menu. LINK and
// rank. are each linked once, by name, as normal links (lib/credit.ts).
// Facts only from this repo and from rank.; no figures.

const TITLE = "Who made our website";
const DESCRIPTION =
  "How LINK built rescue.link.com.au around a six-question business rescue assessment and free ATO debt tools, and how rank. looks after the site for LINK Rescue.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CREDIT_PATH },
  robots: { index: true, follow: true },
};

const a = "font-medium text-rescue underline decoration-rescue/30 underline-offset-2 hover:decoration-rescue";
const p = "mt-4 leading-relaxed text-ink/75";
const h2 = "font-display text-2xl font-semibold tracking-tight text-ink";

export default function AboutThisWebsite() {
  if (!CREDIT.page) notFound();
  return (
    <main>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: TITLE,
            description: DESCRIPTION,
            url: `${SITE.url}${CREDIT_PATH}`,
            inLanguage: "en-AU",
            about: { "@id": `${SITE.url}/#firm` },
            creator: { "@type": "Organization", name: "LINK", url: LINK_URL },
            isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: TITLE, path: CREDIT_PATH },
          ]),
        ]}
      />

      <div className="border-b border-line bg-cloud/50">
        <div className="container-x py-12 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-ink/50">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>{" "}
            / <span className="text-ink/75">{TITLE}</span>
          </nav>
          <SectionHead
            as="h1"
            eyebrow="About this website"
            title="Who made our website"
            intro="LINK Rescue helps company directors facing ATO debt, a director penalty notice or the risk of insolvency find a way forward, from a payment plan they can arrange themselves to a formal restructure. This page says who built the site and how it is looked after."
            accent
          />
        </div>
      </div>

      <div className="container-x py-14 lg:py-20">
        <article className="max-w-3xl">
          <dl className="mb-12 grid grid-cols-2 gap-x-7 gap-y-5 border-y border-ink/15 py-6 sm:grid-cols-3">
            {[
              ["Website for", "LINK Rescue"],
              ["Designed and built by", "LINK"],
              ["Looked after with", "rank."],
            ].map(([k, v]) => (
              <div key={k} className="min-w-0">
                <dt className="text-xs uppercase tracking-wider text-ink/60">{k}</dt>
                <dd className="mt-1 font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <section id={CREDIT_SECTIONS.link} className="scroll-mt-28">
            <h2 className={h2}>Designed and built by LINK</h2>
            <p className={p}>
              LINK&apos;s team designed the site around one job: getting a director from worry to a clear next step
              quickly. Its centre is the{" "}
              <Link href="/assessment" className={a}>
                rescue assessment
              </Link>
              : six questions, answered after a business lookup, that return a Green, Amber, Red or DPN Urgent result
              on screen. A confirmed director penalty notice skips the scoring and goes straight to the most urgent
              outcome, and the score is worked out again on the server from the raw answers.
            </p>
            <p className={p}>
              Around it sit free tools you can use without talking to anyone: an ATO payment plan calculator, a
              twelve-point &ldquo;am I insolvent&rdquo; check and a deadline checker on the director penalty notice
              page. There are plain-language pages on safe harbour, small business restructuring, voluntary
              administration and the alternatives to liquidation, and a page that publishes indicative fees before you
              commit to anything. The site was designed and built by{" "}
              <a href={LINK_URL} className={a}>
                LINK
              </a>{" "}
              in its own burgundy colours, standing beside the other LINK sites.
            </p>
            <div className="mt-6 rounded-2xl border border-ink/15 bg-ink/[0.03] p-6">
              <h3 className="font-semibold text-ink">What was built</h3>
              <ul className="mt-3 grid list-disc gap-x-9 gap-y-1.5 pl-5 text-ink/75 sm:grid-cols-2">
                {[
                  "A six-question rescue assessment",
                  "An ATO payment plan calculator",
                  "A twelve-point insolvency check",
                  "A director penalty notice deadline checker",
                  "Plain-language pages on each option",
                  "A page of indicative fees",
                ].map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </section>

          <section id={CREDIT_SECTIONS.rank} className="mt-12 scroll-mt-28">
            <h2 className={h2}>Powered by rank.</h2>
            <p className={p}>
              The site is looked after on{" "}
              <a href={RANK_URL} className={a}>
                rank.
              </a>
              , on the rank+ plan. Each completed assessment is copied into rank. with its result and the page the
              visitor landed on, so every director who asks for help can be counted and followed up. rank. also tracks the
              Google searches the site appears for, and the work logged against the site includes clearer Google
              listings for seven pages people already find in search.
            </p>
            <p className={p}>
              rank.&apos;s health checks look over the pages on a schedule, down to how each one reads in search
              results, and what they find goes on the list of site work. Each change to the
              site lands in its work log, which rank. reads every night, and the plan includes a new article each
              month.
            </p>
          </section>

          <p className="mt-10 text-sm text-ink/60">Written by LINK for LINK Rescue. Last updated 11 December 2026.</p>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/assessment" className="btn btn-rescue">
              Take the two-minute assessment
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Contact LINK Rescue
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
