// "BUILT BY LINK · POWERED BY RANK." The credit at the foot of every site LINK
// builds, and the page it opens. The agreed shape (James, 8 Dec 2026):
//
//   - The footer line links only to a page on THIS site (CREDIT_PATH), never
//     to another website. A link to LINK in the footer of every page of every
//     site LINK builds is what Google's spam policies call "widely distributed
//     links in the footers or templates of various sites".
//   - That page is one short article about this website, written from this
//     business's own facts, in two sections: #built-by-link (what LINK
//     designed and built) and #powered-by-rank (what rank. does for this
//     site). "Built by LINK" in the footer opens the first, "Powered by
//     rank." the second. It is the only place on the site that links to LINK
//     and to rank.: once each, by name, as normal (followed) links, each in
//     its own section. Any other link off the site from it would be
//     nofollow; there are none.
//   - The page is indexable (index, follow), canonical to itself and in the
//     sitemap, but not in the main menu.
//
// Switches:
//   CREDIT.show  false = no footer line at all.
//   CREDIT.page  false = the footer shows the words with no links, the page
//                404s and it leaves the sitemap.
export const CREDIT: { show: boolean; page: boolean } = { show: true, page: true };

export const CREDIT_PATH = "/about-this-website";
/** The ids of the page's two sections, which the footer's two names open. */
export const CREDIT_SECTIONS = { link: "built-by-link", rank: "powered-by-rank" } as const;
export const LINK_URL = "https://creative.link.com.au/";
export const RANK_URL = "https://rank.link.com.au/";
