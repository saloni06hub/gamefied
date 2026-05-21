/* Topic Panels, Animations, Games (extracted from app.js) */
// Dependency: expects global userState, checkBadges, saveState, renderLeaderboard, renderBadges, playClick
// Also expects selectedSubject, selectedGrade, selectedChapter, CURRICULUM in global scope.

function completeTopic(name) {
  playClick();
  try{ if(typeof setCurrentTopic==='function'){ setCurrentTopic(name); } }catch(e){}
  // Specialized multi-tab panels kept for advanced physics bundle
  if (selectedSubject === 'science' && selectedGrade === '11' && selectedChapter === 'Physics Mechanics') {
    if(name==='Kinematics'){ awardTopicOnce(name); showKinematicsPanel(); return; }
    if(name==='Laws of Motion'){ awardTopicOnce(name); showLawsPanel(); return; }
  }
  awardTopicOnce(name);
  try{ notifyEvent && notifyEvent('topicCompleted'); }catch(e){}
  showTopicActions(name);
}
// fixed: added missing closing brace for completeTopic

function awardTopicOnce(name){
  const key = `topicAward_${selectedSubject}_${selectedGrade}_${selectedChapter}_${name}`;
  if (!localStorage.getItem(key)) {
    addUnclaimed(10); userState.topicsCompleted += 1; localStorage.setItem(key,'1');
    checkBadges(); saveState(); renderLeaderboard(); renderBadges(); renderUnclaimed();
  }
}

function showTopicActions(topicName) {
  const flow = document.getElementById('flowContainer');
  const existing = document.getElementById('topicActionsPanel'); if (existing) existing.remove();
  const panel = document.createElement('div'); panel.id='topicActionsPanel'; panel.className='topic-panel fade-in';
  panel.innerHTML = `
    <div class='topic-panel-header'>
      <span class='topic-panel-title'>${topicName} Resources</span>
      <span class='topic-progress' id='topicProgressBadge'></span>
      <button class='topic-panel-help' id='topicHelpBtn' title='Get help'>?</button>
      <button class='topic-panel-close' id='closeTopicPanel' aria-label='Close'>&times;</button>
    </div>
    <div class='topic-panel-tabs'>
      <button class='tab-btn active' data-tab='explain'>Explanation</button>
      <button class='tab-btn' data-tab='animate'>Animated Overview</button>
      <button class='tab-btn' data-tab='game'>Game</button>
    </div>
    <div class='topic-panel-body'>
      <div id='tab_explain' class='tab-section'></div>
      <div id='tab_animate' class='tab-section hidden'></div>
      <div id='tab_game' class='tab-section hidden'></div>
    </div>`;
  flow.appendChild(panel);
  document.getElementById('tab_explain').innerHTML = generateExplanationHTML(topicName);
  updateTopicProgress(topicName);
  panel.querySelectorAll('.tab-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      panel.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      panel.querySelectorAll('.tab-section').forEach(sec=>sec.classList.add('hidden'));
      const tab=btn.getAttribute('data-tab');
      const target=document.getElementById('tab_'+tab); target.classList.remove('hidden');
      if(tab==='animate'){ markTopicFlag(topicName,'animationViewed'); try{ notifyEvent && notifyEvent('animationViewed'); }catch(e){} target.innerHTML=generateAnimationHTML(topicName); startAnimation(topicName);} else if(tab==='game'){
        // Open the game in a dedicated page
        const qs=(k,v)=> `${k}=${encodeURIComponent(v)}`;
        const url=`game.html?${qs('subject',selectedSubject)}&${qs('grade',selectedGrade)}&${qs('chapter',selectedChapter)}&${qs('topic',topicName)}`;
        try{ playClick(); }catch(e){}
        window.open(url,'_blank');
        target.innerHTML = `<div class='proj-game'><p><strong>Opening ${topicName} Game…</strong></p><div class='small'>If a new tab didn’t open, <a href='${url}' target='_blank' rel='noopener'>click here</a>.</div></div>`;
      } 
      updateTopicProgress(topicName);
    });
  });
  document.getElementById('closeTopicPanel').addEventListener('click',()=>panel.remove());
  const helpBtn=document.getElementById('topicHelpBtn'); if(helpBtn){ helpBtn.addEventListener('click',()=>{ try{ if(typeof showAssistant==='function'){ showAssistant(topicName); } }catch(e){} }); }
  // (Removed in-panel open-in-new-tab link per request)
}

function showKinematicsPanel() {
  const flow = document.getElementById('flowContainer');
  const existing = document.getElementById('topicActionsPanel'); if (existing) existing.remove();
  const panel=document.createElement('div'); panel.id='topicActionsPanel'; panel.className='topic-panel fade-in';
  panel.innerHTML=`<div class='topic-panel-header'>
    <span class='topic-panel-title'>Kinematics Resources</span>
    <span class='topic-progress' id='topicProgressBadge'></span>
    <button class='topic-panel-help' id='kinHelpBtn' title='Get help'>?</button>
    <button class='topic-panel-close' id='closeTopicPanel' aria-label='Close'>&times;</button>
  </div>
  <div class='topic-panel-tabs'>
    <button class='tab-btn active' data-tab='explain'>Overview</button>
    <button class='tab-btn' data-tab='linear'>Linear Motion</button>
    <button class='tab-btn' data-tab='accelerated'>Accelerated Motion</button>
    <button class='tab-btn' data-tab='projectile'>Projectile Motion</button>
    <button class='tab-btn' data-tab='game'>Game</button>
  </div>
  <div class='topic-panel-body'>
    <div id='tab_explain' class='tab-section'></div>
    <div id='tab_linear' class='tab-section hidden'></div>
    <div id='tab_accelerated' class='tab-section hidden'></div>
    <div id='tab_projectile' class='tab-section hidden'></div>
    <div id='tab_game' class='tab-section hidden'></div>
  </div>`;
  flow.appendChild(panel);
  document.getElementById('tab_explain').innerHTML = generateExplanationHTML('Kinematics');
  updateTopicProgress('Projectile Motion');
  panel.querySelectorAll('.tab-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      panel.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      panel.querySelectorAll('.tab-section').forEach(sec=>sec.classList.add('hidden'));
      const tab=btn.getAttribute('data-tab');
      const section=document.getElementById('tab_'+tab); if(section) section.classList.remove('hidden');
  if(tab==='linear'){ markTopicFlag('Linear Motion','animationViewed'); try{ notifyEvent && notifyEvent('animationViewed'); }catch(e){} section.innerHTML=generateAnimationHTML('Linear Motion'); startAnimation('Linear Motion'); }
  else if(tab==='accelerated'){ markTopicFlag('Accelerated Motion','animationViewed'); try{ notifyEvent && notifyEvent('animationViewed'); }catch(e){} section.innerHTML=generateAnimationHTML('Accelerated Motion'); startAnimation('Accelerated Motion'); }
  else if(tab==='projectile'){ markTopicFlag('Projectile Motion','animationViewed'); try{ notifyEvent && notifyEvent('animationViewed'); }catch(e){} section.innerHTML=generateAnimationHTML('Projectile Motion'); startAnimation('Projectile Motion'); }
      else if(tab==='game'){
        const topicName='Projectile Motion';
        const qs=(k,v)=> `${k}=${encodeURIComponent(v)}`;
        const url=`game.html?${qs('subject',selectedSubject)}&${qs('grade',selectedGrade)}&${qs('chapter','Physics Mechanics')}&${qs('topic',topicName)}`;
        try{ playClick(); }catch(e){}
        window.open(url,'_blank');
        section.innerHTML = `<div class='proj-game'><p><strong>Opening ${topicName} Game…</strong></p><div class='small'>If a new tab didn’t open, <a href='${url}' target='_blank' rel='noopener'>click here</a>.</div></div>`;
      }
      updateTopicProgress('Projectile Motion');
    });
  });
  document.getElementById('closeTopicPanel').addEventListener('click',()=>panel.remove());
  const kinHelp=document.getElementById('kinHelpBtn'); if(kinHelp){ kinHelp.onclick=()=>{ try{ if(typeof showAssistant==='function'){ showAssistant('Kinematics'); } }catch(e){} }; }
}

function showLawsPanel(){
  const flow=document.getElementById('flowContainer');
  const existing=document.getElementById('topicActionsPanel'); if(existing) existing.remove();
  const panel=document.createElement('div'); panel.id='topicActionsPanel'; panel.className='topic-panel fade-in';
  panel.innerHTML=`<div class='topic-panel-header'>
    <span class='topic-panel-title'>Laws of Motion Resources</span>
    <span class='topic-progress' id='lawsProgressBadge'></span>
    <button class='topic-panel-help' id='lawsHelpBtn' title='Get help'>?</button>
    <button class='topic-panel-close' id='closeTopicPanel' aria-label='Close'>&times;</button>
  </div>
  <div class='topic-panel-tabs'>
    <button class='tab-btn active' data-tab='overview'>Overview</button>
    <button class='tab-btn' data-tab='first'>First Law</button>
    <button class='tab-btn' data-tab='second'>Second Law</button>
    <button class='tab-btn' data-tab='third'>Third Law</button>
    <button class='tab-btn' data-tab='fbd'>Free Body Diagram</button>
    <button class='tab-btn' data-tab='inertia'>Inertia</button>
    <button class='tab-btn' data-tab='momentum'>Momentum</button>
    <button class='tab-btn' data-tab='game'>Game</button>
  </div>
  <div class='topic-panel-body'>
    <div id='laws_overview' class='tab-section'></div>
    <div id='laws_first' class='tab-section hidden'></div>
    <div id='laws_second' class='tab-section hidden'></div>
    <div id='laws_third' class='tab-section hidden'></div>
    <div id='laws_fbd' class='tab-section hidden'></div>
    <div id='laws_inertia' class='tab-section hidden'></div>
    <div id='laws_momentum' class='tab-section hidden'></div>
    <div id='laws_game' class='tab-section hidden'></div>
  </div>`;
  flow.appendChild(panel);
  document.getElementById('laws_overview').innerHTML = generateExplanationHTML('Laws of Motion');
  updateLawsProgress();
  panel.querySelectorAll('.tab-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      panel.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      panel.querySelectorAll('.tab-section').forEach(s=>s.classList.add('hidden'));
      const tab=btn.getAttribute('data-tab');
      const target=document.getElementById('laws_'+tab); if(target) target.classList.remove('hidden');
  if(tab==='first'){ markTopicFlag('First Law','animationViewed'); try{ notifyEvent && notifyEvent('animationViewed'); }catch(e){} target.innerHTML=generateAnimationHTML('First Law'); startAnimation('First Law'); }
  else if(tab==='second'){ markTopicFlag('Second Law','animationViewed'); try{ notifyEvent && notifyEvent('animationViewed'); }catch(e){} target.innerHTML=generateAnimationHTML('Second Law'); startAnimation('Second Law'); }
  else if(tab==='third'){ markTopicFlag('Third Law','animationViewed'); try{ notifyEvent && notifyEvent('animationViewed'); }catch(e){} target.innerHTML=generateAnimationHTML('Third Law'); startAnimation('Third Law'); }
      else if(tab==='fbd'){ markTopicFlag('Free Body Diagram','animationViewed'); target.innerHTML=generateAnimationHTML('Free Body Diagram'); startAnimation('Free Body Diagram'); }
      else if(tab==='inertia'){ markTopicFlag('Inertia','animationViewed'); target.innerHTML=generateAnimationHTML('Inertia'); startAnimation('Inertia'); }
      else if(tab==='momentum'){ markTopicFlag('Momentum','animationViewed'); target.innerHTML=generateAnimationHTML('Momentum'); startAnimation('Momentum'); }
      else if(tab==='game'){
        const topicName='Laws Game';
        const qs=(k,v)=> `${k}=${encodeURIComponent(v)}`;
        const url=`game.html?${qs('subject',selectedSubject)}&${qs('grade',selectedGrade)}&${qs('chapter','Physics Mechanics')}&${qs('topic',topicName)}`;
        try{ playClick(); }catch(e){}
        window.open(url,'_blank');
        target.innerHTML = `<div class='proj-game'><p><strong>Opening ${topicName}…</strong></p><div class='small'>If a new tab didn’t open, <a href='${url}' target='_blank' rel='noopener'>click here</a>.</div></div>`;
      }
      updateLawsProgress();
    });
  });
  document.getElementById('closeTopicPanel').addEventListener('click',()=>panel.remove());
  const lawsHelp=document.getElementById('lawsHelpBtn'); if(lawsHelp){ lawsHelp.onclick=()=>{ try{ if(typeof showAssistant==='function'){ showAssistant('Laws of Motion'); } }catch(e){} }; }
}

function topicStorageKey(topicName){ return `kinematics_${topicName.replace(/\s+/g,'_')}`; }
function getTopicFlags(topicName){ try { return JSON.parse(localStorage.getItem(topicStorageKey(topicName))||'{}'); } catch(e){ return {}; } }
function markTopicFlag(topicName,flag){ const data=getTopicFlags(topicName); if(!data[flag]) { data[flag]=Date.now(); localStorage.setItem(topicStorageKey(topicName), JSON.stringify(data)); } }
function updateTopicProgress(topicName){ const data=getTopicFlags(topicName); const total=2; let achieved=0; if(data.animationViewed) achieved++; if(data.gameWon) achieved++; const badge=document.getElementById('topicProgressBadge'); if(badge) badge.textContent=`Progress ${achieved}/${total}`; }
function updateLawsProgress(){ const first=getTopicFlags('First Law').animationViewed?1:0; const second=getTopicFlags('Second Law').animationViewed?1:0; const third=getTopicFlags('Third Law').animationViewed?1:0; const game=getTopicFlags('Second Law').gameWon?1:0; const total=4; const achieved=first+second+third+game; const badge=document.getElementById('lawsProgressBadge'); if(badge) badge.textContent=`Progress ${achieved}/${total}`; }

function generateExplanationHTML(topic){ const explanations={
  'Kinematics':'Kinematics studies how objects move (displacement, velocity, acceleration) without analysing the forces causing the motion. Core segments: Linear (constant speed), Accelerated (changing velocity), and Projectile (2D motion under gravity).',
  'Linear Motion':'Linear motion refers to movement in a straight line with constant velocity when no acceleration acts. Displacement changes uniformly over equal time intervals.',
  'Accelerated Motion':'Accelerated motion occurs when velocity changes with time. For constant acceleration a, displacement s = 0.5 * a * t^2 (starting from rest). Graphs of velocity-time are straight lines.',
  'Projectile Motion':'Projectile motion combines horizontal uniform velocity with vertical accelerated motion due to gravity, producing a parabolic trajectory.',
  'Laws of Motion':'Newton\'s three laws describe how forces affect motion: inertia (First), relation between force, mass, acceleration (Second), and action-reaction pairs (Third).',
  'First Law':'A body maintains its state of rest or uniform straight-line motion unless acted upon by a net external force (inertia).',
  'Second Law':'Net force causes acceleration proportional to the force and inversely proportional to mass (F = m a).',
  'Third Law':'For every action force on one body, there is an equal and opposite reaction force on another body.',
  'Free Body Diagram':'A free body diagram isolates an object and shows all external forces acting on it as arrows from the center or contact points (e.g., weight, normal, friction, applied).',
  'Inertia':'Inertia is the natural tendency of an object to resist changes in its state of motion; more mass means greater inertia.',
  'Momentum':'Momentum p = m v measures motion quantity; in an isolated system total momentum remains constant during interactions.'
}; const fallback=explanations[topic]||`${topic} – Review definitions, key ideas, simple examples and then explore the animation & mini‑game.`; return `<div class='explain-box'><p>${fallback}</p><p class='small dim'>Switch tabs to view an animation or try a mini game.</p></div>`; }

function generateAnimationHTML(topic){ const formula= topic==='Linear Motion'? 'v = constant,  x = v t' : topic==='Accelerated Motion'? 'x = 1/2 a t^2  (from rest)' : topic==='Projectile Motion'? 'x = v₀ cosθ t,  y = v₀ sinθ t - 1/2 g t²' : 'Concept Visual'; const extraControls = topic==='Projectile Motion'? `<label>Angle (°)<input type='range' id='angleInput' min='10' max='80' value='45'></label><label>Velocity<input type='range' id='velInput' min='10' max='60' value='40'></label>` : ''; return `<div class='anim-box'><div class='anim-header'><strong>${topic} Visual</strong><span class='anim-formula'>${formula}</span></div><canvas id='animCanvas' width='360' height='160' class='anim-canvas'></canvas><div class='anim-controls'><button id='animPlay'>Play</button><button id='animPause'>Pause</button><button id='animReset'>Reset</button><label>Speed<input type='range' id='speedInput' min='0.25' max='3' step='0.25' value='1'></label>${extraControls}</div><div class='anim-readouts small' id='animReadouts'></div></div>`; }

function startAnimation(topic){ const canvas=document.getElementById('animCanvas'); if(!canvas) return; const ctx=canvas.getContext('2d'); let startTime=null; let paused=false; let raf; let angleDeg=45; let v0=40; const g=9.8; let path=[]; const playBtn=document.getElementById('animPlay'); const pauseBtn=document.getElementById('animPause'); const resetBtn=document.getElementById('animReset'); const speedInput=document.getElementById('speedInput'); const angleInput=document.getElementById('angleInput'); const velInput=document.getElementById('velInput'); const readouts=document.getElementById('animReadouts'); function cancel(){ if(raf) cancelAnimationFrame(raf);} function reset(){ cancel(); startTime=null; path=[]; draw(0);} function play(){ if(!paused){ reset(); } paused=false; startLoop(); } function pause(){ paused=true; } playBtn&&playBtn.addEventListener('click',play); pauseBtn&&pauseBtn.addEventListener('click',pause); resetBtn&&resetBtn.addEventListener('click',reset); angleInput&&angleInput.addEventListener('input',()=>{ angleDeg=+angleInput.value; reset();}); velInput&&velInput.addEventListener('input',()=>{ v0=+velInput.value; reset();}); function kinematics(t){ if(topic==='Linear Motion'){ const v=10; return {x:v*t,v,a:0}; } if(topic==='Accelerated Motion'){ const a=4; return {x:0.5*a*t*t,v:a*t,a}; } if(topic==='Projectile Motion'){ const angle=angleDeg*Math.PI/180; const vx=v0*Math.cos(angle); const vy0=v0*Math.sin(angle); const x=vx*t; const y=vy0*t-0.5*g*t*t; const vy=vy0-g*t; return {x,y,vx,vy,speed:Math.sqrt(vx*vx+vy*vy)};} if(topic==='First Law'){ const impulseTime=1.5; let v=0; let x=0; let phase='Rest (Inertia)'; if(t>impulseTime){ v=9; x=v*(t-impulseTime); phase='Gliding (No net force)'; } return {x,v,a:0,phase}; } if(topic==='Second Law'){ const F=30; const m1=5; const m2=10; const a1=F/m1; const a2=F/m2; const driveDur=2; let tEff=Math.min(t,driveDur); const x1=0.5*a1*tEff*tEff; const x2=0.5*a2*tEff*tEff; const v1=a1*tEff; const v2=a2*tEff; return {F,m1,m2,a1,a2,x1,x2,v1,v2,phase: t<driveDur?'Force Applied':'Coasting'};} if(topic==='Third Law'){ const pushAt=1; const v=7; let sep=0; let phase='Preparing push'; if(t>pushAt){ sep=(t-pushAt)*v*2; phase='Moving apart (Action-Reaction)'; } return {v,separation:sep,phase}; } if(topic==='Free Body Diagram'){ const cycle=Math.floor(t)%4; const applied=cycle===2||cycle===3; const phase=applied?'Applied force active':'Equilibrium'; return {applied,phase}; } if(topic==='Inertia'){ const impulseTime=1.5; let v=0; let x=0; let phase='At Rest'; if(t>impulseTime){ v=4; x=v*(t-impulseTime); phase='Continues due to inertia'; } return {v,x,phase}; } if(topic==='Momentum'){ const v1=6,v2=-3; const collideAt=2; let x1=v1*Math.min(t,collideAt); let x2=240+v2*Math.min(t,collideAt); let post=false; if(t>collideAt){ const dt=t-collideAt; x1=v2*dt+v1*collideAt; x2=240+v1*dt+v2*collideAt; post=true;} const phase=post?'After collision (momentum conserved)':'Before collision'; return {x1,x2,v1,v2,phase}; } return {}; }
  function drawArrow(x1,y1,x2,y2,color,label){ ctx.strokeStyle=color; ctx.fillStyle=color; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke(); const ang=Math.atan2(y2-y1,x2-x1); ctx.beginPath(); ctx.moveTo(x2,y2); ctx.lineTo(x2-8*Math.cos(ang-0.4), y2-8*Math.sin(ang-0.4)); ctx.lineTo(x2-8*Math.cos(ang+0.4), y2-8*Math.sin(ang+0.4)); ctx.closePath(); ctx.fill(); if(label){ ctx.font='10px monospace'; ctx.fillText(label,(x1+x2)/2+4,(y1+y2)/2-4);} }
  function draw(elapsed){ ctx.clearRect(0,0,canvas.width,canvas.height); ctx.fillStyle='#0d1827'; ctx.fillRect(0,0,canvas.width,canvas.height); ctx.strokeStyle='#1e3a55'; ctx.lineWidth=1; ctx.beginPath(); for(let i=0;i<=canvas.width;i+=40){ ctx.moveTo(i,0); ctx.lineTo(i,canvas.height);} for(let j=0;j<=canvas.height;j+=40){ ctx.moveTo(0,j); ctx.lineTo(canvas.width,j);} ctx.stroke(); const speedFactor=parseFloat(speedInput?speedInput.value:'1')||1; const t=elapsed*speedFactor; if(topic==='Projectile Motion'){ const data=kinematics(t); if(data.y<0){ path.push({x:data.x,y:0}); } else { path.push({x:data.x,y:Math.max(data.y,0)});} const scale=4; ctx.strokeStyle='#2563eb'; ctx.beginPath(); path.forEach((p,i)=>{ const px=p.x*scale; const py=140-p.y*scale; if(i===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);}); ctx.stroke(); const px=data.x*scale; const py=140-Math.max(data.y,0)*scale; ctx.fillStyle='#fbbf24'; ctx.beginPath(); ctx.arc(px,py,6,0,Math.PI*2); ctx.fill(); readouts&&(readouts.innerHTML=`t=${t.toFixed(2)}s  vx=${data.vx.toFixed(1)}  vy=${data.vy.toFixed(1)}  speed=${data.speed.toFixed(1)}`); if(data.y<0 && px>canvas.width){ paused=true; } } else { const data=kinematics(t); if(topic==='First Law'){ const x=data.x*10+20; ctx.fillStyle='#10b981'; ctx.fillRect(x,90,28,28); if(data.v>0) drawArrow(x-30,104,x-4,104,'#fde047','v'); readouts&&(readouts.innerHTML=`Phase: ${data.phase} | t=${t.toFixed(2)}s  x=${data.x.toFixed(2)}  v=${data.v.toFixed(2)}`); if(x>canvas.width-30) paused=true; } else if(topic==='Second Law'){ const x1=data.x1*6+30; const x2=data.x2*6+30; ctx.fillStyle='#0ea5e9'; ctx.fillRect(x1,70,26,26); ctx.fillStyle='#6366f1'; ctx.fillRect(x2,110,26,26); if(t<2){ drawArrow(x1-25,83,x1,83,'#ef4444','F'); drawArrow(x2-25,123,x2,123,'#ef4444','F'); drawArrow(x1+13,60,x1+13+data.a1*6,60,'#3b82f6','a'); drawArrow(x2+13,140,x2+13+data.a2*6,140,'#3b82f6','a'); } else { drawArrow(x1+13,60,x1+13+data.v1*2,60,'#fde047','v'); drawArrow(x2+13,140,x2+13+data.v2*2,140,'#fde047','v'); } readouts&&(readouts.innerHTML=`Phase: ${data.phase} | F=${data.F}N  m1=${data.m1} a1=${data.a1.toFixed(2)}  m2=${data.m2} a2=${data.a2.toFixed(2)}  t=${t.toFixed(2)}s`); if(x1>canvas.width-30) paused=true; } else if(topic==='Third Law'){ const leftX=160-data.separation/2*4; const rightX=160+data.separation/2*4; ctx.fillStyle='#0ea5e9'; ctx.fillRect(leftX,90,26,26); ctx.fillStyle='#6366f1'; ctx.fillRect(rightX,90,26,26); if(t<1){ drawArrow(leftX+26,80,leftX+26+30,80,'#ef4444','F'); drawArrow(rightX,130,rightX-30,130,'#ef4444','F'); } else { drawArrow(leftX+13,70,leftX+13-data.v*4,70,'#fde047','v'); drawArrow(rightX+13,110,rightX+13+data.v*4,110,'#fde047','v'); } readouts&&(readouts.innerHTML=`Phase: ${data.phase} | separation=${data.separation.toFixed(2)}  t=${t.toFixed(2)}s`); if(leftX<-40 || rightX>canvas.width+40) paused=true; } else if(topic==='Free Body Diagram'){ ctx.fillStyle='#10b981'; ctx.fillRect(160-20,85,40,40); drawArrow(160,85,160,55,'#ef4444','W'); drawArrow(160,125,160,155,'#3b82f6','N'); const cycleData=kinematics(t); if(cycleData.applied) drawArrow(140,105,100,105,'#fbbf24','F'); readouts&&(readouts.innerHTML=`Phase: ${cycleData.phase}`); } else if(topic==='Inertia'){ const x=data.x*8+40; ctx.fillStyle='#475569'; ctx.fillRect(x,90,38,38); if(data.v>0) drawArrow(x-30,110,x-4,110,'#fde047','v'); readouts&&(readouts.innerHTML=`Phase: ${data.phase} | x=${data.x.toFixed(2)} v=${data.v.toFixed(2)}`); if(x>canvas.width-40) paused=true; } else if(topic==='Momentum'){ const cart1x=data.x1*6+40; const cart2x=data.x2*6; ctx.fillStyle='#0ea5e9'; ctx.fillRect(cart1x,70,34,34); ctx.fillStyle='#6366f1'; ctx.fillRect(cart2x,110,34,34); readouts&&(readouts.innerHTML=`Phase: ${data.phase}`); if(cart1x>canvas.width+60 || cart2x<-60) paused=true; } else { let x=data.x*(topic==='Accelerated Motion'?6:10); if(x>canvas.width-30) paused=true; ctx.fillStyle='#10b981'; ctx.fillRect(x,90,28,28); drawArrow(x+14,90,x+14+data.v*4,70,'#fde047','v'); readouts&&(readouts.innerHTML=`t=${t.toFixed(2)}s  x=${(data.x||0).toFixed(2)}  v=${(data.v||0).toFixed(2)}  a=${(data.a||0).toFixed(2)}`); } }
  }
  function loop(ts){ if(paused) return; if(!startTime) startTime=ts; const elapsed=(ts-startTime)/1000; draw(elapsed); raf=requestAnimationFrame(loop);} function startLoop(){ paused=false; startTime=null; path=[]; raf=requestAnimationFrame(loop);} startLoop(); }

// Provide game HTML for the standalone game page and topic panels
function generateGameHTML(topic){

  // Dedicated physics mini-game UI
  if(topic==='Laws Game'){
    return `<div class='proj-game'>
      <p><strong>Newton's Second Law Mini-Game</strong></p>
      <div class='small'>Adjust force and mass to match the target acceleration.</div>
      <div class='controls small' style='display:flex;gap:8px;flex-wrap:wrap'>
        <label>Force (N) <input id='forceInput' type='number' style='width:100px' /></label>
        <label>Mass (kg) <input id='massInput' type='number' style='width:100px' /></label>
        <button id='calcAccelBtn'>Check a = F/m</button>
      </div>
      <p id='lawsMsg' class='small'></p>
    </div>`;
  }
  if(topic==='Integers' || topic==='Fractions' || topic==='Numbers'){
    return `<div class='proj-game'>
      <p><strong>Integers & Fractions Game</strong></p>
      <div class='small'>Solve integer and fraction challenges. Earn points for each correct answer!</div>
      <div id='numMode' class='controls small' style='display:flex;gap:6px;margin:6px 0;'>
        <button data-mode='practice' class='active' title='Mixed practice'>Practice</button>
        ${topic!=='Fractions'?`<button data-mode='numberline' title='Number Line Hop'>Number Line</button>`:''}
        ${topic!=='Fractions'?`<button data-mode='thermo' title='Thermometer Hot/Cold'>Thermometer</button>`:''}
        ${topic!=='Fractions'?`<button data-mode='war' title='Integer War (Add/Sub)'>Integer War</button>`:''}
      </div>
      <div id='numGameQ' class='assistant-section' style='margin-bottom:10px'></div>
      <div class='controls small' id='numGameControls'></div>
      <p id='numGameMsg' class='small'></p>
      <div class='small dim'>Tip: Try 5 in a row for a bonus!</div>
    </div>`;
  }
  // Physics: Projectile Motion dedicated mini-game UI
  if(topic==='Projectile Motion'){
    return `<div class='proj-game'>
      <p><strong>Projectile Motion Mini-Game</strong></p>
      <div class='small'>Adjust angle and speed, then press Fire to hit the target.</div>
      <div class='controls small' style='display:flex;gap:8px;flex-wrap:wrap;align-items:center'>
        <label>Angle° <input id='projAngle' type='number' value='45' style='width:70px'/></label>
        <label>Speed <input id='projSpeed' type='number' value='40' style='width:80px'/></label>
        <button id='speedDec' title='Slower'>-</button>
        <button id='speedInc' title='Faster'>+</button>
        <button id='fireBtn'>Fire</button>
      </div>
      <canvas id='projCanvas' width='360' height='160' style='background:#0a0f1a;border:1px solid #234;border-radius:8px;margin-top:8px'></canvas>
      <p id='projMsg' class='small'></p>
    </div>`;
  }
  // Physics: Free Body Diagram quick check
  if(topic==='Free Body Diagram'){
    return `<div class='proj-game'>
      <p><strong>Free Body Diagram Check</strong></p>
      <div class='small'>Object at rest on a table. Select the minimal set of forces acting on it.</div>
      <div class='controls small' style='display:flex;gap:12px;flex-wrap:wrap'>
        <label><input type='checkbox' data-force='weight'/> Weight (W)</label>
        <label><input type='checkbox' data-force='normal'/> Normal (N)</label>
        <label><input type='checkbox' data-force='friction'/> Friction (f)</label>
        <label><input type='checkbox' data-force='applied'/> Applied (F)</label>
        <button id='fbdCheck'>Check</button>
      </div>
      <p id='fbdMsg' class='small'></p>
    </div>`;
  }
  // Physics: Inertia concept quiz
  if(topic==='Inertia'){
    return `<div class='proj-game'>
      <p><strong>Inertia</strong></p>
      <div class='small'>Which has greater inertia?</div>
      <div class='controls small' style='display:flex;gap:8px'>
        <button data-inertia='heavy'>Heavy crate</button>
        <button data-inertia='light'>Light box</button>
      </div>
      <p id='inertiaMsg' class='small'></p>
    </div>`;
  }
  // Physics: Momentum matching
  if(topic==='Momentum'){
    return `<div class='proj-game'>
      <p><strong>Momentum Match</strong></p>
      <div class='small'>Set velocity to achieve the target momentum for m = 4 kg.</div>
      <div class='controls small'>
        v = <input id='momVel' type='number' step='0.1' style='width:90px'/> m/s
        <button id='momCheck'>Check</button>
      </div>
      <p id='momMsg' class='small'></p>
    </div>`;
  }
  // Topic-specific simple games for other chapters
  const topicGames = [
    // Math
    'Expressions','Linear Patterns','Triangles','Circles','Linear Equations','Simultaneous Equations','Ratios','Identities','Limits','Derivatives','Integrals','Applications',
    // Technology
    'Hardware','Software','Logic','Loops','HTML','CSS','JavaScript','Functions','Arrays','Objects','Architecture','APIs','AI Intro','Databases',
    // Engineering
    'Levers','Pulleys','Empathize','Prototype','Balance','Beams','Trusses','Circuits','Components','Feedback','Control','Energy','Materials',
    // Science (core intro topics across grades)
    'Safety','Lab Tools','Matter','Energy','Motion','Force','Work','Power','Waves','Electricity','Relativity','Quantum Intro'
  ];
  if(topicGames.includes(topic)){
    return `<div class='proj-game'>
      <p><strong>${topic} Mini-Game</strong></p>
      <div id='cgQ' class='assistant-section' style='margin-bottom:10px'></div>
      <div class='controls small' id='cgControls'></div>
      <p id='cgMsg' class='small'></p>
    </div>`;
  }
  return `<div class='proj-game'><p><strong>${topic} Quick Quiz</strong></p><div class='small'>Answer true to claim a small bonus.</div><div class='controls small'><span>${topic} is important?</span><button id='genTrue'>True</button><button id='genFalse'>False</button></div><p id='genMsg' class='small'></p></div>`;
}
function initGame(topic){
  // shared helpers for all topic games
  function randInt(a,b){ return a+Math.floor(Math.random()*(b-a+1)); }
  function gcd(a,b){ return b?gcd(b,a%b):a; }
  function simplify(n,d){ const g=gcd(Math.abs(n),Math.abs(d)); return [n/g,d/g]; }

  if(topic==='Integers' || topic==='Fractions' || topic==='Numbers'){
    // Integer and fraction game logic
    const qDiv=document.getElementById('numGameQ');
    const cDiv=document.getElementById('numGameControls');
    const msg=document.getElementById('numGameMsg');
    const modeBar=document.getElementById('numMode');
    let streak=0, total=0;
    // helpers are hoisted at initGame scope
    function renderNumberLineUI(problem){
      // Draw a number line from -10 to +10 with a current position and target
      qDiv.innerHTML = `<div style='margin-bottom:6px'><strong>Number Line Hop</strong> — ${problem.prompt}</div>
        <canvas id='nlCanvas' width='360' height='100' style='background:#0a0f1a;border:1px solid #234;border-radius:8px'></canvas>`;
      cDiv.innerHTML = `<div style='display:flex;gap:6px;align-items:center'>
        <input id='nlAns' type='number' style='width:80px' placeholder='Answer' />
        <button id='nlCheck'>Check</button>
        <button id='nlHint' title='Show move'>Hint</button>
      </div>`;
      const canvas=document.getElementById('nlCanvas');
      const ctx=canvas.getContext('2d');
      const W=canvas.width, H=canvas.height; const margin=24; const zeroX=W/2; const step=(W-2*margin)/20; // -10..10
      function draw(targetX){
        ctx.clearRect(0,0,W,H);
        // baseline
        ctx.strokeStyle='#2b3f53'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(margin,H/2); ctx.lineTo(W-margin,H/2); ctx.stroke();
        // ticks and labels
        ctx.fillStyle='#9fb3c8'; ctx.font='10px monospace'; ctx.textAlign='center';
        for(let n=-10; n<=10; n++){
          const x=zeroX + n*step; ctx.strokeStyle= n%5===0? '#4a6a8a':'#36516e'; ctx.lineWidth= n%5===0? 2:1;
          ctx.beginPath(); ctx.moveTo(x,H/2-6); ctx.lineTo(x,H/2+6); ctx.stroke();
          if(n%5===0) ctx.fillText(String(n), x, H/2+18);
        }
        // current and target
        const curX=zeroX + problem.start*step; ctx.fillStyle='#22c55e'; ctx.beginPath(); ctx.arc(curX,H/2,6,0,Math.PI*2); ctx.fill();
        if(typeof targetX==='number'){
          ctx.fillStyle='#fbbf24'; ctx.beginPath(); ctx.arc(targetX,H/2,6,0,Math.PI*2); ctx.fill();
        }
      }
      draw();
      // Click to pick answer position (optional)
      canvas.addEventListener('click',(e)=>{
        const rect=canvas.getBoundingClientRect();
        const x=e.clientX-rect.left; const rel=(x - (W/2))/step; const nearest=Math.round(rel);
        const value=Math.max(-10, Math.min(10, nearest));
        document.getElementById('nlAns').value=String(value);
        draw((W/2)+value*step);
      });
      document.getElementById('nlHint').onclick=()=>{
        const target=problem.start + problem.delta;
        draw((W/2)+target*step);
        msg.textContent=`Hint: Start ${problem.start>=0?'+':''}${problem.start}, ${problem.delta>=0?'+':''}${problem.delta} → target ${target}`;
      };
      document.getElementById('nlCheck').onclick=()=>{
        const val=parseInt(document.getElementById('nlAns').value,10);
        const ans=problem.start + problem.delta;
        if(val===ans){
          streak++; total++;
          msg.textContent=`✅ Correct!${streak%5===0?' 🎉 5 in a row! +10 pts':''}`;
          if(streak%5===0){ addUnclaimed(10);} else { addUnclaimed(2);} 
          const onceKey = `numGameBonus_${topic}`;
          if(!localStorage.getItem(onceKey)){
            awardOnce(onceKey, 10); markTopicFlag(topic,'gameWon'); try{ notifyEvent && notifyEvent('gameWon'); }catch(e){} updateTopicProgress(topic);
          }
          setTimeout(newQ, 900);
        } else {
          streak=0; total++; msg.textContent=`❌ Try again! Target was ${ans}.`;
          setTimeout(newQ, 1200);
        }
      };
    }

    let currentMode='practice';
    if(modeBar){
      modeBar.addEventListener('click',(e)=>{
        const btn=e.target.closest('button[data-mode]'); if(!btn) return;
        modeBar.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        currentMode=btn.getAttribute('data-mode');
        newQ();
      });
    }

    function newQ(){
      msg.textContent='';
      cDiv.innerHTML='';
      // Number Line mode only for integers/numbers topics
      if(currentMode==='numberline' && topic!=='Fractions'){
        const start=randInt(-8,8); const delta=randInt(-10,10-start); // keep in range
        const sign = delta>=0? '+':'';
        const prompt = `Start at ${start>=0?'+':''}${start} and ${sign}${delta}`;
        return renderNumberLineUI({start, delta, prompt});
      }
      // Thermometer mode (vertical)
      if(currentMode==='thermo' && topic!=='Fractions'){
        const start=randInt(-8,8); const delta=randInt(-8,8);
        const target=start+delta;
        qDiv.innerHTML = `<div style='margin-bottom:6px'><strong>Thermometer</strong> — Start at ${start}°C, change ${delta>=0?'+':''}${delta}°C</div>
          <canvas id='thCanvas' width='160' height='240' style='background:#0a0f1a;border:1px solid #234;border-radius:8px'></canvas>`;
        cDiv.innerHTML = `<div style='display:flex;gap:6px;align-items:center'>
          <input id='thAns' type='number' style='width:80px' placeholder='°C' />
          <button id='thCheck'>Check</button>
          <button id='thHint' title='Show target'>Hint</button>
        </div>`;
        const canvas=document.getElementById('thCanvas'); const ctx=canvas.getContext('2d');
        const W=canvas.width, H=canvas.height; const top=20, bottom=H-20; const zeroY= top + (bottom-top)/2; const step=(bottom-top)/20; // -10..10
        function draw(showTarget){
          ctx.clearRect(0,0,W,H);
          // tube
          ctx.strokeStyle='#2b3f53'; ctx.lineWidth=10; ctx.lineCap='round';
          ctx.beginPath(); ctx.moveTo(W/2, top); ctx.lineTo(W/2, bottom); ctx.stroke();
          // ticks and labels
          ctx.fillStyle='#9fb3c8'; ctx.font='10px monospace'; ctx.textAlign='left';
          for(let n=-10;n<=10;n++){
            const y=zeroY - n*step; ctx.strokeStyle= n%5===0? '#4a6a8a':'#36516e'; ctx.lineWidth= n%5===0? 2:1;
            ctx.beginPath(); ctx.moveTo(W/2-12,y); ctx.lineTo(W/2+12,y); ctx.stroke();
            if(n%5===0) ctx.fillText(String(n)+'°', W/2+14, y+3);
          }
          // bulb fill between start and target when hinted
          const yStart= zeroY - start*step; ctx.fillStyle='#22c55e'; ctx.beginPath(); ctx.arc(W/2, yStart, 6, 0, Math.PI*2); ctx.fill();
          if(showTarget){ const yT= zeroY - target*step; ctx.fillStyle='#fbbf24'; ctx.beginPath(); ctx.arc(W/2, yT, 6, 0, Math.PI*2); ctx.fill(); }
        }
        draw(false);
        // Click to pick °C
        canvas.addEventListener('click',(e)=>{
          const rect=canvas.getBoundingClientRect(); const y=e.clientY-rect.top; const rel=(zeroY - y)/step; const nearest=Math.round(rel); const value=Math.max(-10, Math.min(10, nearest));
          document.getElementById('thAns').value=String(value);
        });
        document.getElementById('thHint').onclick=()=>{ draw(true); msg.textContent=`Hint: ${start} ${delta>=0?'+':''}${delta} = ${target}`; };
        document.getElementById('thCheck').onclick=()=>{
          const v=parseInt(document.getElementById('thAns').value,10);
          if(v===target){
            streak++; total++; msg.textContent=`✅ Correct!${streak%5===0?' 🎉 5 in a row! +10 pts':''}`;
            if(streak%5===0){ addUnclaimed(10);} else { addUnclaimed(2);} 
            const onceKey = `numGameBonus_${topic}`; if(!localStorage.getItem(onceKey)){ awardOnce(onceKey, 10); markTopicFlag(topic,'gameWon'); try{ notifyEvent && notifyEvent('gameWon'); }catch(e){} updateTopicProgress(topic);} 
            setTimeout(newQ, 900);
          } else { streak=0; total++; msg.textContent=`❌ Try again! Answer: ${target}°C`; setTimeout(newQ, 1200); }
        };
        return;
      }
      // Integer War mode
      if(currentMode==='war' && topic!=='Fractions'){
        // Persistent round state within this invocation of initGame
        let playerScore = 0, cpuScore = 0, round = 1; let chosenRule = 'add';
        // Build shell UI with scoreboard and operation toggle
        qDiv.innerHTML = `
          <div style='display:flex;justify-content:space-between;align-items:center;gap:8px'>
            <strong>Integer War</strong>
            <div class='small' id='warScore'>Round ${round} • You 0 : 0 CPU</div>
          </div>
          <div class='small'>Pick the operation, deal cards, then reveal. Highest value wins the round.</div>
          <div style='display:flex;gap:16px;margin-top:8px;align-items:flex-start'>
            <div style='flex:1'>
              <div class='small'><em>You</em></div>
              <div id='warYou' style='display:flex;gap:8px;align-items:center'></div>
            </div>
            <div style='flex:1'>
              <div class='small'><em>CPU</em></div>
              <div id='warCpu' style='display:flex;gap:8px;align-items:center'></div>
            </div>
          </div>`;
        cDiv.innerHTML = `
          <div style='display:flex;flex-wrap:wrap;gap:8px;align-items:center'>
            <span class='small'>Rule:</span>
            <div id='warOps' class='controls small' style='display:flex;gap:6px'>
              <button data-op='add' class='active' title='Use addition'>Add (+)</button>
              <button data-op='sub' title='Use subtraction'>Subtract (−)</button>
            </div>
            <span class='small'>Input:</span>
            <div id='warInputMode' class='controls small' style='display:flex;gap:6px'>
              <button data-imode='auto' class='active' title='Random draw'>Auto</button>
              <button data-imode='manual' title='Enter your digits'>Manual</button>
            </div>
            <div id='warManualBox' class='hidden' style='display:flex;gap:6px;align-items:center'>
              <span class='small'>You:</span>
              +<input id='youPos' type='number' min='1' max='10' style='width:50px' value='5' />
              −<input id='youNeg' type='number' min='1' max='10' style='width:50px' value='3' />
              <span class='small dim'>(CPU stays random)</span>
            </div>
            <button id='warDeal'>Deal Cards</button>
            <button id='warReveal' class='hidden'>Reveal</button>
            <button id='warHint' class='ghost'>Hint</button>
            <button id='warNext' class='hidden'>Next Round</button>
          </div>`;
        // Helpers
        function cardEl(text, color){
          const el=document.createElement('div');
          el.className='war-card';
          el.setAttribute('style',`min-width:42px;padding:8px 10px;border-radius:8px;background:#0b1320;border:1px solid #243a55;color:${color};text-align:center;transition:transform .2s`);
          el.textContent = text;
          return el;
        }
        function faceDown(){
          const el=document.createElement('div');
          el.setAttribute('style',`min-width:42px;padding:8px 10px;border-radius:8px;background:#111827;border:1px dashed #334155;color:#334155;text-align:center`);
          el.textContent='?'; return el;
        }
  function drawCard(){ return { pos: randInt(1,10), neg: -randInt(1,10) }; }
        function scoreText(){ return `Round ${round} • You ${playerScore} : ${cpuScore} CPU`; }
        function setRule(op){ chosenRule=op; const ops=document.querySelectorAll('#warOps button'); ops.forEach(b=>b.classList.remove('active')); const btn=document.querySelector(`#warOps button[data-op="${op}"]`); btn && btn.classList.add('active'); }
  // input mode
  let inputMode='auto';
  function setInputMode(mode){ inputMode=mode; const bs=document.querySelectorAll('#warInputMode button'); bs.forEach(b=>b.classList.remove('active')); const btn=document.querySelector(`#warInputMode button[data-imode="${mode}"]`); btn && btn.classList.add('active'); const box=document.getElementById('warManualBox'); if(box){ if(mode==='manual'){ box.classList.remove('hidden'); } else { box.classList.add('hidden'); } } }
        // State for the current round
        let p, c, revealed=false;
        const youRow=document.getElementById('warYou');
        const cpuRow=document.getElementById('warCpu');
        const scoreEl=document.getElementById('warScore');
        function deal(){
          revealed=false; youRow.innerHTML=''; cpuRow.innerHTML='';
          if(inputMode==='manual'){
            const yp=Math.max(1,Math.min(10, parseInt(document.getElementById('youPos').value||'5',10)));
            const yn=Math.max(1,Math.min(10, parseInt(document.getElementById('youNeg').value||'3',10)));
            p={ pos: yp, neg: -yn };
          } else {
            p=drawCard();
          }
          c=drawCard();
          // Face-down cards first for a tiny suspense
          youRow.appendChild(faceDown()); youRow.appendChild(faceDown());
          cpuRow.appendChild(faceDown()); cpuRow.appendChild(faceDown());
          document.getElementById('warReveal').classList.remove('hidden');
          document.getElementById('warNext').classList.add('hidden');
          msg.textContent='';
        }
        function valueFor(card, op){
          return op==='add' ? (card.pos + card.neg) : (card.pos - Math.abs(card.neg));
        }
        function renderRevealed(){
          youRow.innerHTML=''; cpuRow.innerHTML='';
          youRow.appendChild(cardEl('+'+p.pos,'#ef4444'));
          youRow.appendChild(cardEl(String(p.neg),'#93c5fd'));
          cpuRow.appendChild(cardEl('+'+c.pos,'#ef4444'));
          cpuRow.appendChild(cardEl(String(c.neg),'#93c5fd'));
        }
        function suddenDeath(op){
          // Keep drawing until there is a winner
          let sd=1;
          while(true){
            const p2=drawCard(); const c2=drawCard();
            const vP=valueFor(p2,op); const vC=valueFor(c2,op);
            if(vP!==vC){
              return vP>vC ? {who:'you', vP, vC, details:`Sudden death #${sd}: You ${vP} vs CPU ${vC}`} : {who:'cpu', vP, vC, details:`Sudden death #${sd}: You ${vP} vs CPU ${vC}`};
            }
            sd++;
          }
        }
        function reveal(){
          if(revealed) return; revealed=true; renderRevealed();
          const op=chosenRule; const pVal=valueFor(p,op); const cVal=valueFor(c,op);
          let resultTxt=`You: ${pVal}, CPU: ${cVal}. `;
          if(pVal===cVal){
            const sd = suddenDeath(op);
            if(sd.who==='you'){
              playerScore++; streak++; total++; addUnclaimed(3);
              resultTxt += `➖ Draw. ${sd.details}. ✅ You win the round!`;
            } else {
              cpuScore++; streak=0; total++;
              resultTxt += `➖ Draw. ${sd.details}. ❌ CPU wins the round.`;
            }
          } else if(pVal>cVal){
            playerScore++; streak++; total++; addUnclaimed(3);
            resultTxt += '✅ You win the round!';
          } else {
            cpuScore++; streak=0; total++;
            resultTxt += '❌ CPU wins the round.';
          }
          // One-time topic completion + quest/badge hook
          const onceKey = `numGameBonus_${topic}`;
          if(!localStorage.getItem(onceKey)){
            awardOnce(onceKey, 10); markTopicFlag(topic,'gameWon'); try{ notifyEvent && notifyEvent('gameWon'); }catch(e){} updateTopicProgress(topic);
          }
          // Small streak celebration
          if(streak>0 && streak%5===0){ msg.textContent = `${resultTxt} 🎉 5 in a row! +10 pts`; addUnclaimed(10); }
          else { msg.textContent = resultTxt; }
          scoreEl.textContent=scoreText();
          document.getElementById('warReveal').classList.add('hidden');
          document.getElementById('warNext').classList.remove('hidden');
        }
        // Wire controls
        document.getElementById('warOps').addEventListener('click',(e)=>{
          const b=e.target.closest('button[data-op]'); if(!b) return; setRule(b.getAttribute('data-op'));
        });
        document.getElementById('warDeal').onclick=deal;
        document.getElementById('warReveal').onclick=reveal;
        document.getElementById('warNext').onclick=()=>{ round++; scoreEl.textContent=scoreText(); deal(); };
        document.getElementById('warHint').onclick=()=>{
          const sym = chosenRule==='add'? '+ (add the negative)' : '− (subtract the absolute of negative)';
          msg.textContent = `Hint: Compute positive ${sym} negative. Example: +7 and −3 → ${chosenRule==='add'? '7 + (−3) = 4':'7 − 3 = 4'}`;
        };
        // Toggle input mode
        document.getElementById('warInputMode').addEventListener('click',(e)=>{
          const b=e.target.closest('button[data-imode]'); if(!b) return; setInputMode(b.getAttribute('data-imode'));
        });
        // Start first round
        setInputMode('auto');
        deal();
        return;
      }
      // Practice: mix integers and fractions depending on topic
      let qType = (topic==='Fractions') ? 'frac' : (Math.random()<0.5 ? 'int' : 'frac');
      if(qType==='int'){
        // Integer addition/subtraction
        const a=randInt(-10,10), b=randInt(-10,10), op=Math.random()<0.5?'+':'-';
        const ans = op==='+'? a+b : a-b;
        qDiv.innerHTML = `<div><strong>${a} ${op} ${b} = ?</strong></div>`;
        cDiv.innerHTML = `<input id='numAns' type='number' style='width:80px' /> <button id='numCheck'>Check</button>`;
        document.getElementById('numCheck').onclick=()=>{
          const val = parseInt(document.getElementById('numAns').value,10);
          if(val===ans){
            streak++; total++;
            msg.textContent = `✅ Correct!${streak%5===0?' 🎉 5 in a row! +10 pts':''}`;
            if(streak%5===0){ addUnclaimed(10); }
            else { addUnclaimed(2); }
            // One-time topic completion + quest/badge hook
            const onceKey = `numGameBonus_${topic}`;
            if(!localStorage.getItem(onceKey)){
              awardOnce(onceKey, 10);
              markTopicFlag(topic,'gameWon');
              try{ notifyEvent && notifyEvent('gameWon'); }catch(e){}
              updateTopicProgress(topic);
            }
            setTimeout(newQ, 900);
          }else{
            streak=0; total++;
            msg.textContent = `❌ Try again! The answer was ${ans}.`;
            setTimeout(newQ, 1200);
          }
        };
      }else{
        // Fraction matching
        let n=randInt(1,9), d=randInt(2,10), mult=randInt(2,4);
        let [sn,sd]=simplify(n,d);
        let shownN=sn*mult, shownD=sd*mult;
        qDiv.innerHTML = `<div><strong>Simplify: ${shownN}/${shownD}</strong></div>`;
        cDiv.innerHTML = `<input id='fracN' type='number' style='width:50px' placeholder='Num' /> / <input id='fracD' type='number' style='width:50px' placeholder='Den' /> <button id='fracCheck'>Check</button>`;
        document.getElementById('fracCheck').onclick=()=>{
          const userN=parseInt(document.getElementById('fracN').value,10), userD=parseInt(document.getElementById('fracD').value,10);
          if(userN===sn && userD===sd){
            streak++; total++;
            msg.textContent = `✅ Correct!${streak%5===0?' 🎉 5 in a row! +10 pts':''}`;
            if(streak%5===0){ addUnclaimed(10); }
            else { addUnclaimed(2); }
            // One-time topic completion + quest/badge hook
            const onceKey = `numGameBonus_${topic}`;
            if(!localStorage.getItem(onceKey)){
              awardOnce(onceKey, 10);
              markTopicFlag(topic,'gameWon');
              try{ notifyEvent && notifyEvent('gameWon'); }catch(e){}
              updateTopicProgress(topic);
            }
            setTimeout(newQ, 900);
          }else{
            streak=0; total++;
            msg.textContent = `❌ Try again! The answer was ${sn}/${sd}.`;
            setTimeout(newQ, 1200);
          }
        };
      }
    }
    newQ();
    return;
  }
  // Topic-specific quick mini-games
  const cgQ=document.getElementById('cgQ');
  const cgC=document.getElementById('cgControls');
  const cgM=document.getElementById('cgMsg');
  if(cgQ && cgC){
    function awardOnceTopic(){ const key=`cgOnce_${topic}`; if(!localStorage.getItem(key)){ localStorage.setItem(key,'1'); addUnclaimed(10); markTopicFlag(topic,'gameWon'); try{ notifyEvent && notifyEvent('gameWon'); }catch(e){} } }
    // Math: Expressions
    if(topic==='Expressions'){
      if(Math.random()<0.5){
        // Evaluate ax + b at x
        const a=randInt(1,9), b=randInt(0,9), x=randInt(1,9);
        const expr=`${a}x + ${b}`; const ans=a*x+b;
        cgQ.innerHTML=`<div><strong>Evaluate</strong></div><div class='small'>${expr} for x=${x}</div>`;
        cgC.innerHTML=`<input id='cgAns' type='number' style='width:100px' placeholder='value'/> <button id='cgCheck'>Check</button> <button id='cgHint'>Hint</button>`;
        document.getElementById('cgCheck').onclick=()=>{ const val=document.getElementById('cgAns').value; if(val===''){ cgM.textContent='Enter a number.'; return;} const v=parseFloat(val); if(v===ans){ cgM.textContent='Correct! +5'; addUnclaimed(5); awardOnceTopic(); } else { cgM.textContent=`Answer: ${ans}`; } };
        document.getElementById('cgHint').onclick=()=>{ cgM.textContent=`Plug in x=${x}: ${a}·${x} + ${b} = ${a*x} + ${b} = ${ans}`; };
      } else {
        // Simplify like terms: a1 x + a2 x + b
        const a1=randInt(1,5), a2=randInt(1,5), b=randInt(-6,9);
        const coef=a1+a2; const cons=b;
        cgQ.innerHTML=`<div><strong>Simplify Like Terms</strong></div><div class='small'>${a1}x + ${a2}x ${b>=0?'+':''}${b}</div>`;
        cgC.innerHTML=`coef of x = <input id='cgCoef' type='number' style='width:70px'/> , constant = <input id='cgConst' type='number' style='width:80px'/> <button id='cgCheck'>Check</button> <button id='cgHint'>Hint</button>`;
        document.getElementById('cgCheck').onclick=()=>{ const cs=document.getElementById('cgCoef').value, ks=document.getElementById('cgConst').value; if(cs===""||ks===""){ cgM.textContent='Fill both fields.'; return;} const c=parseInt(cs,10), k=parseInt(ks,10); if(c===coef && k===cons){ cgM.textContent='Correct! +6'; addUnclaimed(6); awardOnceTopic(); } else { cgM.textContent=`Answer: ${coef}x ${cons>=0?'+':''}${cons}`; } };
        document.getElementById('cgHint').onclick=()=>{ cgM.textContent=`Combine x-terms: ${a1}x + ${a2}x = ${(a1+a2)}x. Constant stays ${b>=0?'+':''}${b}.`; };
      }
      return;
    }
    // Math: Linear Patterns
    if(topic==='Linear Patterns'){
      const m=randInt(2,6), c=randInt(-3,5), n=randInt(4,6);
      const seq=Array.from({length:n},(_,i)=>m*i+c);
      if(Math.random()<0.5){
        const next= m*n + c; // next after shown
        cgQ.innerHTML=`<div><strong>Find next number</strong></div><div class='small'>Sequence: ${seq.join(', ')} , ...</div>`;
        cgC.innerHTML=`<input id='cgAns' type='number' style='width:100px' placeholder='next term'/> <button id='cgCheck'>Check</button> <button id='cgHint'>Hint</button>`;
        document.getElementById('cgCheck').onclick=()=>{ const s=document.getElementById('cgAns').value; if(s===''){ cgM.textContent='Enter a number.'; return;} const v=parseFloat(s); if(v===next){ cgM.textContent='Correct! +5'; addUnclaimed(5); awardOnceTopic(); } else { cgM.textContent=`Hint: add ${m}`; } };
        document.getElementById('cgHint').onclick=()=>{ cgM.textContent=`Rule is t(n) = ${m}·n ${c>=0?'+':''}${c}. Next adds ${m}: ${seq[seq.length-1]} + ${m} = ${next}`; };
      } else {
        const k=randInt(7,12); const ans=m*(k-1)+c; // term k
        cgQ.innerHTML=`<div><strong>Find term</strong></div><div class='small'>Sequence: ${seq.join(', ')} , ...  What is term #${k}?</div>`;
        cgC.innerHTML=`<input id='cgAns' type='number' style='width:110px' placeholder='#${k} term'/> <button id='cgCheck'>Check</button> <button id='cgHint'>Hint</button>`;
        document.getElementById('cgCheck').onclick=()=>{ const s=document.getElementById('cgAns').value; if(s===''){ cgM.textContent='Enter a number.'; return;} const v=parseFloat(s); if(v===ans){ cgM.textContent='Correct! +6'; addUnclaimed(6); awardOnceTopic(); } else { cgM.textContent=`t(n)= ${m}n ${c>=0?'+':''}${c} → t(${k})=${ans}`; } };
        document.getElementById('cgHint').onclick=()=>{ cgM.textContent=`Use t(n)= ${m}n ${c>=0?'+':''}${c}. So t(${k}) = ${m}·${k} ${c>=0?'+':''}${c} − ${m} = ${ans}`; };
      }
      return;
    }
    // Math: Linear Equations
    if(topic==='Linear Equations'){
      if(Math.random()<0.5){
        const m=randInt(2,8), x=randInt(1,9), c=randInt(-5,5); const y=m*x+c;
        cgQ.innerHTML=`<div><strong>Solve for x</strong></div><div class='small'>${m}x ${c>=0?'+':''}${c} = ${y}</div>`;
        cgC.innerHTML=`<input id='cgAns' type='number' style='width:100px' placeholder='x'/> <button id='cgCheck'>Check</button> <button id='cgHint'>Hint</button>`;
        document.getElementById('cgCheck').onclick=()=>{ const s=document.getElementById('cgAns').value; if(s===''){ cgM.textContent='Enter x.'; return;} const v=parseFloat(s); if(v===x){ cgM.textContent='Correct! +6'; addUnclaimed(6); awardOnceTopic(); } else { cgM.textContent='Move constant, divide by coefficient.'; } };
        document.getElementById('cgHint').onclick=()=>{ const rhs1=`${y} ${-c>=0?'+':''}${-c}`; const step1=y-c; cgM.textContent=`Subtract ${c>=0?c:('('+c+')')} both sides → ${m}x = ${rhs1} = ${step1}. Then x = ${step1}/${m} = ${x}`; };
      } else {
        const k=randInt(2,6), b=randInt(-5,5), x=randInt(-5,5); const y=k*(x+b);
        cgQ.innerHTML=`<div><strong>Solve for x</strong></div><div class='small'>${k}(x ${b>=0?'+':''}${b}) = ${y}</div>`;
        cgC.innerHTML=`<input id='cgAns' type='number' style='width:100px' placeholder='x'/> <button id='cgCheck'>Check</button> <button id='cgHint'>Hint</button>`;
        document.getElementById('cgCheck').onclick=()=>{ const s=document.getElementById('cgAns').value; if(s===''){ cgM.textContent='Enter x.'; return;} const v=parseFloat(s); if(v===x){ cgM.textContent='Correct! +7'; addUnclaimed(7); awardOnceTopic(); } else { cgM.textContent='Distribute k or divide first, then isolate x.'; } };
        document.getElementById('cgHint').onclick=()=>{ const step1=`(x ${b>=0?'+':''}${b}) = ${y}/${k} = ${y/k}`; const step2=`x = ${y/k} ${-b>=0?'+':''}${-b} = ${y/k - b}`; cgM.textContent=`Divide by ${k}: ${step1}. Then ${step2}`; };
      }
      return;
    }
    // Math: Triangles (classify by sides)
    if(topic==='Triangles'){
      const sides=[randInt(3,9),randInt(3,9),randInt(3,9)].sort((a,b)=>a-b);
      let type='Scalene'; if(sides[0]===sides[1]||sides[1]===sides[2]) type='Isosceles'; if(sides[0]===sides[2]) type='Equilateral';
      cgQ.innerHTML=`<div><strong>Classify Triangle</strong></div><div class='small'>Sides: ${sides.join(', ')}</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>Scalene</option><option>Isosceles</option><option>Equilateral</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v===type){ cgM.textContent='Correct! +5'; addUnclaimed(5); awardOnceTopic(); } else { cgM.textContent=`Answer: ${type}`; } };
      return;
    }
    // Math: Circles (area)
    if(topic==='Circles'){
      const r=randInt(2,10); const ans=(Math.PI*r*r).toFixed(2);
      cgQ.innerHTML=`<div><strong>Circle Area</strong></div><div class='small'>Radius r = ${r}. Round to 2 decimals.</div>`;
      cgC.innerHTML=`<input id='cgAns' type='number' step='0.01' style='width:120px' /> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=parseFloat(document.getElementById('cgAns').value).toFixed(2); if(v===ans){ cgM.textContent='Correct! +6'; addUnclaimed(6); awardOnceTopic(); } else { cgM.textContent=`Area = πr² ≈ ${ans}`; } };
      return;
    }
    // Math: Ratios (simplify a:b)
    if(topic==='Ratios'){
      let a=randInt(2,18), b=randInt(2,18); const g=gcd(a,b); const sa=a/g, sb=b/g;
      cgQ.innerHTML=`<div><strong>Simplify Ratio</strong></div><div class='small'>${a}:${b}</div>`;
      cgC.innerHTML=`<input id='rA' type='number' style='width:60px'/> : <input id='rB' type='number' style='width:60px'/> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const va=parseInt(document.getElementById('rA').value,10); const vb=parseInt(document.getElementById('rB').value,10); if(va===sa && vb===sb){ cgM.textContent='Correct! +5'; addUnclaimed(5); awardOnceTopic(); } else { cgM.textContent=`Answer: ${sa}:${sb}`; } };
      return;
    }
    // Tech: quick identify
    if(topic==='Hardware' || topic==='Software'){
      const isHardware=(topic==='Hardware');
      const item = isHardware? 'CPU' : 'Operating System';
      cgQ.innerHTML=`<div><strong>${topic}: Identify</strong></div><div class='small'>Is "${item}" ${isHardware?'hardware':'software'}?</div>`;
      cgC.innerHTML=`<button id='cgYes'>Yes</button> <button id='cgNo'>No</button>`;
      document.getElementById('cgYes').onclick=()=>{ const correct=isHardware; cgM.textContent= correct? 'Correct! +3' : 'Nope'; if(correct){ addUnclaimed(3); awardOnceTopic(); } };
      document.getElementById('cgNo').onclick=()=>{ const correct=!isHardware; cgM.textContent= correct? 'Correct! +3' : 'Nope'; if(correct){ addUnclaimed(3); awardOnceTopic(); } };
      return;
    }
    // Tech: Logic (boolean)
    if(topic==='Logic'){
      const a=Math.random()<0.5, b=Math.random()<0.5;
      const exprType = Math.random()<0.5 ? 'and-or' : 'not-xor';
      let question, answer;
      if(exprType==='and-or'){
        question = `(${a} AND ${b}) OR ${!b}`;
        answer = ((a && b) || (!b));
      } else {
        const xor = (a!==b);
        question = `NOT(${a} XOR ${b})`;
        answer = !xor;
      }
      cgQ.innerHTML=`<div><strong>Logic Evaluate</strong></div><div class='small'>${question}</div>`;
      cgC.innerHTML=`<button id='cgTrue'>True</button> <button id='cgFalse'>False</button>`;
      document.getElementById('cgTrue').onclick=()=>{ if(answer){ cgM.textContent='Correct! +4'; addUnclaimed(4); awardOnceTopic(); } else { cgM.textContent=`Answer: ${answer}`; } };
      document.getElementById('cgFalse').onclick=()=>{ if(!answer){ cgM.textContent='Correct! +4'; addUnclaimed(4); awardOnceTopic(); } else { cgM.textContent=`Answer: ${answer}`; } };
      return;
    }
    // Tech: Loops (sum 1..n)
    if(topic==='Loops'){
      const n=randInt(3,12); const ans = n*(n+1)/2;
      cgQ.innerHTML=`<div><strong>Loop Output</strong></div><div class='small'>for(i=1;i<=${n};i++) sum+=i; What is sum?</div>`;
      cgC.innerHTML=`<input id='cgAns' type='number' style='width:120px'/> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=parseFloat(document.getElementById('cgAns').value); if(v===ans){ cgM.textContent='Correct! +4'; addUnclaimed(4); awardOnceTopic(); } else { cgM.textContent=`sum = ${ans}`; } };
      return;
    }
    // Tech: HTML
    if(topic==='HTML'){
      cgQ.innerHTML=`<div><strong>Pick the Right Tag</strong></div><div class='small'>Which tag embeds an image?</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>&lt;a&gt;</option><option>&lt;img&gt;</option><option>&lt;div&gt;</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='&lt;img&gt;'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='Use <img src="..."> to embed images.'; } };
      return;
    }
    // Tech: CSS
    if(topic==='CSS'){
      cgQ.innerHTML=`<div><strong>CSS Property</strong></div><div class='small'>Which property sets text color?</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>background</option><option>color</option><option>font-weight</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='color'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='color sets the text color.'; } };
      return;
    }
    // Tech: JavaScript
    if(topic==='JavaScript'){
      const a=randInt(1,6), b=randInt(1,6);
      const ans=a+b+1; // let x=a; x+=b; x++
      cgQ.innerHTML=`<div><strong>JS Evaluate</strong></div><div class='small'>let x=${a}; x+=${b}; x++; What is x?</div>`;
      cgC.innerHTML=`<input id='cgAns' type='number' style='width:100px'/> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=parseFloat(document.getElementById('cgAns').value); if(v===ans){ cgM.textContent='Correct! +4'; addUnclaimed(4); awardOnceTopic(); } else { cgM.textContent=`x = ${ans}`; } };
      return;
    }
    // Tech: Functions
    if(topic==='Functions'){
      const m=randInt(1,6), c=randInt(-3,6), x=randInt(-3,6), ans=m*x+c;
      cgQ.innerHTML=`<div><strong>Function Evaluate</strong></div><div class='small'>f(x) = ${m}x ${c>=0?'+':''}${c}. Find f(${x}).</div>`;
      cgC.innerHTML=`<input id='cgAns' type='number' style='width:120px'/> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=parseFloat(document.getElementById('cgAns').value); if(v===ans){ cgM.textContent='Correct! +4'; addUnclaimed(4); awardOnceTopic(); } else { cgM.textContent=`f(${x}) = ${ans}`; } };
      return;
    }
    // Tech: Arrays
    if(topic==='Arrays'){
      const baseLen=randInt(2,4); const pushes=randInt(1,3); const ans=baseLen+pushes;
      cgQ.innerHTML=`<div><strong>Array Length</strong></div><div class='small'>let a=[1${baseLen>1?',2':''}${baseLen>2?',3':''}]; then push ${pushes} items. Final a.length?</div>`;
      cgC.innerHTML=`<input id='cgAns' type='number' style='width:100px'/> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=parseInt(document.getElementById('cgAns').value,10); if(v===ans){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent=`length = ${ans}`; } };
      return;
    }
    // Tech: Objects
    if(topic==='Objects'){
      cgQ.innerHTML=`<div><strong>Object Access</strong></div><div class='small'>const user={name:'Ava',age:12}; What is user.name?</div>`;
      cgC.innerHTML=`<input id='cgAns' type='text' style='width:120px' placeholder="value"/> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=(document.getElementById('cgAns').value||'').trim(); if(v==="Ava"){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='user.name is "Ava"'; } };
      return;
    }
    // Tech: Architecture
    if(topic==='Architecture'){
      cgQ.innerHTML=`<div><strong>Computer Architecture</strong></div><div class='small'>The ALU is part of which component?</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>GPU</option><option>CPU</option><option>Hard drive</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='CPU'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='ALU (Arithmetic Logic Unit) is in the CPU.'; } };
      return;
    }
    // Tech: APIs
    if(topic==='APIs'){
      cgQ.innerHTML=`<div><strong>HTTP Method</strong></div><div class='small'>Which method is typically used to retrieve data?</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>POST</option><option>GET</option><option>DELETE</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='GET'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='GET retrieves, POST creates, DELETE removes.'; } };
      return;
    }
    // Tech: AI Intro
    if(topic==='AI Intro'){
      cgQ.innerHTML=`<div><strong>AI Intro</strong></div><div class='small'>Is classifying emails as spam supervised or unsupervised learning?</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>Unsupervised</option><option>Supervised</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='Supervised'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='Spam/ham uses labeled examples → supervised.'; } };
      return;
    }
    // Tech: Databases
    if(topic==='Databases'){
      cgQ.innerHTML=`<div><strong>Databases</strong></div><div class='small'>A primary key must be...</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>Nullable</option><option>Unique</option><option>Duplicated</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='Unique'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='Primary keys uniquely identify rows and are not null.'; } };
      return;
    }
    // Engineering: simple machines
    if(topic==='Levers' || topic==='Pulleys'){
      const q = topic==='Levers' ? 'Which class of lever has the fulcrum between effort and load?' : 'Does a fixed pulley change direction or magnitude of force?';
      const options = topic==='Levers' ? ['First class','Second class','Third class'] : ['Direction','Magnitude','Both'];
      const correct = topic==='Levers' ? 'First class' : 'Direction';
      cgQ.innerHTML=`<div><strong>${topic} Basics</strong></div><div class='small'>${q}</div>`;
      cgC.innerHTML=`<select id='cgSel'>${options.map(o=>`<option>${o}</option>`).join('')}</select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v===correct){ cgM.textContent='Correct! +4'; addUnclaimed(4); awardOnceTopic(); } else { cgM.textContent=`Answer: ${correct}`; } };
      return;
    }
    // Engineering: Empathize (Design Thinking)
    if(topic==='Empathize'){
      cgQ.innerHTML=`<div><strong>Design Thinking</strong></div><div class='small'>What is typically the first step?</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>Prototype</option><option>Empathize</option><option>Test</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='Empathize'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='Empathize comes first to understand users.'; } };
      return;
    }
    // Engineering: Prototype
    if(topic==='Prototype'){
      cgQ.innerHTML=`<div><strong>Prototyping</strong></div><div class='small'>Low-fidelity prototypes are best for...</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>Pixel-perfect visuals</option><option>Rapid idea testing</option><option>Final performance</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='Rapid idea testing'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='Low-fi = quick feedback on ideas.'; } };
      return;
    }
    // Engineering: Balance (torque)
    if(topic==='Balance'){
      const F1=randInt(2,6), d1=randInt(1,4), F2=randInt(2,6); // find d2 for balance F1*d1 = F2*d2
      const d2=(F1*d1)/F2;
      cgQ.innerHTML=`<div><strong>Balance Beam</strong></div><div class='small'>For balance: F₁·d₁ = F₂·d₂. Given F₁=${F1}N, d₁=${d1}m, F₂=${F2}N. Find d₂ (1 decimal).</div>`;
      cgC.innerHTML=`<input id='cgAns' type='number' step='0.1' style='width:120px'/> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=parseFloat(document.getElementById('cgAns').value).toFixed(1); const an=d2.toFixed(1); if(v===an){ cgM.textContent='Balanced! +5'; addUnclaimed(5); awardOnceTopic(); } else { cgM.textContent=`d₂ = (F₁·d₁)/F₂ = ${an} m`; } };
      return;
    }
    // Engineering: Beams
    if(topic==='Beams'){
      cgQ.innerHTML=`<div><strong>Beam Support</strong></div><div class='small'>Which shape resists bending best for a beam?</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>Flat plate</option><option>I-beam</option><option>Thin wire</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='I-beam'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='I-beams put material away from the neutral axis → strong.'; } };
      return;
    }
    // Engineering: Trusses
    if(topic==='Trusses'){
      cgQ.innerHTML=`<div><strong>Truss Shapes</strong></div><div class='small'>Which shape gives stability in trusses?</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>Square</option><option>Triangle</option><option>Circle</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='Triangle'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='Triangles are rigid and distribute loads.'; } };
      return;
    }
    // Engineering: Circuits
    if(topic==='Circuits'){
      const mode = Math.random()<0.5 ? 'series' : 'parallel';
      if(mode==='series'){
        const r1=randInt(2,10), r2=randInt(2,10); const Rt=r1+r2;
        cgQ.innerHTML=`<div><strong>Series Resistances</strong></div><div class='small'>R₁=${r1}Ω, R₂=${r2}Ω in series. Equivalent R?</div>`;
        cgC.innerHTML=`<input id='cgAns' type='number' style='width:100px'/> <button id='cgCheck'>Check</button>`;
        document.getElementById('cgCheck').onclick=()=>{ const v=parseFloat(document.getElementById('cgAns').value); if(v===Rt){ cgM.textContent='Correct! +4'; addUnclaimed(4); awardOnceTopic(); } else { cgM.textContent=`R = R₁+R₂ = ${Rt}Ω`; } };
      } else {
        const r1=randInt(2,10), r2=randInt(2,10); const Rt=parseFloat((1/(1/r1+1/r2)).toFixed(2));
        cgQ.innerHTML=`<div><strong>Parallel Resistances</strong></div><div class='small'>R₁=${r1}Ω, R₂=${r2}Ω in parallel. R (2 decimals)?</div>`;
        cgC.innerHTML=`<input id='cgAns' type='number' step='0.01' style='width:120px'/> <button id='cgCheck'>Check</button>`;
        document.getElementById('cgCheck').onclick=()=>{ const v=parseFloat(parseFloat(document.getElementById('cgAns').value).toFixed(2)); if(v===Rt){ cgM.textContent='Correct! +5'; addUnclaimed(5); awardOnceTopic(); } else { cgM.textContent=`1/R=1/R₁+1/R₂ → R=${Rt}Ω`; } };
      }
      return;
    }
    // Engineering: Components
    if(topic==='Components'){
      cgQ.innerHTML=`<div><strong>Electronic Components</strong></div><div class='small'>Which stores electric charge?</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>Resistor</option><option>Capacitor</option><option>Inductor</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='Capacitor'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='Capacitors store charge in an electric field.'; } };
      return;
    }
    // Engineering: Feedback
    if(topic==='Feedback'){
      cgQ.innerHTML=`<div><strong>Feedback</strong></div><div class='small'>Negative feedback generally...</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>Destabilizes systems</option><option>Stabilizes systems</option><option>Always increases output</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='Stabilizes systems'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='Negative feedback reduces error and stabilizes.'; } };
      return;
    }
    // Engineering: Control
    if(topic==='Control'){
      cgQ.innerHTML=`<div><strong>Control Systems</strong></div><div class='small'>A P-only controller reacts to...</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>Integral of error</option><option>Derivative of error</option><option>Current error</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='Current error'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='P = proportional to present error.'; } };
      return;
    }
    // Engineering: Materials
    if(topic==='Materials'){
      cgQ.innerHTML=`<div><strong>Materials</strong></div><div class='small'>Which has the highest typical density?</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>Aluminum</option><option>Steel</option><option>Wood</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='Steel'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='Steel > Aluminum > Wood (typical).'; } };
      return;
    }
    // Science: Safety
    if(topic==='Safety'){
      cgQ.innerHTML=`<div><strong>Lab Safety</strong></div><div class='small'>Which item should you always wear during experiments?</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>Sandals</option><option>Safety goggles</option><option>Loose scarf</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='Safety goggles'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='Goggles protect your eyes.'; } };
      return;
    }
    // Science: Lab Tools
    if(topic==='Lab Tools'){
      cgQ.innerHTML=`<div><strong>Identify Tool</strong></div><div class='small'>Which tool is best for measuring 25 mL of liquid accurately?</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>Beaker</option><option>Graduated cylinder</option><option>Test tube</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='Graduated cylinder'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='Graduated cylinder is designed for accurate volumes.'; } };
      return;
    }
    // Science: Matter
    if(topic==='Matter'){
      cgQ.innerHTML=`<div><strong>States of Matter</strong></div><div class='small'>Which has a definite volume but no definite shape?</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>Solid</option><option>Liquid</option><option>Gas</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='Liquid'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='Liquids take shape of container but keep volume.'; } };
      return;
    }
    // Science: Energy
    if(topic==='Energy'){
      cgQ.innerHTML=`<div><strong>Energy Type</strong></div><div class='small'>A moving car primarily has which energy?</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>Chemical</option><option>Kinetic</option><option>Thermal</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='Kinetic'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='Motion → kinetic energy.'; } };
      return;
    }
    // Science: Motion
    if(topic==='Motion'){
      const v=randInt(5,15), t=randInt(2,6); const s=v*t;
      cgQ.innerHTML=`<div><strong>Speed</strong></div><div class='small'>An object moves at ${v} m/s for ${t} s. Distance?</div>`;
      cgC.innerHTML=`<input id='cgAns' type='number' style='width:100px'/> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const val=parseFloat(document.getElementById('cgAns').value); if(val===s){ cgM.textContent='Correct! +4'; addUnclaimed(4); awardOnceTopic(); } else { cgM.textContent=`s = v·t = ${s} m`; } };
      return;
    }
    // Science: Force
    if(topic==='Force'){
      const m=randInt(2,6), a=randInt(2,6); const F=m*a;
      cgQ.innerHTML=`<div><strong>Newton's 2nd Law</strong></div><div class='small'>m=${m} kg, a=${a} m/s². Find F.</div>`;
      cgC.innerHTML=`<input id='cgAns' type='number' style='width:100px'/> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const val=parseFloat(document.getElementById('cgAns').value); if(val===F){ cgM.textContent='Correct! +4'; addUnclaimed(4); awardOnceTopic(); } else { cgM.textContent=`F = m·a = ${F} N`; } };
      return;
    }
    // Science: Work
    if(topic==='Work'){
      const F=randInt(5,15), d=randInt(2,8); const W=F*d;
      cgQ.innerHTML=`<div><strong>Work</strong></div><div class='small'>F=${F} N, d=${d} m. Find W.</div>`;
      cgC.innerHTML=`<input id='cgAns' type='number' style='width:100px'/> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const val=parseFloat(document.getElementById('cgAns').value); if(val===W){ cgM.textContent='Correct! +4'; addUnclaimed(4); awardOnceTopic(); } else { cgM.textContent=`W = F·d = ${W} J`; } };
      return;
    }
    // Science: Power
    if(topic==='Power'){
      const W=randInt(20,60), t=randInt(2,6); const P=Math.round(W/t);
      cgQ.innerHTML=`<div><strong>Power</strong></div><div class='small'>W=${W} J in t=${t} s. Average P?</div>`;
      cgC.innerHTML=`<input id='cgAns' type='number' style='width:100px'/> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const val=parseFloat(document.getElementById('cgAns').value); if(val===P){ cgM.textContent='Correct! +4'; addUnclaimed(4); awardOnceTopic(); } else { cgM.textContent=`P = W/t ≈ ${P} W`; } };
      return;
    }
    // Science: Waves
    if(topic==='Waves'){
      const f=randInt(2,8), λ=randInt(2,6); const v=f*λ;
      cgQ.innerHTML=`<div><strong>Wave Speed</strong></div><div class='small'>f=${f} Hz, λ=${λ} m. v?</div>`;
      cgC.innerHTML=`<input id='cgAns' type='number' style='width:100px'/> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const val=parseFloat(document.getElementById('cgAns').value); if(val===v){ cgM.textContent='Correct! +4'; addUnclaimed(4); awardOnceTopic(); } else { cgM.textContent=`v = f·λ = ${v} m/s`; } };
      return;
    }
    // Science: Electricity
    if(topic==='Electricity'){
      const I=randInt(1,5), R=randInt(2,10); const V=I*R;
      cgQ.innerHTML=`<div><strong>Ohm's Law</strong></div><div class='small'>I=${I} A, R=${R} Ω. V?</div>`;
      cgC.innerHTML=`<input id='cgAns' type='number' style='width:100px'/> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const val=parseFloat(document.getElementById('cgAns').value); if(val===V){ cgM.textContent='Correct! +4'; addUnclaimed(4); awardOnceTopic(); } else { cgM.textContent=`V = I·R = ${V} V`; } };
      return;
    }
    // Science: Relativity
    if(topic==='Relativity'){
      cgQ.innerHTML=`<div><strong>Relativity</strong></div><div class='small'>True or False: Time dilation means a moving clock appears to tick slower.</div>`;
      cgC.innerHTML=`<button id='cgTrue'>True</button> <button id='cgFalse'>False</button>`;
      document.getElementById('cgTrue').onclick=()=>{ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); };
      document.getElementById('cgFalse').onclick=()=>{ cgM.textContent='It is true for relative motion close to speed of light.'; };
      return;
    }
    // Science: Quantum Intro
    if(topic==='Quantum Intro'){
      cgQ.innerHTML=`<div><strong>Quantum Intro</strong></div><div class='small'>Which is quantized in the Bohr model of hydrogen?</div>`;
      cgC.innerHTML=`<select id='cgSel'><option>Electron position</option><option>Energy levels</option><option>Proton mass</option></select> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=document.getElementById('cgSel').value; if(v==='Energy levels'){ cgM.textContent='Correct! +3'; addUnclaimed(3); awardOnceTopic(); } else { cgM.textContent='Bohr quantized energy levels, not positions.'; } };
      return;
    }
    // Algebra: Simultaneous Equations (2x2 with integer solution)
    if(topic==='Simultaneous Equations'){
      const x0=randInt(-3,3), y0=randInt(-3,3);
      const a=randInt(1,4), b=randInt(1,4), c=randInt(1,4), d=randInt(1,4);
      const e=a*x0 + b*y0; const f=c*x0 + d*y0;
      cgQ.innerHTML=`<div><strong>Solve the system</strong></div><div class='small'>${a}x + ${b}y = ${e}<br/>${c}x + ${d}y = ${f}</div>`;
      cgC.innerHTML=`x = <input id='sx' type='number' style='width:70px'/> , y = <input id='sy' type='number' style='width:70px'/> <button id='cgCheck'>Check</button> <button id='cgHint'>Hint</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const vx=parseInt(document.getElementById('sx').value,10); const vy=parseInt(document.getElementById('sy').value,10); if(vx===x0 && vy===y0){ cgM.textContent='Correct! +7'; addUnclaimed(7); awardOnceTopic(); } else { cgM.textContent=`Try integers. Hint: solution is small.`; } };
      document.getElementById('cgHint').onclick=()=>{
        // show simple elimination plan
        let s1=a, s2=c, target='x';
        if(Math.abs(b*d) < Math.abs(a*c)){ s1=b; s2=d; target='y'; }
        const lcm = (u,v)=> Math.abs(u*v)/gcd(u,v);
        const L = lcm(s1,s2) || (s1*s2);
        const k1 = Math.round(L/s1), k2 = Math.round(L/s2);
        const eq1 = `${k1*a}x + ${k1*b}y = ${k1*e}`;
        const eq2 = `${k2*c}x + ${k2*d}y = ${k2*f}`;
        cgM.textContent=`Eliminate ${target}: Multiply eq1 by ${k1}, eq2 by ${k2} → ${eq1}; ${eq2}. Subtract to solve.`;
      };
      return;
    }
    // Trigonometry: Identities (True/False)
    if(topic==='Identities'){
      const items=[
        {txt:'sin²x + cos²x = 1', ans:true},
        {txt:'tan x = sin x / cos x', ans:true},
        {txt:'sin x = x (for all x)', ans:false},
        {txt:'cos(0) = 1', ans:true},
        {txt:'sin(90°) = 0', ans:false}
      ];
      const q=items[randInt(0,items.length-1)];
      cgQ.innerHTML=`<div><strong>Identity Check</strong></div><div class='small'>Is this an identity? <em>${q.txt}</em></div>`;
      cgC.innerHTML=`<button id='cgTrue'>True</button> <button id='cgFalse'>False</button>`;
      document.getElementById('cgTrue').onclick=()=>{ if(q.ans){ cgM.textContent='Correct! +5'; addUnclaimed(5); awardOnceTopic(); } else { cgM.textContent='Not an identity for all x.'; } };
      document.getElementById('cgFalse').onclick=()=>{ if(!q.ans){ cgM.textContent='Correct! +5'; addUnclaimed(5); awardOnceTopic(); } else { cgM.textContent='This holds for all x.'; } };
      return;
    }
    // Calculus Intro: Limits (polynomial at a)
    if(topic==='Limits'){
      const a0=randInt(-3,3), A=randInt(1,3), B=randInt(-4,4), C=randInt(-5,5);
      const ans=A*a0*a0 + B*a0 + C;
      cgQ.innerHTML=`<div><strong>Compute Limit</strong></div><div class='small'>lim<sub>x→${a0}</sub> (${A}x² ${B>=0?'+':''}${B}x ${C>=0?'+':''}${C})</div>`;
      cgC.innerHTML=`<input id='cgAns' type='number' style='width:100px'/> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=parseFloat(document.getElementById('cgAns').value); if(v===ans){ cgM.textContent='Correct! +6'; addUnclaimed(6); awardOnceTopic(); } else { cgM.textContent=`For polynomials, plug x = ${a0}. Answer: ${ans}`; } };
      return;
    }
    // Calculus Intro: Derivatives (simple forms)
    if(topic==='Derivatives'){
      const kind = Math.random()<0.5 ? 'linear':'quadratic';
      if(kind==='linear'){
        const m=randInt(-6,6), b=randInt(-5,8);
        cgQ.innerHTML=`<div><strong>Derivative</strong></div><div class='small'>f(x) = ${m}x ${b>=0?'+':''}${b}. What is f'(x)?</div>`;
        cgC.innerHTML=`<input id='cgAns' type='text' style='width:160px' placeholder="e.g., 3"/> <button id='cgCheck'>Check</button>`;
        document.getElementById('cgCheck').onclick=()=>{ const v=(document.getElementById('cgAns').value||'').replace(/\s+/g,''); if(v===String(m)){ cgM.textContent='Correct! +6'; addUnclaimed(6); awardOnceTopic(); } else { cgM.textContent=`f'(x) = ${m}`; } };
      } else {
        const a=randInt(1,6);
        cgQ.innerHTML=`<div><strong>Derivative</strong></div><div class='small'>f(x) = ${a}x². What is f'(x)?</div>`;
        cgC.innerHTML=`<input id='cgAns' type='text' style='width:160px' placeholder="e.g., 2x"/> <button id='cgCheck'>Check</button>`;
        document.getElementById('cgCheck').onclick=()=>{ const v=(document.getElementById('cgAns').value||'').replace(/\s+/g,'').toLowerCase(); const correct=`${2*a}x`; if(v===correct){ cgM.textContent='Correct! +6'; addUnclaimed(6); awardOnceTopic(); } else { cgM.textContent=`f'(x) = ${correct}`; } };
      }
      return;
    }
    // Advanced Calc: Integrals (very basic)
    if(topic==='Integrals'){
      const kind=Math.random()<0.5 ? 'const':'linear';
      if(kind==='const'){
        const k=randInt(1,9);
        cgQ.innerHTML=`<div><strong>Indefinite Integral</strong></div><div class='small'>∫ ${k} dx = ? (omit +C)</div>`;
        cgC.innerHTML=`<input id='cgAns' type='text' style='width:160px' placeholder="e.g., 3x"/> <button id='cgCheck'>Check</button>`;
        document.getElementById('cgCheck').onclick=()=>{ const v=(document.getElementById('cgAns').value||'').replace(/\s+/g,'').toLowerCase(); const correct=`${k}x`; if(v===correct){ cgM.textContent='Correct! +6'; addUnclaimed(6); awardOnceTopic(); } else { cgM.textContent=`Answer: ${correct}`; } };
      } else {
        const k=randInt(1,6);
        cgQ.innerHTML=`<div><strong>Indefinite Integral</strong></div><div class='small'>∫ ${k}x dx = ? (omit +C)</div>`;
        cgC.innerHTML=`<input id='cgAns' type='text' style='width:200px' placeholder="e.g., 2x^2"/> <button id='cgCheck'>Check</button>`;
        document.getElementById('cgCheck').onclick=()=>{ const v=(document.getElementById('cgAns').value||'').replace(/\s+/g,'').toLowerCase(); const correct=`${k/2*2===k? (k/2).toString(): (k+'/2')}x^2`.replace('1x','x'); const expected=(k*0.5)+'x^2'; // numeric form
          // accept both numeric and rational string (basic)
          if(v===`${k/2}x^2` || v===expected){ cgM.textContent='Correct! +6'; addUnclaimed(6); awardOnceTopic(); } else { cgM.textContent=`Answer: ${(k*0.5)}x^2`; } };
      }
      return;
    }
    // Advanced Calc: Applications (rate/slope)
    if(topic==='Applications'){
      const x1=randInt(0,4), y1=randInt(-5,5), x2=x1+randInt(1,4), y2=y1+randInt(-4,6);
      const m=(y2-y1)/(x2-x1);
      cgQ.innerHTML=`<div><strong>Rate of Change</strong></div><div class='small'>Find slope m between points (${x1},${y1}) and (${x2},${y2}).</div>`;
      cgC.innerHTML=`<input id='cgAns' type='number' step='0.01' style='width:120px'/> <button id='cgCheck'>Check</button>`;
      document.getElementById('cgCheck').onclick=()=>{ const v=parseFloat(document.getElementById('cgAns').value); if(Math.abs(v-m)<1e-2){ cgM.textContent='Correct! +6'; addUnclaimed(6); awardOnceTopic(); } else { cgM.textContent=`m = ${(m).toFixed(2)}`; } };
      return;
    }
  }
  if(topic==='Laws Game'){ const forceInput=document.getElementById('forceInput'); const massInput=document.getElementById('massInput'); const btn=document.getElementById('calcAccelBtn'); const msg=document.getElementById('lawsMsg'); const targetA=(Math.random()*4+2).toFixed(2); msg.textContent=`Target acceleration: ${targetA} m/s²`; btn.addEventListener('click',()=>{ const F=parseFloat(forceInput.value)||0; const m=parseFloat(massInput.value)||1; const a=(F/m).toFixed(2); if(a===targetA){ msg.textContent=`Exact match! +15 pts`; markTopicFlag('Second Law','gameWon'); try{ notifyEvent && notifyEvent('gameWon'); }catch(e){} const bonusKey='lawsGameBonus'; if(!localStorage.getItem(bonusKey)){ addUnclaimed(15); userState.topicsCompleted+=1; localStorage.setItem(bonusKey,'1'); checkBadges(); saveState(); renderLeaderboard(); renderBadges(); renderUnclaimed(); } updateLawsProgress(); } else { msg.textContent=`Your a = ${a} m/s². Adjust to match ${targetA}.`; }}); return; } if(topic==='Free Body Diagram'){ const checkBtn=document.getElementById('fbdCheck'); const msg=document.getElementById('fbdMsg'); checkBtn.addEventListener('click',()=>{ const forces=Array.from(document.querySelectorAll('[data-force]')).filter(c=>c.checked).map(c=>c.getAttribute('data-force')).sort(); const minimal=['normal','weight']; if(forces.join(',')===minimal.join(',')){ msg.textContent='Correct minimal set (equilibrium)! +10 pts'; awardOnce('fbdGameBonus',10);} else { msg.textContent='Tip: Only Normal & Weight act when at rest unless something pushes or friction opposes motion.'; }}); return;} if(topic==='Inertia'){ const buttons=document.querySelectorAll('[data-inertia]'); const msg=document.getElementById('inertiaMsg'); buttons.forEach(b=>b.addEventListener('click',()=>{ if(b.getAttribute('data-inertia')==='heavy'){ msg.textContent='Correct: Crate has greater inertia. +5 pts'; awardOnce('inertiaBonus',5);} else { msg.textContent='Lower mass → lower inertia. Try the crate.'; }})); return;} if(topic==='Momentum'){ const vel=document.getElementById('momVel'); const btn=document.getElementById('momCheck'); const msg=document.getElementById('momMsg'); const m=4; const target=12; msg.textContent='Target momentum: 12 kg·m/s'; btn.addEventListener('click',()=>{ const v=parseFloat(vel.value)||0; const p=m*v; if(Math.abs(p-target)<0.01){ msg.textContent='Matched momentum! +12 pts'; awardOnce('momentumBonus',12);} else msg.textContent=`p=${p.toFixed(2)}. Need 12.`; }); return;} if(topic!=='Projectile Motion'){ // generic quiz fallback
  const tBtn=document.getElementById('genTrue'); const fBtn=document.getElementById('genFalse'); const msg=document.getElementById('genMsg'); if(tBtn&&fBtn){ const doneKey='genQuiz_'+topic; const handler=(correct)=>{ if(localStorage.getItem(doneKey)){ msg.textContent='Already answered.'; return;} if(correct){ msg.textContent='Correct! +5 pts'; awardOnce(doneKey,5);} else { msg.textContent='Try again.';} }; tBtn.onclick=()=>handler(true); fBtn.onclick=()=>handler(false);} return; }
  const canvas=document.getElementById('projCanvas'); const ctx=canvas.getContext('2d'); const angleInput=document.getElementById('projAngle'); const speedInput=document.getElementById('projSpeed'); const decBtn=document.getElementById('speedDec'); const incBtn=document.getElementById('speedInc'); const fireBtn=document.getElementById('fireBtn'); const msg=document.getElementById('projMsg'); const target={ x:200+Math.random()*80 };
  function clampSpeed(v){ return Math.max(5, Math.min(120, v)); }
  if(decBtn){ decBtn.addEventListener('click',()=>{ const v=clampSpeed((parseFloat(speedInput.value)||40)-5); speedInput.value=v; }); }
  if(incBtn){ incBtn.addEventListener('click',()=>{ const v=clampSpeed((parseFloat(speedInput.value)||40)+5); speedInput.value=v; }); }
  drawScene(); function drawScene(proj){ ctx.clearRect(0,0,canvas.width,canvas.height); ctx.fillStyle='#123'; ctx.fillRect(0,0,canvas.width,canvas.height); ctx.fillStyle='#062'; ctx.fillRect(0,140,canvas.width,20); ctx.fillStyle='#f80'; ctx.fillRect(target.x-5,135,10,10); if(proj){ ctx.fillStyle='#0af'; ctx.beginPath(); ctx.arc(proj.x,proj.y,4,0,Math.PI*2); ctx.fill(); }} fireBtn.addEventListener('click',()=>{ const angleDeg=parseFloat(angleInput.value)||45; const v0=clampSpeed(parseFloat(speedInput&&speedInput.value)||40); const g=9.8; const angleRad=angleDeg*Math.PI/180; let t=0; const dt=0.05; const scale=2; function step(){ const x=v0*Math.cos(angleRad)*t/scale; const yPhysics=v0*Math.sin(angleRad)*t-0.5*g*t*t; const y=140 - yPhysics/scale; drawScene({x,y}); if(y>140){ if(Math.abs(x-target.x)<12){ msg.textContent=`Hit! +20 pts (angle ${angleDeg}°, speed ${v0})`; try{ notifyEvent && notifyEvent('gameWon'); }catch(e){} awardProjectileWin(); } else { msg.textContent=`Miss. Angle ${angleDeg}°, speed ${v0}. Adjust and try again.`; } return;} t+=dt; requestAnimationFrame(step);} step(); }); }

function awardProjectileWin(){ const topicName='Projectile Motion'; markTopicFlag(topicName,'gameWon'); const bonusKey='projGameBonusAwarded'; if(!localStorage.getItem(bonusKey)){ addUnclaimed(20); userState.topicsCompleted+=1; localStorage.setItem(bonusKey,'1'); checkBadges(); saveState(); renderLeaderboard(); renderBadges(); renderUnclaimed(); } updateTopicProgress(topicName); }
function awardOnce(key,pts){ if(!localStorage.getItem(key)){ localStorage.setItem(key,'1'); addUnclaimed(pts); userState.topicsCompleted+=1; checkBadges(); saveState(); renderLeaderboard(); renderBadges(); renderUnclaimed(); } }

// Expose functions if needed elsewhere
window.completeTopic = completeTopic;
window.generateGameHTML = generateGameHTML;
window.initGame = initGame;
