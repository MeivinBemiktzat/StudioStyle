// Everything StudioStyle knows about AI Studio's DOM lives here.
// Verified against the public production bundle by scripts/check-upstream.mjs.
export const SITE = {
  app: 'ms-app',
  frame: '.banner-and-app-container',
  layout: '.makersuite-layout',
  content: '.layout-wrapper',
  nav: 'ms-navbar-v2',
  navContent: '.nav-content',
  navItems: 'ms-nav-items-v2, ms-nav-items-main-v2, ms-nav-items-playground-v2, ms-nav-items-build-v2, ms-nav-items-dashboard-v2',
  navToggle: '.floating-toggle-button',
  toolbar: 'ms-playground-toolbar',
  header: 'ms-header',
  editor: 'ms-chunk-editor',
  main: '.chunk-editor-main',
  chat: 'ms-chat-session',
  chatContent: '.chat-session-content',
  turn: 'ms-chat-turn',
  anyTurn: ':is(ms-chat-turn, ms-bidi-turn, ms-console-turn)',
  turnBox: '.chat-turn-container',
  turnContent: '.turn-content',
  markdown: '.markdown-wrapper, .cmark-node, .very-large-text-container, .user-chunk',
  cmark: 'ms-cmark-node',
  code: 'ms-code-block',
  thoughts: 'ms-thought-chunk',
  userTurn: '.chat-turn-container.user, [data-turn-role="User"]',
  running: 'ms-run-button .spin',
  composer: 'ms-prompt-box',
  composerBox: '.prompt-box-container',
  runPanel: 'ms-right-side-panel',
  runSettings: 'ms-run-settings',
  icons: '.material-symbols-outlined, .material-symbols-rounded, .material-icons, .google-symbols, mat-icon, .ms-button-icon-symbol',
};

// Elements that re-declare design tokens locally, so ours must be repeated on them.
export const TOKEN_HOSTS = ['body', 'ms-prompt-box', 'ms-chat-session', '.v4-chat'];

/** Parts of the interface the user can hide: id, label, group, selector. */
export const HIDEABLE = [
  ['nav', ['סרגל הניווט כולו', 'Entire navigation bar'], 'nav', 'ms-navbar-v2'],
  ['navPromo', ['כרטיסי קידום ושדרוג', 'Promo and upgrade cards'], 'nav', 'ms-navbar-promo-card'],
  ['navDisclaimer', ['הערות בתחתית הסרגל', 'Sidebar notices'], 'nav', 'ms-navbar-disclaimer'],
  ['navIcons', ['שורת הסמלים בתחתית', 'Bottom icon row'], 'nav', 'ms-navbar-footer .icon-button-row'],
  ['toolbar', ['סרגל הכלים העליון כולו', 'Entire top toolbar'], 'top', 'ms-playground-toolbar'],
  ['banner', ['הודעות מערכת בראש הדף', 'Site-wide banners'], 'top', 'ms-global-banner'],
  ['tokens', ['מונה האסימונים', 'Token counter'], 'top', 'ms-playground-toolbar .token-container, ms-token-count'],
  ['compare', ['כפתור מצב השוואה', 'Compare mode button'], 'top', '[data-test-compare]'],
  ['incognito', ['שיחה זמנית', 'Temporary chat'], 'top', '[data-test-incognito-toggle]'],
  ['raw', ['תצוגת פלט גולמי', 'Raw output toggle'], 'top', '[data-test-raw-mode]'],
  ['labels', ['שם הכותב מעל ההודעה', 'Author label'], 'chat', 'ms-chat-turn .author-label'],
  ['thoughts', ['מהלך החשיבה של המודל', 'Model thoughts'], 'chat', 'ms-thought-chunk'],
  ['feedback', ['כפתורי משוב', 'Feedback buttons'], 'chat', 'ms-chat-turn .response-feedback-button, ms-chat-turn .turn-action-strip-feedback'],
  ['stats', ['זמן ריצה ואסימונים להודעה', 'Run time and tokens per message'], 'chat', 'ms-chat-turn .model-run-time-pill, ms-chat-turn .turn-footer-token-pill, ms-chat-turn .turn-footer-separator, ms-chat-turn .turn-action-strip-meta'],
  ['disclaimer', ['הערת ״ייתכנו טעויות״', '“May make mistakes” note'], 'chat', 'ms-hallucinations-disclaimer'],
  ['callouts', ['הצעות תשלום ושדרוג', 'Billing and upgrade callouts'], 'chat', 'ms-upgrade-options-callout, ms-paid-api-key-callout, ms-drive-permission-nudge'],
  ['mic', ['כפתור הכתבה קולית', 'Voice typing button'], 'chat', 'ms-prompt-box ms-stt-button'],
  ['run', ['לוח הגדרות ההרצה כולו', 'Entire run settings panel'], 'run', 'ms-right-side-panel'],
  ['getCode', ['כפתור קבלת קוד', 'Get code button'], 'run', 'ms-get-code-button, ms-get-code-pill-button'],
  ['sysCard', ['הנחיות מערכת בלוח', 'System instructions card'], 'run', 'ms-run-settings ms-system-instructions-card'],
  ['temperature', ['מחוון הטמפרטורה', 'Temperature slider'], 'run', '[data-test-id="temperatureSliderContainer"]'],
  ['tools', ['כותרת קבוצת הכלים', 'Tools group header'], 'run', '[data-test-id="toolsGroupHeader"]'],
];
export const HIDE_GROUPS = [
  ['nav', ['סרגל הניווט', 'Navigation bar']],
  ['top', ['אזור עליון', 'Top area']],
  ['chat', ['שיחה', 'Conversation']],
  ['run', ['הגדרות הרצה', 'Run settings']],
];

// Site tokens we write; the upstream check reports any that vanish.
export const CORE_TOKENS = ['--v4-bg-stage', '--v4-bg-elevated', '--v4-bg-sidebar', '--v4-text-primary', '--v4-text-secondary', '--v4-border-subtle', '--color-v3-surface', '--color-v3-surface-container', '--color-v3-text', '--color-v3-text-var', '--color-v3-outline', '--color-v3-button-container', '--color-v3-text-link', '--ms-composer-bg', '--ms-composer-radius', '--ms-chat-user-bubble-bg', '--ms-chat-user-bubble-radius', '--ms-chat-column-max-width', '--ms-right-panel-inner-width'];
