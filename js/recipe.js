function findNutritionObject(info) {
  var directKeys = ['nutrition', 'nutritionInfo', 'nutritionFacts', 'nutritionalInfo', 'nutrition_info'];
  for (var i = 0; i < directKeys.length; i++) {
    if (info[directKeys[i]] && typeof info[directKeys[i]] === 'object') {
      return info[directKeys[i]];
    }
  }
  for (var key in info) {
    var val = info[key];
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      var subKeys = Object.keys(val);
      if (subKeys.some(function (k) { return /calor/i.test(k); })) {
        return val;
      }
    }
  }
  var topKeys = Object.keys(info);
  if (topKeys.some(function (k) { return /calor/i.test(k); })) {
    return info;
  }
  return null;
}

function pickByPattern(obj, pattern) {
  if (!obj) return '';
  for (var k in obj) {
    if (pattern.test(k) && obj[k] !== null && obj[k] !== undefined) {
      return obj[k];
    }
  }
  return '';
}

document.addEventListener('DOMContentLoaded', function () {
  var nutritionEl = document.querySelector('.nutrition');
  var descriptionEl = document.querySelector('.description');
  if (!nutritionEl && !descriptionEl) return;

  var originalNutrition = nutritionEl ? nutritionEl.innerHTML : '';
  if (nutritionEl) {
    nutritionEl.innerHTML = '<div class="spinner"></div>';
  }

  apiGet('/api/recipe-details/1')
    .then(function (data) {
      var info = data.data || data;
      console.log('[recipe.js] raw recipe info:', info);

      setText('recipeTitle', info.title);
      setText('authorName', info.author && info.author.name);
      setText('authorDate', info.author && info.author.date);
      setImage('authorImage', info.author && info.author.image);
      setImage('mainImage', info.mainImage || info.image);
      setMetaValue('prepTimeValue', info.prepTime);
      setMetaValue('cookTimeValue', info.cookTime);
      setMetaValue('categoryValue', info.category);

      if (nutritionEl) {
        var nutObj = findNutritionObject(info);
        console.log('[recipe.js] detected nutrition object:', nutObj);

        var calories = pickByPattern(nutObj, /calor/i);
        var fat = pickByPattern(nutObj, /fat/i);
        var protein = pickByPattern(nutObj, /protein/i);
        var carbs = pickByPattern(nutObj, /carb/i);
        var cholesterol = pickByPattern(nutObj, /cholesterol/i);
        var note = pickByPattern(nutObj, /note/i);

        var hasAnyValue = calories || fat || protein || carbs || cholesterol;

        if (hasAnyValue) {
          nutritionEl.innerHTML =
            '<h3>Nutrition Information</h3>' +
            '<div class="nutrition-item"><span>Calories</span><span>' + calories + '</span></div>' +
            '<div class="nutrition-item"><span>Total Fat</span><span>' + fat + '</span></div>' +
            '<div class="nutrition-item"><span>Protein</span><span>' + protein + '</span></div>' +
            '<div class="nutrition-item"><span>Carbohydrate</span><span>' + carbs + '</span></div>' +
            '<div class="nutrition-item"><span>Cholesterol</span><span>' + cholesterol + '</span></div>' +
            (note ? '<p class="nutrition-note">' + note + '</p>' : '');
        } else {
          console.warn('[recipe.js] Still no nutrition fields found.');
          nutritionEl.innerHTML = originalNutrition;
        }
      }

      if (descriptionEl) {
        var description = info.description || info.text || info.summary || pickByPattern(info, /desc|summary/i);
        if (description && typeof description === 'string') {
          descriptionEl.textContent = description;
        } else {
          console.warn('[recipe.js] No matching description field found in response.');
        }
      }
    })
    .catch(function (err) {
      console.error('[recipe.js] Failed to load recipe details:', err);
      if (nutritionEl) {
        nutritionEl.innerHTML = originalNutrition;
      }
    });
});

function setText(id, value) {
  var el = document.getElementById(id);
  if (el && value) {
    el.textContent = value;
  }
}

function setImage(id, src) {
  var el = document.getElementById(id);
  if (el && src) {
    el.src = src;
  }
}

function setMetaValue(id, value) {
  var el = document.getElementById(id);
  if (el && value) {
    var img = el.querySelector('img');
    el.textContent = '';
    if (img) el.appendChild(img);
    el.appendChild(document.createTextNode(value));
  }
}



