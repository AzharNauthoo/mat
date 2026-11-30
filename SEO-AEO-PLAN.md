# SEO + AEO plan: 4 weeks, UK first

*Mauritius Airport Transfers · written 30 Nov 2026 · internal planning file, do not upload to Hostinger*

---

## 1. Where you stand

**The live site is the July 2024 version.** None of the November fixes have been uploaded. Right now Google and the AI tools are reading a site that has:

- the old phone number (+230 5473 3484);
- dollar and rupee prices;
- **fake reviews and self-written review star markup on the homepage.** Google can issue a manual penalty for this, and AI tools pick up the wrong facts;
- the whole site duplicated: on non-www, on `/index` and on `.html` URLs. `/about-us/` returns a server error;
- a privacy policy link that returns 404, and an indexable `/results` page.

Nothing below will work properly until the local build is live. **Uploading it is task #1, and it's the highest-value hour in this plan.**

**UK numbers (Search Console, Aug–Nov 2026):**

- 3,471 UK impressions, your biggest market;
- 15 clicks, a 0.43% click rate;
- average position 14.6.

In Germany, Sweden and South Africa you rank 4–7. The UK results page is more crowded: Hoppa, Suntransfers, Holiday Extras, Welcome Pickups, Kiwitaxi, Booking.com and Pelago all show £ prices, route tables and review badges. **Your observation is right:** UK searchers are pre-trip buyers, while Mauritius results are mostly people already on the island.

**On AI Mode:** you show up sometimes, competitors more often. The research below explains why. It's mostly **off-site signals** (reviews, mentions, listings) plus **pages that answer the exact sub-questions** the AI asks. More pages alone won't fix it.

---

## 2. What the research says (and what it doesn't)

Sources are listed at the end. Labels: *[Google]* = official · *[Study]* = large vendor dataset · *[Weak]* = commonly repeated, poorly evidenced.

### How Google picks which country you show in

1. **Google picks results by the searcher's location.** google.co.uk now redirects to google.com. *[Google, Apr 2025]*
2. **A .com domain carries no country.** The Search Console "target country" setting was removed in 2022 and nothing replaced it. *[Google]*
3. **Google's documented country signals** are local currency, local address and phone, **links from sites in that country**, and Business Profile. Yours all say Mauritius. The ones you can move toward the UK are **£ prices** and **UK links and mentions**. *[Google]*
4. **Hreflang won't help.** It only swaps between language/region versions of a page; it doesn't raise rankings. You have one English version, so en-GB hreflang does nothing. *[Google, Mueller]*
5. **Moving server location or buying a .co.uk domain** would either do nothing or hurt your Germany, South Africa and Sweden rankings. *[Google]*

### How the AI tools pick sources

6. **AI Overviews and AI Mode run on normal Google ranking**, plus "query fan-out". The AI quietly runs sub-searches like *"taxi price Mauritius airport to Grand Baie"* or *"is there an airport bus in Mauritius"* and cites pages that rank for those. *[Google, May 2026 guide]*
7. **Google calls creating a page for every query variation "fan-out farming"** and treats it as spam. **So: a few strong hand-built pages, not 50 hotel pages.** *[Google]*
8. **Ranking well no longer guarantees an AI citation.** Only about 38% of AI Overview citations now rank in the organic top 10 (was 76% in 2025). AI Mode overlaps even less. *[Study, Ahrefs Mar 2026]*
9. **Brand mentions predict AI visibility far better than backlinks:** about 0.66 vs 0.22 correlation, and YouTube mentions were highest. This was measured on bigger brands, so treat it as direction, not proof. *[Study, Ahrefs 2025]*
10. **Local AI answers lean on Google Business Profile and listings.** In BrightLocal's study (Sep 2026, 2M citations):
    - Google Business Profile was 28.6% of citations, and dominant on Google's AI;
    - business websites were 42%;
    - ChatGPT leans on Bing, Yelp and Tripadvisor.

    Businesses visible in AI answers averaged about **133 Google reviews**; invisible ones averaged 11. *[Study]*
11. **Page titles that match the question get cited more by ChatGPT,** and so do readable URLs such as `/mauritius-airport-to-grand-baie`. *[Study, Ahrefs Apr 2026]*
12. **AI answers change constantly:** only 20–33% of recommended businesses repeat between runs of the same prompt. Measure how often you appear across several runs, never one check. *[Study]*

### What has stopped working, or never worked

13. **FAQ rich results stopped showing on 7 May 2026.** The markup is harmless, but there's no visual benefit any more. *[Google]*
14. **[Weak]** llms.txt gives no measurable benefit. Google says it "neither harms nor helps", and 97% of llms.txt files got zero requests.
15. **[Weak]** "Chunk everything into 50-word blocks" isn't needed. Google says so.
16. **[Weak]** Seeding Reddit with mentions doesn't hold up. Reddit's share of citations collapsed twice in 2025–26, and Google discounts fake mentions.
17. **[Weak]** "Best transfer companies" lists written on your own site got demoted in early 2026. Being *in other people's* lists is what works.

### Timing

- **A December core update was pre-announced on 24 Nov.**
- **UK booking windows are open now:** Christmas/New Year late bookers, February half-term and Easter. UK travellers book 1–6 months ahead.

So Week 1 and Week 2 work should go live before mid-December.

---

## 3. Decisions I need from you (these block parts of the plan)

| # | Decision | Why it matters | My recommendation |
|---|---|---|---|
| D1 | **Show £ prices?** Your rule today is euros only, never converted. | Currency is one of the few UK signals Google documents. Every UK competitor shows £. | You set fixed £ figures yourself (e.g. "€35 (about £30)", or a fixed "£30"). Show them next to the € price on the homepage, price page and destination pages. I won't convert prices myself. |
| D2 | **Do drivers accept £ cash?** (currently ⚠️) | UK travellers ask this a lot. "Pay in pounds, euros or rupees" is a strong UK selling point. | Confirm, then publish. |
| D3 | **Drive times** from the airport to Grand Baie, Belle Mare, Flic en Flac, Le Morne, Trou aux Biches, Bel Ombre | AI answers and destination pages need them. They aren't recorded anywhere. | Give a typical range per destination. |
| D4 | **Le Morne zone and price** (Zone 3 or Zone 4?) | Le Morne is a top UK honeymoon area. | Confirm the price. |
| D5 | **Zone price vs quote-form price gap.** Zones 1–4 show €36–38 for 1–2 people, but the quote form says €35. | AI tools quote whichever number they see. Mixed numbers weaken trust. | Pick one figure per destination and use it everywhere. |
| D6 | **Tripadvisor and Trustpilot** | UK visitors trust third-party badges. Google reviews mostly show in Mauritius local results. | Create a free Tripadvisor listing now. Add Trustpilot (free plan) only if you'll actively send review links. |
| D7 | **Optional: £150–300 Google Ads test, UK only, Dec–Jan** | Shows within weeks whether UK traffic converts as you believe, while SEO builds. | Worth doing. It's the fastest proof. |
| D8 | **Social profiles, founding date, founder names** (for schema `sameAs`) | Helps Google and AI tools recognise you as one business. | Confirm which profiles are real and active. |

---

## 4. The 4-week plan

Rough effort: 5–8 hours a week. Each week has a "done when" check.

### Week 1: Fix the foundation, set a baseline, start the review engine

**Fix the live site (P0)**

1. **Upload the full local build.** Include `.htaccess`, `robots.txt` and `sitemap.xml`. Leave out `.claude/` and this file.
2. **Check the redirects right after uploading.** Each of these must 301 once to `https://www.mauritiusairport-transfers.com/<page>`:
   - `mauritiusairport-transfers.com/taxi-service`
   - `/index.html`
   - `/about-us/`
   - `http://` URLs
3. **Check the homepage.** It should have no AggregateRating/Review markup, show the new phone and euro prices, and the privacy policy should load.
4. **Small fixes before upload** (I can do these):
   - Change internal links from `about-us.html` to `/about-us` (saves a redirect hop on every click).
   - Give the about-us Organization schema `"@id": ".../#organization"` so Google merges it with the homepage business entity.
   - Add confirmed social profiles to `sameAs` (D8).
   - Put real `lastmod` dates in the sitemap.
5. **Check for AI-bot blocking.** In Hostinger hPanel → Security / bot protection, make sure GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot and Google-Extended aren't rate-limited. In the audit, GPTBot got a 429 error; the others were fine.

**Tools and baseline**

6. **Set up Bing:** Bing Webmaster Tools (import from Search Console), submit the sitemap, turn on IndexNow. ChatGPT and Copilot use Bing data, and Bing has an AI Performance report.
7. **Record your baseline:**
   - **Search Console:** filter Country = United Kingdom and export queries and pages. Check the "Generative AI" performance report (AI Overview and AI Mode impressions) by country.
   - **GA4:** confirm the "AI Assistant" channel exists, and add a custom channel matching chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com and claude.ai.
   - **Booking form:** add two optional fields, "Country you're travelling from" and "How did you find us?". This is how you'll actually prove UK conversions.
8. **Build a prompt-tracking sheet.** Take 20 prompts and run each 3× in Google AI Mode, ChatGPT and Perplexity, ideally through a UK VPN. Log whether you appear and **which sources are cited for competitors**; those sources become your off-site target list. Example prompts:
   - "best airport transfer Mauritius"
   - "private transfer Mauritius airport to Grand Baie price"
   - "how to get from Mauritius airport to Le Morne"
   - "Mauritius airport taxi cost"
   - "is there an airport shuttle in Mauritius"
   - "airport transfer Mauritius for family of 5"

**Reviews (the slowest lever, so it starts now)**

9. **Set up Google Business Profile properly:**
   - primary category (airport shuttle service or taxi service; pick the one that fits);
   - services listed with "from" € prices;
   - 15+ real photos of the cars, drivers holding name signs, and the airport exit;
   - business description using the confirmed selling points;
   - Q&A seeded with real customer questions.
10. **Ask every customer for a review.** Send a WhatsApp message the evening after each ride with the `g.page/r/CVo8k4dy37KVEAI/review` link. Ask them to mention where they flew from and where they went, e.g. *"from Gatwick to our hotel in Belle Mare"*; this puts UK and destination words into reviews naturally. Reply to every review.
11. **Create the Tripadvisor listing** (D6). **Claim Bing Places and Apple Business Connect** with the exact same name, address and phone as your Business Profile.

**Done when:**

- the live site matches local and the redirect checks pass;
- the baseline sheet is filled in;
- the WhatsApp review message is in use;
- your answers to D1–D5 are in.

---

### Week 2: Bottom-of-funnel money pages (the ones AI fan-out searches for)

These pages answer the exact sub-questions that UK pre-trip searchers and AI tools ask. Each must contain **facts only you can give**: price, drive time, route, hotels served, pick-up notes. That's what keeps them from being treated as doorway pages.

1. **Prices page**, e.g. `/mauritius-airport-transfer-prices`
   - Title: *"Mauritius Airport Transfer Prices 2027 – Private, per Vehicle, from €35"*
   - Zone table and vehicle table (from the facts file), plus £ figures if D1 is approved.
   - A "what's included" block:
     - pay the driver in cash after the ride;
     - up to 90 minutes of free waiting;
     - no late-night surcharge;
     - free cancellation;
     - first baby seat free;
     - private, never shared.
   - Worked examples: *"Family of 5 to Belle Mare: family minivan, from €55 per vehicle, one way."*
2. **Destination pages, first wave of 3:**
   - `/mauritius-airport-to-grand-baie` (Zone 1: Grand Baie, Trou aux Biches, Pereybère, the north hotels)
   - `/mauritius-airport-to-belle-mare` (Zone 2 east coast: Belle Mare, Palmar, Trou d'Eau Douce, Poste de Flacq)
   - `/mauritius-airport-to-flic-en-flac` (Zone 4: Flic en Flac, Wolmar, Tamarin, Black River)

   Each page has:
   - an H1 matching the search, e.g. "Mauritius Airport to Grand Baie Transfer";
   - a 2–3 sentence direct answer at the top (price from, drive time, vehicle, what's included);
   - a price table by group size;
   - drive time and route (D3);
   - the hotels you serve in that area (listed on the page; **no separate page per hotel**);
   - 4–6 real FAQs, e.g. "Can you stop at a supermarket on the way?" or "What if my flight from London is late?";
   - one real photo, if you have one;
   - a quote/WhatsApp button;
   - Service schema linked to `#organization`.
3. **Homepage links:** the zone list on the homepage links to each destination page, and each destination page links back and to the prices page.

**Done when:** 4 pages are live, in the sitemap, submitted via Search Console URL Inspection and IndexNow, and every figure matches the facts file.

---

### Week 3: UK-specific content and comparison content

1. **Arrival guide**, e.g. `/arriving-at-mauritius-airport` (*"Arriving at Mauritius Airport from the UK: What to Expect"*). This is your experience page: the kind of practical content AI answers quote, and aggregators can't write credibly. It covers:
   - **Flights from the UK.** Air Mauritius from Gatwick lands around 07:00; BA from Gatwick around midday; Emirates via Dubai from Manchester, Birmingham and Glasgow. **[CONFIRM: current timetables before publishing]**
   - Immigration, baggage and where exactly your driver waits (exit of the arrival hall, name sign).
   - Money: ATMs, rupees, and paying the driver (D2).
   - The honest transport picture: no train, limited buses, the official taxi counter vs pre-booking.
   - *"Landing on the early Air Mauritius flight? Your driver is already there; no extra charge for early arrivals or delays."*
2. **Comparison page**, e.g. `/mauritius-airport-taxi-vs-private-transfer` (*"Taxi, Shuttle or Private Transfer from Mauritius Airport?"*). This answers the 412 "shuttle" impressions honestly, explains that you're private-only, and compares the airport taxi counter, hotel transfers, shared shuttles and pre-booked private transfers fairly. Check the official taxi counter fares before citing them. **Don't name or attack competitors.**
3. **Upgrade the two weak pages:**
   - `/taxi-service` (position ~33, 457 words, no prices): add vehicle prices, what's included and a TaxiService schema node; rewrite the shouty copy; shorten the title.
   - `/luxurytransfer` (position ~19): pitch it at UK honeymooners (S-Class / 7 Series, €179, Le Morne and Belle Mare honeymoon resorts); add Service schema.
4. **Homepage:**
   - Add a short "Flying in from the UK?" block linking to the arrival guide.
   - Rewrite the title toward the core query plus the strongest selling point, e.g. *"Mauritius Airport Transfers – Private, from €35, Pay After Your Ride"*.
5. **Destination pages, second wave** (only if Week 2 pages are indexed and showing impressions): `/mauritius-airport-to-le-morne` (D4) and `/mauritius-airport-to-bel-ombre`.

**Done when:** the arrival guide, comparison page and both upgraded pages are live, and the homepage links to them.

---

### Week 4: Off-site authority (UK mentions) and a measurement review

Domain authority builds over months, but these are the right first moves, ranked by evidence.

1. **Answer real questions on forums, honestly.**
   - Where: Tripadvisor Mauritius forum, expat.com Mauritius forum, Fodor's, r/mauritius.
   - Answer "how do I get from the airport to X" helpfully, say clearly who you are, and only link when it's actually relevant.
   - Aim for 2–3 good answers a week, ongoing.
2. **UK honeymoon and wedding outreach (10 targets).**
   - Who: UK honeymoon/wedding blogs and planners (Bridebook, Hitched, Rock My Wedding-type sites), plus UK travel bloggers who've written Mauritius guides.
   - What you offer: genuinely useful content, such as your arrival guide, a "Mauritius airport transfer prices 2027" data table, or a quote for their article.
   - Links from UK sites are a documented UK signal *and* a brand mention.
3. **Partner pages in Mauritius.** Villa owners, guesthouses and Airbnb hosts whose guests you already drive. Ask them to list you as their recommended transfer, with a link, on their site or listing.
4. **One YouTube Short or video:** *"Arriving at Mauritius Airport: where your driver meets you"*. Film the real exit, the name sign and the car, and embed it on the arrival guide. YouTube mentions had the strongest link to AI visibility in the research, and you already have a channel.
5. **Review the month:**
   - Re-run the 20-prompt sheet.
   - Compare UK impressions, position and clicks in Search Console against the Week 1 baseline.
   - Check the "Country you're travelling from" answers on the booking form.
   - Decide on next month: add more destination pages only where Search Console shows demand.

**Done when:** 5+ forum answers posted, 10 outreach emails sent, 2+ partners asked, video live, and the review written down.

---

## 5. Deliberately NOT in this plan

| Idea | Why not |
|---|---|
| A page for every hotel (LUX*, Constance, Shangri-La…) | Google calls this fan-out farming / doorway pages. List hotels on the zone page instead. Add a single hotel page later only if you have genuinely unique info (entrance logistics, typical hotel transfer price vs yours). |
| hreflang en-GB, a .co.uk domain, UK hosting | No ranking effect, or a negative one, for a single English site. |
| llms.txt | No measurable effect. |
| FAQ markup for stars or rich results | The rich result is gone. Keep FAQs for people and AI, not for markup. |
| "Best airport transfers in Mauritius" list on your own site | Demoted in 2026. Get into other people's lists instead. |
| Buying links, bulk directories, seeding Reddit | Discounted or risky, and Google says fake mentions don't help. |
| Mass AI-written pages | Breaks Google's scaled content abuse policy. |
| French and German pages | You've deferred French. A German page is a good *month 2* idea: Germany already converts, at position ~6.7. |

---

## 6. How you'll know it's working

| Metric | Baseline (Aug–Nov) | Realistic 4-week signal | 3-month target |
|---|---|---|---|
| UK average position (core queries) | 14.6 | Moving toward ~10 | Top 7 |
| UK clicks per month | ~5 | Up | 3–4× baseline |
| UK click rate | 0.43% | Up | 1.5%+ |
| New destination pages ranking in the UK | n/a | Indexed, getting impressions | Top 10 for "Mauritius airport to [place]" |
| Gen-AI impressions (Search Console report, UK) | Record in Week 1 | Up | Clearly up |
| Prompt sheet: share of runs where you appear | Record in Week 1 | Small rise | Roughly double |
| Google reviews | Record in Week 1 | +5–10 | +25–40 |
| Bookings where customer says "UK" | Start tracking in Week 1 | Data exists | Main growth source |

**Be honest with yourself about timing:**

- **Weeks 1–4 build the base.** Rankings usually move 4–12 weeks after changes.
- **Your two weeks at UK #1 were most likely ranking volatility.** The goal is to earn stable top-5 positions for the destination and price searches, where aggregators are weakest, and steadily close the gap on the head term.
- **The fastest result comes from the upload in Week 1**, because Google is currently judging a 2024 site with fake reviews.

---

## 7. How this plan changed after reviewing my first draft

- **Draft 1 had about 15 hotel and destination pages.** I cut it to 3 destination pages first, plus 2 later only if they show demand, because of Google's May 2026 fan-out-farming guidance.
- **Draft 1 left off-site work to Week 4.** Reviews and listings now start in Week 1, because they're the slowest lever and the best predictor of AI visibility.
- **Draft 1 assumed hreflang and £ were the fix for the UK.** Hreflang does nothing for a single English site. £ is useful but conflicts with your euro rule, so it's now decision D1, not an assumption.
- **Draft 1 assumed BA and Air Mauritius fly from Heathrow and land early.** Research shows Air Mauritius moved to Gatwick. Flight times are now marked [CONFIRM].
- **Draft 1 measured with one-off AI checks.** These are unreliable (only 20–33% of answers repeat), so measurement is now 3 runs × 20 prompts, plus the booking form's country field. That field is the real proof of UK conversion.
- **Added an optional small UK Ads test (D7).** SEO takes months; this tests your UK-conversion belief within weeks.

---

## Sources (selection)

- Google, AI features and your website: https://developers.google.com/search/docs/appearance/ai-features
- Google, Optimizing for generative AI features (May 2026): https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google, Multi-regional sites (country signals): https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
- Google, ccTLD redirect announcement (Apr 2025): https://blog.google/products/search/country-code-top-level-domains/
- Google, Spam policies (doorway, scaled content): https://developers.google.com/search/docs/essentials/spam-policies
- Google, Gen-AI performance report (Jun 2026): https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports
- Ahrefs, AI Overview citations vs top 10 (Mar 2026): https://ahrefs.com/blog/ai-overview-citations-top-10/
- Ahrefs, brand mentions and AI visibility: https://ahrefs.com/blog/ai-brand-visibility-correlations/
- Ahrefs, why ChatGPT cites pages (Apr 2026): https://ahrefs.com/blog/why-chatgpt-cites-pages/
- Ahrefs, llms.txt study (May 2026): https://ahrefs.com/blog/llmstxt-study/
- BrightLocal, Local AI visibility study (Sep 2026): https://www.brightlocal.com/research/local-ai-visibility-study/
- Seer Interactive, AI Overview CTR impact (Sep 2025): https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update
- SEJ, FAQ rich results dropped (2026): https://www.searchenginejournal.com/google-drops-faq-rich-results-from-search/574429/
- SEJ, self-promotional listicles (2026): https://www.searchenginejournal.com/is-google-finally-cracking-down-on-self-promotional-listicles/566529/
- Bing Webmaster Tools AI Performance (Feb 2026): https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview
- Air Mauritius Gatwick route: https://www.airmauritius.com/en-gb/londongatwick
- UK competitor examples: https://www.suntransfers.com/mauritius-airport · https://www.hoppa.com/en/mauritius/sir-sewoosagur-ramgoolam-intl-airport · https://www.welcomepickups.com/mauritius/airport-taxi/

*Caveats:*

- *I couldn't view a live UK results page; my research tools search from the US. Confirm who ranks in the UK using a UK VPN or a rank tracker set to London.*
- *Core Web Vitals weren't measured (the PageSpeed quota was hit). Re-run PageSpeed Insights after the upload.*
