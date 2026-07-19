document.addEventListener('DOMContentLoaded', function () {
  var sidebar = document.getElementById('sidebar');
  var backdrop = document.getElementById('sidebarBackdrop');
  var openers = document.querySelectorAll('[data-open-sidebar]');
  var closer = document.getElementById('sidebarClose');

  function openSidebar () {
    sidebar.classList.add('open');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeSidebar () {
    sidebar.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  openers.forEach(function (btn) {
    btn.addEventListener('click', openSidebar);
  });
  if (closer) closer.addEventListener('click', closeSidebar);
  if (backdrop) backdrop.addEventListener('click', closeSidebar);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSidebar();
  });

  // Close sidebar automatically when a link inside it is clicked
  document.querySelectorAll('.sidebar nav a').forEach(function (a) {
    a.addEventListener('click', closeSidebar);
  });

  // Mark active nav links (top nav + sidebar) based on current file
  var current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.top-nav a, .sidebar nav a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === current) a.classList.add('active');
  });
});
