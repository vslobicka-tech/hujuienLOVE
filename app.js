(()=>{
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const cover=$('#cover'),world=$('#world'),audio=$('#fairytaleAudio'),modal=$('#modal');
 let musicOn=false,globeWind=0,lastPointer=0;
 audio.volume=.72;
 const toast=t=>{const el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(window.__toastTimer);window.__toastTimer=setTimeout(()=>el.classList.remove('show'),2600)};
 function fireworks(x=innerWidth*.5,y=innerHeight*.35,count=46){if(reduce)return;const palette=['#f5d391','#fff1d6','#b84b5b','#d8b2a0','#d9c18b','#f9e7d4'];for(let i=0;i<count;i++){const p=document.createElement('i');p.className='firework';const a=(Math.PI*2*i/count)+(Math.random()-.5)*.18,d=38+Math.random()*150,shape=Math.random();p.style.left=x+'px';p.style.top=y+'px';p.style.setProperty('--dx',Math.cos(a)*d+'px');p.style.setProperty('--dy',Math.sin(a)*d+'px');p.style.setProperty('--spark',palette[Math.floor(Math.random()*palette.length)]);p.style.setProperty('--spin',`${(Math.random()-.5)*220}deg`);p.style.setProperty('--size',`${2.2+Math.random()*3.2}px`);p.style.animationDuration=(1.05+Math.random()*.75)+'s';p.style.animationDelay=(Math.random()*.22)+'s';if(shape>.72)p.classList.add('firework-streak');document.body.append(p);setTimeout(()=>p.remove(),2200)}}
 function startMusic(){audio.play().then(()=>{musicOn=true;$('#musicToggle').classList.remove('off');$('#musicText').textContent='МУЗЫКА ВКЛЮЧЕНА';}).catch(()=>toast('Музыку можно включить повторным нажатием.'));}
 function stopMusic(){audio.pause();musicOn=false;$('#musicToggle').classList.add('off');$('#musicText').textContent='ВКЛЮЧИТЬ МУЗЫКУ';}
 $('#enter').addEventListener('click',()=>{fireworks(innerWidth*.52,innerHeight*.48,64);cover.classList.add('closed');world.classList.add('visible');world.setAttribute('aria-hidden','false');setTimeout(()=>{$('#home').scrollIntoView({behavior:'smooth'});startMusic();toast('Для тебя начинается наша зимняя история ✦')},520)});
 const letterEnvelope=$('#openLetter');let letterPointer=null;letterEnvelope.addEventListener('pointermove',e=>{if(reduce)return;const r=letterEnvelope.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;if(e.pointerType==='touch'&&!letterPointer)return;letterEnvelope.style.transform=`perspective(900px) translate3d(${x*7}px,${y*6}px,0) rotateX(${-y*3.5}deg) rotateY(${x*4.5}deg)`});letterEnvelope.addEventListener('pointerdown',e=>{letterPointer=e.pointerId;letterEnvelope.setPointerCapture(e.pointerId);letterEnvelope.classList.add('is-held')});function resetLetterEnvelope(){letterPointer=null;letterEnvelope.classList.remove('is-held');letterEnvelope.style.transform=''}letterEnvelope.addEventListener('pointerup',resetLetterEnvelope);letterEnvelope.addEventListener('pointercancel',resetLetterEnvelope);letterEnvelope.addEventListener('pointerleave',()=>{if(letterPointer===null)resetLetterEnvelope()});
 $('#musicToggle').addEventListener('click',()=>musicOn?stopMusic():startMusic());
 $('#modalMusic')?.addEventListener('click',()=>{if(!musicOn)startMusic();else stopMusic()});
 // The New Year has already begun; the hero uses a calm 2027 greeting instead of a countdown.\n // Reveal sections only when they enter the viewport.
 if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target)}}),{threshold:.14});$$('.reveal').forEach(el=>io.observe(el));}
 // Cursor spotlight + magnetic buttons.
 const glow=$('.cursor-glow');document.addEventListener('pointermove',e=>{if(glow){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';glow.style.opacity='1'}if(reduce||Date.now()-lastPointer<150||Math.random()>.9)return;lastPointer=Date.now();const target=e.target.closest('.wonder,.button,.globe-control');if(!target)return;const s=document.createElement('span');s.textContent='✧';s.style.cssText=`position:fixed;z-index:22;pointer-events:none;left:${e.clientX}px;top:${e.clientY}px;color:#c5a16a;font:12px Georgia;text-shadow:0 0 10px #fff;animation:twinkle .7s ease-out forwards`;document.body.append(s);setTimeout(()=>s.remove(),750)});
 $$('.magnetic').forEach(el=>{el.addEventListener('pointermove',e=>{if(reduce||innerWidth<800)return;const r=el.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;el.style.transform=`translate(${x*.09}px,${y*.13}px) translateY(-2px)`});el.addEventListener('pointerleave',()=>el.style.transform='')});
 // Layered, crisp six- and eight-armed snow crystals with gentle wind drift.
 const canvas=$('#snow'),ctx=canvas.getContext('2d');let W=0,H=0,D=1,flakes=[],snowRAF=0;
 function makeFlake(initial=false){const depth=.28+Math.random()*.72;return{x:Math.random()*W,y:initial?Math.random()*H:-24,r:(5.2+depth*7.2)*D,vy:(.42+depth*1.08)*D,vx:(Math.random()-.5)*.28*D,phase:Math.random()*Math.PI*2,spin:(Math.random()-.5)*.006,rot:Math.random()*6.28,alpha:.42+depth*.52,arms:Math.random()>.22?6:8,branches:Math.random()>.5?2:3,depth}}
 function resizeSnow(){D=Math.min(devicePixelRatio||1,1.5);W=canvas.width=Math.round(innerWidth*D);H=canvas.height=Math.round(innerHeight*D);canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';flakes=Array.from({length:Math.min(76,Math.max(34,Math.floor(innerWidth/19)))},()=>makeFlake(true));if(!snowRAF)snowFrame()}
 function drawCrystal(f){ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.rot);ctx.globalAlpha=f.alpha;ctx.strokeStyle='#fffaf0';ctx.lineWidth=Math.max(1.05,f.r*.105);ctx.lineCap='round';ctx.shadowColor='rgba(255,249,231,.75)';ctx.shadowBlur=f.depth>.72?6*D:2.2*D;for(let arm=0;arm<f.arms;arm++){ctx.save();ctx.rotate(arm*Math.PI*2/f.arms);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-f.r);ctx.stroke();for(let b=1;b<=f.branches;b++){const yy=-f.r*(.28+b*.19),len=f.r*(.20-b*.025);ctx.beginPath();ctx.moveTo(0,yy);ctx.lineTo(-len,yy-len*.72);ctx.moveTo(0,yy);ctx.lineTo(len,yy-len*.72);ctx.stroke()}ctx.restore()}ctx.beginPath();ctx.arc(0,0,Math.max(.65,f.r*.09),0,Math.PI*2);ctx.fillStyle='#fffdf7';ctx.fill();ctx.restore()}
 function snowFrame(){ctx.clearRect(0,0,W,H);for(const f of flakes){drawCrystal(f);f.phase+=.009;f.rot+=f.spin;f.x+=f.vx+Math.sin(f.phase)*(.30+f.depth*.42)*D;f.y+=f.vy;if(f.x<-24)f.x=W+18;if(f.x>W+24)f.x=-18;if(f.y>H+28){Object.assign(f,makeFlake());f.y=-18}}snowRAF=requestAnimationFrame(snowFrame)}
 resizeSnow();addEventListener('resize',resizeSnow,{passive:true});
 // A second snowfall is clipped to the snow globe glass.
 const gc=$('#globeSnow'),gctx=gc.getContext('2d');let gw=0,gh=0,gD=1,gflakes=[];
 function resizeGlobe(){gD=Math.min(devicePixelRatio||1,1.6);const r=gc.getBoundingClientRect();gw=gc.width=Math.max(1,Math.round(r.width*gD));gh=gc.height=Math.max(1,Math.round(r.height*gD));gflakes=Array.from({length:70},()=>({x:Math.random()*gw,y:Math.random()*gh,r:(.7+Math.random()*1.7)*gD,v:(.12+Math.random()*.48)*gD,dx:(Math.random()-.5)*.25*gD,p:Math.random()*6.28,a:.25+Math.random()*.55,star:Math.random()>.9}))}
 function globeFrame(){gctx.clearRect(0,0,gw,gh);for(const f of gflakes){gctx.save();gctx.globalAlpha=f.a;gctx.fillStyle='#fffdf7';gctx.shadowColor='#fff';gctx.shadowBlur=7*gD;if(f.star){gctx.font=`${f.r*5}px Georgia`;gctx.fillText('✧',f.x,f.y)}else{gctx.beginPath();gctx.arc(f.x,f.y,f.r,0,Math.PI*2);gctx.fill()}gctx.restore();if(!reduce){f.p+=.018;f.x+=f.dx+Math.sin(f.p)*(.4+globeWind*2)*gD;f.y+=f.v+globeWind*Math.cos(f.p*2)*1.4*gD;if(f.y>gh+8){f.y=-8;f.x=Math.random()*gw}if(f.x<0)f.x=gw;if(f.x>gw)f.x=0}}globeWind*=.992;if(!reduce)requestAnimationFrame(globeFrame)}
 resizeGlobe();globeFrame();addEventListener('resize',resizeGlobe);
 const globe=$('#globe');let dragging=false,startX=0,startY=0,tiltX=0,tiltY=0,moved=false;
 function setGlobeTilt(x,y){tiltY=Math.max(-12,Math.min(12,x));tiltX=Math.max(-9,Math.min(9,y));globe.style.transform=`perspective(1000px) rotateX(${-tiltX}deg) rotateY(${tiltY}deg)`}
 globe.addEventListener('pointerdown',e=>{dragging=true;moved=false;startX=e.clientX;startY=e.clientY;globe.setPointerCapture(e.pointerId)});
 globe.addEventListener('pointermove',e=>{if(!dragging)return;const dx=e.clientX-startX,dy=e.clientY-startY;if(Math.abs(dx)+Math.abs(dy)>4)moved=true;setGlobeTilt(dx*.12,dy*.12);globeWind=Math.min(1.8,globeWind+.035)});
 function endGlobe(){if(!dragging)return;dragging=false;globe.style.transition='transform .8s cubic-bezier(.2,.8,.2,1)';setGlobeTilt(0,0);setTimeout(()=>globe.style.transition='',850);if(moved){globeWind=1.5;spawnGlints(28);toast('Снежная метель проснулась ✧')}}
 globe.addEventListener('pointerup',endGlobe);globe.addEventListener('pointercancel',endGlobe);globe.addEventListener('click',()=>{if(!moved){globeWind=1.7;spawnGlints(35);globe.animate([{transform:'scale(1)'},{transform:'scale(1.025) rotate(-1deg)'},{transform:'scale(1)'}],{duration:650,easing:'ease-out'});toast('Загадай самое красивое желание ✦')}});
 function spawnGlints(n){const r=globe.getBoundingClientRect();for(let i=0;i<n;i++){const p=document.createElement('i');p.className='firework';p.style.left=(r.left+r.width*(.2+Math.random()*.6))+'px';p.style.top=(r.top+r.height*(.18+Math.random()*.58))+'px';p.style.setProperty('--dx',(Math.random()-.5)*130+'px');p.style.setProperty('--dy',(Math.random()-.5)*120+'px');p.style.animationDuration=(.8+Math.random()*.6)+'s';document.body.append(p);setTimeout(()=>p.remove(),1600)}}
 // The small seal on the wish-post envelope is a real, keyboard-accessible trigger.
 const mailSeal=$('.mail-wax');if(mailSeal){mailSeal.addEventListener('click',e=>{e.stopPropagation();openStory('postcard')});mailSeal.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();openStory('postcard')}})}
 // Scene cards and letter trigger distinct content-led story panels.
 function openStory(key){
  const data=window.FAIRYTALE_CONTENT[key];if(!data)return;
  $('#modalKicker').textContent=data.kicker;$('#modalTitle').textContent=data.title;$('#modalBody').innerHTML=data.body;
  const signatures={postcard:'С нежностью, твоя V.',tree:'Пусть мечты сбываются. Люблю тебя.',stars:'Под одним небом — всегда твоя.',cocoa:'Обнимаю мысленно. Твоя любимая.',musicbox:'Целую тебя в носик. Твоя V.',letter:'Я тебя очень люблю. Твоя жёнушка.',wish:'С любовью и верой в твои мечты.',final:'Навсегда твоя. Люблю тебя, моя Арушка.'};
  $('#modalExtra').innerHTML=`<div class="modal-handwritten-sign"><span>${signatures[key]||'С любовью, твоя V.'}</span><i aria-hidden="true">♡</i></div>`;
  const art=$('#modalArt');art.innerHTML='';
  if(key==='tree'){
   // The wishing-tree room stays intentionally simple: only the Christmas tree.
   const tree=document.createElement('img');tree.src='assets/christmas-tree-premium.png';tree.alt='Нарядная ёлка желаний с золотыми огоньками';tree.className='tree-modal-art';art.append(tree);
  }else if(key==='stars'){
   // The supplied night-sky artwork belongs inside the opened Under the Same Sky letter.
   const scene=document.createElement('div');scene.className='same-sky-modal-scene';
   const sky=document.createElement('img');sky.className='same-sky-artwork';sky.src='assets/same-sky-artwork.png';sky.alt='Фиолетовое звёздное небо с золотыми подвесными звёздами';
   const constellation=document.createElement('div');constellation.className='same-sky-modal-constellation';constellation.innerHTML='<span>✦</span><i></i><span>✧</span><i></i><span>✦</span><small>A &amp; V · ALWAYS UNDER ONE SKY</small>';
   scene.append(sky,constellation);art.append(scene);
   scene.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||reduce)return;const r=scene.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;sky.style.transform=`translate3d(${px*-9}px,${py*-8}px,0) scale(1.035)`;constellation.style.transform=`translate3d(${px*4}px,${py*3}px,0)`});
   scene.addEventListener('pointerleave',()=>{sky.style.transform='';constellation.style.transform=''});
  }else if(key==='wish'){
   // The puppy appears only after opening “Оставь желание среди звёзд”.
   const scene=document.createElement('div');scene.className='wish-puppy-scene';
   const sky=document.createElement('img');sky.className='wish-puppy-sky';sky.src='assets/same-sky-artwork.png';sky.alt='Мягкое звёздное небо';
   const puppy=document.createElement('img');puppy.className='wish-modal-puppy';puppy.src='assets/arushka-dream-puppy.png';puppy.alt='Корги в праздничном зелёном свитере — заветная мечта';
   const stars=document.createElement('div');stars.className='wish-modal-stars';stars.setAttribute('aria-hidden','true');stars.innerHTML='<span>✧</span><span>✦</span><span>✧</span><span>✦</span>';
   scene.append(sky,stars,puppy);art.append(scene);
  }else if(data.art==='constellation'){
   const s=document.createElement('span');s.textContent='✦　·　✧　·　✦';art.append(s);
  }else if(data.art){
   const im=document.createElement('img');im.src=data.art;im.alt='';art.append(im);
  }
  $('#modal').classList.add('open');$('#modal').setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
  if(key==='wish'||key==='tree')bindWish();$('#closeModal').focus();fireworks(innerWidth*.5,innerHeight*.38,22)
 }
 function closeStory(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
 $$('[data-open]').forEach(el=>el.addEventListener('click',()=>openStory(el.dataset.open)));$('#openLetter').addEventListener('click',()=>openStory('letter'));$('#closeModal').addEventListener('click',closeStory);$('#modalBack').addEventListener('click',closeStory);modal.addEventListener('click',e=>{if(e.target===modal)closeStory();if(e.target.closest('#modalMusic')){if(!musicOn)startMusic();else stopMusic()}});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeStory()});
 function bindWish(){const form=$('#wishForm');if(!form)return;const saved=localStorage.getItem('arushka-new-year-wish');if(saved)$('#wishText').value=saved;form.addEventListener('submit',async e=>{e.preventDefault();const val=$('#wishText').value.trim();if(!val)return;localStorage.setItem('arushka-new-year-wish',val);const msg='Моё желание на 2027 год: '+val;try{await navigator.clipboard.writeText(msg);$('#wishStatus').textContent='Желание сохранено и скопировано. Отправь его V. ♡'}catch{$('#wishStatus').textContent='Желание сохранено на этом устройстве. ♡'}toast('Желание сохранено ✨');fireworks(innerWidth*.5,innerHeight*.5,38)},{once:true})}
 $('#toTop').addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
 // Restrained scroll parallax keeps the decorative layers alive without heavy motion.
 let scrollTick=false;addEventListener('scroll',()=>{if(scrollTick||reduce)return;scrollTick=true;requestAnimationFrame(()=>{const y=scrollY;const still=$('.hero-stilllife');if(still)still.style.translate=`0 ${Math.min(36,y*.055)}px`;const storyImage=$('.story-image-wrap');if(storyImage){const r=storyImage.getBoundingClientRect();storyImage.style.setProperty('--story-shift',`${Math.max(-18,Math.min(18,(innerHeight*.5-r.top)*.018))}px`)}scrollTick=false})},{passive:true});
 // Fireworks at the end of the story, once per visit.
 const finale=$('#finale');if('IntersectionObserver'in window){let fired=false;new IntersectionObserver(entries=>{if(entries[0].isIntersecting&&!fired){fired=true;const launch=()=>{const w=innerWidth,h=innerHeight;const points=innerWidth<700?[[.22,.26],[.78,.22],[.5,.15],[.14,.48],[.86,.46]]:[[.18,.28],[.42,.16],[.72,.24],[.88,.43],[.56,.38],[.29,.48],[.76,.52]];points.forEach((pt,i)=>setTimeout(()=>fireworks(w*pt[0],h*pt[1],26+Math.floor(Math.random()*20)),i*310))};launch()}},{threshold:.22}).observe(finale)}
 // Accessible keyboard activation for the wish globe.
 const orb=$('.wish-orb');orb.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openStory('wish')}});
})();
