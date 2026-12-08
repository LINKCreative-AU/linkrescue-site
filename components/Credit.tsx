import Link from "next/link";
import { CREDIT, CREDIT_PATH, CREDIT_SECTIONS } from "@/lib/credit";

// "Built by LINK · Powered by rank." The last line of every page's footer.
// Each name opens its own section of this site's /about-this-website page
// (#built-by-link, #powered-by-rank), never another website (lib/credit.ts
// says why). Before that page exists the words show
// with no links; switched off, nothing shows.
export function Credit({ className = "", linkClassName = "" }: { className?: string; linkClassName?: string }) {
  if (!CREDIT.show) return null;
  const part = (words: string, section: string) =>
    CREDIT.page ? (
      <Link href={`${CREDIT_PATH}#${section}`} className={linkClassName}>
        {words}
      </Link>
    ) : (
      <span>{words}</span>
    );
  return (
    <p className={className}>
      {part("Built by LINK", CREDIT_SECTIONS.link)}
      <span aria-hidden="true"> · </span>
      <span className="sr-only">, </span>
      {part("Powered by rank.", CREDIT_SECTIONS.rank)}
    </p>
  );
}
