/**
 * SSG output verifier — run after `npm run prerender` (v2, plan 2.5).
 *
 * Asserts, for every generated page:
 *   1. self-referential canonical (aliases → their target), correct origin;
 *   2. non-empty, reasonably unique <title>;
 *   3. reciprocal hreflang cluster (translated routes) / none (EN-only routes);
 *   4. correct <html lang> and dir (ar = rtl);
 *   5. real body content (#app-content non-empty);
 *   6. no build-host leakage (localhost / 127.0.0.1);
 *   7. internal route links carry the page's locale prefix + trailing slash;
 *   8-11. one H1, JSON-LD scoping (SoftwareApplication/Organization/
 *         MedicalWebPage/FAQPage);
 *   12. meta description present + unique per locale;
 *   13. exactly one parseable @graph with the stable entity @ids
 *       (#organization declared once, WebSite node, refs resolve);
 *   14. BreadcrumbList exactly on routes with a routeMeta.breadcrumb parent;
 *   15. robots directive matches the manifest (no stray noindex);
 *   16. no internal link points at a retired slug (build/slug-renames.json);
 *   17. rendered pricing on BOTH the homepage and /pricing/ agrees with
 *       data/facts.json (and retired price strings are gone) — the
 *       $18.99-vs-Stripe-$19.99 class of bug (GEO-CI-004);
 *   18. hand-built staticPages carry their declared robots directive;
 *   19. sitemap lastmod dates are valid, never in the future, and
 *       build/content-hashes.json matches the generated output;
 *   20. research landings (/whitepapers/<slug>) carry exactly one
 *       ScholarlyArticle with an author, a datePublished and an AUTHORED
 *       dateModified that neither precedes publication nor sits in the
 *       future (GEO-CI-008 / PAGE-RES-001);
 *   21. no production dependency on llms.txt — not in any generated page,
 *       not in robots.txt or sitemap.xml, and no such file at the root
 *       (GEO-CI-010). A policy gate: remove it deliberately if we ever
 *       decide to adopt llms.txt, rather than letting it drift in;
 *   22. every data-evidence-id resolves to an approved compliance record in
 *       data/facts.json, that record is inside its review cycle, and the
 *       review date shown on the page matches the store (GEO-CI-005 /
 *       CITE-003 / CITE-007);
 *   23. every generated page loads js/analytics.js (GA4 lives in that
 *       module; the measurement ID must be present there, and the
 *       prerender host must not bake a live gtag.js request into HTML).
 * Exits non-zero with a full report if anything fails.
 */
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CFG = JSON.parse(await readFile(path.join(ROOT, 'build', 'config.json'), 'utf8'));
const FACTS = JSON.parse(await readFile(path.join(ROOT, 'data', 'facts.json'), 'utf8'));
const RENAMES = JSON.parse(await readFile(path.join(ROOT, 'build', 'slug-renames.json'), 'utf8'));

const trail = (r) => (r === '/' ? '/' : r + '/');
const prefix = (l) => (l === CFG.defaultLocale ? '' : '/' + l);
const fileFor = (l, r) => path.join(ROOT, ...(l === CFG.defaultLocale ? [] : [l]), ...(r === '/' ? [] : r.slice(1).split('/')), 'index.html');
const routeLocales = (r) => (CFG.nonTranslatedRoutes.includes(r) ? [CFG.defaultLocale] : CFG.locales);

const problems = [];
const titles = new Map();
const descs = new Map();
let checked = 0;

const OLD_SLUGS = Object.keys(RENAMES);
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

for (const route of CFG.routes) {
  for (const locale of routeLocales(route)) {
    const fp = fileFor(locale, route);
    const label = `${locale} ${route}`;
    if (!existsSync(fp)) { problems.push(`${label}: MISSING FILE ${fp}`); continue; }
    const html = await readFile(fp, 'utf8');
    checked++;

    // 1. canonical
    const aliasTarget = CFG.aliasRoutes[route] || null;
    const wantCanonical = CFG.origin + prefix(locale) + trail(aliasTarget || route);
    const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
    if (canonical !== wantCanonical) problems.push(`${label}: canonical "${canonical}" ≠ "${wantCanonical}"`);

    // 2. title
    const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
    if (!title.trim()) problems.push(`${label}: empty <title>`);
    const tKey = locale + '|' + title;
    if (!aliasTarget) {
      if (titles.has(tKey)) problems.push(`${label}: duplicate title with ${titles.get(tKey)}: "${title}"`);
      else titles.set(tKey, label);
    }

    // 3. hreflang
    const hreflangs = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
    const routeIsNoindex = (((CFG.routeMeta || {})[route]) || {}).robots === 'noindex';
    if (aliasTarget || routeIsNoindex || CFG.nonTranslatedRoutes.includes(route)) {
      if (hreflangs.length) problems.push(`${label}: unexpected hreflang cluster on ${aliasTarget ? 'alias' : 'EN-only'} route`);
    } else {
      const want = new Map(CFG.locales.map(l => [(CFG.hreflang || {})[l] || l, CFG.origin + prefix(l) + trail(route)]));
      want.set('x-default', CFG.origin + trail(route));
      for (const [, lang, href] of hreflangs) {
        if (!want.has(lang)) problems.push(`${label}: stray hreflang ${lang}`);
        else if (want.get(lang) !== href) problems.push(`${label}: hreflang ${lang} → "${href}" ≠ "${want.get(lang)}"`);
        want.delete(lang);
      }
      for (const [lang] of want) problems.push(`${label}: missing hreflang ${lang}`);
    }

    // 4. lang / dir
    const langAttr = (html.match(/<html[^>]*\blang="([^"]+)"/) || [])[1];
    const wantLang = (CFG.htmlLang || {})[locale] || locale;
    if (langAttr !== wantLang) problems.push(`${label}: <html lang="${langAttr}"> ≠ ${wantLang}`);
    const dir = (html.match(/<html[^>]*\bdir="([^"]+)"/) || [])[1];
    const wantDir = locale === 'ar' ? 'rtl' : 'ltr';
    if (dir !== wantDir) problems.push(`${label}: dir="${dir}" ≠ ${wantDir}`);

    // 5. content
    const appContent = (html.match(/<main id="app-content"[^>]*>([\s\S]*?)<\/main>/) || [])[1] || '';
    if (appContent.replace(/\s/g, '').length < 200) problems.push(`${label}: #app-content looks empty (${appContent.length} chars)`);

    // 6. host leakage
    if (/localhost|127\.0\.0\.1/.test(html)) problems.push(`${label}: build-host URL leaked into output`);

    // 23. GA4 loader present; prerender must not inline the Google tag
    if (!/src="\/js\/analytics\.js(?:\?v=[0-9a-f]+)?"/.test(html)) {
      problems.push(`${label}: missing js/analytics.js`);
    }
    if (/googletagmanager\.com\/gtag\/js/.test(html)) {
      problems.push(`${label}: prerender baked a live gtag.js request into HTML`);
    }
    if (/id="cookie-banner"/.test(html)) {
      problems.push(`${label}: cookie banner was captured into prerendered HTML`);
    }

    // 7. internal link form (spot check: no un-prefixed known-route hrefs on locale pages)
    if (locale !== CFG.defaultLocale) {
      for (const r of CFG.routes) {
        if (r === '/' || CFG.nonTranslatedRoutes.includes(r)) continue;
        if (new RegExp(`href="${r}"`).test(html)) { problems.push(`${label}: un-prefixed internal link href="${r}"`); break; }
      }
    }

    // 8. exactly one <h1> inside the rendered content
    const h1Count = (appContent.match(/<h1[\s>]/g) || []).length;
    if (h1Count !== 1) problems.push(`${label}: ${h1Count} <h1> in #app-content (want exactly 1)`);

    // 9. structured data scoping - the full SoftwareApplication node lives on
    // the category-owner page (Phase 3); everywhere else references its @id.
    const SW_HOME = '/ai-medical-scribe';
    const swAppCount = (html.match(/"@type":\s*"SoftwareApplication"/g) || []).length;
    if (route === SW_HOME && swAppCount !== 1) problems.push(`${label}: SoftwareApplication JSON-LD count ${swAppCount} on the category page (want 1)`);
    if (route !== SW_HOME && swAppCount !== 0) problems.push(`${label}: SoftwareApplication JSON-LD leaked off the category page`);
    if (!/"@type":\s*"Organization"/.test(html)) problems.push(`${label}: missing Organization JSON-LD`);
    const isMedical = CFG.medicalRoutes.includes(route);
    const hasMedical = /"@type":\s*"MedicalWebPage"/.test(html);
    if (isMedical && !hasMedical) problems.push(`${label}: missing MedicalWebPage JSON-LD`);
    if (!isMedical && hasMedical) problems.push(`${label}: unexpected MedicalWebPage JSON-LD`);

    // 10. og:image absolute + card
    if (!html.includes(`property="og:image" content="${CFG.origin}${CFG.ogImage}"`)) {
      problems.push(`${label}: og:image is not the absolute share card`);
    }

    // 11. FAQPage JSON-LD present (with 4 Q&As) exactly on faqRoutes
    const isFaqRoute = (CFG.faqRoutes || []).includes(route);
    const hasFaqLd = /"@type":"FAQPage"/.test(html);
    if (isFaqRoute && !hasFaqLd) problems.push(`${label}: missing FAQPage JSON-LD`);
    if (!isFaqRoute && hasFaqLd) problems.push(`${label}: unexpected FAQPage JSON-LD`);
    if (isFaqRoute) {
      const qCount = (html.match(/"@type":"Question"/g) || []).length;
      if (qCount !== 4) problems.push(`${label}: FAQPage has ${qCount} questions (want 4)`);
    }

    // 12. meta description present + unique per locale (aliases mirror their target)
    const metaDesc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
    if (!metaDesc.trim()) problems.push(`${label}: empty meta description`);
    if (!aliasTarget) {
      const dKey = locale + '|' + metaDesc;
      if (descs.has(dKey)) problems.push(`${label}: duplicate description with ${descs.get(dKey)}`);
      else descs.set(dKey, label);
    }

    // 13. entity graph: exactly one parseable @graph with stable @ids
    const ldTexts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => m[1]);
    let graph = null;
    for (const t of ldTexts) {
      try {
        const data = JSON.parse(t);
        if (data['@graph']) { graph = graph === null ? data['@graph'] : 'MULTIPLE'; }
      } catch { problems.push(`${label}: unparseable JSON-LD block`); }
    }
    if (graph === null) problems.push(`${label}: no @graph JSON-LD block`);
    else if (graph === 'MULTIPLE') problems.push(`${label}: more than one @graph block`);
    else {
      const orgs = graph.filter(n => n['@type'] === 'Organization');
      if (orgs.length !== 1) problems.push(`${label}: ${orgs.length} full Organization nodes (want exactly 1)`);
      else {
        if (orgs[0]['@id'] !== FACTS.entityIds.organization) problems.push(`${label}: Organization @id "${orgs[0]['@id']}"`);
        if (JSON.stringify(orgs[0].sameAs) !== JSON.stringify(FACTS.org.sameAs)) problems.push(`${label}: Organization sameAs drifted from facts.json`);
      }
      const sites = graph.filter(n => n['@type'] === 'WebSite');
      if (sites.length !== 1) problems.push(`${label}: ${sites.length} WebSite nodes (want 1)`);
      else {
        if (sites[0]['@id'] !== FACTS.entityIds.website) problems.push(`${label}: WebSite @id "${sites[0]['@id']}"`);
        if ((sites[0].publisher || {})['@id'] !== FACTS.entityIds.organization) problems.push(`${label}: WebSite publisher does not reference #organization`);
      }
      const sw = graph.find(n => n['@type'] === 'SoftwareApplication');
      if (route === '/ai-medical-scribe') {
        if (!sw) problems.push(`${label}: category page graph lacks SoftwareApplication`);
        else {
          if (sw['@id'] !== FACTS.entityIds.software) problems.push(`${label}: software @id "${sw['@id']}"`);
          const o = sw.offers || {};
          if (o.priceCurrency !== FACTS.pricing.currency
            || o.lowPrice !== String(FACTS.pricing.lowPrice)
            || o.highPrice !== String(FACTS.pricing.highPrice)
            || o.offerCount !== String(FACTS.pricing.offerCount)) {
            problems.push(`${label}: SoftwareApplication offers disagree with facts.json (${JSON.stringify(o)})`);
          }
          if ((sw.provider || {})['@id'] !== FACTS.entityIds.organization) problems.push(`${label}: software provider does not reference #organization`);
        }
      }
      if (route === '/' && sites.length === 1
        && ((sites[0].about || {})['@id'] !== FACTS.entityIds.software)) {
        problems.push(`${label}: homepage WebSite.about must reference the software @id (Phase 3 moved the full node)`);
      }
      const med = graph.find(n => n['@type'] === 'MedicalWebPage');
      if (med) {
        if ((med.isPartOf || {})['@id'] !== FACTS.entityIds.website) problems.push(`${label}: MedicalWebPage isPartOf missing/wrong`);
        if ((med.about || {})['@id'] !== FACTS.entityIds.software) problems.push(`${label}: MedicalWebPage about missing/wrong`);
      }

      // 14. BreadcrumbList exactly on routes with a manifest breadcrumb parent
      const wantCrumb = !!((CFG.routeMeta || {})[route] || {}).breadcrumb;
      const crumb = graph.find(n => n['@type'] === 'BreadcrumbList');
      if (wantCrumb && !crumb) problems.push(`${label}: missing BreadcrumbList`);
      if (!wantCrumb && crumb) problems.push(`${label}: unexpected BreadcrumbList`);
      if (crumb) {
        const items = crumb.itemListElement || [];
        if (items.length !== 3) problems.push(`${label}: BreadcrumbList has ${items.length} items (want 3)`);
        else {
          if (items[2].item !== wantCanonical) problems.push(`${label}: breadcrumb leaf "${items[2].item}" ≠ canonical`);
          if (items.some(i => !i.name || !String(i.name).trim())) problems.push(`${label}: breadcrumb item with empty name`);
        }
      }
    }

    // 15. robots directive matches the manifest
    const routeRobots = (((CFG.routeMeta || {})[route] || {}).robots) || 'index';
    const robotsMeta = (html.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || null;
    if (routeRobots === 'noindex' && (!robotsMeta || !robotsMeta.includes('noindex'))) {
      problems.push(`${label}: manifest says noindex but page has no noindex robots meta`);
    }
    if (routeRobots !== 'noindex' && robotsMeta && robotsMeta.includes('noindex')) {
      problems.push(`${label}: stray noindex robots meta on an indexable route`);
    }

    // 16. no internal link resurrects a retired slug (they cost a 301 hop)
    for (const old of OLD_SLUGS) {
      if (new RegExp(`href="(?:/(?:${CFG.locales.join('|')}))?${escapeRe(old)}(?:/|")`).test(html)) {
        problems.push(`${label}: internal link to retired slug ${old}`);
        break;
      }
    }

    // 20. GEO-CI-008 / PAGE-RES-001: research landings carry a complete
    // ScholarlyArticle. dateModified must be present, not precede publication
    // and not be in the future. It is AUTHORED (WP_ARTICLES.modified), never
    // derived from the content hash — see the note in build/prerender.mjs.
    if (route.startsWith('/whitepapers/') && Array.isArray(graph)) {
      const arts = graph.filter(n => n['@type'] === 'ScholarlyArticle');
      if (arts.length !== 1) {
        problems.push(`${label}: ${arts.length} ScholarlyArticle nodes (want exactly 1)`);
      } else {
        const a = arts[0];
        if (!Array.isArray(a.author) || a.author.length === 0) problems.push(`${label}: ScholarlyArticle has no author`);
        if (!a.datePublished) problems.push(`${label}: ScholarlyArticle missing datePublished`);
        if (!a.dateModified) problems.push(`${label}: ScholarlyArticle missing dateModified`);
        if (a.datePublished && a.dateModified) {
          // Dates carry mixed precision (published YYYY-MM, modified YYYY-MM-DD),
          // so pad before comparing or a same-month pair sorts wrongly.
          const pad = (d) => (d.length === 7 ? d + '-01' : d);
          const today = new Date().toISOString().slice(0, 10);
          if (pad(a.dateModified) < pad(a.datePublished)) problems.push(`${label}: dateModified ${a.dateModified} precedes datePublished ${a.datePublished}`);
          if (pad(a.dateModified) > today) problems.push(`${label}: dateModified ${a.dateModified} is in the future`);
        }
      }
    }

    // 17. rendered pricing agrees with the facts store (GEO-CI-004).
    // Both pages that carry plan cards are checked. The gate was written in
    // Phase 2, when the homepage was the only one — /pricing/ arrived two
    // commits later in Phase 4.1 and nobody widened this, so the dedicated
    // pricing page has been unguarded against exactly the $18.99-vs-$19.99
    // drift this exists to catch. Explicit allowlist, not "any route with a
    // price": /ai-medical-scribe carries a single "from" price and would fail
    // four plans out of five, and /roi-calculator is an alias of / that would
    // be picked up implicitly rather than deliberately.
    const PRICE_PAGES = ['/', '/pricing'];
    if (PRICE_PAGES.includes(route)) {
      for (const plan of FACTS.pricing.plans) {
        if (plan.pricePerMonth === 0) continue;
        const priceStr = '$' + plan.pricePerMonth;
        if (!appContent.includes(priceStr)) problems.push(`${label}: does not show ${plan.name} at ${priceStr}`);
      }
    }

    // 22. GEO-CI-005 / CITE-003 / CITE-007: every trust-sensitive claim block
    // references an approved, non-expired evidence record, and the review date
    // it displays matches the store.
    //
    // The date is authored in data/facts.json but RENDERED as a literal in the
    // page template, so without the drift half of this check the two separate
    // silently and the page goes on asserting a review that never happened -
    // which is worse than showing no date at all, because it looks diligent.
    const evidenceIds = [...html.matchAll(/data-evidence-id="([^"]+)"/g)].map((m) => m[1]);
    if (evidenceIds.length) {
      const records = new Map((FACTS.compliance || []).map((c) => [c.id, c]));
      const cycle = FACTS.complianceReviewCycleMonths || 12;
      const now = new Date();
      const referenced = [];
      for (const id of new Set(evidenceIds)) {
        const rec = records.get(id);
        if (!rec) {
          problems.push(`${label}: data-evidence-id="${id}" resolves to no record in facts.json compliance[]`);
          continue;
        }
        referenced.push(rec);
        const expires = new Date(rec.reviewedAt + 'T00:00:00Z');
        expires.setUTCMonth(expires.getUTCMonth() + cycle);
        if (expires < now) {
          problems.push(`${label}: evidence "${id}" last reviewed ${rec.reviewedAt}, past its ${cycle}-month review cycle — re-review the claim or remove it`);
        }
      }
      const shown = (html.match(/class="evidence-meta"[\s\S]{0,400}?<time datetime="(\d{4}-\d{2}-\d{2})"/) || [])[1];
      const newest = referenced.map((r) => r.reviewedAt).sort().pop();
      if (shown && newest && shown !== newest) {
        problems.push(`${label}: displays "last reviewed ${shown}" but facts.json says ${newest}`);
      }
    }

    // 21. GEO-CI-010: no production dependency on llms.txt, per page.
    if (html.includes('llms.txt')) {
      problems.push(`${label}: references llms.txt (GEO-CI-010 — see the note at the one-shot check below)`);
    }
    for (const retired of (FACTS.pricing.retiredPriceStrings || [])) {
      if (html.includes(retired)) problems.push(`${label}: retired price string "${retired}" still on the page`);
    }
  }
}

// ── TPL-SPEC-001 duplication guardrail (plan 4.4) — WARNING ONLY ────────
// Specialty pages must differentiate; identical body paragraphs across two
// specialty pages are the doorway-page smell the spec warns about. Warns
// (does not fail) so genuine shared boilerplate can be reviewed, not blocked.
{
    const paraOwner = new Map();
    const dupes = [];
    for (const route of CFG.medicalRoutes) {
        const fp = fileFor(CFG.defaultLocale, route);
        if (!existsSync(fp)) continue;
        const html = await readFile(fp, 'utf8');
        const main = (html.match(/<main id="app-content"[^>]*>([\s\S]*?)<\/main>/) || [])[1] || '';
        for (const [, text] of main.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)) {
            const norm = text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
            if (norm.length < 80) continue;
            if (paraOwner.has(norm) && paraOwner.get(norm) !== route) {
                dupes.push(`"${norm.slice(0, 70)}..." on ${paraOwner.get(norm)} AND ${route}`);
            } else {
                paraOwner.set(norm, route);
            }
        }
    }
    if (dupes.length) {
        console.warn(`WARN TPL-SPEC-001: ${dupes.length} identical paragraph(s) across specialty pages:`);
        for (const d of dupes.slice(0, 10)) console.warn('  ~ ' + d);
    }
}

// ── hand-built static pages under management (manifest v2) ──────────────
for (const [rel, wantRobots] of Object.entries(CFG.staticPages || {})) {
  const fp = path.join(ROOT, ...rel.split('/'));
  if (!existsSync(fp)) { problems.push(`staticPages: ${rel} MISSING`); continue; }
  const html = await readFile(fp, 'utf8');
  const m = (html.match(/<meta name="robots" content="([^"]*)"/) || [])[1];
  if (m !== wantRobots) problems.push(`staticPages: ${rel} robots "${m}" ≠ declared "${wantRobots}"`);
}

// ── sitemap.xml validation ─────────────────────────────────────────────
{
  const smPath = path.join(ROOT, 'sitemap.xml');
  if (!existsSync(smPath)) problems.push('sitemap.xml: MISSING');
  else {
    const sm = await readFile(smPath, 'utf8');
    const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
    const locSet = new Set(locs);
    if (locSet.size !== locs.length) problems.push('sitemap.xml: duplicate <loc> entries');
    for (const route of CFG.routes) {
      const isNoindex = (((CFG.routeMeta || {})[route]) || {}).robots === 'noindex';
      if (CFG.aliasRoutes[route] || isNoindex) {
        for (const l of CFG.locales) {
          if (locSet.has(CFG.origin + prefix(l) + trail(route))) {
            problems.push(`sitemap.xml: ${isNoindex ? 'noindex' : 'alias'} route ${route} must not be listed`);
          }
        }
        continue;
      }
      for (const l of routeLocales(route)) {
        const u = CFG.origin + prefix(l) + trail(route);
        if (!locSet.has(u)) problems.push(`sitemap.xml: missing ${u}`);
        locSet.delete(u);
      }
    }
    for (const extra of locSet) problems.push(`sitemap.xml: unexpected URL ${extra}`);

    // 19. honest lastmod: valid dates, never in the future, and the committed
    // hash store matches the generated output (drift = sitemap.mjs was not
    // re-run after prerender, so lastmod no longer reflects reality).
    const today = new Date().toISOString().slice(0, 10);
    for (const [, lm] of sm.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(lm)) { problems.push(`sitemap.xml: malformed lastmod "${lm}"`); break; }
      if (lm > today) { problems.push(`sitemap.xml: future lastmod "${lm}"`); break; }
    }
    const storePath = path.join(ROOT, 'build', 'content-hashes.json');
    if (!existsSync(storePath)) problems.push('build/content-hashes.json: MISSING (run npm run sitemap after prerender)');
    else {
      const store = JSON.parse(await readFile(storePath, 'utf8'));
      let drift = 0;
      for (const route of CFG.routes) {
        if (CFG.aliasRoutes[route]) continue;
        if ((((CFG.routeMeta || {})[route]) || {}).robots === 'noindex') continue;
        for (const l of routeLocales(route)) {
          const u = CFG.origin + prefix(l) + trail(route);
          const fp = fileFor(l, route);
          if (!existsSync(fp)) continue;
          let h = await readFile(fp, 'utf8');
          if ((CFG.apiContentRoutes || []).includes(route)) h = (h.match(/<head[\s\S]*?<\/head>/) || [h])[0];
          h = h.replace(/\?v=[0-9a-f]{10}/g, '');
          const hash = createHash('sha1').update(h).digest('hex');
          if (!store[u] || store[u].hash !== hash) drift++;
        }
      }
      if (drift) problems.push(`content-hashes.json: ${drift} page(s) drifted from the store - re-run npm run sitemap after prerender`);
    }
  }
  if (!existsSync(path.join(ROOT, 'images', 'og-card.png'))) problems.push('images/og-card.png: MISSING');
}

// ── 21. GEO-CI-010: no production dependency on llms.txt ────────────────
// THIS IS A POLICY GATE, NOT A BUG DETECTOR. llms.txt is an unratified
// proposal that no major crawler consumes, and the spec is explicit that no
// production requirement may depend on it. Crawler policy for this site lives
// in build/crawler-policy.json and is emitted to robots.txt by build/robots.mjs.
// If the ecosystem changes and we decide to adopt it, REMOVE this check
// deliberately as part of that decision - do not let the file drift in
// unnoticed, and do not delete the check to make a red build go away.
{
  for (const f of ['robots.txt', 'sitemap.xml']) {
    const p = path.join(ROOT, f);
    if (existsSync(p) && (await readFile(p, 'utf8')).includes('llms.txt')) {
      problems.push(`${f}: references llms.txt (GEO-CI-010: no production dependency on llms.txt)`);
    }
  }
  if (existsSync(path.join(ROOT, 'llms.txt'))) {
    problems.push('llms.txt exists at the site root (GEO-CI-010) — it is unratified and unconsumed; crawler policy belongs in build/crawler-policy.json');
  }
}

{
  const analyticsPath = path.join(ROOT, 'js', 'analytics.js');
  if (!existsSync(analyticsPath)) {
    problems.push('js/analytics.js is missing');
  } else {
    const analyticsSrc = await readFile(analyticsPath, 'utf8');
    if (!analyticsSrc.includes('G-V468ELHHBD')) {
      problems.push('js/analytics.js does not contain measurement ID G-V468ELHHBD');
    }
  }
  const shell = await readFile(path.join(ROOT, 'shell.html'), 'utf8');
  if (!shell.includes('js/analytics.js')) {
    problems.push('shell.html does not load js/analytics.js');
  }
}

console.log(`Verified ${checked} generated pages.`);
if (problems.length) {
  console.error(`\n${problems.length} PROBLEM(S):`);
  for (const p of problems) console.error('  - ' + p);
  process.exit(1);
}
console.log('All checks passed.');
