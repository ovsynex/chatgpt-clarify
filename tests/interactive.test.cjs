const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

test('forwards a copied control to its connected original, including across windows', () => {
  let clicked = 0;
  const original = {nodeType:1, isConnected:true, childNodes:[], matches:()=>false, click:()=>clicked++};
  const copy = {nodeType:1, childNodes:[], closest:()=>copy};
  original.cloneNode = () => copy;
  const context = {globalThis:{}, WeakMap, Object};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../src/interactive.js'), 'utf8'), context);
  const api = context.globalThis.ClarifyInteractive;
  api.cloneWithMapping(original);
  let prevented = false, stopped = false;
  const event = {target:copy, preventDefault:()=>{prevented=true;}, stopPropagation:()=>{stopped=true;}};
  assert.equal(api.forwardClick(event, {contains:node=>node===copy}), true);
  assert.equal(clicked, 1);
  assert.equal(prevented && stopped, true);
  original.isConnected = false;
  assert.equal(api.forwardClick(event, {contains:()=>true}), false);
  assert.equal(clicked, 1);
});
