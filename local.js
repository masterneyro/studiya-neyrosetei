// Directory URLs resolve automatically on a server. Make a browser opening
// the offline release from disk resolve the same index pages.
if (location.protocol === 'file:') {
  const updateLocalLinks = root => {
    for (const link of root.querySelectorAll('a[href]')) {
      const url = new URL(link.href);
      if (url.protocol === 'file:' && url.pathname.endsWith('/')) {
        url.pathname += 'index.html';
        link.href = url.href;
      }
    }
  };
  window.addEventListener('DOMContentLoaded', () => updateLocalLinks(document));
  window.addEventListener('hashchange', () => updateLocalLinks(document));
}
