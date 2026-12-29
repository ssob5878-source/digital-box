if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js?v=20261229-r17', { updateViaCache: 'none' }).catch(error => {
    console.warn('Digital Box service worker registration failed:', error);
  });
}
