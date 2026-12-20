renderNavbar('teammates');

const alertBox = document.getElementById('alertBox');
const resultsInfo = document.getElementById('resultsInfo');
const grid = document.getElementById('teammatesGrid');

const detailModal = document.getElementById('detailModal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.getElementById('closeModal');

// Render all student cards (no filters, no search, no sorting)
function renderTeammates(users) {
  if (!users.length) {
    resultsInfo.textContent = '0 students found.';
    grid.innerHTML = `
      <div class="card empty-state" style="grid-column: 1 / -1;">
        <h3>No students yet</h3>
        <p style="margin-top: 0.4rem;">Register an account or run the seed script to populate sample students.</p>
      </div>
    `;
    return;
  }

  resultsInfo.textContent = `Showing ${users.length} student(s).`;

  grid.innerHTML = users
    .map((user) => {
      const skillsHtml = (user.skills || [])
        .map((skill) => `<span class="skill-tag">${escapeHtml(skill)}</span>`)
        .join('');

      const links = [];
      if (user.github) {
        links.push(
          `<a href="${escapeHtml(safeUrl(user.github))}" target="_blank" rel="noopener" onclick="event.stopPropagation()">GitHub</a>`
        );
      }
      if (user.linkedin) {
        links.push(
          `<a href="${escapeHtml(safeUrl(user.linkedin))}" target="_blank" rel="noopener" onclick="event.stopPropagation()">LinkedIn</a>`
        );
      }

      return `
        <article class="card teammate-card" data-user-id="${escapeHtml(user._id)}">
          <div>
            <div class="teammate-name">${escapeHtml(user.name)}</div>
            <div class="teammate-meta">${escapeHtml(user.college)}</div>
          </div>

          <div class="badge-row">
            <span class="badge badge-role">${escapeHtml(user.role || 'Developer')}</span>
          </div>

          <div class="skill-list">${skillsHtml || '<span class="helper-text">No skills listed</span>'}</div>

          <div class="teammate-footer">
            <div class="social-links">${links.join('') || '<span class="helper-text">No links yet</span>'}</div>
            <span style="color: var(--primary); font-size: 0.85rem; font-weight: 600;">View profile &rarr;</span>
          </div>
        </article>
      `;
    })
    .join('');

  // Open student profile modal on card click
  document.querySelectorAll('.teammate-card').forEach((card) => {
    card.addEventListener('click', () => openUserModal(card.dataset.userId));
  });
}

// Fetch and display one student's public profile
async function openUserModal(userId) {
  detailModal.classList.add('open');
  modalContent.innerHTML = '<p class="teammate-meta">Loading profile...</p>';

  try {
    const result = await apiFetch(`/users/${encodeURIComponent(userId)}`);
    if (!result.success) {
      modalContent.innerHTML = `<p class="teammate-meta">${escapeHtml(result.message)}</p>`;
      return;
    }

    const user = result.data.user;
    const courseYear = [user.course, user.year].filter(Boolean).join(' • ');
    const skillsHtml = (user.skills || [])
      .map((s) => `<span class="skill-tag">${escapeHtml(s)}</span>`)
      .join('');

    const links = [];
    if (user.github) {
      links.push(`<a class="btn btn-outline btn-sm" href="${escapeHtml(safeUrl(user.github))}" target="_blank" rel="noopener">GitHub</a>`);
    }
    if (user.linkedin) {
      links.push(`<a class="btn btn-outline btn-sm" href="${escapeHtml(safeUrl(user.linkedin))}" target="_blank" rel="noopener">LinkedIn</a>`);
    }

    modalContent.innerHTML = `
      <div class="avatar">${escapeHtml(getInitials(user.name))}</div>
      <h2>${escapeHtml(user.name)}</h2>
      <p class="teammate-meta">${escapeHtml(user.college)}${courseYear ? ` &bull; ${escapeHtml(courseYear)}` : ''}</p>
      <div class="badge-row" style="margin: 0.85rem 0;">
        <span class="badge badge-role">${escapeHtml(user.role || 'Developer')}</span>
        ${
          user.lookingForTeam
            ? '<span class="badge badge-open">Looking for team</span>'
            : '<span class="badge badge-closed">Not looking</span>'
        }
      </div>
      <p style="margin-bottom: 1rem;">${escapeHtml(user.bio || 'No bio added yet.')}</p>
      <h4 style="margin-bottom: 0.45rem;">Skills</h4>
      <div class="skill-list" style="margin-bottom: 1.25rem;">
        ${skillsHtml || '<span class="helper-text">No skills listed</span>'}
      </div>
      <div class="social-links" style="margin-bottom: 0.75rem;">${links.join('')}</div>
      <p class="helper-text">Direct contact details and join requests are coming soon.</p>
    `;
  } catch (err) {
    modalContent.innerHTML = '<p class="teammate-meta">Could not load student profile.</p>';
  }
}

closeModal.addEventListener('click', () => detailModal.classList.remove('open'));
detailModal.addEventListener('click', (e) => {
  if (e.target === detailModal) detailModal.classList.remove('open');
});

// Load all students from GET /api/users
async function loadTeammates() {
  hideAlert(alertBox);
  try {
    const result = await apiFetch('/users');
    if (!result.success) {
      showAlert(alertBox, result.message || 'Could not fetch teammates.', 'error');
      return;
    }
    renderTeammates(result.data.users || []);
  } catch (err) {
    showAlert(alertBox, 'Network error. Please make sure the server is running.', 'error');
    resultsInfo.textContent = 'Failed to load students.';
  }
}

loadTeammates();
