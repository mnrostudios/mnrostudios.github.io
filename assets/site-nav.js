/* Accessible progressive enhancement; navigation links remain in the HTML. */
(() => {
 const header=document.querySelector('.header'), nav=document.querySelector('#site-nav'), toggle=document.querySelector('.menu-toggle'), services=document.querySelector('.services-menu');
 if(!header||!nav||!toggle||!services)return;
 const summary=services.querySelector('summary'), mobile=matchMedia('(max-width:760px)');
 document.body.classList.add('nav-enhanced');
 function setMenu(open){nav.dataset.open=String(open);toggle.setAttribute('aria-expanded',String(open));if(!open)services.open=false;}
 toggle.addEventListener('click',()=>setMenu(nav.dataset.open!=='true'));
 document.addEventListener('click',e=>{if(!header.contains(e.target)){services.open=false;if(mobile.matches)setMenu(false);}else if(!services.contains(e.target)){services.open=false;}});
 document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(services.open){services.open=false;summary.focus();}else if(mobile.matches&&nav.dataset.open==='true'){setMenu(false);toggle.focus();}});
 nav.addEventListener('click',e=>{if(e.target.closest('a')&&mobile.matches)setMenu(false);});
 const reset=()=>setMenu(false);if(mobile.addEventListener)mobile.addEventListener('change',reset);else if(mobile.addListener)mobile.addListener(reset);
 setMenu(false);
})();
