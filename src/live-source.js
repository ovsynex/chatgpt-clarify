(() => {
  'use strict';

  // An independent same-origin view can keep an old response mounted without
  // moving the reader's conversation. It is created only while needed.
  let frame = null, timer = null, observer = null, onChange = null;
  let conversation = '', wanted = [], steps = 0;
  const answers = new Map();
  const selector = '[data-chatgpt-selection-message-id], [data-message-author-role="assistant"], [data-turn-response="answer"], [data-transcript-key^="assistant-message-"]';

  function stop() {
    clearInterval(timer); timer = null;
    observer?.disconnect(); observer = null;
    frame?.remove(); frame = null;
    answers.clear(); wanted = []; conversation = ''; steps = 0;
  }
  function scan() {
    let doc;
    try { doc = frame?.contentDocument; } catch { return; }
    if (!doc?.body || doc.location?.origin !== location.origin) return;
    if (!observer) {
      observer = new MutationObserver(() => { collect(doc); onChange?.(); });
      observer.observe(doc.body, {subtree:true, childList:true, characterData:true, attributes:true});
    }
    if (collect(doc)) onChange?.();
    if (wanted.every(marker => answers.get(marker)?.isConnected)) return;
    // ChatGPT virtualizes earlier turns. Traverse this independent scroller,
    // never the reader's page, to give older responses a chance to mount.
    const scroller = doc.querySelector('[data-thread-reading], .thread-scroll-container');
    if (scroller && steps++ < 120) scroller.scrollTop = Math.max(0, scroller.scrollTop - Math.max(500, scroller.clientHeight * 0.8));
  }
  function collect(doc) {
    let changed = false;
    for (const turn of doc.querySelectorAll('[data-talvt-turn-state]')) {
      const user = turn.querySelector('[data-transcript-key^="user-message-"]');
      const marker = wanted.find(value => user?.textContent.includes(value));
      const answer = marker && turn.querySelector(selector);
      if (answer && answers.get(marker) !== answer) { answers.set(marker, answer); changed = true; }
    }
    return changed;
  }
  function ensure(markers, notify) {
    const path = location.pathname;
    if (!markers.length) { stop(); return; }
    onChange = notify;
    if (frame && conversation === path) { wanted = markers; return; }
    stop(); onChange = notify; wanted = markers; conversation = path;
    frame = document.createElement('iframe');
    frame.title = 'Clarify background conversation';
    frame.tabIndex = -1;
    frame.setAttribute('aria-hidden', 'true');
    Object.assign(frame.style, {position:'fixed', left:'0', top:'0', width:'100vw', height:'100vh', opacity:'0', pointerEvents:'none', zIndex:'-1', border:'0'});
    frame.src = location.origin + path;
    frame.addEventListener('load', scan);
    document.documentElement.append(frame);
    timer = setInterval(scan, 500);
  }
  function get(marker) { const answer = answers.get(marker); return answer?.isConnected ? answer : null; }
  globalThis.ClarifyLiveSource = Object.freeze({ensure, get, stop});
})();
