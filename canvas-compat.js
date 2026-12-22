/* Kids Games Portal — iPad/old-Safari canvas compatibility shims.
   1) Canvas 2D roundRect() polyfill (Safari < 15.4 has no roundRect; calling it throws and freezes games).
   2) iOS Safari canvas emoji fix: with generic canvas fonts (serif/sans-serif) iOS can draw emoji as
      monochrome silhouettes tinted by the current fillStyle (often a background gradient -> invisible or
      all one colour). Explicitly request the colour emoji faces and use a light fallback fill for pure-emoji text. */
(function(){
  'use strict';
  if(typeof CanvasRenderingContext2D==='undefined') return;
  var P=CanvasRenderingContext2D.prototype;

  if(!P.roundRect){
    P.roundRect=function(x,y,w,h,r){
      if(w<0){x+=w;w=-w;} if(h<0){y+=h;h=-h;}
      var rr=0;
      if(typeof r==='number'){ rr=r; }
      else if(r && r.length){ rr=r[0]; }
      else if(r && typeof r==='object'){ rr=r.x||0; }
      rr=Math.max(0,Math.min(rr,w/2,h/2));
      this.moveTo(x+rr,y);
      this.arcTo(x+w,y,x+w,y+h,rr);
      this.arcTo(x+w,y+h,x,y+h,rr);
      this.arcTo(x,y+h,x,y,rr);
      this.arcTo(x,y,x+w,y,rr);
      this.closePath();
      return this;
    };
  }

  if(!P.fillText || P.__iskraEmojiFix) return;
  var origFillText=P.fillText;
  var EMOJI_STACK='"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","Twemoji Mozilla",sans-serif';

  function isEmojiCP(cp){
    return (cp>=0x1F000 && cp<=0x1FAFF) || (cp>=0x2600 && cp<=0x27BF) ||
      (cp>=0x2B00 && cp<=0x2BFF) || (cp>=0x2190 && cp<=0x21FF) ||
      (cp>=0x2300 && cp<=0x23FF) || (cp>=0x25A0 && cp<=0x25FF) ||
      cp===0x203C || cp===0x2049 || cp===0x2122 || cp===0x2139 ||
      cp===0x3030 || cp===0x303D || cp===0x3297 || cp===0x3299;
  }
  function classify(text){
    var emoji=false, other=false;
    for(var i=0;i<text.length;){
      var cp=text.charCodeAt(i);
      var len=1;
      if(cp>=0xD800 && cp<=0xDBFF && i+1<text.length){
        var lo=text.charCodeAt(i+1);
        if(lo>=0xDC00 && lo<=0xDFFF){ cp=((cp-0xD800)<<10)+(lo-0xDC00)+0x10000; len=2; }
      }
      i+=len;
      if(cp===0xFE0F || cp===0x200D || cp===0x20E3 || (cp>=0x1F3FB && cp<=0x1F3FF)) continue;
      if(cp===0x20 || cp===0x09 || cp===0x0A || cp===0x0D) continue;
      if(isEmojiCP(cp)) emoji=true; else other=true;
    }
    return emoji ? (other ? 'mixed' : 'emoji') : 'text';
  }

  P.fillText=function(text,x,y,maxWidth){
    var s=String(text);
    var kind=classify(s);
    if(kind==='text') return origFillText.apply(this,arguments);
    var oldFont=this.font || '';
    var fontChanged=false;
    if(!/Apple Color Emoji|Segoe UI Emoji|Noto Color Emoji/i.test(oldFont)){
      try{
        this.font=(oldFont ? oldFont+',' : '10px ') + EMOJI_STACK;
        fontChanged=true;
      }catch(e){}
    }
    var oldFill=null;
    if(kind==='emoji'){
      try{ oldFill=this.fillStyle; this.fillStyle='#f4f1e8'; }catch(e){}
    }
    try{
      if(maxWidth===undefined) return origFillText.call(this,s,x,y);
      return origFillText.call(this,s,x,y,maxWidth);
    } finally {
      if(oldFill!==null){ try{ this.fillStyle=oldFill; }catch(e){} }
      if(fontChanged){ try{ this.font=oldFont; }catch(e){} }
    }
  };
  P.__iskraEmojiFix=true;
})();
