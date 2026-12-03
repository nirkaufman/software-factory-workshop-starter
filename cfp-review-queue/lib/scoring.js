const { readAll } = require('./store');

const TRACKS = ['Platform', 'Craft', 'Signals'];

function average(values) {
  if (!values.length) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function median(values) {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

function trackMedian(track, round) {
  const scored = readAll()
    .filter((s) => s.track === track && s.round === round && s.scores.length > 0)
    .map((s) => average(s.scores.map((x) => x.value)));
  return median(scored);
}

function driftFor(entry, round) {
  const avg = average(entry.scores.map((s) => s.value));
  return Math.abs(avg - trackMedian(entry.track, round));
}

function finalize(entry, round) {
  const values = entry.scores.map((s) => s.value);
  const avg = average(values);
  const drift = Math.abs(avg - trackMedian(entry.track, round));

  if (values.filter((v) => v < 3).length >= 2) {
    return { status: 'parked', average: avg, drift };
  }
  if (avg >= 4) return { status: 'accepted', average: avg, drift };
  if (avg >= 3) return { status: 'deferred', average: avg, drift };
  return { status: 'rejected', average: avg, drift };
}

module.exports = { TRACKS, average, median, trackMedian, driftFor, finalize };
