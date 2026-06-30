document.addEventListener('DOMContentLoaded', function () {
  console.log('[main.js] DOMContentLoaded fired');

  var recipeCards = document.querySelectorAll('.recipe-card, .daily-card, .yml-card, .tasty-item');
  recipeCards.forEach(function (card) {
    card.addEventListener('click', function () {
      window.location.href = 'recipe-details.html';
    });
  });

  var viewRecipesBtn = document.getElementById('view-recipes-btn');
  if (viewRecipesBtn) {
    viewRecipesBtn.addEventListener('click', function (event) {
      event.preventDefault();
      window.location.href = 'recipe-details.html';
    });
  }

  var ingredients = document.querySelectorAll('.ingredient');
  ingredients.forEach(function (item) {
    item.addEventListener('click', function () {
      item.classList.toggle('done');
    });
  });

  var hamburgerBtn = document.getElementById('hamburgerBtn');
  var navLinks = document.getElementById('navLinks');
  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }

  var categoriesEl = document.querySelector('.categories');
  console.log('[main.js] categories element found:', !!categoriesEl);
  if (categoriesEl) {
    loadCategories(categoriesEl);
  }

  document.querySelectorAll('.news-form').forEach(function (form) {
    setupNewsletterForm(form);
  });
});

function loadCategories(categoriesEl) {
  var originalHtml = categoriesEl.innerHTML;
  categoriesEl.innerHTML = '<div class="spinner"></div>';

  apiGet('/api/categories')
    .then(function (data) {
      var items = Array.isArray(data) ? data : (data.categories || data.data || []);
      if (!items.length) {
        categoriesEl.innerHTML = originalHtml;
        return;
      }
      var colors = ['cat-1', 'cat-2', 'cat-3', 'cat-4', 'cat-5', 'cat-6'];
      categoriesEl.innerHTML = '';
      items.forEach(function (item, index) {
        var name = item.name || item.title || item.category_name || 'Category';
        var icon = item.icon || item.image || item.icon_url || item.image_url || '';
        var div = document.createElement('div');
        div.className = 'category';
        div.innerHTML =
          '<div class="category-icon ' + colors[index % colors.length] + '">' +
          (icon ? '<img src="' + icon + '" alt="' + name + '">' : '') +
          '</div><p>' + name + '</p>';
        categoriesEl.appendChild(div);
      });
    })
    .catch(function () {
      categoriesEl.innerHTML = originalHtml;
    });
}

function setupNewsletterForm(form) {
  var input = form.querySelector('input[type="email"]');
  var button = form.querySelector('button');
  var statusEl = document.createElement('div');
  statusEl.className = 'api-status';
  form.parentNode.insertBefore(statusEl, form.nextSibling);

  button.addEventListener('click', function () {
    var email = input.value.trim();
    if (!email) {
      setStatus(statusEl, 'Please enter your email address.', 'error');
      return;
    }
    var originalText = button.textContent;
    button.disabled = true;
    button.innerHTML = '<span class="spinner"></span>';
    setStatus(statusEl, 'Connecting to server, this may take up to 60 seconds...', '');

    apiPost('/api/subscribe', { email: email })
      .then(function () {
        setStatus(statusEl, 'Subscribed successfully! Check your inbox.', 'success');
        input.value = '';
      })
      .catch(function () {
        setStatus(statusEl, 'Something went wrong. Please try again later.', 'error');
      })
      .finally(function () {
        button.disabled = false;
        button.textContent = originalText;
      });
  });
}

