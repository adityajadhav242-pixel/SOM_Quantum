// Simple deterministic hash-based score generator
function hashString(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
  }
  return h >>> 0;
}

function deterministicScore(seed = '', min = 60, max = 98) {
  const h = hashString(seed.toString());
  const range = Math.max(1, max - min + 1);
  return (h % range) + min;
}

module.exports = { deterministicScore };
