renderNavbar('register');

const collegeSelect = document.getElementById('college');
populateCollegeDropdown(collegeSelect, 'Select your college');

const registerForm = document.getElementById('registerForm');
const alertBox = document.getElementById('alertBox');
const submitBtn = document.getElementById('submitBtn');

registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideAlert(alertBox);

  const payload = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    password: document.getElementById('password').value,
    college: document.getElementById('college').value,
    course: document.getElementById('course').value.trim(),
    year: document.getElementById('year').value,
    role: document.getElementById('role').value,
    skills: document.getElementById('skills').value.trim(),
    bio: document.getElementById('bio').value.trim(),
    github: document.getElementById('github').value.trim(),
    linkedin: document.getElementById('linkedin').value.trim(),
    lookingForTeam: document.getElementById('lookingForTeam').checked,
  };

  submitBtn.disabled = true;
  submitBtn.textContent = 'Creating account...';

  try {
    const result = await apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    if (!result.success) {
      showAlert(alertBox, result.message || 'Could not register.', 'error');
      return;
    }

    // Save JWT token and basic user info in localStorage
    saveAuth(result.data.token, result.data.user);
    showAlert(alertBox, 'Account created! Redirecting to your profile...', 'success');
    setTimeout(() => {
      window.location.href = 'profile.html';
    }, 600);
  } catch (err) {
    showAlert(alertBox, 'Network error. Please make sure the server is running.', 'error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Create Account';
  }
});
