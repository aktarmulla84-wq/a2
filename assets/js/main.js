(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var F=[['m','Merino','#B98B5E',[8,8,5,9,3]],['c','Cashmere','#D8C3A5',[10,10,2,7,2]],['t','Pima cotton','#8C9A84',[3,7,5,8,2]],['n','Nylon','#6E655C',[2,4,10,3,4]],['e','Elastane','#2E2B2A',[1,3,6,2,10]]];
var A=['Warmth','Softness','Durability','Breathability','Stretch'],C=['#B98B5E','#D8C3A5','#8C9A84','#9FB7C9','#E2A574'];
function bl(){var v=F.map(function(f){return +$('bl-'+f[0]).value;}),t=v.reduce(function(a,b){return a+b;},0)||1,p=v.map(function(x){return Math.round(x/t*100);});
 F.forEach(function(f,i){$('bl-'+f[0]+'v').textContent=p[i]+'%';});
 var off=0,d='<circle cx="21" cy="21" r="15.9" fill="none" stroke="#3B3735" stroke-width="6"/>';F.forEach(function(f,i){if(p[i]>0){d+='<circle cx="21" cy="21" r="15.9" fill="none" stroke="'+f[2]+'" stroke-width="6" stroke-dasharray="'+p[i]+' '+(100-p[i])+'" stroke-dashoffset="'+(-off)+'"/>';off+=p[i];}});$('bl-d').innerHTML=d;
 var sc=A.map(function(a,k){var s=0;F.forEach(function(f,i){s+=f[3][k]*p[i]/100;});return Math.min(10,s);});
 if(p[4]>0)sc[4]=Math.min(10,sc[4]+p[4]*0.5);
 $('bl-bars').innerHTML=A.map(function(a,k){return '<div class="fl-bar"><p><span>'+a+'</span><span>'+sc[k].toFixed(1)+' / 10</span></p><i><s style="width:'+sc[k]*10+'%;background:'+C[k]+'"></s></i></div>';}).join('');
 var mx=0;p.forEach(function(x,i){if(x>p[mx])mx=i;});$('bl-n').textContent=F[mx][1]+' rich';
 var tips=[];if(p[3]<10)tips.push('Under 10% nylon: lovely but the heel may wear quickly.');if(p[3]>40)tips.push('Over 40% nylon: very tough but less soft and breathable.');if(p[4]===0)tips.push('No elastane: the cuff may slip as the sock loosens.');if(p[4]>6)tips.push('Lots of elastane: snug, but can feel tight at the cuff.');if(p[1]>30)tips.push('High cashmere: wonderfully warm, best for indoor wear.');
 $('bl-x').textContent=tips.length?tips.join(' '):'A well balanced blend: soft where you feel it and reinforced where it wears.';}
if($('bl-m')){F.forEach(function(f){$('bl-'+f[0]).addEventListener('input',bl);});[].slice.call(document.querySelectorAll('.fl-pre button')).forEach(function(b){b.addEventListener('click',function(){var v=b.dataset.b.split(',');F.forEach(function(f,i){$('bl-'+f[0]).value=v[i];});bl();});});bl();}
var SYS='usm',R={usm:[4,15],usw:[5,16],uk:[3,14],eu:[35,50]};
function sz(){var v=+$('sz-v').value,uk=SYS==='usm'?v-1:SYS==='usw'?v-2:SYS==='uk'?v:(v-33.5),eu=SYS==='eu'?v:uk+33.5;
 $('sz-vv').textContent=(SYS==='eu'?'EU ':SYS==='uk'?'UK ':'US ')+v;var cm=eu*2/3-1.5;$('sz-cm').textContent=cm.toFixed(1)+' cm';$('sz-eu').textContent=Math.round(eu);$('sz-uk').textContent=(Math.round(uk*2)/2);
 var r,g;if(eu<35){r='XS';g='EU 31 to 34';}else if(eu<39){r='S';g='EU 35 to 38';}else if(eu<43){r='M';g='EU 39 to 42';}else if(eu<47){r='L';g='EU 43 to 46';}else{r='XL';g='EU 47 to 50';}
 $('sz-r').textContent=r;$('sz-rg').textContent=g;var f=Math.max(.15,Math.min(1,(eu-31)/19));$('sz-fill').firstChild.style.transform='translateY('+(220-f*220)+'px)';}
if($('sz-v')){$('sz-v').addEventListener('input',sz);[].slice.call(document.querySelectorAll('#sz-s button')).forEach(function(b){b.addEventListener('click',function(){var o=SYS;SYS=b.dataset.s;[].slice.call(document.querySelectorAll('#sz-s button')).forEach(function(x){x.classList.toggle('on',x===b);});
 var cur=+$('sz-v').value,uk=o==='usm'?cur-1:o==='usw'?cur-2:o==='uk'?cur:cur-33.5,nv=SYS==='usm'?uk+1:SYS==='usw'?uk+2:SYS==='uk'?uk:uk+33.5;$('sz-v').min=R[SYS][0];$('sz-v').max=R[SYS][1];$('sz-v').value=Math.round(nv*2)/2;sz();});});sz();}
})();
