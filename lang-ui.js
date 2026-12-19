(function(){
  var l='bs';
  try{var s=localStorage.getItem('kidsPortal.lang'); if(s==='bs'||s==='sv'||s==='en') l=s;}catch(e){}
  window.PLANG=l;
  window.PL=function(en,bs,sv){ return l==='bs' ? (bs!==undefined?bs:en) : (l==='sv' ? (sv!==undefined?sv:en) : en); };
  try{document.documentElement.lang = l;}catch(e){}
})();