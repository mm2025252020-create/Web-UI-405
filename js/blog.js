document.addEventListener('DOMContentLoaded', function () {
  var cards = document.querySelectorAll('.blog-card');
  var searchInput = document.getElementById('blog-search');
  var pagination = document.getElementById('pagination');
  var pageButtons = document.querySelectorAll('.page-btn');
  var noResults = document.getElementById('no-results');

  var totalPages = 3;
  var currentPage = 1;

  cards.forEach(function (card) {
    card.addEventListener('click', function () {
      window.location.href = 'blog-post.html';
    });
  });

  function showPage(page) {
    currentPage = page;
    cards.forEach(function (card) {
      if (card.getAttribute('data-page') === String(page)) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
    pageButtons.forEach(function (btn) {
      var goto = btn.getAttribute('data-goto');
      if (goto === String(page)) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
    noResults.classList.remove('show');
  }

  pageButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var goto = btn.getAttribute('data-goto');
      if (goto === 'next') {
        var next = currentPage + 1;
        if (next > totalPages) {
          next = 1;
        }
        showPage(next);
      } else {
        showPage(Number(goto));
      }
    });
  });

  function runSearch(term) {
    var query = term.trim().toLowerCase();

    if (query === '') {
      pagination.classList.remove('hidden');
      showPage(1);
      return;
    }

    pagination.classList.add('hidden');
    var matches = 0;
    cards.forEach(function (card) {
      var title = card.querySelector('h2').textContent.toLowerCase();
      if (title.indexOf(query) !== -1) {
        card.classList.remove('hidden');
        matches++;
      } else {
        card.classList.add('hidden');
      }
    });

    if (matches === 0) {
      noResults.classList.add('show');
    } else {
      noResults.classList.remove('show');
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      runSearch(searchInput.value);
    });
  }

  showPage(1);
});
