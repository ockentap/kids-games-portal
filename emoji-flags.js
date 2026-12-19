/* Country-flag emoji fallback for systems that lack flag glyphs (Windows, some Linux/Chromium builds).
   Detects native flag rendering; if unavailable, swaps flag emoji for local Twemoji SVG flags. */
(function(){
  'use strict';
  if(window.__emojiFlagsLoaded) return;
  window.__emojiFlagsLoaded = true;
  var script = document.currentScript;
  var base = (script && script.src) ? script.src.replace(/[^/]*$/, '') : '';
  var FLAG_DIR = base + 'flags/';
  var KNOWN = String('ba se gb us it fr jp cn br ca au in gr eg pe cl jo no dk fi de es ru mx nl pt ie pl kr').split(' ');
  var KNOWN_SET = {};
  for(var i=0;i<KNOWN.length;i++) KNOWN_SET[KNOWN[i]] = 1;

  function nativeFlagColor(){
    try{
      var ua = (navigator.userAgent || '') + ' ' + (navigator.platform || '');
      if(/Windows|Win32|Win64/i.test(ua)) return false; // Windows has no regional-indicator flag glyphs
      var c = document.createElement('canvas'); c.width = 32; c.height = 32;
      var x = c.getContext('2d'); if(!x) return false;
      x.font = '24px "Apple Color Emoji","Noto Color Emoji","Segoe UI Emoji",sans-serif';
      x.textBaseline = 'top';
      x.fillText('\uD83C\uDDF8\uD83C\uDDEA', 2, 2); // 🇸🇪
      var d = x.getImageData(0, 0, 32, 32).data, colored = false;
      for(var i=0;i<d.length;i+=4){
        if(d[i+3] > 25){
          var r=d[i], g=d[i+1], b=d[i+2];
          if(Math.max(r,g,b) - Math.min(r,g,b) > 45){ colored = true; break; }
        }
      }
      return colored;
    }catch(e){ return false; }
  }

  var native = nativeFlagColor();
  window.__emojiFlags = {
    native: native,
    mode: native ? 'native' : 'images',
    platform: (navigator.platform || (navigator.userAgentData && navigator.userAgentData.platform) || navigator.userAgent || '').slice(0, 80)
  };
  try{ document.documentElement.setAttribute('data-emoji-flags', window.__emojiFlags.mode); }catch(e){}
  if(native) return;

  var css = document.createElement('style');
  css.textContent = '.emoji-flag{display:inline-block;width:1.2em;height:1.2em;vertical-align:-.22em;margin:0 .04em;border-radius:.15em;object-fit:contain}';
  (document.head || document.documentElement).appendChild(css);

  var FLAG_RE = /[\uD83C][\uDDE6-\uDDFF][\uD83C][\uDDE6-\uDDFF]/g;
  var SKIP = {SCRIPT:1, STYLE:1, TEXTAREA:1, INPUT:1, NOSCRIPT:1, CODE:1, PRE:1};

  function flagCode(seq){
    try{
      var a = String.fromCodePoint(seq.codePointAt(0) - 0x1F1E6 + 65);
      var b = String.fromCodePoint(seq.codePointAt(2) - 0x1F1E6 + 65);
      return (a + b).toLowerCase();
    }catch(e){ return ''; }
  }
  function makeFlag(seq){
    var code = flagCode(seq);
    if(!code || !KNOWN_SET[code]) return null;
    var img = document.createElement('img');
    img.src = FLAG_DIR + code + '.svg';
    img.alt = code.toUpperCase();
    img.className = 'emoji-flag';
    img.setAttribute('data-flag', code);
    img.setAttribute('aria-label', code.toUpperCase());
    img.draggable = false;
    return img;
  }
  function handleTextNode(node){
    if(!node || node.nodeType !== 3 || !node.parentNode) return;
    var text = node.nodeValue;
    if(!text || text.length < 4) return;
    FLAG_RE.lastIndex = 0;
    if(!FLAG_RE.test(text)) return;
    FLAG_RE.lastIndex = 0;
    var frag = document.createDocumentFragment(), last = 0, m, changed = false;
    while((m = FLAG_RE.exec(text))){
      if(m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      var img = makeFlag(m[0]);
      if(img){ frag.appendChild(img); changed = true; }
      else frag.appendChild(document.createTextNode(m[0]));
      last = m.index + m[0].length;
    }
    if(!changed) return;
    if(last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    try{ node.parentNode.replaceChild(frag, node); }catch(e){}
  }
  function walk(root){
    if(!root) return;
    if(root.nodeType === 3){ handleTextNode(root); return; }
    if(root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if(root.nodeType === 1 && SKIP[root.tagName]) return;
    var child = root.firstChild;
    while(child){
      var next = child.nextSibling;
      if(child.nodeType === 3) handleTextNode(child);
      else if(child.nodeType === 1 && !SKIP[child.tagName]) walk(child);
      child = next;
    }
  }
  function start(){
    walk(document.body || document.documentElement);
    try{
      var mo = new MutationObserver(function(muts){
        for(var i=0;i<muts.length;i++){
          var mu = muts[i];
          if(mu.type === 'characterData'){ handleTextNode(mu.target); }
          else if(mu.type === 'childList'){
            for(var j=0;j<mu.addedNodes.length;j++) walk(mu.addedNodes[j]);
          }
        }
      });
      mo.observe(document.documentElement, {childList:true, subtree:true, characterData:true});
    }catch(e){}
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
