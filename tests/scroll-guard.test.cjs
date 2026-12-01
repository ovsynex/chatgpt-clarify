const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

test('blocks programmatic scrolling only during guard and restores original behavior', () => {
  class Element {
    constructor(){this.value=123;this.child=null;this.calls=[];}
    get scrollTop(){return this.value;}
    set scrollTop(v){this.value=v;}
    contains(node){return node===this.child;}
    scroll(...args){this.calls.push(['scroll',...args]);}
    scrollTo(...args){this.calls.push(['scrollTo',...args]);}
    scrollBy(...args){this.calls.push(['scrollBy',...args]);}
    scrollIntoView(...args){this.calls.push(['scrollIntoView',...args]);}
  }
  const handlers={};const scroller=new Element();const child=new Element();scroller.child=child;const other=new Element();
  const document={addEventListener:(name,fn)=>handlers[name]=fn,querySelector:()=>scroller};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../src/scroll-guard.js'),'utf8'),{Element,document,Object});
  handlers['clarify-scroll-guard-start']();
  scroller.scrollTop=1000;scroller.scrollTo(0,1000);child.scrollIntoView();other.scrollTo(0,1000);
  assert.equal(scroller.scrollTop,123);assert.equal(scroller.calls.length,0);assert.equal(child.calls.length,0);assert.equal(other.calls.length,1);
  handlers['clarify-scroll-guard-stop']();scroller.scrollTop=250;scroller.scrollTo(0,250);child.scrollIntoView();
  assert.equal(scroller.scrollTop,250);assert.equal(scroller.calls.length,1);assert.equal(child.calls.length,1);
});
