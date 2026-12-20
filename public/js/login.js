renderNavbar('login');

const loginForm = document.getElementById('loginForm');
const alertBox = document.getElementById('alertBox');
const submitBtn = document.getElementById('submitBtn');

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideAlert(alertBox);

  const payload = {
    email: document.getElementById('email').value.trim(),
    password: document.getElementById('password').value,
  };

  submitBtn.disabled = true;
  submitBtn.textContent = 'Logging in...';

  try {
    const result = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    if (!result.success) {
      showAlert(alertBox, result.message || 'Login failed.', 'error');
      return;
    }

    saveAuth(result.data.token, result.data.user);
    window.location.href = 'teammates.html';
  } catch (err) {
    showAlert(alertBox, 'Network error. Please make sure the server is running.', 'error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Login';
  }
});
