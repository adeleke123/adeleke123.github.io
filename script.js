(function () {
  var root = document.documentElement;
  document.getElementById('year').textContent = new Date().getFullYear();
  document.getElementById('theme').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
})();

// Photo: try common file names so a renamed or .jfif photo still shows
(function () {
  var img = document.getElementById('photo');
  if (!img) return;
  var names = ['photo.jpg', 'photo.jpeg', 'photo.jfif', 'photo.jpg.jfif', 'photo.png', 'photo.webp'];
  var i = 0;
  img.onerror = function () {
    i += 1;
    if (i < names.length) { img.src = names[i]; } else { img.remove(); }
  };
  img.src = names[0];
})();
