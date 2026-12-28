if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js?v=20261228-r14', { updateViaCache: 'none' }).catch(error => {
    console.warn('Digital Box service worker registration failed:', error);
  });
}
