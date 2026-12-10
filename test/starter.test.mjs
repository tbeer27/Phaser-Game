import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

test('starter movement, coin relocation and screen boundaries', () => {
  let config, player, coin, keys;
  const Phaser = { CANVAS: 1, Scale: { FIT: 1, CENTER_BOTH: 1 }, Math: { Clamp: (v, lo, hi) => Math.max(lo, Math.min(hi, v)) }, Game: function (c) { config = c; } };
  vm.runInNewContext(readFileSync(new URL('../src/game.js', import.meta.url), 'utf8'), { Phaser });
  const scene = { add: { rectangle: (x, y) => (player = {x, y}), circle: (x, y) => (coin = {x, y}), text: () => ({setText(){}}) }, input: { keyboard: { createCursorKeys: () => (keys = {left:{isDown:false},right:{isDown:false}}) }, activePointer: {isDown:false} } };
  config.scene.create.call(scene);
  keys.right.isDown = true;
  for (let i=0; i<150; i++) config.scene.update.call(scene, 0, 1000/60);
  assert.equal(player.x, 465); assert.equal(coin.x, 80);
  keys.right.isDown = false; keys.left.isDown = true;
  for (let i=0; i<200; i++) config.scene.update.call(scene, 0, 1000/60);
  assert.equal(player.x, 15); assert.equal(coin.x, 380);
});

