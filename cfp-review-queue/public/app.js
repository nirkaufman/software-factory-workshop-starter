let currentTrack = '';

function formatDate(iso) {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${d.getFullYear()}`;
}

function statusLabel(entry) {
  if (entry.status === 'parked') return 'Needs discussion';
  if (entry.status === 'deferred') return 'Deferred';
  if (entry.status === 'accepted') return 'Accepted';
  if (entry.status === 'rejected') return 'Declined';
  return 'Awaiting review';
}

function row(entry) {
  const tr = document.createElement('tr');
  tr.className = `status-${entry.status || 'pending'}`;
  tr.innerHTML = `
    <td>${entry.title}</td>
    <td>${entry.track}</td>
    <td>${formatDate(entry.receivedAt)}</td>
    <td>${entry.scoreCount}</td>
    <td>${entry.scoreCount ? entry.average : '—'}</td>
    <td>${statusLabel(entry)}</td>
  `;
  return tr;
}

async function loadStats() {
  const res = await fetch('/api/stats');
  const stats = await res.json();
  document.getElementById('stats').innerHTML = `
    <strong>Round ${stats.round}</strong> &middot;
    ${stats.total} entries &middot;
    ${stats.scored} scored &middot;
    ${stats.tracks.map((t) => `${t.track} median ${t.median}`).join(' &middot; ')}
  `;
}

async function loadQueue() {
  const qs = currentTrack ? `?track=${encodeURIComponent(currentTrack)}` : '';
  const res = await fetch(`/api/talks${qs}`);
  const entries = await res.json();
  const tbody = document.querySelector('#queue tbody');
  tbody.innerHTML = '';
  entries.forEach((entry) => tbody.appendChild(row(entry)));
}

document.getElementById('track-filter').addEventListener('click', (e) => {
  if (e.target.tagName !== 'BUTTON') return;
  document.querySelectorAll('#track-filter button').forEach((b) => b.classList.remove('active'));
  e.target.classList.add('active');
  currentTrack = e.target.dataset.track;
  loadQueue();
});

loadStats();
loadQueue();
