import * as jts from '../lib/index.js';
import {Buffer} from 'node:buffer';
import assert from 'node:assert/strict';
import test from 'node:test';

test('create', () => {
  const g = new jts.Generator();
  assert(g);
});

test('generate', () => new Promise((resolve, _reject) => {
  const data = [];
  const g = new jts.Generator();
  g.on('data', d => data.push(d));
  g.on('error', e => assert.fail(e.message));
  g.on('finish', () => {
    assert.deepEqual(data[0], Buffer.from('\x1e12\n'));
    assert.deepEqual(data[1], Buffer.from('\x1e{"foo":1,"bar":"two"}\n'));
    resolve();
  });

  g.write(12);
  g.end({
    foo: 1,
    bar: 'two',
  });
}));

test('error', () => new Promise((resolve, _reject) => {
  const a = {};
  a.foo = a;
  const g = new jts.Generator();
  g.on('data', _d => assert.fail('not expecting data'));
  g.on('error', e => {
    assert(e !== null);
    resolve();
  });

  g.end(a);
}));
