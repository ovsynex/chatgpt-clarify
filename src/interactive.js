(() => {
  'use strict';

  // DOM clones do not carry the event handlers owned by ChatGPT's React tree.
  // Retain a direct mapping before any extension-specific wrappers are inserted.
  const originals = new WeakMap();
  function cloneWithMapping(source) {
    const clone = source.cloneNode(true);
    function mapNodes(original, copy) {
      originals.set(copy, original);
      for (let i = 0; i < original.childNodes.length; i++) {
        if (copy.childNodes[i]) mapNodes(original.childNodes[i], copy.childNodes[i]);
      }
    }
    mapNodes(source, clone);
    return clone;
  }
  function forwardClick(event, container) {
    const target = event.target?.nodeType === 1 ? event.target : event.target?.parentElement;
    const control = target?.closest('button, input[type="radio"], input[type="checkbox"], label, [role="button"], [role="tab"], [role="radio"], [role="checkbox"], [role="switch"]');
    if (!control || !container.contains(control)) return false;
    const original = originals.get(control);
    // Elements in the auxiliary conversation belong to a different window.
    if (original?.nodeType !== 1 || !original.isConnected || original.matches(':disabled,[aria-disabled="true"]')) return false;
    event.preventDefault();
    event.stopPropagation();
    original.click();
    return true;
  }
  globalThis.ClarifyInteractive = Object.freeze({cloneWithMapping, forwardClick});
})();
