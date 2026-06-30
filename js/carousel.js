document.addEventListener('DOMContentLoaded', function () {
  var track = document.getElementById('carousel-track');
  var prevBtn = document.getElementById('carousel-prev');
  var nextBtn = document.getElementById('carousel-next');

  if (!track || !prevBtn || !nextBtn) {
    return;
  }

  function getStep() {
    var card = track.querySelector('.recipe-card');
    if (!card) {
      return 280;
    }
    return card.offsetWidth + 20;
  }

  function updateButtons() {
    var maxScroll = track.scrollWidth - track.clientWidth;
    if (track.scrollLeft <= 0) {
      prevBtn.classList.add('disabled');
    } else {
      prevBtn.classList.remove('disabled');
    }
    if (track.scrollLeft >= maxScroll - 1) {
      nextBtn.classList.add('disabled');
    } else {
      nextBtn.classList.remove('disabled');
    }
  }

  prevBtn.addEventListener('click', function () {
    track.scrollBy({ left: -getStep(), behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', function () {
    track.scrollBy({ left: getStep(), behavior: 'smooth' });
  });

  track.addEventListener('scroll', updateButtons);
  window.addEventListener('resize', updateButtons);

  updateButtons();
});
