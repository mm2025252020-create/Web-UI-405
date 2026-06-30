var API_BASE_URL = 'https://foodieland-oq9b.onrender.com';

function apiRequest(path, options) {
  options = options || {};
  options.cache = 'no-store';
  options.headers = options.headers || {};

  console.log('[API] Request ->', options.method || 'GET', API_BASE_URL + path, options.body || '');

  return fetch(API_BASE_URL + path, options).then(function (res) {
    console.log('[API] Response <-', res.status, API_BASE_URL + path);
    if (res.status === 304) {
      throw new Error('Server returned 304 with no body, retry needed');
    }
    if (!res.ok) {
      throw new Error('Request failed with status ' + res.status);
    }
    return res.json();
  }).then(function (data) {
    console.log('[API] Data:', data);
    return data;
  }).catch(function (err) {
    console.error('[API] Error on', path, '->', err);
    throw err;
  });
}

function apiGet(path) {
  return apiRequest(path, { method: 'GET' });
}

function apiPost(path, body) {
  return apiRequest(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
}

function setStatus(el, message, type) {
  if (!el) return;
  el.textContent = message;
  el.className = 'api-status' + (type ? ' ' + type : '');
}
