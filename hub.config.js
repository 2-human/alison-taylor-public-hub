/* Alison Taylor staff hub (hub-chassis 1.6.0, key-gated). Identity, tokens, labels and the one ordered file list.
 * Navigation and words: data/core.js. Written from the shared core (core/): data/shared.js, core/*,
 * data/content.js, data/website.js, data/topicmap.js and data/graph.js. CRM records are read live from Firestore and never sit in the bundle. */
window.HUB_CONFIG = {
  id: 'alison',
  title: 'Alison Taylor · Staff hub',
  lang: 'en',
  locale: 'en-US',
  currency: 'USD',
  home: '/overview',
  theme: 'auto',
  brand: { name: 'Alison Taylor', sub: 'Staff hub' },
  tokens: { accent: '#125c75', accentSoft: '#e1edf1', bar: '#071a2f', onBar: '#eaf1f4', onBarMute: '#b3c5cf', barLine: '#0d2742', barCtl: '#0d2742', barHover: '#173653' },
  tokensDark: { accent: '#a9ccd8', accentSoft: '#17323e' },
  skin: 'core/skin.css?v=df0cc086a7',
  storage: { prefix: 'alison-hub' },
  modules: ['tables'],
  gate: { scripts: ['firebase-config.js?v=c8a1e8ebb3', 'chassis/gate-store.js'], keyDoc: 'hubs/alison/meta/gate', roles: ['admin', 'team'] },
  data: ['data/core.js', 'data/shared.js', 'data/content.js', 'data/website.js', 'data/topicmap.js', 'data/graph.js'],
  dataOptional: [],
  views: ['core/topic-pages.js', 'core/topic-map.js', 'core/graph.js', 'core/teach.js', 'core/crm-store.js', 'core/members.js', 'core/crm.js', 'core/conversations.js', 'core/clients.js'],
  labels: {
    /* the sign-in gate: the only words a signed-out visitor sees, so they live here, not in the bundle */
    gateTitle: 'Alison Taylor · Staff hub',
    gatePrompt: 'Sign in with your work email. We send you a one-time link; open it in this browser and the hub opens.',
    gateEmail: 'Your work email', gateSend: 'Email me a sign-in link', gateSending: 'Sending…',
    gateSent: 'Check your inbox for a sign-in link (look in spam if it does not arrive) and open it in this browser.',
    gateNotListed: 'That address does not have an account.', gateSendFailed: 'The link could not be sent. Try again.',
    gateLinkFailed: 'That sign-in link did not work. It may have expired or been used already. Ask for a new one below.',
    gateNoAccess: 'Signed in as {email}, but this account has no access to the staff hub.',
    gateOpenFailed: 'The hub could not be opened. Reload the page to try again.', gateUnavailable: 'The hub is not available right now.',
    gateSignOut: 'Sign out', gateSignedIn: 'Signed in as {email}', gateConfirmEmail: 'Confirm your email address to finish signing in',
    filter: 'Filter the menu'
  }
};
