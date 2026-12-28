/**
 * Google Analytics 4 for the ClinixSummary marketing site.
 *
 * Measurement ID G-V468ELHHBD is the "ClinixSummary Web" stream.
 *
 * Design constraints from this repo:
 *   - The SPA shell lives in shell.html; generated pages inherit that tag.
 *   - The prerenderer serves the shell from http://127.0.0.1:<port>, so this
 *     module stays inert there: no banner in SSG HTML, no hits from the build.
 *   - Client-side routing uses history.pushState, so route changes send a
 *     GA4 page_view after the router has updated the document title.
 *   - There was no cookie banner. Analytics cookies load only after the
 *     visitor allows them; the choice is stored and can be changed on
 *     /privacy-choices/. Advertising signals stay off.
 */
const Analytics = (() => {
    const MEASUREMENT_ID = 'G-V468ELHHBD';
    const STORAGE_KEY = 'clinixsummary-analytics-consent';
    const DISABLE_FLAG = 'ga-disable-' + MEASUREMENT_ID;

    let started = false;
    let tagReady = false;
    let lastPageKey = '';
    let heldBannerReveal = null;

    function isPrerender() {
        // build/prerender.mjs binds the static server to 127.0.0.1.
        return location.hostname === '127.0.0.1';
    }

    function readConsent() {
        try {
            const value = localStorage.getItem(STORAGE_KEY);
            return value === 'granted' || value === 'denied' ? value : '';
        } catch (e) {
            return '';
        }
    }

    function writeConsent(value) {
        try { localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* private mode */ }
    }

    function tOr(key, fallback) {
        return (typeof t === 'function') ? t(key, fallback) : fallback;
    }

    function privacyChoicesHref() {
        const bp = window.BASEPATH || '';
        return (bp || '') + '/privacy-choices';
    }

    function gtag() {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push(arguments);
    }

    function clearAnalyticsCookies() {
        const host = location.hostname;
        const domains = ['', host, '.' + host];
        if (host.endsWith('clinixsummary.ai')) domains.push('.clinixsummary.ai');
        const names = document.cookie.split(';').map((part) => part.split('=')[0].trim()).filter((name) =>
            name === '_ga' || name === '_gid' || name.indexOf('_ga_') === 0
        );
        names.forEach((name) => {
            domains.forEach((domain) => {
                document.cookie = name + '=; Max-Age=0; Path=/' + (domain ? '; Domain=' + domain : '');
            });
        });
    }

    function loadTag() {
        if (tagReady) return;
        window[DISABLE_FLAG] = false;
        window.dataLayer = window.dataLayer || [];
        window.gtag = gtag;
        gtag('consent', 'default', {
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
            analytics_storage: 'granted'
        });
        gtag('js', new Date());
        gtag('config', MEASUREMENT_ID, {
            send_page_view: false,
            allow_google_signals: false,
            allow_ad_personalization_signals: false
        });
        if (!document.querySelector('script[data-cs-ga4]')) {
            const script = document.createElement('script');
            script.async = true;
            script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(MEASUREMENT_ID);
            script.setAttribute('data-cs-ga4', '1');
            document.head.appendChild(script);
        }
        tagReady = true;
    }

    function unloadTag() {
        window[DISABLE_FLAG] = true;
        if (typeof window.gtag === 'function') {
            window.gtag('consent', 'update', {
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                analytics_storage: 'denied'
            });
        }
        tagReady = false;
        lastPageKey = '';
        clearAnalyticsCookies();
    }

    function currentPageKey() {
        return location.pathname + location.search + '|' + document.title;
    }

    function sendPageView() {
        if (!tagReady || readConsent() !== 'granted') return;
        const key = currentPageKey();
        if (key === lastPageKey) return;
        lastPageKey = key;
        gtag('event', 'page_view', {
            page_title: document.title,
            page_location: location.href,
            page_path: location.pathname + location.search
        });
    }

    function bannerEl() {
        return document.getElementById('cookie-banner');
    }

    function hideBanner() {
        const el = bannerEl();
        if (el) el.remove();
    }

    function renderBanner() {
        if (isPrerender() || readConsent() || bannerEl()) return;
        const banner = document.createElement('div');
        banner.id = 'cookie-banner';
        banner.className = 'cookie-banner';
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-modal', 'false');
        banner.setAttribute('aria-labelledby', 'cookie-banner-title');
        banner.innerHTML =
            '<div class="cookie-banner-inner">'
            + '<div class="cookie-banner-copy">'
            + '<p id="cookie-banner-title" class="cookie-banner-title" data-i18n="cookie_banner.title">Analytics cookies</p>'
            + '<p class="cookie-banner-body"><span data-i18n="cookie_banner.body">We use Google Analytics to understand how this website is used. Analytics cookies load only if you allow them. Advertising cookies stay off.</span> '
            + '<a href="' + privacyChoicesHref() + '" data-i18n="cookie_banner.privacy_link">Privacy choices</a></p>'
            + '</div>'
            + '<div class="cookie-banner-actions">'
            + '<button type="button" class="btn-outline" data-cs-consent="denied" data-i18n="cookie_banner.reject">Reject</button>'
            + '<button type="button" class="btn-primary" data-cs-consent="granted" data-i18n="cookie_banner.accept">Allow analytics</button>'
            + '</div>'
            + '</div>';
        banner.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-cs-consent]');
            if (!btn) return;
            setConsent(btn.getAttribute('data-cs-consent'));
        });
        document.body.appendChild(banner);
        if (typeof I18n !== 'undefined' && I18n.ready) I18n.translatePage();
        holdOffHeroCta(banner);
    }

    // The banner must never sit over the hero's "Start free trial" on first
    // paint. CSS keeps it clear everywhere except very short phones (375x667:
    // the CTA ends ~120px above the bottom edge). There it waits for the first
    // scroll or page change. Nothing is lost by waiting: analytics stays off
    // until the visitor chooses.
    function holdOffHeroCta(banner) {
        const cta = document.querySelector('[data-i18n="hero.try_cta"]');
        if (!cta) return;
        const a = cta.getBoundingClientRect();
        const b = banner.getBoundingClientRect();
        const covers = a.bottom > b.top && a.top < b.bottom && a.right > b.left && a.left < b.right;
        if (!covers) return;
        banner.style.display = 'none';
        const reveal = () => {
            window.removeEventListener('scroll', reveal);
            heldBannerReveal = null;
            banner.style.display = '';
        };
        heldBannerReveal = reveal;
        window.addEventListener('scroll', reveal, { passive: true });
    }

    function statusKey(consent) {
        if (consent === 'granted') return ['privacy_choices.s4_status_granted', 'Analytics cookies are currently allowed.'];
        if (consent === 'denied') return ['privacy_choices.s4_status_denied', 'Analytics cookies are currently rejected.'];
        return ['privacy_choices.s4_status_unset', 'You have not chosen yet. Analytics cookies stay off until you allow them.'];
    }

    function bindPrivacyChoices() {
        const root = document.getElementById('analytics-consent-controls');
        if (!root) return;
        const consent = readConsent();
        const status = root.querySelector('[data-cs-consent-status]');
        if (status) {
            const pair = statusKey(consent);
            status.textContent = tOr(pair[0], pair[1]);
        }
        root.querySelectorAll('[data-cs-consent]').forEach((btn) => {
            btn.setAttribute('aria-pressed', String(btn.getAttribute('data-cs-consent') === consent));
        });
        if (root.getAttribute('data-cs-bound') === '1') return;
        root.setAttribute('data-cs-bound', '1');
        root.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-cs-consent]');
            if (!btn) return;
            setConsent(btn.getAttribute('data-cs-consent'));
        });
    }

    function setConsent(value) {
        if (value !== 'granted' && value !== 'denied') return;
        writeConsent(value);
        hideBanner();
        if (value === 'granted') {
            loadTag();
            sendPageView();
        } else {
            unloadTag();
        }
        bindPrivacyChoices();
    }

    function ensureBannerStyles() {
        if (document.getElementById('cs-analytics-style')) return;
        const style = document.createElement('style');
        style.id = 'cs-analytics-style';
        style.textContent = '.cookie-banner{position:fixed;left:16px;right:16px;bottom:16px;z-index:10000;background:#fff;border:1px solid #E6E6E6;border-radius:12px;box-shadow:0 12px 32px rgba(9,38,58,.16);font-family:Inter,system-ui,sans-serif;color:#09263a}.cookie-banner-inner{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;padding:16px 18px}.cookie-banner-title{font-size:14px;font-weight:600;margin:0 0 4px}.cookie-banner-body{font-size:13px;line-height:1.5;color:#526675;margin:0;max-width:720px}.cookie-banner-body a{color:#3BC5D6}.cookie-banner-actions{display:flex;flex-wrap:wrap;gap:8px}.cookie-banner .btn-primary,.cookie-banner .btn-outline{padding:10px 18px;border-radius:8px;font-size:14px;font-weight:500;cursor:pointer}.cookie-banner .btn-primary{background:#09263a;color:#fff;border:none}.cookie-banner .btn-outline{background:transparent;color:#09263a;border:1px solid #E6E6E6}@media(min-width:1024px){.cookie-banner{inset-inline-start:auto;inset-inline-end:16px;max-width:420px}.cookie-banner-inner{flex-direction:column;align-items:stretch;gap:12px}.cookie-banner-actions{justify-content:flex-end}}@media(max-width:768px){.cookie-banner{left:8px;right:8px;bottom:8px}.cookie-banner-inner{flex-direction:column;align-items:stretch;gap:10px;padding:12px 14px}.cookie-banner-title{display:none}.cookie-banner-body{font-size:12.5px;line-height:1.45}.cookie-banner-actions{flex-wrap:nowrap}.cookie-banner .cookie-banner-actions>*{flex:1;justify-content:center;padding:8px 12px}}@media(max-width:480px){.cookie-banner-inner{padding:10px 12px;gap:8px}.cookie-banner-body{font-size:12px;line-height:1.4}.cookie-banner .cookie-banner-actions>*{padding:6px 10px;font-size:13px}}';
        document.head.appendChild(style);
    }

    function start() {
        if (started || isPrerender()) return;
        started = true;
        ensureBannerStyles();
        if (readConsent() === 'granted') loadTag();
        else renderBanner();
        sendPageView();
        bindPrivacyChoices();
    }

    function onRouteChange() {
        if (isPrerender()) return;
        if (!started) return;
        if (typeof I18n !== 'undefined' && I18n.ready) {
            const banner = bannerEl();
            if (banner) I18n.translatePage();
        }
        if (heldBannerReveal) heldBannerReveal();
        sendPageView();
        bindPrivacyChoices();
    }

    return {
        start,
        onRouteChange,
        setConsent,
        get measurementId() { return MEASUREMENT_ID; }
    };
})();

// Standalone pages (baa.html, dpa.html, for-institutions) have no SPA boot.
// The marketing SPA calls Analytics.start() after i18n is ready.
(function autoStartStandalone() {
    function boot() {
        if (document.getElementById('app-content')) return;
        Analytics.start();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
})();
