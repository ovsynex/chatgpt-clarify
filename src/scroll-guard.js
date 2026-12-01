(() => {
  'use strict';
  // Runs in the page world: ChatGPT's own programmatic scrolls must be stopped there.
  const proto = Element.prototype;
  const top = Object.getOwnPropertyDescriptor(proto, 'scrollTop');
  const original = Object.fromEntries(['scroll','scrollTo','scrollBy','scrollIntoView'].map(name => [name, proto[name]]));
  let guarded = null, savedDescriptor = null;
  const isGuarded = element => !!guarded && (element === guarded || (element instanceof Element && guarded.contains(element)));
  function release() {
    if (!guarded) return;
    if (savedDescriptor) Object.defineProperty(guarded, 'scrollTop', savedDescriptor);
    else delete guarded.scrollTop;
    guarded = null; savedDescriptor = null;
  }
  document.addEventListener('clarify-scroll-guard-start', () => {
    release();
    const target = document.querySelector('[data-clarify-scroll-target]');
    if (!target || !top?.get || !top?.set) return;
    guarded = target;
    savedDescriptor = Object.getOwnPropertyDescriptor(target, 'scrollTop');
    Object.defineProperty(target, 'scrollTop', {configurable:true, enumerable:true, get(){return top.get.call(this);}, set(){ /* A genuine user gesture releases the guard first. */ }});
  });
  document.addEventListener('clarify-scroll-guard-stop', release);
  for (const name of ['scroll','scrollTo','scrollBy']) {
    if (typeof original[name] !== 'function') continue;
    proto[name] = function(...args) { if (this === guarded) return; return original[name].apply(this,args); };
  }
  if (typeof original.scrollIntoView === 'function') {
    proto.scrollIntoView = function(...args) { if (isGuarded(this)) return; return original.scrollIntoView.apply(this,args); };
  }
})();
