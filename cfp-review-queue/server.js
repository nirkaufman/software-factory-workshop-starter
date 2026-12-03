const express = require('express');
const path = require('path');

const store = require('./lib/store');
const scoring = require('./lib/scoring');
const utils = require('./lib/utils');

const app = express();
const PORT = process.env.PORT || 3000;
const ROUND = process.env.REVIEW_ROUND || '2026-spring';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/talks', (req, res) => {
  const talks = store.listSubmissions({ track: req.query.track, round: ROUND });
  res.json(
    talks.map((talk) => ({
      id: talk.id,
      title: talk.title,
      speaker: talk.speaker,
      track: talk.track,
      round: talk.round,
      status: talk.status,
      receivedAt: talk.receivedAt,
      scoreCount: talk.scores.length,
      average: Number(scoring.average(talk.scores.map((s) => s.value)).toFixed(2)),
      assignedReviewers: talk.assignedReviewers,
    }))
  );
});

app.get('/api/talks/:id', (req, res) => {
  const talk = store.getSubmission(req.params.id);
  if (!talk) return res.status(404).json({ error: 'not found' });
  res.json(talk);
});

app.post('/api/talks/:id/score', (req, res) => {
  const { reviewer, value, note } = req.body;
  if (!reviewer || typeof value !== 'number') {
    return res.status(400).json({ error: 'reviewer and numeric value are required' });
  }
  const talk = store.addScore(req.params.id, reviewer, value, note);
  if (!talk) return res.status(404).json({ error: 'not found' });
  res.json(talk);
});

app.post('/api/talks/:id/assign', (req, res) => {
  const { reviewer } = req.body;
  if (!reviewer) return res.status(400).json({ error: 'reviewer is required' });
  const talk = store.assignReviewer(req.params.id, reviewer);
  if (!talk) return res.status(404).json({ error: 'not found' });
  res.json(talk);
});

app.get('/api/talks/:id/outcome', (req, res) => {
  const talk = store.getSubmission(req.params.id);
  if (!talk) return res.status(404).json({ error: 'not found' });
  res.json(scoring.finalize(talk, ROUND));
});

app.get('/api/stats', (req, res) => {
  const all = store.listSubmissions({ round: ROUND });
  const byTrack = utils.groupBy(all, 'track');
  res.json({
    round: ROUND,
    total: all.length,
    scored: utils.countScored(all),
    tracks: Object.keys(byTrack).map((track) => ({
      track,
      count: byTrack[track].length,
      median: Number(scoring.trackMedian(track, ROUND).toFixed(2)),
    })),
  });
});

app.listen(PORT, () => {
  console.log(`cfp-review-queue listening on http://localhost:${PORT} (round ${ROUND})`);
});
