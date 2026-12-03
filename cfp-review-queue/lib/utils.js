// Shared helpers. Add things here if they do not obviously belong somewhere else.

function slugify(text) {
  return String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function truncate(text, max) {
  const s = String(text || '');
  return s.length > max ? s.slice(0, max - 1) + '…' : s;
}

function groupBy(items, key) {
  return items.reduce((acc, item) => {
    const k = typeof key === 'function' ? key(item) : item[key];
    (acc[k] = acc[k] || []).push(item);
    return acc;
  }, {});
}

// Legacy: the first version of the UI only had two outcomes.
function isRejected(entry) {
  return entry.status === 'rejected' || entry.status === 'parked';
}

function reviewerNames(entry) {
  return (entry.assignedReviewers || []).join(', ');
}

function countScored(entries) {
  return entries.filter((e) => e.scores && e.scores.length > 0).length;
}

function sortByAge(entries) {
  return [...entries].sort((a, b) => new Date(a.receivedAt) - new Date(b.receivedAt));
}

module.exports = {
  slugify,
  truncate,
  groupBy,
  isRejected,
  reviewerNames,
  countScored,
  sortByAge,
};
