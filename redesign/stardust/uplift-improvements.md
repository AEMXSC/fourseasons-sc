<!-- provenance: written by the agent on 2026-12-22 from Lighthouse 13.9.1 CLI runs (headless Chrome, one run at a time, single run per page). Reports: stardust/.work/lighthouse/*.report.{json,html} -->

# Baseline: fourseasons.com today

## Lighthouse (single runs, 2026-12-22)

| Page | Device | Perf | A11y | Best Practices | SEO | LCP | TBT | CLS | Page weight |
|---|---|---|---|---|---|---|---|---|---|
| `/` | Mobile | **42** | 82 | 54 | 92 | 4.5 s | 1,480 ms | 0.063 | 9.7 MB |
| `/maui/` | Mobile | **36** | 88 | 54 | 92 | 5.0 s | 1,960 ms | 0.084 | 10.1 MB |
| `/` | Desktop | 77 | 80 | 54 | 92 | 1.2 s | 130 ms | 0.178 | 14.5 MB |
| `/maui/` | Desktop | 65 | 81 | 54 | 92 | 1.4 s | 110 ms | 0.438 | 20.6 MB |

Comparison: an Edge Delivery build of the same brand (Jian's `sc-clone-test`, `/en/`, mobile) scores **100 / 100 / 100 / 69**: LCP 1.4 s, TBT 0 ms, CLS 0, 2.4 MB. The 69 SEO score is due only to `is-crawlable`: `*.aem.page` and `*.aem.live` send `X-Robots-Tag: noindex` by design. On a production domain that audit passes.

## Why the scores are low

- **JavaScript:** 424 requests on the homepage and 472 on Maui. 4.6–5.3 MB of script blocks the main thread for 1.5–2 s on mobile.
- **Images and caching:** about 1.6 MB of possible image savings and about 3 MB of short cache lifetimes per page.
- **Layout shift on desktop:** Maui has CLS 0.438, which fails Core Web Vitals.
- **Best practices (54 everywhere):** 32–34 third-party cookies, deprecated APIs and console errors.
- **Accessibility:** prohibited ARIA, headings out of order, links without names, malformed lists, and touch targets too small.
- **SEO:** link text that doesn't describe the destination ("Learn more"-style), 5 links on the homepage and 2 on Maui.

## BlindGEO (2026-12-22)

| Page | Grade | Score | AI can read | Schema | llms.txt | Answers questions | Credibility | Descriptions | Search rules |
|---|---|---|---|---|---|---|---|---|---|
| `/` | **F** | 38 | 0 | 5 | 0 | 5 | 0 | 9 | 8 |
| `/maui/` | **D** | 53 | 0 | 10 | 0 | 5 | 10 | 9 | 8 |

(Each signal is out of 10.)

**Caveat on "AI can read" = 0:** the firewall blocks unverified bot traffic. It returns 403 to requests claiming to be GPTBot, ClaudeBot, PerplexityBot or Googlebot from our IP, and 200 to a plain curl. BlindGEO's scanner probably hit the same 403. Real crawlers coming from their published IP ranges may get through, so don't claim in the room that AI is blocked. The plain HTML of `/maui/` (no JS) has the h1, about 2,300 words and 4 JSON-LD blocks. The measured gap is Cedric's readability score, not a total block.

**Findings that hold up:**
- `/llms.txt` returns 404.
- The homepage has weak schema and no credibility signals (organization, awards, reviews).
- **robots.txt is malformed:** each record is on one line (`User-agent: * Disallow: /*print.html$ Crawl-delay: 10`). A parser that follows RFC 9309 reads the whole line as the user-agent name, so none of the Disallow or Crawl-delay rules apply.
- robots.txt has no `Sitemap:` line, and its header comment still says it blocks all robots.

## Still to record

- Cedric's AI Content Visibility numbers (homepage 16%, Oahu 47%) and the rage-click finding on cards.
