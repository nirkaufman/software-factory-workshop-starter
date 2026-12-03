const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'submissions.json');

function readAll() {
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

function writeAll(submissions) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(submissions, null, 2) + '\n');
}

function getSubmission(id) {
  return readAll().find((s) => s.id === id);
}

function listSubmissions(filters = {}) {
  let submissions = readAll();
  if (filters.track) {
    submissions = submissions.filter((s) => s.track === filters.track);
  }
  if (filters.round) {
    submissions = submissions.filter((s) => s.round === filters.round);
  }
  return submissions;
}

function addScore(id, reviewer, value, note) {
  const submissions = readAll();
  const submission = submissions.find((s) => s.id === id);
  if (!submission) return null;
  submission.scores.push({
    reviewer,
    value,
    note: note || '',
    submittedAt: new Date().toISOString(),
  });
  writeAll(submissions);
  return submission;
}

function assignReviewer(id, reviewer) {
  const submissions = readAll();
  const submission = submissions.find((s) => s.id === id);
  if (!submission) return null;
  if (!submission.assignedReviewers.includes(reviewer)) {
    submission.assignedReviewers.push(reviewer);
  }
  writeAll(submissions);
  return submission;
}

module.exports = {
  readAll,
  writeAll,
  getSubmission,
  listSubmissions,
  addScore,
  assignReviewer,
};
