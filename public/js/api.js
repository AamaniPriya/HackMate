// Shared API helper, college list, navbar renderer, and logout utility

const API_BASE = '/api';

// College dropdown list (used in register and profile forms only)
const DELHI_COLLEGES = [
  'ABES Engineering College (Ghaziabad)',
  'GL Bajaj Institute of Technology and Management (Greater Noida)',
  'IIT Delhi',
  'DTU',
  'NSUT',
  'IIIT Delhi',
  'SRCC',
  'Hansraj College',
  'Hindu College',
  "St. Stephen's",
  'Miranda House',
  'Ramjas',
  'Kirori Mal College',
  'Jamia Millia Islamia',
  'JNU',
  'IGDTUW',
  'Ambedkar University Delhi',
  'Jamia Hamdard',
  'MAIT',
  'MSIT',
  'BVCOE',
  'BPIT',
  'VIPS',
  'GGSIPU',
  'Amity Noida',
  'Other',
];

const ROLES = ['Developer', 'Designer', 'AI/ML', 'Presenter'];

// --- Auth storage helpers ---
function getToken() {
  return localStorage.getItem('hackmate_token');
}

function saveAuth(token, user) {
  localStorage.setItem('hackmate_token', token);
  localStorage.setItem('hackmate_user', JSON.stringify(user));
}

function getSavedUser() {
  const raw = localStorage.getItem('hackmate_user');
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function logout() {
  localStorage.removeItem('hackmate_token');
  localStorage.removeItem('hackmate_user');
  window.location.href = 'login.html';
}

// --- Fetch helper that automatically adds the JWT header ---
async function apiFetch(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({
    success: false,
    message: 'Unexpected server response.',
    data: null,
  }));

  return { ok: response.ok, status: response.status, ...data };
}

// --- Safe HTML escaping for dynamic text ---
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// --- Populate Delhi college dropdown ---
function populateCollegeDropdown(selectEl, placeholder = 'Select college', selected = '') {
  if (!selectEl) return;
  selectEl.innerHTML = `<option value="">${escapeHtml(placeholder)}</option>`;
  DELHI_COLLEGES.forEach((college) => {
    const option = document.createElement('option');
    option.value = college;
    option.textContent = college;
    if (college === selected) option.selected = true;
    selectEl.appendChild(option);
  });
}

// --- Show inline status alert ---
function showAlert(el, message, type = 'success') {
  if (!el) return;
  el.textContent = message;
  el.className = `alert show alert-${type}`;
}

function hideAlert(el) {
  if (!el) return;
  el.className = 'alert';
  el.textContent = '';
}

// --- Render consistent navbar on every page ---
function renderNavbar(activePage) {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  const isLoggedIn = Boolean(getToken());
  const active = (page) => (activePage === page ? 'class="active"' : '');

  const authButtons = isLoggedIn
    ? `
      <a href="profile.html" class="btn btn-outline btn-sm">My Profile</a>
      <button type="button" id="logoutBtn" class="btn btn-ghost btn-sm">Logout</button>
    `
    : `
      <a href="login.html" class="btn btn-ghost btn-sm">Login</a>
      <a href="register.html" class="btn btn-primary btn-sm">Register</a>
    `;

  nav.innerHTML = `
    <div class="container nav-inner">
      <a href="index.html" class="brand">HackMate</a>
      <button type="button" class="nav-toggle" id="navToggle" aria-label="Toggle menu">&#9776;</button>
      <div class="nav-menu" id="navMenu" style="display:flex;align-items:center;gap:1.25rem;flex-wrap:wrap;">
        <div class="nav-links">
          <a href="index.html" ${active('home')}>Home</a>
          <a href="teammates.html" ${active('teammates')}>Teammates</a>
          <a href="posts.html" ${active('posts')}>Posts</a>
          <a href="dashboard.html" ${active('dashboard')}>Dashboard</a>
        </div>
        <div class="nav-actions">
          ${authButtons}
        </div>
      </div>
    </div>
  `;

  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  if (toggle && menu) {
    // Let CSS control display on mobile screens
    menu.removeAttribute('style');
    toggle.addEventListener('click', () => menu.classList.toggle('open'));
  }

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
  }
}

// Keep navbar menu flex on desktop without inline style overriding mobile CSS
document.addEventListener('DOMContentLoaded', () => {
  const styleId = 'hackmate-nav-desktop-fix';
  if (!document.getElementById(styleId)) {
    const s = document.createElement('style');
    s.id = styleId;
    s.textContent = `
      @media (min-width: 681px) {
        .nav-menu {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          flex-wrap: wrap;
        }
      }
    `;
    document.head.appendChild(s);
  }
});

// Get initials for simple avatar circle
function getInitials(name) {
  return String(name || 'HM')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

// Ensure external URLs start with http:// or https://
function safeUrl(url) {
  const trimmed = String(url || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `https://${trimmed}`;
}
