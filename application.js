(() => {
  const form = document.querySelector('#application-form');
  if (!form) return;

  const success = document.querySelector('#application-status');
  if (new URLSearchParams(window.location.search).get('application') === 'success') {
    success.hidden = false;
    success.focus();
  }

})();
