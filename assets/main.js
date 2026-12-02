(function(){
  var b=document.getElementById('menubtn'),m=document.getElementById('mnav');
  if(!b||!m)return;
  function set(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o));b.setAttribute('aria-label',o?'Close menu':'Open menu');document.documentElement.style.overflow=o?'hidden':'';}
  b.addEventListener('click',function(){set(!m.classList.contains('open'));});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
  m.addEventListener('click',function(e){if(e.target.tagName==='A')set(false);});
})();
