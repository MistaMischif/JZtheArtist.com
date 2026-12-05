(() => {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.brand-header nav a').forEach((link) => {
    if (link.getAttribute('href') === page) link.setAttribute('aria-current', 'page');
  });
})();
