<!-- stardust:provenance writtenBy=stardust:direct (reference research, tier 2: WebSearch + live capture) writtenAt=2026-12-22 readArtifacts=stardust/research/market/capture.json,stardust/research/market/*-fold.jpg synthesized=prose -->
# Market scan: luxury hospitality, December 2026

## What we looked at

- **Captured live** (Chrome, 1440px, one site at a time): Ritz-Carlton, St. Regis, EDITION, Aman, Rosewood, Mandarin Oriental, Raffles, Belmond, Auberge and Explora Journeys. The screenshots and measured data (fonts, grounds, navigation, video, structured data) are in `stardust/research/market/`.
- **Not captured:** Marriott.com, Peninsula, Six Senses, Cheval Blanc, Bulgari Hotels, Aesop and Hermès. Their bot protection blocked the automated browser. They are covered below only where published sources say something.
- **News and trade press:** Marriott's Ask Bonvoy launch, the hotel ChatGPT apps, agentic booking tests, and the Awwwards and DesignRush luxury lists. The sources are listed at the end.

## What everyone does (table stakes, and the trap)

1. **The same homepage template.** It is used by 9 of the 10 captured sites, and by fourseasons.com:
   - A full-bleed photo or video.
   - A centred wordmark or headline.
   - A booking bar under it ("Where can we take you?", dates, Reserve).

   Ritz-Carlton, St. Regis and EDITION run on the same Marriott platform: the same Swiss 721 UI font, the same booking bar and the same navigation pattern. Only the photo and the headline face change.
2. **Video heroes.** 7 of 10 play video in the hero: Ritz-Carlton, Rosewood, Mandarin Oriental, Raffles, Belmond, Auberge and Explora. A cinematic hero no longer sets anyone apart.
3. **Dark photography, a serif headline, a gold or bronze accent.**
   - St. Regis has a bronze Reserve button.
   - Rosewood has deep green with gold.
   - Mandarin Oriental has a gold announcement bar.
   - EDITION has a gold staircase on black.

   It reads as "luxury" and also makes every site interchangeable.
4. **Headlines have moved to sentence-case serifs.**
   - St. Regis: "Live Exquisite" (Roos, 75px).
   - Raffles: "The butler gifted it" (Canela Thin, 56px).
   - Belmond: "Welcome to Belmond" (Sebenta).
   - Auberge: "Mexico. One of a Kind." (Financier).

   Only EDITION (Didot) and Rosewood (Engravers Gothic) still shout in capitals. Four Seasons' wide-tracked uppercase Helvetica now reads as the old guard.
5. **Warm off-white grounds have replaced pure white at the quieter brands:** Aman `#F3EEE7`, Explora `#F4F2EF`, Belmond `#F4F4F2` (with a terracotta accent `#C04E37`) and Rosewood `#FAFBF5`. The Marriott brands, Auberge and Raffles stay on pure white.

## Where the gaps are (Four Seasons' opening)

1. **No luxury brand site leads with intent.**
   - Marriott launched Ask Bonvoy, conversational search, in beta on June 16, 2026. It runs on Marriott.com and the Bonvoy apps for a subset of US members and is grounded only in Marriott property data.
   - The Ritz-Carlton and St. Regis homepages still show only a destination field.
   - Hyatt (February), Accor (January), IHG (June) and Hilton (announced April) have apps inside ChatGPT, but none of their luxury brand sites opens on a question.

   **Opening:** Four Seasons can be the first luxury brand whose front door is a question. It can also be the only one whose answer leads to a person, because Four Seasons Chat is staffed by people, where Ask Bonvoy is AI only.
2. **Nobody makes "what you want to do" the spine of the site.** Several brands file activities in their navigation:
   - Mandarin Oriental: Stay · Dine · Wellness · Explore · Celebrate.
   - Belmond: Hotels · Trains · Boats · Lodges.
   - Auberge: Experiences · Food & Wine · Wellbeing.

   But none builds the homepage around passions, or shows priced experiences across properties.

   **Opening:** Journeys. The experience records (duration, time, price) already exist; Four Seasons just buries them three levels deep.
3. **The category's colour story is a deep tone with gold.** No captured brand uses colour to help guests find their way.

   **Opening:** colour taken from place and passion (sea, volcanic stone, citrus, lagoon). It is ownable, and no competitor is doing it.
4. **Agents can barely read these sites.**
   - None of the three Marriott luxury homepages carries JSON-LD.
   - 4 of the 10 have no `h1` at all: Ritz-Carlton, Aman, Mandarin Oriental and Explora.
   - Agentic booking tests in October 2026 found Marriott, IHG and Accor let agents through to checkout, while Hyatt and Hilton gave inconsistent results.

   **Opening:** the first luxury brand that AI agents can read and cite, measured by the baseline (Four Seasons: 16% readability today) and the Lighthouse score.
5. **Service as story.** Raffles puts its butler in the headline ("The butler gifted it"), and Explora puts "Talk to an Explora Ambassador" with a phone number in its header. People-led service is a credible lane, and Four Seasons owns it ("people, not chatbots").

## What this means for the three concepts

| | Concept | Market gap it takes | Visual move that breaks the category | Avoid (already taken) |
|---|---|---|---|---|
| A | **Concierge**: ask Four Seasons, answered by people | 1 and 5. Ask Bonvoy is AI-only, Marriott-wide and in beta; Four Seasons answers with records and a named team | Conversational, sentence-case type at large scale on a cool, calm ground. The page feels like a conversation, not a brochure | Terracotta (Belmond), gold and bronze (St. Regis, Rosewood, Mandarin), warm sand ground (Aman) |
| B | **Journeys**: book a feeling | 2 and 3. Passions as the spine, with experience records and prices | Colour by passion, used as wayfinding; a magazine grid | A dark ground with gold; icon rows (Mandarin) |
| C | **Arrival**: the place, chapter by chapter | 3 and 4. Video is table stakes, so the difference is a whole-page story that still loads fast | A dark volcanic ground, golden-hour light, chaptered scroll and a 95+ Lighthouse score | A single hero video followed by a carousel (everyone) |

Shared across all three: the booking bar stays one tap away, every card can be clicked across its whole area, the content is in the HTML, there is JSON-LD and llms.txt, and the score is 95+ on mobile.

## Sources

- [Marriott: Ask Bonvoy launch (June 16, 2026)](https://news.marriott.com/news/2026/06/16/marriott-international-introduces-ask-bonvoy-a-new-ai-powered-search-experience-transforming-travel-exploration)
- [Hotel Dive: Marriott debuts Ask Bonvoy](https://www.hoteldive.com/news/marriott-debuts-ai-powered-hotel-search-tool-ask-bonvoy/823130/)
- [PYMNTS: Marriott AI search for direct bookings](https://www.pymnts.com/earnings/2026/marriott-adds-ai-powered-conversational-search-tool-to-drive-direct-bookings/)
- [Travel And Tour World: hotel AI booking race](https://www.travelandtourworld.com/news/article/z9vvc22yxm4p/)
- [The Hotel Blueprint: AI and hotel distribution in 2026](https://thehotelblueprint.com/hotel-market-intel/distribution/how-ai-changed-hotel-distribution-in-2026/)
- [Conduit: how AI agents book hotels in 2026](https://www.conduit.ai/blog/how-ai-agents-book-hotels)
- [Hospitality Net: are hotels closing their doors to AI agents?](https://www.hospitalitynet.org/opinion/4134976/are-hotels-closing-their-doors-to-ai-agents)
- [Awwwards: luxury websites](https://www.awwwards.com/websites/luxury/)
- [DesignRush: best luxury website designs 2026](https://www.designrush.com/best-designs/websites/luxury)
- [Mediaboom: luxury hotel website design examples 2026](https://mediaboom.com/news/luxury-hotel-website-design/)
- [Hooray: hotel website design trends 2026](https://lab.hooray.agency/12-must-follow-hotel-website-design-trends-in-2026/)

Trade press and agency blogs are directional. The captured screenshots and measurements are the primary evidence.
