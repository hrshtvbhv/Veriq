/* ===================== Constants & mock data ===================== */

const CATEGORIES = [
  'Chatbots & Agents',
  'Computer Vision',
  'Fine-tuning',
  'Data Pipelines',
  'MLOps & Deployment',
];

const LANGUAGES = ['English', 'Spanish', 'Mandarin', 'French', 'German', 'Japanese'];

const CATEGORY_ICON = {
  'Chatbots & Agents': '\u{1F4AC}',
  'Computer Vision': '\u{1F441}\u{FE0F}',
  'Fine-tuning': '\u{1F39B}\u{FE0F}',
  'Data Pipelines': '\u{1F5C2}\u{FE0F}',
  'MLOps & Deployment': '\u{1F680}',
};

const CURRENT_CUSTOMER_NAME = 'Alex Chen';
const MY_DEVELOPER_ID = 'dev1';

const developers = [
  {
    id: 'dev1',
    name: 'Maya Ortiz',
    handle: 'maya.builds',
    bio: 'AI engineer specializing in conversational agents and applied fine-tuning. 5 years building production chatbots.',
    languages: ['English', 'Spanish'],
    skills: ['Chatbots & Agents', 'Fine-tuning', 'Prompt engineering'],
    avatarInitials: 'MO',
    portfolioFillers: ['Support bot case study', 'Prompt library teardown'],
  },
  {
    id: 'dev2',
    name: 'Jordan Lee',
    handle: 'jordan.codes',
    bio: 'Computer vision & MLOps engineer. I ship models that actually make it to production.',
    languages: ['English', 'Mandarin'],
    skills: ['Computer Vision', 'MLOps & Deployment', 'Model serving'],
    avatarInitials: 'JL',
    portfolioFillers: ['Vision benchmark writeup'],
  },
  {
    id: 'dev3',
    name: 'Priya Nair',
    handle: 'priya.builds.ai',
    bio: 'Data engineer turned ML generalist. Pipelines, fine-tunes, and everything in between.',
    languages: ['English', 'French'],
    skills: ['Data Pipelines', 'Fine-tuning', 'ETL'],
    avatarInitials: 'PN',
    portfolioFillers: ['Pipeline architecture diagram'],
  },
];

let listingSeq = 1;
function nextListingId() { return 'l' + (listingSeq++); }

const initialListings = [
  { title: 'Custom GPT-4 support chatbot', category: 'Chatbots & Agents', developerId: 'dev1', price: 450, deliveryDays: 5, rating: 4.9, reviewCount: 34,
    description: 'A fully configured GPT-4 powered support chatbot trained on your docs and tone of voice. Includes handoff-to-human logic, conversation logging, and a simple embed script for your site.' },
  { title: 'Multi-agent research assistant', category: 'Chatbots & Agents', developerId: 'dev1', price: 900, deliveryDays: 10, rating: 4.8, reviewCount: 19,
    description: 'A team of coordinated agents that plan, search, and summarize research tasks for you. Delivered with a clean web UI and editable agent prompts.' },
  { title: 'Image classification fine-tune', category: 'Fine-tuning', developerId: 'dev1', price: 350, deliveryDays: 4, rating: 4.7, reviewCount: 12,
    description: 'Fine-tune a vision model on your labeled dataset for a custom classification task. Includes evaluation report and an inference script.' },
  { title: 'Real-time object detection for retail', category: 'Computer Vision', developerId: 'dev2', price: 650, deliveryDays: 7, rating: 4.9, reviewCount: 41,
    description: 'Shelf and product detection pipeline tuned for retail camera feeds, delivered with a benchmarked model and deployment instructions.' },
  { title: 'Production MLOps pipeline on AWS', category: 'MLOps & Deployment', developerId: 'dev2', price: 1200, deliveryDays: 14, rating: 4.8, reviewCount: 15,
    description: 'End-to-end training and deployment pipeline on AWS: versioned data, CI-triggered retraining, and a monitored serving endpoint.' },
  { title: 'Face verification API integration', category: 'Computer Vision', developerId: 'dev2', price: 500, deliveryDays: 6, rating: 4.6, reviewCount: 9,
    description: 'A production-ready face verification endpoint with liveness checks, wrapped in a simple REST API you can call from any app.' },
  { title: 'ETL pipeline for analytics warehouse', category: 'Data Pipelines', developerId: 'dev3', price: 500, deliveryDays: 6, rating: 4.9, reviewCount: 27,
    description: 'A scheduled ETL pipeline moving data from your sources into a clean analytics warehouse schema, with tests and monitoring included.' },
  { title: 'Fine-tune Llama 3 for legal domain', category: 'Fine-tuning', developerId: 'dev3', price: 800, deliveryDays: 9, rating: 4.8, reviewCount: 22,
    description: 'Domain fine-tune of Llama 3 on legal documents and terminology, delivered with weights, eval results, and a lightweight chat harness.' },
];

const listings = initialListings.map((l) => {
  const dev = developers.find((d) => d.id === l.developerId);
  return { id: nextListingId(), sku: 'SKU-' + Math.random().toString(36).slice(2, 8).toUpperCase(), developerName: dev.name, ...l };
});

const REVIEWS = {
  l1: [
    { author: 'Priya S.', rating: 5, comment: 'Set up in a day and it already resolved half our tickets automatically.' },
    { author: 'Tomás R.', rating: 5, comment: 'Maya was responsive and the handoff logic works exactly as described.' },
  ],
  l2: [
    { author: 'Devon K.', rating: 5, comment: 'The agent coordination is genuinely impressive for the price.' },
    { author: 'Lin W.', rating: 4, comment: 'Great result, took a couple extra days for revisions.' },
  ],
  l3: [
    { author: 'Sam R.', rating: 5, comment: 'Accuracy beat our in-house baseline by a wide margin.' },
    { author: 'Ana M.', rating: 4, comment: 'Clean handoff, would buy again.' },
  ],
  l4: [
    { author: 'Marcus T.', rating: 5, comment: 'Running smoothly on our store cameras for two months now.' },
    { author: 'Wei C.', rating: 5, comment: 'Jordan really understands production constraints.' },
  ],
  l5: [
    { author: 'Ravi P.', rating: 5, comment: 'Our retraining loop finally just works. Worth every dollar.' },
    { author: 'Elena F.', rating: 4, comment: 'Solid pipeline, documentation could be a bit deeper.' },
  ],
  l6: [
    { author: 'Noah B.', rating: 4, comment: 'API is clean and easy to integrate.' },
    { author: 'Grace L.', rating: 5, comment: 'Liveness detection caught spoofing attempts in testing.' },
  ],
  l7: [
    { author: 'Omar S.', rating: 5, comment: 'Pipeline has been rock solid since launch.' },
    { author: 'Yuki T.', rating: 5, comment: 'Priya documented everything really well.' },
  ],
  l8: [
    { author: 'Claire D.', rating: 5, comment: 'The legal-domain fine-tune noticeably improved our answers.' },
    { author: 'Ben H.', rating: 4, comment: 'Great result, eval report was very thorough.' },
  ],
};

let orderSeq = 1;
function nextOrderId() { return 'ORD-' + String(1000 + orderSeq++); }

const orders = [
  { id: nextOrderId(), listingId: 'l1', buyerName: 'Alex Chen', status: 'building', amount: 450 },
  { id: nextOrderId(), listingId: 'l2', buyerName: 'Sam Rivera', status: 'delivered', amount: 900 },
];

/* ===================== State ===================== */

const state = {
  loggedIn: false,
  role: null, // 'customer' | 'developer'
  view: 'landing',
  landingSwitch: 'customer',
  filters: { language: 'Any', categories: [], priceMin: 0, priceMax: 2000, search: '' },
  selectedListingId: null,
  selectedOrderId: null,
  selectedDeveloperId: null,
  debugOpen: true,
  listings,
  orders,
};

/* ===================== Helpers ===================== */

function formatPrice(n) { return '$' + n.toLocaleString('en-US'); }

function findListing(id) { return state.listings.find((l) => l.id === id); }
function findDeveloper(id) { return developers.find((d) => d.id === id); }
function findOrder(id) { return state.orders.find((o) => o.id === id); }

function developerListings(devId) { return state.listings.filter((l) => l.developerId === devId); }

function developerRating(devId) {
  const ls = developerListings(devId);
  if (!ls.length) return 0;
  return ls.reduce((sum, l) => sum + l.rating, 0) / ls.length;
}

function developerOrdersCompleted(devId) {
  const ids = new Set(developerListings(devId).map((l) => l.id));
  return state.orders.filter((o) => ids.has(o.listingId) && o.status === 'delivered').length;
}

function ordersForDeveloper(devId) {
  const ids = new Set(developerListings(devId).map((l) => l.id));
  return state.orders.filter((o) => ids.has(o.listingId));
}

function ordersForCustomer(name) {
  return state.orders.filter((o) => o.buyerName === name);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function starRating(rating, count) {
  return `★ ${rating.toFixed(1)}${count !== undefined ? ` (${count})` : ''}`;
}

function emptyState({ icon, title, sub, action }) {
  return `
    <div class="empty-state">
      <div class="es-icon">${icon}</div>
      <div class="es-title">${title}</div>
      <p class="es-sub">${sub}</p>
      ${action || ''}
    </div>`;
}

/* ===================== Navigation ===================== */

function navigate(view, params) {
  state.view = view;
  if (params) Object.assign(state, params);
  render();
  window.scrollTo(0, 0);
}

/* ===================== Render root ===================== */

function render() {
  const active = document.activeElement;
  const focusId = active && active.id ? active.id : null;
  const selStart = active && 'selectionStart' in active ? active.selectionStart : null;
  const selEnd = active && 'selectionEnd' in active ? active.selectionEnd : null;

  const app = document.getElementById('app');
  app.innerHTML = renderNav() + renderCurrentView();
  renderDebugPanel();

  if (focusId) {
    const el = document.getElementById(focusId);
    if (el) {
      el.focus();
      if (selStart !== null && el.setSelectionRange) {
        try { el.setSelectionRange(selStart, selEnd); } catch (e) { /* ignore */ }
      }
    }
  }
}

function renderCurrentView() {
  switch (state.view) {
    case 'landing': return renderLanding();
    case 'customer-preferences': return renderCustomerPreferences();
    case 'customer-browse': return renderCustomerBrowse();
    case 'customer-listing': return renderListingDetail();
    case 'customer-checkout': return renderCheckout();
    case 'customer-confirmation': return renderConfirmation();
    case 'customer-orders': return renderMyOrders();
    case 'developer-profile': return renderDeveloperProfile();
    case 'developer-dashboard': return renderDeveloperDashboard();
    default: return renderLanding();
  }
}

/* ===================== Nav ===================== */

function renderNav() {
  let links = '';
  if (state.loggedIn && state.role === 'customer') {
    links = `
      <div class="nav-links">
        <span class="nav-link ${state.view === 'customer-browse' ? 'current' : ''}" data-action="nav-browse">Browse</span>
        <span class="nav-link ${state.view === 'customer-orders' ? 'current' : ''}" data-action="nav-orders">My orders</span>
      </div>`;
  } else if (state.loggedIn && state.role === 'developer') {
    links = `
      <div class="nav-links">
        <span class="nav-link ${state.view === 'developer-dashboard' ? 'current' : ''}" data-action="nav-dashboard">Dashboard</span>
        <span class="nav-link ${state.view === 'developer-profile' ? 'current' : ''}" data-action="nav-my-profile">View public profile</span>
      </div>`;
  } else {
    links = `<div class="nav-links"><span class="nav-link" data-action="focus-debug">Log in</span></div>`;
  }

  return `
    <div class="nav">
      <div class="nav-logo" data-action="nav-logo">Veriq</div>
      ${links}
    </div>`;
}

/* ===================== Landing ===================== */

function renderLanding() {
  const isCustomer = state.landingSwitch === 'customer';

  const headline = isCustomer
    ? 'Hire vetted AI developers for fixed-price work'
    : 'Sell your AI development work, priced your way';
  const sub = isCustomer
    ? 'Browse shoppable developer profiles, pick a fixed-price listing, and get production-ready AI work delivered on a schedule you can see.'
    : 'List your services like products, build an Instagram-style portfolio, and get paid for AI work without chasing proposals.';
  const ctaLabel = isCustomer ? 'Browse marketplace' : 'Start selling';

  const stats = isCustomer
    ? [['1,200+', 'developers'], ['40+', 'categories'], ['4.8', 'avg rating']]
    : [['$2.3M', 'paid to developers'], ['12,000+', 'orders delivered'], ['4.8', 'avg rating']];

  const featured = isCustomer
    ? `<div class="featured-card">
        <div class="fc-thumb">${CATEGORY_ICON['Chatbots & Agents']}</div>
        <div class="fc-title">Custom GPT-4 support chatbot</div>
        <div class="fc-meta">by Maya Ortiz &middot; 5-day delivery</div>
        <div class="fc-price">${formatPrice(450)}</div>
      </div>`
    : `<div class="featured-card">
        <div class="fc-thumb">${CATEGORY_ICON['Chatbots & Agents']}</div>
        <div class="fc-title">@maya.builds</div>
        <div class="fc-meta">3 listings &middot; 53 orders completed &middot; ${starRating(4.8)}</div>
        <div class="fc-price">Earning on Veriq</div>
      </div>`;

  return `
    <div class="hero">
      <div class="hero-switch-row">
        <div class="role-switch">
          <button class="${isCustomer ? 'active' : ''}" data-action="switch-role" data-role="customer">I need work done</button>
          <button class="${!isCustomer ? 'active' : ''}" data-action="switch-role" data-role="developer">I do the work</button>
        </div>
      </div>
      <h1>${headline}</h1>
      <p class="subcopy">${sub}</p>
      <div class="hero-cta">
        <button class="btn btn-primary" data-action="cta">${ctaLabel}</button>
      </div>
      <div class="stats-row">
        ${stats.map(([v, l]) => `<div class="stat"><div class="stat-value">${v}</div><div class="stat-label">${l}</div></div>`).join('')}
      </div>
      ${featured}
    </div>`;
}

/* ===================== Customer: preferences ===================== */

function renderCustomerPreferences() {
  const f = state.filters;
  return `
    <div class="page">
      <div class="wrap">
        <div class="page-header">
          <h2>Set your preferences</h2>
          <p class="sub">We'll use these to shape your first set of results — you can always adjust them later.</p>
        </div>
        <div class="pref-card">
          <div class="pref-field">
            <label for="language-select">Preferred language</label>
            <select id="language-select" data-action="pref-language">
              <option value="Any" ${f.language === 'Any' ? 'selected' : ''}>Any</option>
              ${LANGUAGES.map((l) => `<option value="${l}" ${f.language === l ? 'selected' : ''}>${l}</option>`).join('')}
            </select>
          </div>
          <div class="pref-field">
            <label>Category of work</label>
            <div class="chip-row">
              ${CATEGORIES.map((c) => `<button class="chip ${f.categories.includes(c) ? 'active' : ''}" data-action="toggle-category" data-cat="${escapeHtml(c)}">${c}</button>`).join('')}
            </div>
          </div>
          <div class="pref-field">
            <label>Price range</label>
            <div class="price-range">
              <input type="number" id="price-min" value="${f.priceMin}" min="0" data-action="pref-price-min">
              <span>&mdash;</span>
              <input type="number" id="price-max" value="${f.priceMax}" min="0" data-action="pref-price-max">
            </div>
          </div>
          <button class="btn btn-primary btn-block" data-action="show-results">Show results</button>
        </div>
      </div>
    </div>`;
}

/* ===================== Customer: browse ===================== */

function matchesFilters(listing) {
  const f = state.filters;
  if (f.categories.length && !f.categories.includes(listing.category)) return false;
  if (listing.price < f.priceMin || listing.price > f.priceMax) return false;
  if (f.language !== 'Any') {
    const dev = findDeveloper(listing.developerId);
    if (!dev.languages.includes(f.language)) return false;
  }
  if (f.search) {
    const q = f.search.toLowerCase();
    const hay = `${listing.title} ${listing.category} ${listing.developerName}`.toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
}

function renderCustomerBrowse() {
  const f = state.filters;
  const results = state.listings.filter(matchesFilters);

  return `
    <div class="page">
      <div class="wrap">
        <div class="page-header">
          <h2>Browse the marketplace</h2>
          <p class="sub">${results.length} listing${results.length === 1 ? '' : 's'} match your filters</p>
        </div>
        <div class="toolbar">
          <div class="toolbar-row">
            <input type="text" class="search-input" id="search-input" placeholder="Search listings, categories, or developers" value="${escapeHtml(f.search)}" data-action="search">
            <select id="language-select-browse" data-action="pref-language">
              <option value="Any" ${f.language === 'Any' ? 'selected' : ''}>Any language</option>
              ${LANGUAGES.map((l) => `<option value="${l}" ${f.language === l ? 'selected' : ''}>${l}</option>`).join('')}
            </select>
          </div>
          <div class="toolbar-row">
            <div class="chip-row">
              ${CATEGORIES.map((c) => `<button class="chip ${f.categories.includes(c) ? 'active' : ''}" data-action="toggle-category" data-cat="${escapeHtml(c)}">${c}</button>`).join('')}
            </div>
          </div>
          <div class="toolbar-row">
            <div class="price-range">
              <label style="color:var(--text-muted); font-size:12px;">Price</label>
              <input type="number" id="price-min" value="${f.priceMin}" min="0" data-action="pref-price-min">
              <span>&mdash;</span>
              <input type="number" id="price-max" value="${f.priceMax}" min="0" data-action="pref-price-max">
            </div>
          </div>
        </div>
        ${results.length ? `<div class="grid">${results.map(listingCard).join('')}</div>` : emptyState({
          icon: '&#128269;',
          title: 'No listings match yet',
          sub: 'Try a different search term, clear a category, or widen your price range — there may be more out there.',
          action: `<button class="btn btn-primary" data-action="clear-filters">Clear filters</button>`,
        })}
      </div>
    </div>`;
}

function listingCard(l) {
  return `
    <div class="listing-card" data-action="open-listing" data-id="${l.id}">
      <div class="thumb">${CATEGORY_ICON[l.category]}</div>
      <div class="lc-body">
        <div class="lc-cat">${l.category}</div>
        <div class="lc-title">${escapeHtml(l.title)}</div>
        <div class="lc-seller">by ${escapeHtml(l.developerName)}</div>
        <div class="lc-meta-row">
          <span class="rating">${starRating(l.rating, l.reviewCount)}</span>
          <span class="price">${formatPrice(l.price)}</span>
        </div>
        <div class="lc-meta-row" style="margin-top:6px;">
          <span class="rating">${l.deliveryDays}-day delivery</span>
        </div>
      </div>
    </div>`;
}

/* ===================== Customer: listing detail ===================== */

function renderListingDetail() {
  const l = findListing(state.selectedListingId);
  if (!l) return renderCustomerBrowse();
  const dev = findDeveloper(l.developerId);
  const reviews = REVIEWS[l.id] || [];

  return `
    <div class="page">
      <div class="wrap">
        <div class="detail-layout">
          <div>
            <div class="detail-thumb">${CATEGORY_ICON[l.category]}</div>
            <div class="detail-cat">${l.category}</div>
            <h2 class="detail-title">${escapeHtml(l.title)}</h2>
            <p class="detail-desc">${escapeHtml(l.description)}</p>
            <div class="section-title">Reviews</div>
            ${reviews.map((r) => `
              <div class="review">
                <div class="review-head">
                  <span class="review-author">${escapeHtml(r.author)}</span>
                  <span class="rating">${starRating(r.rating)}</span>
                </div>
                <div class="review-comment">${escapeHtml(r.comment)}</div>
              </div>`).join('')}
          </div>
          <div>
            <div class="buy-card">
              <div class="bc-price">${formatPrice(l.price)}</div>
              <div class="bc-delivery">${l.deliveryDays}-day delivery &middot; ${starRating(l.rating, l.reviewCount)}</div>
              <button class="btn btn-primary btn-block" data-action="buy-now" data-id="${l.id}">Buy now</button>
              <div class="seller-mini" data-action="open-developer" data-id="${dev.id}">
                <div class="avatar">${dev.avatarInitials}</div>
                <div class="seller-mini-info">
                  <div class="sm-name">${escapeHtml(dev.name)}</div>
                  <div class="sm-rating">${starRating(developerRating(dev.id))} &middot; View profile</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

/* ===================== Customer: checkout ===================== */

function renderCheckout() {
  const l = findListing(state.selectedListingId);
  if (!l) return renderCustomerBrowse();

  return `
    <div class="page">
      <div class="wrap">
        <div class="page-header">
          <h2>Checkout</h2>
          <p class="sub">Review your order before paying.</p>
        </div>
        <div class="checkout-card">
          <div class="summary-row"><span>${escapeHtml(l.title)}</span><span class="price">${formatPrice(l.price)}</span></div>
          <div class="summary-row"><span>Platform fee</span><span>${formatPrice(0)}</span></div>
          <div class="summary-row total"><span>Total</span><span class="price">${formatPrice(l.price)}</span></div>
          <button class="btn btn-primary btn-block" style="margin-top:24px;" data-action="pay-now" data-id="${l.id}">Pay (test mode)</button>
        </div>
      </div>
    </div>`;
}

/* ===================== Customer: confirmation / tracker ===================== */

function renderTracker(status) {
  const steps = [
    { key: 'placed', label: 'Placed' },
    { key: 'building', label: 'Building' },
    { key: 'delivered', label: 'Delivered' },
  ];
  const order = ['placed', 'building', 'delivered'];
  const currentIdx = order.indexOf(status);

  return `
    <div class="tracker">
      ${steps.map((s, i) => `
        <div class="tracker-step ${i <= currentIdx ? 'done' : ''}">
          <div class="line"></div>
          <div class="dot"></div>
          <div class="label">${s.label}</div>
        </div>`).join('')}
    </div>`;
}

function renderConfirmation() {
  const order = findOrder(state.selectedOrderId);
  if (!order) return renderCustomerBrowse();
  const listing = findListing(order.listingId);

  return `
    <div class="page">
      <div class="wrap">
        <div class="confirm-card">
          <div class="order-id">Order ${order.id}</div>
          <h2>${escapeHtml(listing ? listing.title : 'Order')}</h2>
          <p style="margin-top:8px;">${formatPrice(order.amount)} &middot; paid in test mode</p>
          ${renderTracker(order.status)}
          <button class="btn" data-action="nav-orders">My orders</button>
        </div>
      </div>
    </div>`;
}

/* ===================== Customer: my orders ===================== */

function renderMyOrders() {
  const myOrders = ordersForCustomer(CURRENT_CUSTOMER_NAME);

  return `
    <div class="page">
      <div class="wrap">
        <div class="page-header">
          <h2>My orders</h2>
          <p class="sub">Orders placed as ${CURRENT_CUSTOMER_NAME}</p>
        </div>
        ${myOrders.length ? `<div class="order-list">${myOrders.map((o) => {
          const listing = findListing(o.listingId);
          return `
            <div class="order-row" data-action="view-order" data-id="${o.id}">
              <div class="order-row-head">
                <span class="title">${escapeHtml(listing ? listing.title : 'Listing removed')}</span>
                <span class="price">${formatPrice(o.amount)}</span>
              </div>
              <div class="meta">Order ${o.id}</div>
              <span class="status-pill ${o.status === 'delivered' ? 'delivered' : ''}">${o.status}</span>
              ${renderTracker(o.status)}
            </div>`;
        }).join('')}</div>` : emptyState({
          icon: '&#128722;',
          title: 'No orders yet',
          sub: 'Once you buy a fixed-price listing on Veriq, it will show up here with a live delivery tracker.',
          action: `<button class="btn btn-primary" data-action="nav-browse">Browse marketplace</button>`,
        })}
      </div>
    </div>`;
}

/* ===================== Developer: public profile ===================== */

function renderDeveloperProfile() {
  const dev = findDeveloper(state.selectedDeveloperId) || findDeveloper(MY_DEVELOPER_ID);
  const ls = developerListings(dev.id);
  const rating = developerRating(dev.id);
  const completed = developerOrdersCompleted(dev.id);

  const portfolioItems = [
    ...ls.map((l) => `
      <div class="portfolio-item" data-action="open-listing" data-id="${l.id}">
        ${CATEGORY_ICON[l.category]}
        <div class="price-pill">${formatPrice(l.price)}</div>
        <div class="pi-title">${escapeHtml(l.title)}</div>
      </div>`),
    ...(dev.portfolioFillers || []).map((title) => `
      <div class="portfolio-item filler">
        \u{1F5BC}\u{FE0F}
        <div class="pi-title">${escapeHtml(title)}</div>
      </div>`),
  ].join('');

  return `
    <div class="page">
      <div class="wrap">
        <div class="profile-header">
          <div class="avatar avatar-lg">${dev.avatarInitials}</div>
          <div>
            <div class="profile-handle">@${dev.handle}</div>
            <p class="profile-bio">${escapeHtml(dev.bio)}</p>
            <div class="tag-row">
              ${dev.languages.map((l) => `<span class="tag">${l}</span>`).join('')}
              ${dev.skills.map((s) => `<span class="tag">${s}</span>`).join('')}
            </div>
          </div>
        </div>
        <div class="profile-stats">
          <div class="stat"><div class="stat-value">${ls.length}</div><div class="stat-label">Listings</div></div>
          <div class="stat"><div class="stat-value">${completed}</div><div class="stat-label">Orders completed</div></div>
          <div class="stat"><div class="stat-value">${rating ? rating.toFixed(1) : '—'}</div><div class="stat-label">Rating</div></div>
        </div>
        <div class="portfolio-grid">${portfolioItems}</div>
      </div>
    </div>`;
}

/* ===================== Developer: dashboard ===================== */

function renderDeveloperDashboard() {
  const dev = findDeveloper(MY_DEVELOPER_ID);
  const ls = developerListings(dev.id);
  const devOrders = ordersForDeveloper(dev.id);

  return `
    <div class="page">
      <div class="wrap">
        <div class="page-header">
          <h2>Your dashboard</h2>
          <p class="sub">@${dev.handle}</p>
        </div>

        <div class="dash-section">
          <div class="section-title">Your listings</div>
          ${ls.length ? `<div class="dash-grid">${ls.map((l) => `
              <div class="dash-listing-card">
                <div class="dl-title">${escapeHtml(l.title)}</div>
                <div class="dl-cat">${l.category} &middot; ${l.deliveryDays}-day delivery</div>
                <div class="dl-meta">
                  <span class="rating">${starRating(l.rating, l.reviewCount)}</span>
                  <span class="price">${formatPrice(l.price)}</span>
                </div>
              </div>`).join('')}</div>` : emptyState({
            icon: '&#10024;',
            title: "You haven't listed anything yet",
            sub: 'Add your first fixed-price service below — it appears in the marketplace immediately, ready for buyers to find.',
            action: `<button class="btn btn-primary" data-action="focus-new-listing">Add your first listing</button>`,
          })}
          <div class="form-card">
            <div class="section-title" style="margin-bottom:16px;">Add a new listing</div>
            <form data-action="add-listing">
              <div class="form-field">
                <label for="new-title">Title</label>
                <input type="text" id="new-title" class="text-input" required placeholder="e.g. Custom RAG chatbot for docs">
              </div>
              <div class="form-row-2">
                <div class="form-field">
                  <label for="new-category">Category</label>
                  <select id="new-category">
                    ${CATEGORIES.map((c) => `<option value="${escapeHtml(c)}">${c}</option>`).join('')}
                  </select>
                </div>
                <div class="form-field">
                  <label for="new-price">Price ($)</label>
                  <input type="number" id="new-price" class="text-input" min="1" required placeholder="500">
                </div>
              </div>
              <div class="form-field">
                <label for="new-delivery">Delivery time (days)</label>
                <input type="number" id="new-delivery" class="text-input" min="1" required placeholder="7">
              </div>
              <div class="form-field">
                <label for="new-desc">Description</label>
                <textarea id="new-desc" placeholder="Describe what the buyer gets"></textarea>
              </div>
              <button type="submit" class="btn btn-primary btn-block">Add listing</button>
            </form>
          </div>
        </div>

        <hr class="hairline">

        <div class="dash-section">
          <div class="section-title">Orders received</div>
          ${devOrders.length ? `<div class="dash-order-list">${devOrders.map((o) => {
            const listing = findListing(o.listingId);
            const nextLabel = o.status === 'placed' ? 'Mark building' : (o.status === 'building' ? 'Mark delivered' : null);
            return `
              <div class="dash-order-row">
                <div class="dash-order-head">
                  <div>
                    <div class="buyer">${escapeHtml(o.buyerName)}</div>
                    <div class="meta">${escapeHtml(listing ? listing.title : 'Listing removed')} &middot; Order ${o.id}</div>
                  </div>
                  <div class="amount">${formatPrice(o.amount)}</div>
                </div>
                ${renderTracker(o.status)}
                <div class="dash-order-actions">
                  ${nextLabel ? `<button class="btn btn-sm btn-primary" data-action="advance-order" data-id="${o.id}">${nextLabel}</button>` : `<span class="status-pill delivered">Delivered</span>`}
                </div>
              </div>`;
          }).join('')}</div>` : emptyState({
            icon: '&#128231;',
            title: 'No orders yet',
            sub: 'Orders will land here the moment someone buys one of your listings. Share your public profile to help that happen sooner.',
            action: `<button class="btn" data-action="nav-my-profile">View public profile</button>`,
          })}
        </div>
      </div>
    </div>`;
}

/* ===================== Debug / demo login panel ===================== */

function renderDebugPanel() {
  const panel = document.getElementById('debug-panel');
  panel.classList.toggle('collapsed', !state.debugOpen);

  if (!state.debugOpen) {
    panel.innerHTML = `<button class="dp-toggle" data-action="toggle-debug">Demo login</button>`;
    return;
  }

  panel.innerHTML = `
    <div class="dp-head">
      <div class="dp-title">Demo login</div>
      <button class="dp-close" data-action="toggle-debug">&times;</button>
    </div>
    <button class="${state.loggedIn && state.role === 'customer' ? 'current' : ''}" data-action="login-customer">Log in as customer</button>
    <button class="${state.loggedIn && state.role === 'developer' ? 'current' : ''}" data-action="login-developer">Log in as developer</button>
    ${state.loggedIn ? `<button data-action="logout">Log out</button>` : ''}
  `;
}

/* ===================== Event delegation ===================== */

function handleClick(e) {
  const target = e.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;

  switch (action) {
    case 'nav-logo':
      if (state.loggedIn && state.role === 'customer') navigate('customer-browse');
      else if (state.loggedIn && state.role === 'developer') navigate('developer-dashboard');
      else navigate('landing');
      break;
    case 'focus-debug':
      document.getElementById('debug-panel').scrollIntoView({ behavior: 'smooth', block: 'center' });
      break;
    case 'nav-browse': navigate('customer-browse'); break;
    case 'nav-orders': navigate('customer-orders'); break;
    case 'nav-dashboard': navigate('developer-dashboard'); break;
    case 'nav-my-profile': navigate('developer-profile', { selectedDeveloperId: MY_DEVELOPER_ID }); break;

    case 'switch-role':
      state.landingSwitch = target.dataset.role;
      render();
      break;

    case 'cta':
      if (state.landingSwitch === 'customer') {
        state.loggedIn = true;
        state.role = 'customer';
        navigate('customer-preferences');
      } else {
        state.loggedIn = true;
        state.role = 'developer';
        navigate('developer-dashboard');
      }
      break;

    case 'toggle-category': {
      const cat = target.dataset.cat;
      const idx = state.filters.categories.indexOf(cat);
      if (idx === -1) state.filters.categories.push(cat);
      else state.filters.categories.splice(idx, 1);
      render();
      break;
    }

    case 'show-results': navigate('customer-browse'); break;

    case 'open-listing': navigate('customer-listing', { selectedListingId: target.dataset.id }); break;
    case 'open-developer': navigate('developer-profile', { selectedDeveloperId: target.dataset.id }); break;

    case 'buy-now': navigate('customer-checkout', { selectedListingId: target.dataset.id }); break;

    case 'pay-now': {
      const listing = findListing(target.dataset.id);
      if (!listing) break;
      const order = { id: nextOrderId(), listingId: listing.id, buyerName: CURRENT_CUSTOMER_NAME, status: 'placed', amount: listing.price };
      state.orders.push(order);
      navigate('customer-confirmation', { selectedOrderId: order.id });
      break;
    }

    case 'view-order': navigate('customer-confirmation', { selectedOrderId: target.dataset.id }); break;

    case 'advance-order': {
      const order = findOrder(target.dataset.id);
      if (!order) break;
      if (order.status === 'placed') order.status = 'building';
      else if (order.status === 'building') order.status = 'delivered';
      render();
      break;
    }

    case 'login-customer':
      state.loggedIn = true;
      state.role = 'customer';
      navigate('customer-browse');
      break;

    case 'login-developer':
      state.loggedIn = true;
      state.role = 'developer';
      navigate('developer-dashboard');
      break;

    case 'logout':
      state.loggedIn = false;
      state.role = null;
      state.landingSwitch = 'customer';
      navigate('landing');
      break;

    case 'toggle-debug':
      state.debugOpen = !state.debugOpen;
      render();
      break;

    case 'clear-filters':
      state.filters = { language: 'Any', categories: [], priceMin: 0, priceMax: 2000, search: '' };
      render();
      break;

    case 'focus-new-listing':
      document.getElementById('new-title')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      document.getElementById('new-title')?.focus();
      break;

    default: break;
  }
}

function handleInput(e) {
  const el = e.target;
  if (el.id === 'search-input') {
    state.filters.search = el.value;
    render();
  } else if (el.id === 'price-min') {
    state.filters.priceMin = Number(el.value) || 0;
    render();
  } else if (el.id === 'price-max') {
    state.filters.priceMax = Number(el.value) || 0;
    render();
  }
}

function handleChange(e) {
  const el = e.target;
  if (el.dataset.action === 'pref-language') {
    state.filters.language = el.value;
    render();
  }
}

function handleSubmit(e) {
  const target = e.target.closest('[data-action="add-listing"]');
  if (!target) return;
  e.preventDefault();

  const title = document.getElementById('new-title').value.trim();
  const category = document.getElementById('new-category').value;
  const price = Number(document.getElementById('new-price').value);
  const deliveryDays = Number(document.getElementById('new-delivery').value);
  const description = document.getElementById('new-desc').value.trim();

  if (!title || !price || !deliveryDays) return;

  const dev = findDeveloper(MY_DEVELOPER_ID);
  state.listings.push({
    id: nextListingId(),
    sku: 'SKU-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
    title,
    category,
    developerId: dev.id,
    developerName: dev.name,
    price,
    deliveryDays,
    rating: 5.0,
    reviewCount: 0,
    description: description || 'No description provided yet.',
  });

  render();
}

/* ===================== Init ===================== */

function init() {
  document.addEventListener('click', handleClick);
  document.addEventListener('input', handleInput);
  document.addEventListener('change', handleChange);
  document.addEventListener('submit', handleSubmit);
  render();
}

init();
