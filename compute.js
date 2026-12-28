// Combines several tier lists into one score per build. See README.md for the rules.
const fs = require('fs');
const path = require('path');

const LETTER = { S: 4, A: 3, B: 2, C: 1, D: 0 };

function points(type, value) {
  if (type === 'rank') return value <= 3 ? 4 : 3;
  if (!(value in LETTER)) throw new Error('Unknown grade: ' + value);
  return LETTER[value];
}

function consensus(ratings, sources) {
  const pts = Object.keys(ratings).map((key) => points(sources[key].type, ratings[key]));
  if (!pts.length) return { score: null, n: 0, tier: 'New' };
  const score = pts.reduce((a, b) => a + b, 0) / pts.length;
  let tier = 'C';
  if (score >= 3.5 && pts.length >= 2) tier = 'S';
  else if (score >= 2.75) tier = 'A';
  else if (score >= 2) tier = 'B';
  return { score, n: pts.length, tier };
}

if (require.main === module) {
  const file = process.argv[2] || path.join(__dirname, 'data', 'sample.json');
  const { sources, builds } = JSON.parse(fs.readFileSync(file, 'utf8'));
  builds
    .map((b) => ({ name: b.name, ...consensus(b.ratings, sources) }))
    .sort((a, b) => (b.score ?? -1) - (a.score ?? -1))
    .forEach((b) => {
      const score = b.score === null ? '-' : b.score.toFixed(2);
      const lists = b.n + (b.n === 1 ? ' list' : ' lists');
      console.log(b.tier.padEnd(3) + score.padStart(6) + '  ' + lists.padEnd(8) + ' ' + b.name);
    });
}

module.exports = { points, consensus };
