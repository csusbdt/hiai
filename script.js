(function () {
  var hiBtn = document.getElementById('hi-btn');
  var overlay = document.getElementById('popup-overlay');
  var closeBtn = document.getElementById('close-btn');

  function openPopup() {
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
  }

  function closePopup() {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  hiBtn.addEventListener('click', openPopup);
  closeBtn.addEventListener('click', closePopup);

  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) {
      closePopup();
    }
  });
})();
