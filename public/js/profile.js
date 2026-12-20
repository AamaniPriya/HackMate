renderNavbar('profile');

// Redirect guests to login page
if (!getToken()) {
  window.location.href = 'login.html';
}

const alertBox = document.getElementById('alertBox');
const profileForm = document.getElementById('profileForm');
const collegeSelect = document.getElementById('college');
const saveBtn = document.getElementById('saveBtn');

// Fill the left-side preview card using a user object
function updatePreview(user) {
  document.getElementById('previewAvatar').textContent = getInitials(user.name);
  document.getElementById('previewName').textContent = user.name || 'Your Name';
  document.getElementById('previewCollege').textContent = user.college || '';

  const courseYear = [user.course, user.year].filter(Boolean).join(' • ');
  document.getElementById('previewCourseYear').textContent = courseYear;

  document.getElementById('previewRole').textContent = user.role || 'Developer';

  const statusBadge = document.getElementById('previewStatus');
  if (user.lookingForTeam) {
    statusBadge.textContent = 'Looking for team';
    statusBadge.className = 'badge badge-open';
  } else {
    statusBadge.textContent = 'Not looking right now';
    statusBadge.className = 'badge badge-closed';
  }

  document.getElementById('previewBio').textContent =
    user.bio || 'Add a short bio to tell teammates what you like to build.';

  const skillsArr = Array.isArray(user.skills)
    ? user.skills
    : String(user.skills || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

  const skillsContainer = document.getElementById('previewSkills');
  if (skillsArr.length > 0) {
    skillsContainer.innerHTML = skillsArr
      .map((skill) => `<span class="skill-tag">${escapeHtml(skill)}</span>`)
      .join('');
  } else {
    skillsContainer.innerHTML = '<span class="helper-text">No skills added yet.</span>';
  }

  const links = [];
  if (user.github) {
    links.push(`<a href="${escapeHtml(safeUrl(user.github))}" target="_blank" rel="noopener">GitHub</a>`);
  }
  if (user.linkedin) {
    links.push(`<a href="${escapeHtml(safeUrl(user.linkedin))}" target="_blank" rel="noopener">LinkedIn</a>`);
  }
  document.getElementById('previewLinks').innerHTML = links.join('');
}

// Fill the form fields from the fetched profile
function fillForm(user) {
  document.getElementById('name').value = user.name || '';
  document.getElementById('email').value = user.email || '';
  populateCollegeDropdown(collegeSelect, 'Select your college', user.college || '');
  document.getElementById('course').value = user.course || '';
  document.getElementById('year').value = user.year || '';
  document.getElementById('role').value = user.role || 'Developer';
  document.getElementById('skills').value = (user.skills || []).join(', ');
  document.getElementById('bio').value = user.bio || '';
  document.getElementById('github').value = user.github || '';
  document.getElementById('linkedin').value = user.linkedin || '';
  document.getElementById('lookingForTeam').checked = Boolean(user.lookingForTeam);
  updatePreview(user);
}

// Load current user profile from GET /api/auth/me
async function loadProfile() {
  try {
    const result = await apiFetch('/auth/me');
    if (result.status === 401) {
      logout();
      return;
    }
    if (!result.success) {
      showAlert(alertBox, result.message || 'Could not load profile.', 'error');
      return;
    }
    fillForm(result.data.user);
    saveAuth(getToken(), result.data.user);
  } catch (err) {
    showAlert(alertBox, 'Network error while loading profile.', 'error');
  }
}

// Live preview updates as user types
function readFormValues() {
  return {
    name: document.getElementById('name').value.trim(),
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
}

profileForm.addEventListener('input', () => updatePreview(readFormValues()));
profileForm.addEventListener('change', () => updatePreview(readFormValues()));

// Save profile updates via PUT /api/users/me
profileForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideAlert(alertBox);

  saveBtn.disabled = true;
  saveBtn.textContent = 'Saving...';

  try {
    const result = await apiFetch('/users/me', {
      method: 'PUT',
      body: JSON.stringify(readFormValues()),
    });

    if (result.status === 401) {
      logout();
      return;
    }

    if (!result.success) {
      showAlert(alertBox, result.message || 'Could not update profile.', 'error');
      return;
    }

    saveAuth(getToken(), result.data.user);
    fillForm(result.data.user);
    showAlert(alertBox, 'Profile updated successfully!', 'success');
  } catch (err) {
    showAlert(alertBox, 'Network error while saving profile.', 'error');
  } finally {
    saveBtn.disabled = false;
    saveBtn.textContent = 'Save Changes';
  }
});

populateCollegeDropdown(collegeSelect, 'Select your college');
loadProfile();
