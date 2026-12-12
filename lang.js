/* sabbah.mkt language switch: opens the page in the visitor's language (phone/browser),
   a saved choice (EN | عربي button) wins. Each page sets <html data-alt="/other-language-url">. */
(function(){
  var h=document.documentElement,alt=h.getAttribute('data-alt'),me=(h.lang||'ar').slice(0,2);
  if(!alt)return;
  var p=null;try{p=localStorage.getItem('lang')}catch(e){}
  var langs=navigator.languages||[navigator.language||''];
  var want=p||(langs.some(function(l){return /^ar/i.test(l)})?'ar':'en');
  if(want!==me&&!/bot|crawl|spider/i.test(navigator.userAgent)){location.replace(alt+location.hash);return}
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-lang]');if(a)try{localStorage.setItem('lang',a.getAttribute('data-lang'))}catch(x){}});
})();
