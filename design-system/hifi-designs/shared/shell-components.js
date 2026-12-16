/**
 * shell-components.js
 * Custom elements for the management-shell anatomy.
 * No Shadow DOM — renders directly into the light DOM so management-shell.css applies normally.
 *
 * Icons come from the SVG registry at /design-system/icons/ via the
 * <jimdo-icon name="…"> component (single source of truth — no duplicated path data here).
 *
 * Usage:
 *   <script type="module" src="/flows-prototype/design-system/hifi-designs/shared/shell-components.js"></script>
 *
 *   <jimdo-topbar></jimdo-topbar>
 *   <jimdo-topbar variant="extended"></jimdo-topbar>
 *   <jimdo-sidebar product="flows" active="flows"></jimdo-sidebar>
 *   <jimdo-sidebar product="flows" active="flows" variant="contextual" back-label="More from Jimdo" title="Flows"></jimdo-sidebar>
 *
 * jimdo-topbar attributes:
 *   variant   — "extended" adds bell + account dropdown (default: standard account button only)
 *   companion — boolean: adds the gradient "Companion AI" button before the account button
 *
 * jimdo-sidebar attributes:
 *   product      — "flows" (default) | "jimdo" | "bookings"
 *   active       — nav item id to mark as current page
 *   variant      — "contextual" adds back-link + section title above nav items
 *   back-label   — text for the back-link (default: "More from Jimdo")
 *   back-product — product slug to navigate to when the back-link is clicked (cross-nav)
 *   back-screen  — optional screen file basename for the back-link target (e.g. "main-navigation.html")
 *   title        — section title above nav items (default: product name)
 *   show-items   — comma-separated id filter (flows only) e.g. "flows,solo-pages,legal-privacy"
 *   hide-icons   — boolean: render text-only nav items (no leading icon)
 *   marker       — boolean: with hide-icons, keep the active fill + blue bar
 *                  (Figma 11769:68383). Omit for the flat treatment (15841:70239).
 *   labels       — per-instance label overrides, semicolon-separated "id=Label" pairs
 *                  e.g. labels="flows=Bio Page"
 *   targets      — per-instance nav-target overrides, same k=v;k=v form
 *                  e.g. targets="flows=flows/bio-page-home.html"
 *
 * Active IDs per product:
 *   flows    : "flows" | "legal-privacy" | "business-profile"
 *   jimdo    : "dashboard" | "website" | "analytics" | "settings"
 *   bookings : "events" | "schedule" | "settings"
 */

import { iconTag } from './jimdo-icon.js';

/* ─── Nav configs ─────────────────────────────────────────────────────────── */

const FLOWS_NAV = {
  product: [
    { id: 'flows',            label: 'Home',               phrase: 'nav.home',           iconName: 'home-11',         screen: 'flows/ai-suggestions.html' },
    { id: 'buttons',          label: 'Buttons',            phrase: 'nav.buttons',        iconName: 'tap-01',          screen: 'flows/buttons-solo-pages.html' },
    { id: 'solo-pages',       label: 'Action Pages',       phrase: 'nav.actionPages',    iconName: 'smart-phone-01',  screen: 'flows/solo-pages.html' },
    { id: 'design',           label: 'Design',             phrase: 'nav.design',         iconName: 'paint-board',     screen: 'flows/design.html' },
    { id: 'legal-privacy',    label: 'Legal &amp; Privacy', phrase: 'legalPages.heading', iconName: 'shield', screen: 'flows/legal-privacy.html' },
    { id: 'business-profile', label: 'Business Profile',   phrase: '',                   iconName: 'user-03' },
  ],
  account: [
    { id: 'help',     label: 'Help',     phrase: '', iconName: 'help-circle' },
    { id: 'projects', label: 'Projects', phrase: '', iconName: 'globe-02' },
  ],
};

// Jimdo platform nav — full 12-item product switcher.
// hasChevron: true = expandable sub-nav exists. badge: string = trailing badge label.
// crossProduct: product slug → fires a cross-nav postMessage to the dashboard when clicked.
// crossScreen: page path relative to /pages/ → deeplinks the workbench on arrival.
const JIMDO_NAV = [
  { id: 'dashboard',        label: 'Dashboard',       phrase: 'core.main-nav.dashboard',        iconName: 'home-11' },
  { id: 'website-builder',  label: 'Website Builder', phrase: 'core.main-nav.website-builder',  iconName: 'layout-grid',    hasChevron: true },
  { id: 'flows',            label: 'Flows',            phrase: 'core.main-nav.flows',            iconName: 'orthogonal-edge', hasChevron: true, crossProduct: 'flows',    crossScreen: 'flows/landing-in-product.html' },
  { id: 'store',            label: 'Store',            phrase: 'core.main-nav.store',            iconName: 'store-02',       hasChevron: true },
  { id: 'bookings',         label: 'Bookings',         phrase: 'core.main-nav.bookings',         iconName: 'calendar-02',    hasChevron: true, crossProduct: 'bookings', crossScreen: 'bookings/landing-in-product.html' },
  { id: 'smart-forms',      label: 'Smart Forms',      phrase: 'core.main-nav.smart-forms',      iconName: 'file-lines' },
  { id: 'statistics',       label: 'Statistics',       phrase: 'core.main-nav.statistics',       iconName: 'analytics-01',   hasChevron: true },
  { id: 'marketing',        label: 'Marketing',        phrase: 'core.main-nav.marketing',        iconName: 'megaphone-03',   hasChevron: true },
  { id: 'contacts',         label: 'Contacts',         phrase: 'core.main-nav.contacts',         iconName: 'contact-01',     hasChevron: true },
  { id: 'email',            label: 'Email',            phrase: 'core.main-nav.email',            iconName: 'mail',           hasChevron: true },
  { id: 'payments',         label: 'Payments',         phrase: 'core.main-nav.payments',         iconName: 'wallet-01',      hasChevron: true, badge: 'NEW', badgePhrase: 'core.main-nav.payments-badge', crossProduct: 'payments', crossScreenId: 'scr-201' },
  { id: 'business-profile', label: 'Business Profile', phrase: 'core.main-nav.business-profile', iconName: 'briefcase-01' },
];

// Bookings product nav.
// `screen` is the data-nav-to target (relative to design-system/hifi-designs/pages/),
// picked up by prototype-nav.js so clicks navigate the iframe within Bookings.
const BOOKINGS_NAV = {
  product: [
    { id: 'events',   label: 'Events',   phrase: 'bookings.nav.events',   iconName: 'calendar-02',  screen: 'bookings/events-list.html' },
    { id: 'schedule', label: 'Schedule', phrase: 'bookings.nav.schedule', iconName: 'clock-02',     screen: 'bookings/schedule.html' },
    { id: 'settings', label: 'Settings', phrase: 'bookings.nav.settings', iconName: 'settings-02',  screen: 'bookings/settings.html' },
  ],
  account: [
    { id: 'help',     label: 'Help',     phrase: '', iconName: 'help-circle' },
    { id: 'projects', label: 'Projects', phrase: '', iconName: 'globe-02' },
  ],
};

// Sub-nav configs for Jimdo platform nav items with hasChevron: true.
// Keyed by the JIMDO_NAV item id. Clicking a chevron item slides to this panel.
const JIMDO_SUB_NAVS = {
  'website-builder': {
    title: 'Website Builder',
    items: [
      { id: 'wb-pages',    label: 'Pages',    phrase: 'websiteBuilder.nav.pages',    iconName: 'file-02' },
      { id: 'wb-design',   label: 'Design',   phrase: 'websiteBuilder.nav.design',   iconName: 'layout-grid' },
      { id: 'wb-settings', label: 'Settings', phrase: 'websiteBuilder.nav.settings', iconName: 'settings-02' },
    ],
  },
  'flows': {
    title: 'Flows',
    items: [
      { id: 'flows-home',    label: 'Home',            phrase: 'nav.home',           iconName: 'home-11', crossProduct: 'flows', crossScreen: 'flows/landing-in-product.html' },
      { id: 'legal-privacy', label: 'Legal &amp; Privacy', phrase: 'legalPages.heading', iconName: 'file-02' },
    ],
  },
  'store': {
    title: 'Store',
    items: [
      { id: 'store-products', label: 'Products', phrase: 'store.nav.products', iconName: 'store-02' },
      { id: 'store-orders',   label: 'Orders',   phrase: 'store.nav.orders',   iconName: 'file-lines' },
      { id: 'store-settings', label: 'Settings', phrase: 'store.nav.settings', iconName: 'settings-02' },
    ],
  },
  'bookings': {
    title: 'Bookings',
    items: [
      { id: 'bookings-home',     label: 'Events',   phrase: 'bookings.nav.events',   iconName: 'calendar-02', crossProduct: 'bookings', crossScreen: 'bookings/landing-in-product.html' },
      { id: 'bookings-schedule', label: 'Schedule', phrase: 'bookings.nav.schedule', iconName: 'clock-02' },
      { id: 'bookings-settings', label: 'Settings', phrase: 'bookings.nav.settings', iconName: 'settings-02' },
    ],
  },
  'statistics': {
    title: 'Statistics',
    items: [
      { id: 'stats-overview',  label: 'Overview',  phrase: 'stats.nav.overview',  iconName: 'analytics-01' },
      { id: 'stats-visitors',  label: 'Visitors',  phrase: 'stats.nav.visitors',  iconName: 'user-03' },
      { id: 'stats-reports',   label: 'Reports',   phrase: 'stats.nav.reports',   iconName: 'file-02' },
    ],
  },
  'marketing': {
    title: 'Marketing',
    items: [
      { id: 'mktg-seo',    label: 'SEO',     phrase: 'marketing.nav.seo',    iconName: 'globe-02' },
      { id: 'mktg-social', label: 'Social',  phrase: 'marketing.nav.social', iconName: 'megaphone-03' },
      { id: 'mktg-email',  label: 'Email',   phrase: 'marketing.nav.email',  iconName: 'mail' },
    ],
  },
  'contacts': {
    title: 'Contacts',
    items: [
      { id: 'contacts-all',    label: 'All contacts', phrase: 'contacts.nav.list',   iconName: 'contact-01' },
      { id: 'contacts-groups', label: 'Groups',        phrase: 'contacts.nav.groups', iconName: 'user-03' },
    ],
  },
  'email': {
    title: 'Email',
    items: [
      { id: 'email-campaigns',   label: 'Campaigns',   phrase: 'email.nav.campaigns',   iconName: 'mail' },
      { id: 'email-templates',   label: 'Templates',   phrase: 'email.nav.templates',   iconName: 'file-02' },
      { id: 'email-subscribers', label: 'Subscribers', phrase: 'email.nav.subscribers', iconName: 'user-03' },
    ],
  },
  'payments': {
    title: 'Payments',
    items: [
      { id: 'pay-overview',      label: 'Overview',     phrase: 'payments.nav.overview',     iconName: 'wallet-01' },
      { id: 'pay-transactions',  label: 'Transactions', phrase: 'payments.nav.transactions', iconName: 'file-lines' },
      { id: 'pay-settings',      label: 'Settings',     phrase: 'payments.nav.settings',     iconName: 'settings-02' },
    ],
  },
};

/* ─── Shared topbar HTML helpers ─────────────────────────────────────────── */
/* Jimdo brand logos are kept inline — they are not generic icons and have
   custom viewBoxes (24×24 compact J, 650×241 wordmark with bordered frame). */

const TOPBAR_LOGOS = `
  <div class="topbar-close-icon" aria-hidden="true">
    ${iconTag('cancel-01')}
  </div>
  <div class="jimdo-logo jimdo-logo--compact" aria-label="Jimdo">
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill="currentColor" fill-rule="evenodd" d="M12 22.8c5.965 0 10.8-4.835 10.8-10.8 0-5.965-4.835-10.8-10.8-10.8C6.035 1.2 1.2 6.035 1.2 12c0 5.965 4.835 10.8 10.8 10.8Zm1.334-16.82h3.02v7.31a5.13 5.13 0 0 1-10.26 0h3.02a2.11 2.11 0 0 0 4.221 0V5.98Z"/>
    </svg>
  </div>
  <div class="jimdo-logo jimdo-logo--wordmark" aria-label="Jimdo">
    <svg viewBox="0 0 650 241" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M536 64.9905C505.071 64.9905 480 89.8375 480 120.49C480 151.143 505.071 175.99 536 175.99C566.929 175.99 592 151.143 592 120.49C592.01 89.8474 566.929 64.9905 536 64.9905ZM536 151.621C518.656 151.621 504.589 137.689 504.589 120.49C504.589 103.302 518.646 89.3595 536 89.3595C553.344 89.3595 567.411 103.292 567.411 120.49C567.411 137.689 553.354 151.621 536 151.621Z" fill="currentColor"/>
      <path d="M228 67.9905H251.456L287.001 134.519L322.385 67.9905H346.002V174.99H319.633V117.819L289.613 174.99H284.399L254.378 117.969V174.99H228.01V67.9905H228Z" fill="currentColor"/>
      <path d="M149 67.9905H122.515V132.046C122.515 142.257 114.224 150.538 104 150.538C93.7764 150.538 85.4853 142.257 85.4853 132.046H59C59 156.869 79.1469 176.99 104 176.99C128.853 176.99 149 156.869 149 132.046V67.9905Z" fill="currentColor"/>
      <path d="M412.514 67.9905H373V174.99H412.514C442.054 174.99 466 151.039 466 121.49C466 91.9423 442.054 67.9905 412.514 67.9905ZM409.302 152.665H399.289V90.2963H409.302C426.516 90.2963 440.479 104.252 440.479 121.48C440.479 138.709 426.526 152.665 409.302 152.665Z" fill="currentColor"/>
      <path d="M202 67.9905H175V173.99H202V67.9905Z" fill="currentColor"/>
      <path d="M633.989 16.9798V225.001H16.0111V16.9798H633.989ZM650 0.990479H0V240.99H650V0.990479Z" fill="currentColor"/>
    </svg>
  </div>
  <span class="topbar-menu-label" data-inspect-phrase="">Menu</span>`;

/* ─── jimdo-topbar ────────────────────────────────────────────────────────── */

class JimdoTopbar extends HTMLElement {
  connectedCallback() {
    const extended = this.getAttribute('variant') === 'extended';
    const companion = this.hasAttribute('companion');

    // Companion AI — gradient pill button (Figma 707:4949). Opt-in via attribute.
    // Icon: @jimdo/ui SparklesStrokeStandardIcon (two 4-point stars), inlined.
    const sparklesSvg = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 2C15.944 6.19089 17.579 8.00412 22 9C17.8091 9.94405 15.9959 11.579 15 16C14.056 11.8091 12.421 9.99588 8 9C12.421 8.00412 14.056 6.19089 15 2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M7 12C7.71134 15.1579 9.00651 16.3257 12 17C8.84214 17.7113 7.67432 19.0065 7 22C6.28866 18.8421 4.99349 17.6743 2 17C5.15786 16.2887 6.32568 14.9935 7 12Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
    const companionBtn = companion ? `
      <button class="topbar-companion" aria-label="Companion AI" data-inspect-phrase="companion.aiButton">
        ${sparklesSvg}
        <span class="topbar-companion-label">Companion AI</span>
      </button>` : '';

    const accountRight = extended ? `
      <div class="topbar-icon-buttons">
        <button class="icon-btn topbar-bell" aria-label="News from Jimdo">
          ${iconTag('notification-01')}
        </button>
        <div class="topbar-account-wrapper">
          <button class="icon-btn topbar-account" aria-label="Account" aria-haspopup="true" aria-expanded="false">
            <div class="topbar-account-circle">
              ${iconTag('user-03')}
            </div>
          </button>
          <div class="account-menu" role="menu" aria-label="Account menu">
            <div class="account-menu-drag-handle" aria-hidden="true"></div>
            <div class="account-menu-header">
              <div class="account-menu-user">
                <div class="account-menu-avatar">${iconTag('user-03')}</div>
                <div class="account-menu-user-text">
                  <div class="account-menu-name">Ricardo Hintze</div>
                  <div class="account-menu-email">ricardo.hintze@jimdo.com</div>
                </div>
              </div>
              <button class="account-menu-close icon-btn" aria-label="Close account menu">
                ${iconTag('cancel-01')}
              </button>
            </div>
            <hr class="account-menu-divider">
            <button class="account-menu-item" role="menuitem">
              ${iconTag('settings-02')}
              Account settings
            </button>
            <button class="account-menu-item" role="menuitem">
              ${iconTag('cookie')}
              Cookie preferences
            </button>
            <button class="account-menu-item" role="menuitem">
              ${iconTag('logout-03')}
              Logout
            </button>
          </div>
        </div>
      </div>` : `
      <div class="topbar-icon-buttons">
        <button class="icon-btn topbar-account" aria-label="Account">
          <div class="topbar-account-circle">
            ${iconTag('user-03')}
          </div>
        </button>
      </div>`;

    this.innerHTML = `
      <div class="topbar">
        <button class="topbar-left" aria-label="Menu">
          ${TOPBAR_LOGOS}
        </button>
        <div class="topbar-right">
          <nav class="topbar-nav-links" aria-label="Global">
            <button class="btn-subtle topbar-nav-btn upgrade" data-inspect-phrase="upgrade.ctaPrimary">Upgrade</button>
            <button class="btn-subtle topbar-nav-btn" data-inspect-phrase="">Help</button>
            <button class="btn-subtle topbar-nav-btn" data-inspect-phrase="">Projects</button>
          </nav>
          ${companionBtn}
          ${accountRight}
        </div>
      </div>`;

    // Inject backdrop as the next sibling (needed for mobile drawer overlay)
    const backdrop = document.createElement('div');
    backdrop.className = 'sidebar-backdrop';
    this.after(backdrop);

    // Wire mobile menu toggle — scoped to the closest management-shell
    const menuBtn = this.querySelector('.topbar-left');
    const toggle = () => {
      const shell = this.closest('.management-shell') || document.querySelector('.management-shell');
      if (shell) shell.classList.toggle('menu-open');
    };
    menuBtn?.addEventListener('click', toggle);
    backdrop.addEventListener('click', toggle);

    // Wire account dropdown (extended variant only)
    if (extended) {
      const accountBtn = this.querySelector('.topbar-account[aria-haspopup]');
      const accountMenu = this.querySelector('.account-menu');
      const closeBtn = this.querySelector('.account-menu-close');
      const backdrop = document.querySelector('.sidebar-backdrop');

      const openMenu = () => {
        accountMenu.classList.add('open');
        accountBtn.setAttribute('aria-expanded', 'true');
        if (backdrop) backdrop.classList.add('account-menu-backdrop');
      };
      const closeMenu = () => {
        accountMenu.classList.remove('open');
        accountBtn.setAttribute('aria-expanded', 'false');
        if (backdrop) backdrop.classList.remove('account-menu-backdrop');
      };

      accountBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        accountMenu.classList.contains('open') ? closeMenu() : openMenu();
      });
      closeBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        closeMenu();
      });
      document.addEventListener('click', (e) => {
        if (accountMenu.classList.contains('open') && !accountBtn.contains(e.target) && !accountMenu.contains(e.target)) {
          closeMenu();
        }
      }, { capture: true });
    }
  }
}

customElements.define('jimdo-topbar', JimdoTopbar);

/* ─── jimdo-sidebar ───────────────────────────────────────────────────────── */

class JimdoSidebar extends HTMLElement {
  connectedCallback() {
    const product = this.getAttribute('product') || 'flows';
    const active = this.getAttribute('active') || '';
    const hideIcons = this.hasAttribute('hide-icons');
    // marker — keep the active fill + blue bar on an icon-less nav (Figma 11769:68383).
    // Without it, hide-icons follows Figma 15841:70239 and renders the current item flat.
    const activeMarker = this.hasAttribute('marker');

    // Per-instance label overrides: labels="flows=Bio Page;solo-pages=Pages"
    const labelOverrides = {};
    (this.getAttribute('labels') || '').split(';').forEach(pair => {
      const [k, v] = pair.split('=');
      if (k && v) labelOverrides[k.trim()] = v.trim();
    });

    // Per-instance nav-target overrides: targets="flows=flows/bio-page-home.html".
    // Lets one nav item point at a different screen without changing FLOWS_NAV for
    // every screen that shares it — e.g. the proposed nav sends "Bio Page" to the
    // planned dashboard (scr-131) while live screens keep the shipped target.
    const targetOverrides = {};
    (this.getAttribute('targets') || '').split(';').forEach(pair => {
      const [k, v] = pair.split('=');
      if (k && v) targetOverrides[k.trim()] = v.trim();
    });

    // Per-instance screen ids: screen-ids="flows=scr-131;solo-pages=scr-139".
    // data-nav-to alone moves the iframe but leaves the workbench's right
    // panel on the screen you came from, because prototype-nav posts
    // screenId: null. The rail is the main way between these screens, so a
    // stale panel is most of the time it is wrong.
    const screenIdOverrides = {};
    (this.getAttribute('screen-ids') || '').split(';').forEach(pair => {
      const [k, v] = pair.split('=');
      if (k && v) screenIdOverrides[k.trim()] = v.trim();
    });

    const CHEVRON_SVG = `<svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>`;

    const navItem = ({ id, label, phrase, iconName, hasChevron, badge, badgePhrase, crossProduct, crossScreen, crossScreenId, subNavKey, screen }) => {
      const isActive = id === active;
      const navLabel = labelOverrides[id] || label;
      const badgeHtml = badge ? `<span class="badge badge--primary" data-inspect-phrase="${badgePhrase || ''}">${badge}</span>` : '';
      const chevronHtml = hasChevron ? CHEVRON_SVG : '';
      const crossAttr = crossProduct ? ` data-cross-product="${crossProduct}"` : '';
      const screenAttr = crossScreen ? ` data-cross-screen="${crossScreen}"` : '';
      const screenIdAttr = crossScreenId ? ` data-cross-screen-id="${crossScreenId}"` : '';
      const subAttr = subNavKey ? ` data-sub-product="${subNavKey}"` : '';
      // Intra-product nav: render data-nav-to so prototype-nav.js handles the click.
      const navScreen = targetOverrides[id] || screen;
      const navToAttr = navScreen && !crossProduct ? ` data-nav-to="${navScreen}"` : '';
      const navIdAttr = screenIdOverrides[id] && !crossProduct
        ? ` data-nav-screen-id="${screenIdOverrides[id]}"` : '';
      return `
        <button
          class="sidebar-nav-item${isActive ? ' active' : ''}${hideIcons ? ' sidebar-nav-item--text' : ''}${hideIcons && activeMarker ? ' sidebar-nav-item--text-marker' : ''}"
          ${isActive ? 'aria-current="page"' : ''}
          ${phrase ? `data-inspect-phrase="${phrase}"` : 'data-inspect-phrase=""'}${crossAttr}${screenAttr}${screenIdAttr}${subAttr}${navToAttr}${navIdAttr}
        >
          ${hideIcons ? '' : iconTag(iconName)}
          <span class="nav-item-label">${navLabel}</span>
          ${badgeHtml}${chevronHtml}
        </button>`;
    };

    const variant = this.getAttribute('variant') || '';
    const backLabel = this.getAttribute('back-label') || 'More from Jimdo';
    const defaultTitle = product === 'flows' ? 'Flows' : product === 'bookings' ? 'Bookings' : '';
    const title = this.getAttribute('title') || defaultTitle;

    const contextualHeader = variant === 'contextual' ? `
      <div class="sidebar-back-container">
        <button class="sidebar-back-link" data-inspect-phrase="sidebar.mainMenu">
          ${iconTag('arrow-left-02')}
          <span>${backLabel}</span>
        </button>
      </div>
      <div class="sidebar-section-title" data-inspect-phrase="dashboard.heading">${title}</div>` : '';

    // show-items="flows,buttons-activity" — optional comma-separated ID filter (flows only)
    const showItems = this.getAttribute('show-items');

    if (product === 'flows') {
      const productItems = showItems
        ? FLOWS_NAV.product.filter(item => showItems.split(',').map(s => s.trim()).includes(item.id))
        : FLOWS_NAV.product;
      this.innerHTML = `
        <aside class="shell-side-menu">
          <div class="sidebar-product-links">
            ${contextualHeader}
            <nav class="sidebar-nav" aria-label="Scope">
              ${productItems.map(navItem).join('')}
            </nav>
          </div>
          <div class="sidebar-account-links">
            <nav class="sidebar-nav" aria-label="Account">
              ${FLOWS_NAV.account.map(navItem).join('')}
            </nav>
          </div>
        </aside>`;
    } else if (product === 'bookings') {
      this.innerHTML = `
        <aside class="shell-side-menu">
          <div class="sidebar-product-links">
            ${contextualHeader}
            <nav class="sidebar-nav" aria-label="Scope">
              ${BOOKINGS_NAV.product.map(navItem).join('')}
            </nav>
          </div>
          <div class="sidebar-account-links">
            <nav class="sidebar-nav" aria-label="Account">
              ${BOOKINGS_NAV.account.map(navItem).join('')}
            </nav>
          </div>
        </aside>`;
    } else {
      // Jimdo context sidebar — two-panel slide layout.
      // Main panel shows the full JIMDO_NAV. Clicking a chevron item slides to
      // the sub-panel which shows product-specific pages. Back returns to main.
      // Items with crossProduct navigate directly (cross-nav preserved).
      // Items with hasChevron but no crossProduct open the sub-nav panel.
      const jimdoNavHtml = JIMDO_NAV.map(item => navItem({
        ...item,
        subNavKey: item.hasChevron && !item.crossProduct && JIMDO_SUB_NAVS[item.id] ? item.id : undefined,
      })).join('');

      this.innerHTML = `
        <aside class="shell-side-menu">
          <div class="sidebar-panels">
            <div class="sidebar-panel sidebar-panel--main">
              <nav class="sidebar-nav" aria-label="Jimdo">
                ${jimdoNavHtml}
              </nav>
            </div>
            <div class="sidebar-panel sidebar-panel--sub" aria-hidden="true">
              <div class="sidebar-back-container">
                <button class="sidebar-back-link" data-inspect-phrase="sidebar.mainMenu">
                  ${iconTag('arrow-left-02')}
                  <span>More from Jimdo</span>
                </button>
              </div>
              <div class="sidebar-section-title sidebar-sub-title"></div>
              <nav class="sidebar-nav sidebar-sub-nav" aria-label="Product"></nav>
            </div>
          </div>
        </aside>`;

      const panels = this.querySelector('.sidebar-panels');
      const subTitle = this.querySelector('.sidebar-sub-title');
      const subNav = this.querySelector('.sidebar-sub-nav');
      const subPanel = this.querySelector('.sidebar-panel--sub');
      const mainPanel = this.querySelector('.sidebar-panel--main');

      const wireSubNavCrossProduct = () => {
        subNav.querySelectorAll('[data-cross-product]').forEach(btn => {
          btn.addEventListener('click', () => {
            window.parent?.postMessage(
              {
                type: 'cross-nav',
                targetProduct: btn.dataset.crossProduct,
                targetScreen: btn.dataset.crossScreen || '',
                targetScreenId: btn.dataset.crossScreenId || '',
              },
              '*'
            );
          });
        });
      };

      // Chevron items — slide to sub-panel
      this.querySelectorAll('[data-sub-product]').forEach(btn => {
        btn.addEventListener('click', () => {
          const subConfig = JIMDO_SUB_NAVS[btn.dataset.subProduct];
          if (!subConfig) return;
          subTitle.textContent = subConfig.title;
          subNav.innerHTML = subConfig.items.map(navItem).join('');
          wireSubNavCrossProduct();
          panels.classList.add('sub-active');
          subPanel.removeAttribute('aria-hidden');
          mainPanel.setAttribute('aria-hidden', 'true');
        });
      });

      // Back button — return to main panel
      this.querySelector('.sidebar-back-link').addEventListener('click', () => {
        panels.classList.remove('sub-active');
        mainPanel.removeAttribute('aria-hidden');
        subPanel.setAttribute('aria-hidden', 'true');
      });
    }

    // ── Cross-product navigation ──────────────────────────────────────────────
    // Nav items with a crossProduct mapping fire a cross-nav postMessage to the
    // workbench parent, which relays it to the dashboard to switch product tabs.
    // crossScreen deeplinks the workbench to a specific page on arrival.
    // Items with data-sub-product open the sub-panel (no crossProduct on those).
    // Items with data-cross-product fire cross-nav directly.
    this.querySelectorAll('[data-cross-product]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.parent?.postMessage(
          {
            type: 'cross-nav',
            targetProduct: btn.dataset.crossProduct,
            targetScreen: btn.dataset.crossScreen || '',
            targetScreenId: btn.dataset.crossScreenId || '',
          },
          '*'
        );
      });
    });

    // Contextual back-link cross-nav (back-product + back-screen attributes)
    const backProduct = this.getAttribute('back-product') || '';
    const backScreen  = this.getAttribute('back-screen')  || '';
    if (variant === 'contextual' && backProduct) {
      const backBtn = this.querySelector('.sidebar-back-link');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          window.parent?.postMessage(
            { type: 'cross-nav', targetProduct: backProduct, targetScreen: backScreen }, '*'
          );
        });
      }
    }
  }
}

customElements.define('jimdo-sidebar', JimdoSidebar);

/* ─── flows-button-card ───────────────────────────────────────────────────── */
/**
 * <flows-button-card> — renders a flow card in review or live state.
 *
 * Attributes:
 *   variant        — "review" (default) | "live"
 *   title          — display name of the flow / button
 *   img            — image src
 *   status-phrase  — data-inspect-phrase for status label (default: flow.status.hidden)
 *   status-text    — visible status text (default: Hidden)
 *   action-phrase  — data-inspect-phrase for review footer action (review variant only)
 *   action-text    — visible review footer action text (review variant only)
 *   edit-label     — aria-label for edit button (default: "Edit <title>")
 *   more-label     — aria-label for more button (default: "More options for <title>")
 */
class FlowsButtonCard extends HTMLElement {
  connectedCallback() {
    const variant      = this.getAttribute('variant') || 'review';
    const title        = this.getAttribute('title') || '';
    const img          = this.getAttribute('img') || '';
    const statusPhrase = this.getAttribute('status-phrase') || 'flow.status.hidden';
    const statusText   = this.getAttribute('status-text') || 'Hidden';
    const actionPhrase = this.getAttribute('action-phrase') || '';
    const actionText   = this.getAttribute('action-text') || '';
    const editLabel    = this.getAttribute('edit-label') || `Edit ${title}`;
    const moreLabel    = this.getAttribute('more-label') || `More options for ${title}`;

    const actionBtns = `
      <div class="flow-card-actions">
        <button class="flow-card-action-btn" aria-label="${editLabel}">
          ${iconTag('pencil-edit-02')}
        </button>
        <button class="flow-card-action-btn" aria-label="${moreLabel}">
          ${iconTag('more-vertical')}
        </button>
      </div>`;

    if (variant === 'live') {
      this.innerHTML = `
        <div class="flow-card flow-card--live">
          <div class="flow-card-inner">
            <div class="flow-card-image-wrap">
              <img class="flow-card-img" src="${img}" alt="${title} thumbnail">
            </div>
            <div class="flow-card-body">
              <div class="flow-card-title">${title}</div>
              <div class="flow-card-activity">
                <div class="flow-card-live-stats">
                  <div class="stat-group">
                    <span class="stat-count">0</span>
                    <span class="stat-label" data-inspect-phrase="statsCounter.views">Views</span>
                  </div>
                  <div class="stat-group">
                    <span class="stat-count">0</span>
                    <span class="stat-label" data-inspect-phrase="statsCounter.clicks">Clicks</span>
                  </div>
                  <div class="stat-group">
                    <span class="stat-count">0</span>
                    <span class="stat-label" data-inspect-phrase="statsCounter.clients">Clients</span>
                  </div>
                </div>
                ${actionBtns}
              </div>
            </div>
          </div>
        </div>`;
    } else {
      this.innerHTML = `
        <div class="flow-card flow-card--review">
          <div class="flow-card-inner">
            <div class="flow-card-image-wrap">
              <img class="flow-card-img" src="${img}" alt="${title} thumbnail">
            </div>
            <div class="flow-card-body">
              <div class="flow-card-title">${title}</div>
              <div class="flow-card-activity">
                <div class="flow-card-status">
                  ${iconTag('view-off')}
                  <span data-inspect-phrase="${statusPhrase}">${statusText}</span>
                </div>
                ${actionBtns}
              </div>
            </div>
          </div>
          <div class="flow-card-context">
            <span class="flow-card-context-dot" aria-hidden="true"></span>
            <span class="flow-card-context-label" data-inspect-phrase="flow.needsReview.label">Needs review</span>
            <span class="flow-card-context-text" data-inspect-phrase="${actionPhrase}">${actionText}</span>
          </div>
        </div>`;
    }
  }
}

customElements.define('flows-button-card', FlowsButtonCard);

/* ─── flows-checkin-item ─────────────────────────────────────────────────── */
/**
 * <flows-checkin-item> — renders one step in the check-in list.
 *
 * State is controlled by the parent `<flows-checkin-card>`, which classifies
 * each child after every toggle:
 *   - "done"    — completed. Green check button + strikethrough title + primary
 *                 nav action only. No "Done" affordance (already done).
 *                 Clicking the green check reverts to incomplete.
 *   - "active"  — first incomplete row (top-down). Blue-10 bg + NEXT badge.
 *                 Expanded by default; shows desc + primary action + Done.
 *   - "pending" — any other incomplete row. Gray bg, collapsed by default.
 *                 Expanded shows desc + primary + Done.
 *
 * Mark-complete affordances on non-done rows:
 *   - Circle button (always visible)
 *   - "Done" gray text button (in expanded actions) — explicit verb for
 *     discoverability; mirrors clicking the circle.
 *
 * On done rows the only revert path is clicking the green check button.
 *
 * Tab order per row: circle → (if expanded) primary action → Done → chevron.
 * Done row tab order: check button → (if expanded) primary → chevron.
 *
 * Attributes:
 *   state             — "done" | "active" | "pending"     (set by parent card)
 *   title             — task title
 *   title-phrase      — data-inspect-phrase for title
 *   desc              — description paragraph (active/pending — hidden on done)
 *   next-badge-phrase — phrase key for NEXT badge (default: checkin.nextBadge)
 *   primary-phrase / primary-text — primary action label and inspect phrase
 *   primary-href      — if set, primary action renders as <a target="_blank">
 *                       (handles Instagram universal links on mobile)
 *   complete-phrase   — phrase key for the gray "Done" button (default: checkin.action.markDone)
 */
class FlowsCheckinItem extends HTMLElement {
  static get observedAttributes() {
    return ['state', 'title', 'desc', 'primary-text', 'primary-href', 'primary-phrase'];
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (oldVal !== null && oldVal !== newVal && this.isConnected) this.render();
  }

  connectedCallback() { this.render(); }

  render() {
    const state           = this.getAttribute('state') || 'pending';
    const title           = this.getAttribute('title') || '';
    const titlePhrase     = this.getAttribute('title-phrase') || '';
    const desc            = this.getAttribute('desc') || '';
    const nextBadgePhrase = this.getAttribute('next-badge-phrase') || 'checkin.nextBadge';
    const primaryPhrase   = this.getAttribute('primary-phrase') || '';
    const primaryText     = this.getAttribute('primary-text') || '';
    const primaryHref     = this.getAttribute('primary-href') || '';
    const completePhrase  = this.getAttribute('complete-phrase') || 'checkin.action.markDone';

    const isDone   = state === 'done';
    const isActive = state === 'active';
    const expanded = isActive;

    const circleHTML = isDone
      ? `<button type="button" class="checkin-mark-btn checkin-mark-btn--done" aria-label="Mark ${title} as not done">
           <span class="checkin-check" aria-hidden="true">${iconTag('tick-02')}</span>
         </button>`
      : `<button type="button" class="checkin-mark-btn" aria-label="Mark ${title} as complete">
           <span class="checkin-ring" aria-hidden="true"></span>
         </button>`;

    const titleHTML = isDone
      ? `<span class="checkin-done-text" data-inspect-phrase="${titlePhrase}">${title}</span>`
      : `<span class="checkin-title" data-inspect-phrase="${titlePhrase}">${title}</span>`;

    const badgeHTML = isActive
      ? `<span class="checkin-next-badge" data-inspect-phrase="${nextBadgePhrase}">Next</span>`
      : '';

    const primaryHTML = primaryText
      ? (primaryHref
          ? `<a class="checkin-action-primary" href="${primaryHref}" target="_blank" rel="noopener" data-inspect-phrase="${primaryPhrase}">${primaryText}</a>`
          : `<button type="button" class="checkin-action-primary" data-inspect-phrase="${primaryPhrase}">${primaryText}</button>`)
      : '';

    // Gray "Done" text button — visible on incomplete rows so users see a verb
    // hint for marking complete. Hidden on done rows (the green check is the only revert).
    const doneActionHTML = isDone
      ? ''
      : `<button type="button" class="checkin-action-done" data-inspect-phrase="${completePhrase}">Done</button>`;

    const actionsHTML = (primaryHTML || doneActionHTML)
      ? `<div class="checkin-actions">${primaryHTML}${doneActionHTML}</div>`
      : '';

    const stateClass = isDone ? 'done' : isActive ? 'active' : 'pending';

    this.innerHTML = `
      <div class="checkin-item checkin-item--${stateClass}" data-expanded="${expanded}">
        ${circleHTML}
        <div class="checkin-body">
          <div class="checkin-title-block">
            <div class="checkin-title-row">
              ${titleHTML}
              ${badgeHTML}
            </div>
            ${desc && !isDone ? `<p class="checkin-desc">${desc}</p>` : ''}
          </div>
          ${actionsHTML}
        </div>
        <button type="button" class="checkin-chevron" aria-expanded="${expanded}" aria-label="${expanded ? 'Collapse' : 'Expand'} ${title}">
          ${iconTag(expanded ? 'chevron-up' : 'chevron-down')}
        </button>
      </div>`;

    this.wire(title);
  }

  wire(title) {
    const item    = this.querySelector('.checkin-item[data-expanded]');
    const chevron = this.querySelector('.checkin-chevron');
    const markBtn = this.querySelector('.checkin-mark-btn');
    const doneBtn = this.querySelector('.checkin-action-done');
    if (!item) return;

    // toggleExpand(advanceFocus):
    //   advanceFocus = true  → after opening, move focus into the first interior
    //                         action (WAI disclosure pattern). Used when the
    //                         chevron triggers the toggle (keyboard or mouse).
    //   advanceFocus = false → leave focus alone. Used for row-body clicks so
    //                         mouse users don't see focus jump around.
    // On collapse, focus is never moved — the user stays where they were.
    const toggleExpand = (advanceFocus) => {
      const next = item.dataset.expanded !== 'true';
      item.dataset.expanded = String(next);
      if (chevron) {
        chevron.setAttribute('aria-expanded', String(next));
        chevron.setAttribute('aria-label', `${next ? 'Collapse' : 'Expand'} ${title}`);
        chevron.innerHTML = iconTag(next ? 'chevron-up' : 'chevron-down');
      }
      if (next && advanceFocus) {
        const firstAction = this.querySelector('.checkin-actions :is(button, a)');
        if (firstAction) firstAction.focus();
      }
    };

    const toggleDone = () => {
      const nowCompleted = this.getAttribute('state') !== 'done';
      this.dispatchEvent(new CustomEvent('checkin-item-toggle', {
        bubbles: true,
        detail: { title, completed: nowCompleted }
      }));
    };

    item.addEventListener('click', (e) => {
      if (e.target.closest('.checkin-mark-btn, .checkin-action-primary, .checkin-action-done, .checkin-chevron')) return;
      toggleExpand(false);
    });

    chevron?.addEventListener('click', (e) => { e.stopPropagation(); toggleExpand(true); });
    markBtn?.addEventListener('click', (e) => { e.stopPropagation(); toggleDone(); });
    doneBtn?.addEventListener('click', (e) => { e.stopPropagation(); toggleDone(); });
  }
}

customElements.define('flows-checkin-item', FlowsCheckinItem);

/* ─── flows-checkin-card ─────────────────────────────────────────────────── *
 * Renders the full "Make it sell" card: progress ring + title + counter + items list.
 * Child <flows-checkin-item> elements are preserved and moved into .checkin-items.
 * Uses setTimeout(0) to defer rendering until the HTML parser has added all children.
 *
 * Attributes:
 *   title           — heading text ("Make it sell")
 *   title-phrase    — data-inspect-phrase for title (default: "checkin.title")
 *   done            — number of completed steps (drives progress arc)
 *   total           — total steps (default: 3)
 *   counter-phrase  — data-inspect-phrase for counter (default: "checkin.counter")
 */
class FlowsCheckinCard extends HTMLElement {
  connectedCallback() {
    // Defer so the HTML parser has time to add child elements first
    setTimeout(() => {
      this._title         = this.getAttribute('title') || '';
      this._titlePhrase   = this.getAttribute('title-phrase') || 'checkin.title';
      this._total         = parseInt(this.getAttribute('total') || '3', 10);
      this._counterPhrase = this.getAttribute('counter-phrase') || 'checkin.counter';

      const items = Array.from(this.children).filter(c => c.tagName.toLowerCase() === 'flows-checkin-item');

      // Seed each child's completion from its initial state attribute.
      items.forEach(item => {
        item.dataset.completed = String(item.getAttribute('state') === 'done');
      });

      this.innerHTML = `
        <div class="checkin-card">
          <div class="checkin-progress-header">
            <svg class="checkin-progress-arc" width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true" style="flex-shrink:0;">
              <circle cx="16" cy="16" r="12" stroke="var(--jui-color-gray-200)" stroke-width="3" fill="none"/>
              <circle class="checkin-progress-fill" cx="16" cy="16" r="12" stroke="var(--jui-color-green-400)" stroke-width="3" fill="none"
                stroke-linecap="round" transform="rotate(-90 16 16)"/>
            </svg>
            <div class="checkin-progress-labels">
              <span class="checkin-progress-title" data-inspect-phrase="${this._titlePhrase}">${this._title}</span>
              <span class="checkin-progress-counter" data-inspect-phrase="${this._counterPhrase}"></span>
            </div>
          </div>
          <div class="checkin-items"></div>
        </div>`;

      const container = this.querySelector('.checkin-items');
      items.forEach(item => container.appendChild(item));

      this._recompute();

      // Each item dispatches checkin-item-toggle on circle click. The card
      // is the source of truth for positions — first incomplete (top-down)
      // becomes active, rest become pending, completed become done.
      this.addEventListener('checkin-item-toggle', (e) => {
        const target = e.target.closest('flows-checkin-item');
        if (target) target.dataset.completed = String(e.detail.completed);
        this._recompute();
      });
    }, 0);
  }

  _recompute() {
    const items = Array.from(this.querySelectorAll('flows-checkin-item'));
    let foundActive = false;
    let doneCount = 0;
    items.forEach(item => {
      const completed = item.dataset.completed === 'true';
      if (completed) {
        item.setAttribute('state', 'done');
        doneCount++;
      } else if (!foundActive) {
        item.setAttribute('state', 'active');
        foundActive = true;
      } else {
        item.setAttribute('state', 'pending');
      }
    });
    this._done = doneCount;
    this._updateProgress();
  }

  _updateProgress() {
    const circ = 2 * Math.PI * 12;
    const filled = (this._done / this._total) * circ;
    const fillEl = this.querySelector('.checkin-progress-fill');
    if (fillEl) fillEl.setAttribute('stroke-dasharray', `${filled.toFixed(2)} ${(circ - filled).toFixed(2)}`);
    const counterEl = this.querySelector('.checkin-progress-counter');
    if (counterEl) counterEl.textContent = `${this._done} of ${this._total}`;
  }
}

customElements.define('flows-checkin-card', FlowsCheckinCard);

/* ─── flows-companion-input ───────────────────────────────────────────────── *
 * Renders the Companion section: logo header row + pill-shaped AI input bar.
 *
 * Attributes:
 *   placeholder-phrase  — data-inspect-phrase for placeholder (default: "companion.placeholder")
 *   placeholder-text    — visible placeholder text
 *   help-phrase         — data-inspect-phrase for help link (default: "companion.helpLink")
 *   help-text           — visible help link text
 */
class FlowsCompanionInput extends HTMLElement {
  connectedCallback() {
    const placeholderPhrase = this.getAttribute('placeholder-phrase') || 'companion.placeholder';
    const placeholderText = this.getAttribute('placeholder-text') || 'How can I help your business?';
    const helpPhrase = this.getAttribute('help-phrase') || 'companion.helpLink';
    const helpText = this.getAttribute('help-text') || 'Learn how to use Companion';

    this.innerHTML = `
      <div class="companion-section">
        <div class="companion-header-row">
          <div class="companion-logo-group">
            <img class="companion-logo-img"
              src="/flows-prototype/design-system/hifi-designs/shared/companion_beta_logo.svg"
              alt="Companion">
          </div>
          <a class="companion-help-link" href="#" data-inspect-phrase="${helpPhrase}">${helpText}</a>
        </div>
        <div class="companion-input-bar" role="button" tabindex="0" aria-label="Open Companion">
          <span class="companion-input-placeholder" data-inspect-phrase="${placeholderPhrase}">${placeholderText}</span>
          <button class="companion-send-btn" type="button" aria-label="Send" tabindex="-1">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 19V5M5 12L12 5L19 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>`;

    // Open Companion Chat Full as a workbench popup overlay
    this.querySelector('.companion-input-bar').addEventListener('click', () => {
      window.parent?.postMessage(
        { type: 'popup-nav', src: 'pages/core/companion-chat-full.html' }, '*'
      );
    });
  }
}

customElements.define('flows-companion-input', FlowsCompanionInput);


/* ─── Collapsible IA chrome ────────────────────────────────────────────────
   <jimdo-rail> and <jimdo-companion> are the static-HTML port of @jimdo/ia
   16.9.8 under its `collapsible-ia` and `companion-contextual-tips` flags —
   the same components the React prototypes get from the package. The CSS is
   in management-shell.css (.ia-*); every value there was read off the
   package's compiled stylesheet. Reference captures: .context/ia-live/.

   upstream: @jimdo/ia Frame + Sidebar + CompanionSidebar. Ported rather than
   imported because these screens are static HTML with no React runtime; the
   package stays the source of truth for the numbers.

   Usage:
     <body class="app-shell ia-shell" data-rail="collapsed" data-companion="open">
       <jimdo-rail active="flows-bio" expanded="flows"></jimdo-rail>
       <main class="ia-main"> … </main>
       <jimdo-companion> …body… </jimdo-companion>

   jimdo-rail attributes:
     active    — nav id marked aria-current
     expanded  — parent nav id whose accordion is open
     email     — the address in the user footer
     initials  — the two letters in the avatar

   The rail toggles the shell's data-rail between "collapsed" and "pinned";
   the Companion's close button and the FAB toggle data-companion. Both are
   the shell's state, not the component's, because the working area's width
   is what they actually change.
   ─────────────────────────────────────────────────────────────────────── */

/* Order and labels follow the Jimdo dashboard a Flows seller lands in —
   the same list JIMDO_NAV above carries, with the Flows children the
   product-level rail used to hold as a separate screen.

   The icons are Jimdo/ia-backend's sidebarEntries, read rather than
   guessed: dashboard.ts iconHome, builder.ts Store01Icon for Website (a
   storefront, not a grid), loops.ts OrthogonalEdgeIcon, storeManagement.ts
   iconStore, bookings.ts iconCalendar, contacts.ts Task01Icon for Smart
   Forms and ContactBookIcon for Contacts, statistics.ts iconStatistics,
   marketing.ts iconMarketing, email.ts iconMail. */
const IA_RAIL_NAV = [
  { id: 'dashboard',   label: 'Dashboard',  phrase: 'core.main-nav.dashboard',  iconName: 'home-11' },
  { id: 'website',     label: 'Website',    phrase: 'core.main-nav.website-builder', iconName: 'store-01' },
  { id: 'flows',       label: 'Flows',      phrase: 'core.main-nav.flows',      iconName: 'orthogonal-edge',
    children: [
      { id: 'flows-bio',     label: 'Bio Page',          phrase: 'biosite.productName', screen: 'flows/bio-page-home.html' },
      { id: 'flows-pages',   label: 'Action Pages',      phrase: 'nav.actionPages',     screen: 'flows/solo-pages.html' },
      { id: 'flows-planner', label: 'Social media planner', phrase: 'nav.planner' },
      { id: 'flows-legal',   label: 'Legal & Privacy',   phrase: 'legalPages.heading',  screen: 'flows/legal-privacy.html', muted: true },
    ] },
  { id: 'store',       label: 'Store',       phrase: 'core.main-nav.store',       iconName: 'store-02' },
  { id: 'bookings',    label: 'Bookings',    phrase: 'core.main-nav.bookings',    iconName: 'calendar-02' },
  { id: 'smart-forms', label: 'Smart Forms', phrase: 'core.main-nav.smart-forms', iconName: 'task-01', muted: true },
  { id: 'statistics',  label: 'Statistics',  phrase: 'core.main-nav.statistics',  iconName: 'analytics-01' },
  { id: 'marketing',   label: 'Marketing',   phrase: 'core.main-nav.marketing',   iconName: 'megaphone-03' },
  { id: 'contacts',    label: 'Contacts',    phrase: 'core.main-nav.contacts',    iconName: 'contact-01' },
  { id: 'email',       label: 'Email',       phrase: 'core.main-nav.email',       iconName: 'mail' },
];

/* @jimdo/ia Sidebar/JimdoMark.tsx — a 32-unit square at radius 8, drawn here
   at the 36 SIDEBAR_LOGO_SIZE sets. Not a generic icon, so it stays inline
   the way the topbar's two logos do. */
const IA_MARK = `
  <svg class="ia-mark" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Jimdo">
    <rect width="32" height="32" rx="8" fill="var(--jui-color-blue-800)"/>
    <path d="M22.4504 7.08011H17.9774L17.9788 17.9123C17.9788 19.6385 16.5795 21.0392 14.8519 21.0392C13.1256 21.0392 11.7249 19.6399 11.7249 17.9123H7.25195C7.25195 22.1089 10.6539 25.5122 14.8519 25.5122C19.0485 25.5122 22.4517 22.1103 22.4517 17.9123L22.4504 7.08011Z" fill="var(--jui-color-gray-white)"/>
  </svg>`;

const IA_CHEVRON = `<span class="ia-nav-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 9L12 15L18 9" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg></span>`;

class JimdoRail extends HTMLElement {
  connectedCallback() {
    const active = this.getAttribute('active') || '';
    const expanded = this.getAttribute('expanded') || '';
    const email = this.getAttribute('email') || 'clara@clara-and-stone.de';
    const initials = this.getAttribute('initials') || 'CS';

    const navTo = (item) => item.screen ? ` data-nav-to="${item.screen}"` : '';
    const muted = (item) => item.muted ? ' data-muted' : '';

    const leaf = (item) => `
      <li>
        <button type="button" class="ia-nav-item"${item.id === active ? ' aria-current="page"' : ''}${muted(item)}${navTo(item)}
          data-inspect-phrase="${item.phrase || ''}">
          <span class="ia-nav-label">${item.label}</span>
        </button>
      </li>`;

    const branch = (item) => {
      const open = item.id === expanded;
      return `
        <li>
          <button type="button" class="ia-nav-item" data-ia-accordion="${item.id}"
            aria-expanded="${open}" data-inspect-phrase="${item.phrase || ''}">
            ${iconTag(item.iconName)}
            <span class="ia-nav-label">${item.label}</span>
            ${IA_CHEVRON}
          </button>
          <ul class="ia-subnav">${item.children.map(leaf).join('')}</ul>
        </li>`;
    };

    const top = (item) => item.children ? branch(item) : `
      <li>
        <button type="button" class="ia-nav-item"${item.id === active ? ' aria-current="page"' : ''}${muted(item)}
          data-inspect-phrase="${item.phrase || ''}">
          ${iconTag(item.iconName)}
          <span class="ia-nav-label">${item.label}</span>
        </button>
      </li>`;

    /* The collapsed column carries the top level only. A child is reached by
       floating the rail open — upstream opens the submenu on click there too,
       because a 64px column has nowhere to put a second level. */
    const collapsedItem = (item) => `
      <li>
        <button type="button" class="ia-nav-item"${item.id === active || (item.children && item.id === expanded) ? ' aria-current="page"' : ''}${muted(item)}
          aria-label="${item.label}" data-inspect-phrase="${item.phrase || ''}">
          ${iconTag(item.iconName)}
        </button>
      </li>`;

    this.innerHTML = `
      <aside class="ia-rail" id="iaRail">
        <div class="ia-rail-collapsed">
          <div class="ia-rail-header">${IA_MARK}</div>
          <ul class="ia-nav" aria-label="Jimdo">
            ${IA_RAIL_NAV.map(collapsedItem).join('')}
          </ul>
          <button type="button" class="ia-upgrade-collapsed" aria-label="Unlock all features"
            data-inspect-phrase="upgrade.ctaPrimary">${iconTag('start-up-02')}</button>
          <button type="button" class="ia-user" aria-label="Account">
            <span class="ia-avatar" aria-hidden="true">${initials}</span>
          </button>
        </div>

        <div class="ia-rail-full">
          <div class="ia-rail-header">
            ${IA_MARK}
            <button type="button" class="ia-rail-toggle" data-ia-rail-toggle
              aria-label="Collapse the menu">${iconTag('sidebar-left')}</button>
          </div>
          <ul class="ia-nav" aria-label="Jimdo">
            ${IA_RAIL_NAV.map(top).join('')}
          </ul>
          <div class="ia-upgrade">
            <span class="ia-upgrade-text" data-inspect-phrase="upgrade.teaser.title">Unlock all features</span>
            <button type="button" class="btn btn-primary btn-upgrade"
              data-inspect-phrase="upgrade.ctaPrimary">Upgrade now</button>
          </div>
          <button type="button" class="ia-user" aria-label="Account">
            <span class="ia-avatar" aria-hidden="true">${initials}</span>
            <span class="ia-user-email" data-no-phrase>${email}</span>
            <span class="ia-user-more" aria-hidden="true">${iconTag('more-vertical')}</span>
          </button>
        </div>
      </aside>`;

    const shell = this.closest('.ia-shell') || document.querySelector('.ia-shell');

    /* Tells the page how wide the navigation is right now, the way
       @jimdo/ia publishes it, so the Companion spread over the page can
       stop at the rail's edge and move with it. */
    const publishWidth = () => {
      const rail = this.querySelector('.ia-rail');
      if (rail && shell) shell.style.setProperty('--ia-nav-w', Math.round(rail.getBoundingClientRect().width) + 'px');
    };
    publishWidth();
    this.querySelector('.ia-rail')?.addEventListener('transitionend', publishWidth);

    /* ── The rail just grows ──
       This used to hand the move to iaSlide: the rail's width landed in one
       frame and the page slid in from under it. Expanding looked broken for
       it — the nav was 296 wide immediately and painted over the page, so
       the chat and the editor sat clipped mid-word and crawled out from
       beneath the menu.

       The reason for the trick is gone. It was there because the editor was
       an even split and animating its width spent the whole movement
       re-wrapping both halves; the preview column is a fixed width now, so
       narrowing the page only resizes a column of full-width rows. The rail
       animates its own width and everything to the right of it yields,
       which is what @jimdo/ia does and what a nav opening looks like. */
    const rail = this.querySelector('.ia-rail');

    this.querySelector('[data-ia-rail-toggle]')?.addEventListener('click', (e) => {
      if (!shell) return;
      /* A mouse click leaves focus on the button, and a focused button
         inside the rail keeps the float open with no hover to end it.
         Keyboard keeps its focus (detail is 0 there), because for a
         keyboard the flyout opening is the point. */
      if (e.detail > 0) e.currentTarget.blur();
      shell.dataset.rail = shell.dataset.rail === 'pinned' ? 'collapsed' : 'pinned';
      /* Collapsing with the pointer still on the rail does not reopen it:
         the float waits for a pointerenter, and staying put fires none. */
      clearFloat();
      publishWidth();
      paintToggle();
    });

    /* One control, two jobs: it closes the nav when the nav is open and
       pins it when the flyout is showing. It said "Collapse the menu" in
       both. */
    const paintToggle = () => {
      const t = this.querySelector('[data-ia-rail-toggle]');
      if (!t || !shell) return;
      t.setAttribute('aria-label',
        shell.dataset.rail === 'pinned' ? 'Collapse the menu' : 'Keep the menu open');
    };
    paintToggle();

    /* ── The flyout, on upstream's two timers ──
       @jimdo/ia floats the collapsed sidebar open 100ms after the pointer
       arrives and closes it 300ms after it leaves (FLOAT_DELAY_MS and
       COLLAPSE_DELAY_MS in Sidebar.tsx). Bound to :hover instead, as this
       was, the panel flew in and out on every pass of the pointer — a nav
       that opens because you crossed it on the way to something else is
       the shifting this screen was reported for.

       The close timer also ignores a pointer that strays a pixel out and
       comes back, and it holds the panel open while focus is inside it. */
    const FLOAT_DELAY_MS = 100;
    const COLLAPSE_DELAY_MS = 300;
    let floatTimer = null;

    const clearFloat = () => {
      if (floatTimer) { clearTimeout(floatTimer); floatTimer = null; }
      delete shell?.dataset.railFloat;
    };

    rail?.addEventListener('pointerenter', () => {
      if (!shell || shell.dataset.rail !== 'collapsed') return;
      if (floatTimer) clearTimeout(floatTimer);
      floatTimer = setTimeout(() => {
        floatTimer = null;
        shell.dataset.railFloat = '';
      }, FLOAT_DELAY_MS);
    });

    rail?.addEventListener('pointerleave', () => {
      if (!shell) return;
      if (floatTimer) clearTimeout(floatTimer);
      floatTimer = setTimeout(() => {
        floatTimer = null;
        /* Focus inside keeps it open — closing the panel a keyboard is
           working in would drop the caret somewhere it cannot see. */
        if (rail.contains(document.activeElement)) return;
        delete shell.dataset.railFloat;
      }, COLLAPSE_DELAY_MS);
    });

    /* Escape dismisses it, as upstream's does. */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && shell?.hasAttribute('data-rail-float')) clearFloat();
    });

    this.querySelectorAll('[data-ia-accordion]').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.setAttribute('aria-expanded', btn.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
      });
    });
  }
}

customElements.define('jimdo-rail', JimdoRail);

/* ─── Moving the working area without re-flowing it ───────────────────────
   Opening the Companion takes 420px off the editor, and the editor is a
   50/50 split, so a plain width transition spends 300ms re-laying out both
   halves: every row re-wraps on every frame and the whole page reads as
   stretching rather than sliding. The rail does the same thing at 232px.

   So the layout is switched at once and the movement is a transform. The
   content is laid out at its destination from the first frame — one re-wrap,
   while the eye is tracking the movement, instead of twenty — and then it
   travels. The panel travels with it: its wrapper is already at its new
   width, so the clip is held at the old one and slid out under the rail.

   Both run on the same 300ms ease-out, because they are one movement. */
/* Two different things can move the Companion, and they do not look alike.

   Closing it takes it away: upstream narrows the window onto the panel and
   leaves the panel itself alone — .ia-companion-panel is max(420, 100%)
   precisely so it keeps its width while the clip shrinks under it, and the
   content never moves. The first version of this slid the whole panel left
   instead, so what showed mid-close was a vertical sliver of whatever
   happened to be in the middle of the chat — a stray timestamp and half a
   chevron standing next to the editor, which reads as a rendering fault
   rather than as a panel closing.

   The editor's layout lands in one frame and never re-flows again. The
   rail does not come through here at all — it animates its own width and
   the page yields, which is what a nav opening looks like. */
const SHELL_MOVE_MS = 300;

function iaSlide(shell, mutate) {
  const main = shell?.querySelector('.ia-main');
  const clip = shell?.querySelector('.ia-companion-clip');
  if (!main || typeof main.getBoundingClientRect !== 'function') { mutate(); return; }

  const mainBefore = main.getBoundingClientRect().left;
  const clipBefore = clip ? clip.getBoundingClientRect() : null;

  /* Suspends the width transitions, so the measurement below reads the
     destination rather than a value part-way through an older one. */
  shell.dataset.moving = '';
  mutate();

  const mainDx = mainBefore - main.getBoundingClientRect().left;

  /* Nothing to hold still. Callers route the full-width toggle away from
     here for this reason; this is the backstop. */
  if (!mainDx) { delete shell.dataset.moving; return; }

  /* [element, from, to] — properties this drives by hand, because the
     stylesheet's own transitions are suspended for the duration. */
  const steps = [];
  const clipAfter = clip ? clip.getBoundingClientRect() : null;
  /* Which of the two moves this is. The Companion opening or closing
     changes how wide its window is; the rail only changes where that
     window starts. */
  const opening = !!clipBefore && Math.round(clipBefore.width) !== Math.round(clipAfter.width);

  if (clip && clipBefore) {
    const from = {};
    const to = {};
    /* Carried by the rail, measured off the rect rather than assumed. */
    const shift = Math.round(clipBefore.left - clipAfter.left);
    if (shift) {
      from.transform = `translateX(${shift}px)`;
      to.transform = 'translateX(0px)';
    }
    /* Opened or closed. The window changes size; the panel under it does
       not, so its content holds still and the edge travels. */
    if (opening) {
      from.width = `${clipBefore.width}px`;
      to.width = `${clipAfter.width}px`;
    }
    if (Object.keys(from).length) steps.push([clip, from, to]);
  }

  /* The page holds still while the Companion opens over it. Sliding it was
     the complaint: the editor is at its destination size from the first
     frame, so sliding it in from the left leaves a 420px band of nothing at
     the right that only closes when the movement ends — the editor reads as
     having come unstuck from the window's edge for the length of it. The
     window is the thing being opened, so the window is the thing that
     moves.

     The rail is the other case and does need it. Collapsing it takes 232px
     off the left of everything, and with the rail's own width landing at
     once the page would jump that distance in one frame. */
  if (!opening) {
    steps.unshift([main, { transform: `translateX(${mainDx}px)` }, { transform: 'translateX(0px)' }]);
  }

  steps.forEach(([el, from]) => {
    el.style.transition = 'none';
    Object.assign(el.style, from);
  });

  void main.offsetWidth;              // flush, so the next frame animates

  steps.forEach(([el, , to]) => {
    el.style.transition = Object.keys(to)
      .map((prop) => `${prop} ${SHELL_MOVE_MS}ms ease-out`).join(', ');
    Object.assign(el.style, to);
  });

  setTimeout(() => {
    /* Held values are dropped while the width transitions are still
       suspended. The other way round, the clip animates its 420 down to
       nothing a second time, after the movement has finished. */
    steps.forEach(([el, from]) => {
      el.style.transition = '';
      Object.keys(from).forEach((prop) => { el.style[prop] = ''; });
    });
    void main.offsetWidth;
    delete shell.dataset.moving;
  }, SHELL_MOVE_MS);
}

/* ─── jimdo-companion ─────────────────────────────────────────────────────
   The docked Companion, ported from @jimdo/ia main (DockedCompanionPanel,
   CompanionSidebar) and Jimdo/ai-frontend (BusinessAssistantSidebar, PillTabs,
   BusinessAssistantTips, ChatInputFooter) rather than invented.

   upstream: @jimdo/ia CompanionSidebar + Jimdo/ai-frontend's sidebar remote.
   Ported because these screens are static HTML with no React and no Module
   Federation; both repos stay the source of truth for the numbers.

   What the real panel is, and what this therefore is:
     · docked on the LEFT, between the navigation and the content
     · no Companion/BETA bar — @jimdo/ia drops its own header when the host
       supplies the content, which the remote does. The header you see is the
       remote's: new chat and history, the Chat/Tips switch, full width, Hide
     · the Tips tab is a stack of cards: one in front, the rest behind it in
       3D, a "Show all" under them, and the chat composer at the foot
     · resizable from its right edge, 420 by default, never under 360

   The element's children are the tips. Everything else is chrome.
   ─────────────────────────────────────────────────────────────────────── */

const COMPANION_DEFAULT_WIDTH = 420;   // COMPANION_DOCKED_DEFAULT_WIDTH
const COMPANION_MIN_WIDTH = 360;       // COMPANION_DOCKED_MIN_WIDTH
/* The page beside the panel keeps at least this much, so dragging cannot
   squeeze the editor out of existence. Upstream derives it from @jimdo/ui's
   `sm` breakpoint and grows it with the window; one number is enough here. */
const COMPANION_MIN_CANVAS = 560;

class JimdoCompanion extends HTMLElement {
  connectedCallback() {
    const tips = this.innerHTML;
    const iconBtn = (name, label, attr = '') =>
      `<button type="button" class="icon-btn-sm subtle" aria-label="${label}" data-no-phrase ${attr}>${iconTag(name)}</button>`;

    this.innerHTML = `
      <aside class="ia-companion" id="companionSidebar" aria-label="Companion">
        <div class="ia-companion-clip">
          <div class="ia-companion-panel">
            <!-- BusinessAssistantSidebar.tsx's header, to the element:
                 two subtle buttons at the start, the pills centred between
                 two equal flexible sides, and the docked pair plus the
                 close at the end. The pills sat at the start here and the
                 start buttons did not exist at all. -->
            <div class="ia-companion-head">
              <div class="ia-companion-head-side">
                <button type="button" class="ia-companion-act" data-ia-companion-new
                  aria-label="New chat" data-no-phrase>${iconTag('plus-sign')}</button>
                <button type="button" class="ia-companion-act" data-ia-companion-history
                  aria-label="Chat history" data-no-phrase>${iconTag('clock-01')}</button>
              </div>

              <!-- "Text-only segmented control" — PillTabs.tsx says so in
                   as many words, and ships no icon. The glyphs that were
                   here are what put a grey disc beside each label. -->
              <div class="ia-pill-tabs" role="tablist" aria-label="Companion">
                <button type="button" class="ia-pill-tab" role="tab" aria-selected="true"
                  data-companion-tab="chat" data-inspect-phrase="companion.tab.chat">Chat</button>
                <button type="button" class="ia-pill-tab" role="tab" aria-selected="false"
                  data-companion-tab="tips" data-inspect-phrase="companion.tab.tips">Tips</button>
              </div>

              <div class="ia-companion-head-side ia-companion-head-side--end">
                <button type="button" class="ia-companion-act" data-ia-companion-full
                  aria-label="Companion at full width" data-no-phrase>${iconTag('arrow-expand-diagonal-01')}</button>
                <button type="button" class="ia-companion-act" data-ia-companion-shrink
                  aria-label="Show the page again" data-no-phrase>${iconTag('arrow-shrink-01')}</button>
                <button type="button" class="ia-companion-act" data-ia-companion-close
                  aria-label="Close Companion" data-no-phrase>${iconTag('cancel-01')}</button>
              </div>
            </div>
            <div class="ia-companion-body">${tips}</div>
            <div class="ia-companion-resize" role="separator" aria-orientation="vertical"
              aria-label="Resize Companion" aria-controls="companionSidebar" tabindex="0"
              aria-valuemin="${COMPANION_MIN_WIDTH}" aria-valuenow="${COMPANION_DEFAULT_WIDTH}"></div>
          </div>
        </div>
      </aside>
      <div class="ia-companion-resize-overlay" aria-hidden="true"></div>
      <button type="button" class="ia-companion-fab" data-ia-companion-open
        aria-controls="companionSidebar" data-inspect-phrase="frontend.topBar.companion">
        ${iconTag('ai-magic')}<span>Ask Companion</span>
      </button>`;

    const shell = this.closest('.ia-shell') || document.querySelector('.ia-shell');
    const set = (state) => {
      if (!shell) return;
      /* Full width leaves the editor's layout alone and spreads the panel
         over it, so the width transition is the animation. Reading the
         layout inside iaSlide's suspended window would commit the new width
         before the transition could start, turning it into a jump. */
      const spread = shell.dataset.companion === 'full' || state === 'full';
      if (spread) { shell.dataset.companion = state; return; }
      iaSlide(shell, () => { shell.dataset.companion = state; });
    };
    this.querySelector('[data-ia-companion-close]')?.addEventListener('click', () => set('closed'));
    this.querySelector('[data-ia-companion-open]')?.addEventListener('click', () => set('open'));
    /* Upstream calls this closing the canvas: the page keeps its layout and
       its state, and the panel spreads over it to the window's edge. Which
       of the two arrows shows is which state it is in. */
    this.querySelector('[data-ia-companion-full]')?.addEventListener('click', () => set('full'));
    this.querySelector('[data-ia-companion-shrink]')?.addEventListener('click', () => set('open'));

    this.#wireTabs();
    this.#wireTips();
    this.#wireComposer();
    this.#wireResize(shell);
  }

  /* PillTabs: a tablist with roving tabindex, so Tab reaches the chosen tab
     and the arrows move between them — upstream's handleKeyDown. */
  #wireTabs() {
    const tabs = [...this.querySelectorAll('[data-companion-tab]')];
    const toChat = () => {
      const chat = tabs.find(t => t.dataset.companionTab === 'chat');
      if (chat) chat.click();
    };

    /* The two controls at the start of the header. New chat does the half
       of itself that exists here: it comes back to Chat and puts the caret
       in the composer, which is where a new conversation starts. The
       thread it would otherwise clear is scripted demo content, and
       emptying it would leave the panel saying nothing.

       History only comes back to Chat, because "the Chat tab is where it
       shows" (BusinessAssistantSidebar.tsx) — the panel it opens there is
       not built. Both are in the header because the product has them, and
       a header missing two of its five controls is a worse likeness than
       one whose controls do less. */
    this.querySelector('[data-ia-companion-new]')?.addEventListener('click', () => {
      toChat();
      this.querySelector('.ia-composer-field')?.focus();
    });
    this.querySelector('[data-ia-companion-history]')?.addEventListener('click', toChat);

    const select = (tab) => {
      tabs.forEach(t => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });
      this.querySelectorAll('[data-companion-view]').forEach(v => {
        v.hidden = v.dataset.companionView !== tab.dataset.companionTab;
      });
    };
    tabs.forEach((tab, i) => {
      tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        select(next);
        next.focus();
      });
    });

    /* A suggestion is a prompt: pressing one puts it in the composer and
       hands the seller the cursor, rather than firing a request they have
       not read. */
    const field = this.querySelector('.ia-composer-field');
    this.querySelectorAll('.ia-suggestion').forEach(row => {
      row.addEventListener('click', () => {
        if (!field) return;
        field.value = row.dataset.prompt || row.textContent.trim();
        field.dispatchEvent(new Event('input'));
        field.focus();
      });
    });
  }

  /* Show all opens the stack: every card comes into flow and the control
     goes with the collapsed state. Other tips puts it back and scrolls to
     the top, which is what upstream's refresh does. */
  #wireTips() {
    const list = this.querySelector('.ia-tips-list');
    const more = this.querySelector('.ia-tips-more');
    const scroll = this.querySelector('.ia-tips-scroll');
    const refresh = this.querySelector('[data-ia-tips-refresh]');
    if (!list) return;
    const setExpanded = (on) => {
      list.classList.toggle('is-expanded', on);
      list.querySelectorAll('.ia-tip').forEach(c => {
        c.classList.toggle('is-visible', on || c === list.firstElementChild);
        if (on) c.removeAttribute('aria-hidden');
        else if (c !== list.firstElementChild) c.setAttribute('aria-hidden', 'true');
      });
      if (more) more.hidden = on;
    };
    more?.addEventListener('click', () => setExpanded(true));
    refresh?.addEventListener('click', () => {
      setExpanded(false);
      if (scroll) scroll.scrollTop = 0;
      /* The deck turns over rather than fetching: the card at the front
         goes to the back, so pressing it repeatedly walks the stack. */
      list.appendChild(list.firstElementChild);
      setExpanded(false);
    });
  }

  /* The composer: the field grows with what is typed up to the height
     upstream caps it at, Enter sends and Shift+Enter does not, and Send is
     disabled until there is something to send. */
  #wireComposer() {
    const field = this.querySelector('.ia-composer-field');
    const send = this.querySelector('.ia-composer-send');
    if (!field || !send) return;
    const MAX = 104;   // ChatInput maxHeight
    const sync = () => {
      field.style.height = 'auto';
      field.style.height = Math.min(field.scrollHeight, MAX) + 'px';
      field.style.overflowY = field.scrollHeight > MAX ? 'auto' : 'hidden';
      send.disabled = field.value.trim() === '';
    };
    field.addEventListener('input', sync);
    field.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' || e.shiftKey) return;
      e.preventDefault();
      if (!send.disabled) send.click();
    });
    sync();
  }

  /* The window-splitter gesture. Upstream animates nothing while dragging —
     the width follows the pointer — so the transition is suspended for the
     duration, or the panel lags a third of a second behind the hand. */
  #wireResize(shell) {
    const handle = this.querySelector('.ia-companion-resize');
    const panel = this.querySelector('.ia-companion');
    if (!handle || !shell) return;

    let startX = 0;
    let startW = COMPANION_DEFAULT_WIDTH;

    const maxWidth = () => {
      const rail = document.querySelector('.ia-rail');
      const nav = rail ? rail.getBoundingClientRect().width : 0;
      return Math.max(COMPANION_DEFAULT_WIDTH, window.innerWidth - nav - COMPANION_MIN_CANVAS);
    };
    const apply = (w) => {
      const next = Math.round(Math.min(Math.max(w, COMPANION_MIN_WIDTH), maxWidth()));
      shell.style.setProperty('--ia-companion-width', next + 'px');
      handle.setAttribute('aria-valuenow', String(next));
      handle.setAttribute('aria-valuemax', String(Math.round(maxWidth())));
      return next;
    };

    handle.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      handle.setPointerCapture(e.pointerId);
      startX = e.clientX;
      startW = panel.getBoundingClientRect().width || COMPANION_DEFAULT_WIDTH;
      shell.dataset.companionResizing = '';
      panel.style.transition = 'none';
    });
    handle.addEventListener('pointermove', (e) => {
      if (!handle.hasPointerCapture?.(e.pointerId)) return;
      apply(startW + e.clientX - startX);
    });
    const end = () => {
      delete shell.dataset.companionResizing;
      panel.style.transition = '';
    };
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
    handle.addEventListener('lostpointercapture', end);

    /* The splitter pattern: arrows nudge, Home and End go to the ends. */
    handle.addEventListener('keydown', (e) => {
      const current = panel.getBoundingClientRect().width;
      const next = { ArrowLeft: current - 16, ArrowRight: current + 16,
                     Home: COMPANION_MIN_WIDTH, End: maxWidth() }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      apply(next);
    });
    /* Back to the width it opens at. */
    handle.addEventListener('dblclick', () => apply(COMPANION_DEFAULT_WIDTH));
  }
}

customElements.define('jimdo-companion', JimdoCompanion);
