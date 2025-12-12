
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/garcia_gomez_joana_DWEC5_TE/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/garcia_gomez_joana_DWEC5_TE"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 809, hash: '5e5e333b901d8a59b73fb0273f9ad46844c08ac27bcf852a41d3594fadb1b63d', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 996, hash: 'd81a78b00aa3b5b30b1d430c75071b4bfc4e30b0ed50c33aa9875537185c1c4e', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 6192, hash: '63f4d8191b3feaf62a00fb8600a9c8f3a01ed7d2e34c3381d0890100c8b306e7', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-2RGNXSIB.css': {size: 1231, hash: 'iIwxYYf1FPY', text: () => import('./assets-chunks/styles-2RGNXSIB_css.mjs').then(m => m.default)}
  },
};
