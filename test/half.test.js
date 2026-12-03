const test = require('node:test');
const assert = require('node:assert');
const midpoint = require('../index.js').midpoint;
test('two pins yield one mark', () => {
  const a = { type:'Feature', properties:{}, geometry:{ type:'Point', coordinates:[0,0] } };
  const b = { type:'Feature', properties:{}, geometry:{ type:'Point', coordinates:[1,0] } };
  const out = midpoint(a, b);
  assert.strictEqual(out.geometry.type, 'Point');
  assert.strictEqual(out.geometry.coordinates.length, 2);
});
