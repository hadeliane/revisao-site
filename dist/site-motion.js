(()=>{
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 if(!('IntersectionObserver' in window))return;
 const animations=new Set();
 const play=(el,frames,options)=>{if(preference.matches||!el)return;const animation=el.animate(frames,options);animations.add(animation);animation.finished.catch(()=>{}).finally(()=>animations.delete(animation));};
 // Animate content individually. All elements remain available without JavaScript.
 const reveal=new IntersectionObserver(entries=>{let stagger=0;for(const e of entries){if(!e.isIntersecting)continue;reveal.unobserve(e.target);const title=/^H[123]$/.test(e.target.tagName);play(e.target,[{opacity:0,transform:`translateY(${title?32:22}px)`},{opacity:1,transform:'translateY(0)'}],{duration:title?900:720,delay:Math.min(stagger++*65,260),easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});}},{threshold:0,rootMargin:'0px 0px -16px 0px'});
 const selectors='main h1, main h2, main h3, main p, main .button, .audience-duo li, .trail-index details, .practice-list article>span, .founders figure, .hero-connection-field';
 document.querySelectorAll(selectors).forEach(el=>{if(el.closest('.trail-expanded,.decision-panel,#message-review'))return;reveal.observe(el)});
 const photos=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;photos.unobserve(e.target);play(e.target,[{transform:'scale(1.07)',opacity:.65},{transform:'scale(1)',opacity:1}],{duration:1400,easing:'cubic-bezier(.16,1,.3,1)'});}},{threshold:.1});
 document.querySelectorAll('.editorial-photo img,.about-connections img').forEach(img=>photos.observe(img));
 document.querySelectorAll('.trail-index details').forEach(detail=>detail.addEventListener('toggle',()=>{if(detail.open)detail.querySelectorAll('.trail-expanded p,.trail-expanded a').forEach((el,i)=>play(el,[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:500,delay:i*70,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}));}));
 preference.addEventListener('change',e=>{if(e.matches)animations.forEach(a=>a.cancel());});
})();
