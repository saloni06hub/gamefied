/* STEM Quest Front-End Prototype (core logic after topic extraction) */
// 1. Internationalization dictionary
const I18N = {
  en:{'nav.home':'Home','nav.subjects':'Subjects','nav.rewards':'Rewards','nav.leaderboard':'Leaderboard','btn.studentLogin':'Student Login','btn.adminLogin':'Admin Login','hero.title':'Make STEM Learning a Fun Quest','hero.subtitle':'Interactive games, quizzes, and challenges for Classes 6–12. Learn offline. Earn badges. Stay motivated.','hero.cta':'Start Learning','hero.explore':'Explore Subjects','streak.today':'🔥 Streak: {d} days','subjects.title':'Choose a Subject','rewards.title':'Rewards & Badges','rewards.hint':'Earn badges by completing topics, maintaining streaks, and reaching point milestones.','leaderboard.title':'Leaderboard','footer.about':'About','footer.contact':'Contact','footer.schools':'Schools','footer.privacy':'Privacy','footer.offline':'Offline App','login.title':'Login','login.student':'Student','login.admin':'Admin','login.email':'Email','login.password':'Password','login.username':'Username','login.code':'Admin Code','login.remember':'Remember me','login.forgot':'Forgot?','login.submitStudent':'Login as Student','login.submitAdmin':'Login as Admin'},
  hi:{'nav.home':'होम','nav.subjects':'विषय','nav.rewards':'पुरस्कार','nav.leaderboard':'लीडरबोर्ड','btn.studentLogin':'छात्र लॉगिन','btn.adminLogin':'प्रशासन लॉगिन','hero.title':'STEM सीखना अब मज़ेदार सफर','hero.subtitle':'कक्षा 6–12 के लिए इंटरैक्टिव गेम व क्विज। ऑफ़लाइन सीखें, बैज पाएं, प्रेरित रहें।','hero.cta':'सीखना शुरू करें','hero.explore':'विषय देखें','streak.today':'🔥 क्रम: {d} दिन','subjects.title':'विषय चुनें','rewards.title':'पुरस्कार व बैज','rewards.hint':'विषय पूरे करके, क्रम बनाए रखकर और अंक मील के पत्थर पर बैज पाएं।','leaderboard.title':'शीर्ष सूची','footer.about':'हमारे बारे में','footer.contact':'संपर्क','footer.schools':'स्कूल','footer.privacy':'गोपनीयता','footer.offline':'ऑफलाइन ऐप','login.title':'लॉगिन','login.student':'छात्र','login.admin':'प्रशासन','login.email':'ईमेल','login.password':'पासवर्ड','login.username':'उपयोगकर्ता नाम','login.code':'कोड','login.remember':'याद रखें','login.forgot':'भूल गए?','login.submitStudent':'छात्र लॉगिन','login.submitAdmin':'प्रशासन लॉगिन'},
  bn:{'nav.home':'হোম','nav.subjects':'বিষয়','nav.rewards':'পুরস্কার','nav.leaderboard':'লিডারবোর্ড','btn.studentLogin':'শিক্ষার্থী লগইন','btn.adminLogin':'অ্যাডমিন লগইন','hero.title':'STEM শেখা এখন মজার অভিযান','hero.subtitle':'শ্রেণি ৬–১২ এর জন্য ইন্টারএকটিভ গেম ও কুইজ। অফলাইনে শিখুন, ব্যাজ অর্জন করুন।','hero.cta':'শুরু করুন','hero.explore':'বিষয় দেখুন','streak.today':'🔥 ধারাবাহিকতা: {d} দিন','subjects.title':'বিষয় নির্বাচন করুন','rewards.title':'পুরস্কার ও ব্যাজ','rewards.hint':'বিষয় সম্পন্ন করে, ধারাবাহিকতা ধরে রেখে ও পয়েন্টে ব্যাজ জিতুন।','leaderboard.title':'লিডারবোর্ড','footer.about':'আমাদের সম্পর্কে','footer.contact':'যোগাযোগ','footer.schools':'স্কুল','footer.privacy':'গোপনীয়তা','footer.offline':'অফলাইন অ্যাপ','login.title':'লগইন','login.student':'শিক্ষার্থী','login.admin':'অ্যাডমিন','login.email':'ইমেল','login.password':'পাসওয়ার্ড','login.username':'ইউজারনেম','login.code':'কোড','login.remember':'মনে রাখুন','login.forgot':'ভুলে গেছেন?','login.submitStudent':'শিক্ষার্থী লগইন','login.submitAdmin':'অ্যাডমিন লগইন'}
  ,
  ta:{'nav.home':'முகப்பு','nav.subjects':'பாடங்கள்','nav.rewards':'பரிசுகள்','nav.leaderboard':'முன்னணி பட்டியல்','btn.studentLogin':'மாணவர் உள்நுழைவு','btn.adminLogin':'நிர்வாகி உள்நுழைவு','hero.title':'STEM கற்றல் ஒரு வேடிக்கையான பயணம்','hero.subtitle':'தரம் 6–12 மாணவர்களுக்கான தொடர்பாடல் விளையாட்டுகள், வினாடிவினா மற்றும் சவால்கள். ஆஃப்லைனில் கற்பீர். பதக்கங்கள் பெறுங்கள். ஊக்கமாக இருங்கள்.','hero.cta':'கற்றலை தொடங்கு','hero.explore':'பாடங்களை பார்வையிடு','streak.today':'🔥 தொடர்ச்சி: {d} நாட்கள்','subjects.title':'பாடத்தைத் தேர்ந்தெடு','rewards.title':'பரிசுகள் & பதக்கங்கள்','rewards.hint':'தலைப்புகளை முடித்து, தொடர்ச்சியைப் பேணி, புள்ளிகளின் இலக்குகளை எட்டி பதக்கங்களைப் பெறுங்கள்.','leaderboard.title':'முன்னணி','footer.about':'பற்றி','footer.contact':'தொடர்பு','footer.schools':'பள்ளிகள்','footer.privacy':'தனியுரிமை','footer.offline':'ஆஃப்லைன் பயன்பாடு','login.title':'உள்நுழைவு','login.student':'மாணவர்','login.admin':'நிர்வாகி','login.email':'மின்னஞ்சல்','login.password':'கடவுச்சொல்','login.username':'பயனர் பெயர்','login.code':'குறியீடு','login.remember':'என்னை நினைவில் வை','login.forgot':'மறந்துவிட்டீர்களா?','login.submitStudent':'மாணவர் உள்நுழைவு','login.submitAdmin':'நிர்வாகி உள்நுழைவு'},
  te:{'nav.home':'హోమ్','nav.subjects':'విషయాలు','nav.rewards':'బహుమతులు','nav.leaderboard':'లీడర్‌బోర్డ్','btn.studentLogin':'విద్యార్థి లాగిన్','btn.adminLogin':'అడ్మిన్ లాగిన్','hero.title':'STEM నేర్చుకోవడం సరదా ప్రయాణం','hero.subtitle':'తరగతి 6–12 కోసం ఇంటరాక్టివ్ గేమ్స్, క్విజ్‌లు, ఛాలెంజ్‌లు. ఆఫ్‌లైన్‌లో నేర్చుకోండి. బ్యాడ్జ్‌లు సంపాదించండి. ప్రేరణతో ఉండండి.','hero.cta':'నేర్చుకోవడం ప్రారంభించండి','hero.explore':'విషయాలను అన్వేషించండి','streak.today':'🔥 స్ట్రీక్: {d} రోజులు','subjects.title':'ఒక విషయం ఎంచుకోండి','rewards.title':'బహుమతులు & బ్యాడ్జ్‌లు','rewards.hint':'విషయాలు పూర్తిచేసి, స్ట్రీక్ కొనసాగించి, పాయింట్ల మైలురాళ్లను చేరి బ్యాడ్జ్‌లు గెలుచుకోండి.','leaderboard.title':'లీడర్‌బోర్డ్','footer.about':'గురించి','footer.contact':'సంప్రదింపు','footer.schools':'పాఠశాలలు','footer.privacy':'గోప్యత','footer.offline':'ఆఫ్‌లైన్ యాప్','login.title':'లాగిన్','login.student':'విద్యార్థి','login.admin':'అడ్మిన్','login.email':'ఇమెయిల్','login.password':'పాస్‌వర్డ్','login.username':'యూజర్‌నేమ్','login.code':'కోడ్','login.remember':'నన్ను గుర్తుంచుకో','login.forgot':'మర్చిపోయారా?','login.submitStudent':'విద్యార్థి లాగిన్','login.submitAdmin':'అడ్మిన్ లాగిన్'}
};
const SUPPORTED_LANGS=['en','hi','bn','ta','te'];
let currentLang=localStorage.getItem('lang')||'en';
let streakDays=0;
function t(key){const dict=I18N[currentLang]||{};return dict[key]||I18N.en[key]||key;}
function translatePage(){document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.getAttribute('data-i18n'); if(!key)return; el.textContent=t(key).replace('{d}',streakDays);});}
function populateLangSelect(){const sel=document.getElementById('langSelect'); if(!sel)return; sel.innerHTML=SUPPORTED_LANGS.map(l=>`<option value="${l}" ${l===currentLang?'selected':''}>${l.toUpperCase()}</option>`).join(''); sel.onchange=()=>{currentLang=sel.value; localStorage.setItem('lang',currentLang); translatePage();};}

// Theme handling
function getSystemTheme(){ return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark':'light'; }
function applyTheme(theme){ const html=document.documentElement; html.setAttribute('data-theme', theme==='dark'?'dark':'light'); const btn=document.getElementById('themeToggle'); if(btn){ btn.textContent = (theme==='dark') ? '☀️' : '🌙'; btn.title = (theme==='dark')? 'Switch to light' : 'Switch to dark'; } }
function initTheme(){ let theme=localStorage.getItem('theme'); if(!theme){ theme=getSystemTheme(); } applyTheme(theme); const btn=document.getElementById('themeToggle'); if(btn){ btn.onclick=()=>{ theme=(document.documentElement.getAttribute('data-theme')==='dark')?'light':'dark'; localStorage.setItem('theme', theme); applyTheme(theme); }; } if(window.matchMedia){ try{ window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e)=>{ if(!localStorage.getItem('theme')){ applyTheme(e.matches?'dark':'light'); } }); }catch{} }
}

// 2. App state & persistence
const DEFAULT_STATE={points:0,badges:[],streak:0,lastActive:null,topicsCompleted:0};
function loadState(){try{return JSON.parse(localStorage.getItem('userState'))||{...DEFAULT_STATE};}catch(e){return {...DEFAULT_STATE};}}
function saveState(){localStorage.setItem('userState',JSON.stringify(userState));}
let userState=loadState();

// Unclaimed points bank
function getUnclaimed(){ return parseInt(localStorage.getItem('unclaimedPoints')||'0',10); }
function setUnclaimed(v){ localStorage.setItem('unclaimedPoints', String(Math.max(0,v))); renderUnclaimed(); }
function addUnclaimed(v){ if(!v) return; setUnclaimed(getUnclaimed()+v); }
function renderUnclaimed(){ const wrap=document.getElementById('unclaimedContainer'); if(!wrap) return; const amt=getUnclaimed(); if(amt<=0){ wrap.innerHTML=''; return; } wrap.innerHTML=`<div class="unclaimed" style="display:flex;align-items:center;gap:10px;background:var(--card);border:1.5px solid var(--border);border-radius:14px;padding:10px 12px;box-shadow:var(--shadow)">
  <div style=\"font-weight:800\">Unclaimed Points: <span style=\"color:#22c55e\">+${amt}</span></div>
  <button id=\"claimAllBtn\" class=\"btn small\">Claim All</button>
  </div>`; const btn=document.getElementById('claimAllBtn'); if(btn){ btn.onclick=()=>{ const cur=getUnclaimed(); if(cur<=0) return; userState.points += cur; incMetric('pointsWeek', cur); saveState(); setUnclaimed(0); renderLeaderboard(); renderBadges(); renderQuests(); celebrate('Points Claimed', `+${cur} pts`); }; } }

// 3. Rewards: metrics, daily quests, richer badges
function todayStr(){ return new Date().toDateString(); }
function metricKey(name){ return `metric_${name}`; }
function getMetric(name){ return parseInt(localStorage.getItem(metricKey(name))||'0',10); }
function setMetric(name,val){ localStorage.setItem(metricKey(name), String(val)); }
function incMetric(name,delta=1){ setMetric(name, getMetric(name)+delta); }

// Daily reset for today-scoped metrics
function resetDailyIfNeeded(){ const key='dailyDate'; const last=localStorage.getItem(key); const now=todayStr(); if(last!==now){
  ['animationsViewedToday','gamesWonToday','topicsCompletedToday'].forEach(k=>setMetric(k,0));
  // Optional: reset weekly rank initialization when day changes (keeps weekly tab calm on new day)
  localStorage.removeItem('lbInit_week');
  localStorage.setItem(key, now);
} }

// Daily quests configuration
const QUESTS=[
  { id:'q_anim_1', label:'Watch an Animation', desc:'View any topic\'s animation tab once today.', metric:'animationsViewedToday', target:1, reward:10, icon:'🎞️' },
  { id:'q_game_1', label:'Win a Mini-Game', desc:'Win any topic\'s mini-game once today.', metric:'gamesWonToday', target:1, reward:15, icon:'🎮' },
  { id:'q_topic_1', label:'Complete a Topic', desc:'Open a topic and explore its resources today.', metric:'topicsCompletedToday', target:1, reward:20, icon:'✅' }
];
function questClaimKey(q){ return `questClaimed_${q.id}_${todayStr()}`; }
function renderQuests(){ const wrap=document.getElementById('questsContainer'); if(!wrap) return; const cards=QUESTS.map(q=>{
  const cur=getMetric(q.metric); const pct=Math.min(100, Math.round(cur/q.target*100)); const done=cur>=q.target; const claimed=!!localStorage.getItem(questClaimKey(q));
  const btnLabel = claimed? 'Claimed' : done? `Claim +${q.reward}` : `${cur}/${q.target}`;
  const disabled = claimed || !done;
  return `<div class="quest-card" style="display:flex;gap:10px;align-items:center;background:var(--card);border:1.5px solid var(--border);border-radius:14px;padding:10px 12px;box-shadow:var(--shadow);">
    <div class="q-icon" style="font-size:1.2rem">${q.icon}</div>
    <div class="q-body" style="flex:1">
      <div class="q-title" style="font-weight:800">${q.label}</div>
      <div class="q-desc small dim">${q.desc}</div>
      <div class="q-progress" style="margin-top:6px;height:8px;background:var(--bg-alt);border-radius:6px;overflow:hidden"><span style="display:block;height:100%;width:${pct}%;background:linear-gradient(90deg,#22c55e,#16a34a)"></span></div>
    </div>
    <button class="btn small" data-claim="${q.id}" ${disabled? 'disabled':''}>${btnLabel}</button>
  </div>`;
}).join('');
 wrap.innerHTML = `<h3 style="margin-top:0">Daily Quests</h3><div class="quests-grid" style="display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">${cards}</div>`;
 wrap.querySelectorAll('[data-claim]').forEach(btn=>{
  btn.addEventListener('click',()=>{ const id=btn.getAttribute('data-claim'); const q=QUESTS.find(x=>x.id===id); if(!q) return; if(getMetric(q.metric) < q.target) return; const k=questClaimKey(q); if(localStorage.getItem(k)) return; // idempotent
    // animate button
    btn.classList.add('claim-animate'); setTimeout(()=>btn.classList.remove('claim-animate'), 600);
    // apply reward
    localStorage.setItem(k,'1'); userState.points += q.reward; incMetric('pointsWeek', q.reward); saveState(); checkBadges(); renderLeaderboard(); renderBadges(); renderQuests(); celebrate(`${q.label} Completed`, `+${q.reward} pts`);
  });
 });
}

// Badges with descriptions and optional progress
const BADGES=[
  {id:'firstTopic',label:'First Topic',emoji:'🌱',desc:'Complete your first topic.', goal:1, progress:()=>userState.topicsCompleted, cond:s=>s.topicsCompleted>=1},
  {id:'tenTopics',label:'10 Topics',emoji:'🎯',desc:'Complete 10 topics.', goal:10, progress:()=>userState.topicsCompleted, cond:s=>s.topicsCompleted>=10},
  {id:'fiftyPts',label:'50 Points',emoji:'💎',desc:'Earn 50 total points.', goal:50, progress:()=>userState.points, cond:s=>s.points>=50},
  {id:'streak3',label:'3 Day Streak',emoji:'🔥',desc:'Maintain a 3 day streak.', goal:3, progress:()=>userState.streak, cond:s=>s.streak>=3},
  {id:'anim5',label:'Animation Explorer',emoji:'🎞️',desc:'View 5 animations total.', goal:5, progress:()=>getMetric('animationsViewedTotal'), cond:()=>getMetric('animationsViewedTotal')>=5},
  {id:'game5',label:'Mini-Game Champ',emoji:'🕹️',desc:'Win 5 mini-games total.', goal:5, progress:()=>getMetric('gamesWonTotal'), cond:()=>getMetric('gamesWonTotal')>=5},
  {id:'projWin',label:'Projectile Pro',emoji:'🏹',desc:'Score a hit in the projectile game.', goal:1, progress:()=> localStorage.getItem('projGameBonusAwarded')?1:0, cond:()=> !!localStorage.getItem('projGameBonusAwarded')}
];
function checkBadges(){ BADGES.forEach(b=>{ if(!userState.badges.includes(b.id) && b.cond(userState)) userState.badges.push(b.id); }); saveState(); }

let badgeFilter = localStorage.getItem('badgeFilter')||'all';
function renderBadgeFilters(){ const c=document.getElementById('badgeFilters'); if(!c) return; const opts=[{id:'all',label:'All'},{id:'unlocked',label:'Unlocked'},{id:'locked',label:'Locked'}]; c.innerHTML=opts.map(o=>`<button class="chip ${badgeFilter===o.id?'active':''}" data-filter="${o.id}">${o.label}</button>`).join(''); c.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{ badgeFilter=b.getAttribute('data-filter'); localStorage.setItem('badgeFilter',badgeFilter); renderBadges(); renderBadgeFilters(); }); }
function renderBadges(){ const c=document.getElementById('badgeContainer'); if(!c) return; const unlocked=new Set(userState.badges); const items=BADGES.filter(b=> badgeFilter==='all' || (badgeFilter==='unlocked' && unlocked.has(b.id)) || (badgeFilter==='locked' && !unlocked.has(b.id)) ); c.innerHTML=items.map(b=>{
  const isOn = unlocked.has(b.id); const cur=b.progress? b.progress(): (isOn?1:0); const goal=b.goal||1; const pct=Math.min(100, Math.round(cur/goal*100));
  return `<div class='badge-card ${isOn?'':'dim'}'>
    <div class='emoji'>${b.emoji}</div>
    <div class='badge-main'>
      <div class='badge-title' style='font-weight:800'>${b.label} ${isOn?'<span class="mini" style="color:var(--success, #22c55e)">Unlocked</span>':''}</div>
      <div class='badge-desc small dim'>${b.desc||''}</div>
      <div class='badge-progress' style='margin-top:6px;height:8px;background:var(--bg-alt);border-radius:6px;overflow:hidden'><span style='display:block;height:100%;width:${pct}%;background:linear-gradient(90deg,#60a5fa,#2563eb)'></span></div>
      <div class='small dim'>${Math.min(cur,goal)} / ${goal}</div>
    </div>
  </div>`; }).join(''); }

// Event hook from topic interactions
function notifyEvent(ev){ if(ev==='animationViewed'){ incMetric('animationsViewedToday',1); incMetric('animationsViewedTotal',1); }
  else if(ev==='gameWon'){ incMetric('gamesWonToday',1); incMetric('gamesWonTotal',1); }
  else if(ev==='topicCompleted'){ incMetric('topicsCompletedToday',1); }
  renderQuests(); checkBadges(); celebrateNewBadges(); renderBadges(); saveState(); }
window.notifyEvent = notifyEvent;

// Celebration overlay & confetti
function ensureCelebrationLayer(){ let layer=document.getElementById('celebrateLayer'); if(layer) return layer; layer=document.createElement('div'); layer.id='celebrateLayer'; layer.style.cssText='position:fixed;inset:0;display:none;align-items:center;justify-content:center;z-index:9999;background:rgba(0,0,0,0.25)'; layer.innerHTML=`<div style="background:#0b1321;border:1px solid #2a3b52;border-radius:16px;padding:16px 18px;box-shadow:0 8px 24px rgba(0,0,0,.4);display:flex;gap:12px;align-items:center;position:relative">
  <canvas id="confetti" width="360" height="180" style="position:absolute;inset:-24px;-webkit-mask-image:radial-gradient(#000,transparent);mask-image:radial-gradient(#000,transparent);"></canvas>
  <div style="font-size:1.6rem">🎉</div>
  <div>
    <div id="celTitle" style="font-weight:900;margin-bottom:2px">Congrats!</div>
    <div id="celSubtitle" class="small dim">You unlocked a reward</div>
  </div>
  <button id="celClose" class="btn small" style="margin-left:10px">Close</button>
</div>`; document.body.appendChild(layer); const btn=layer.querySelector('#celClose'); btn.addEventListener('click',()=>{ hideCelebration(); });
  layer.addEventListener('click',(e)=>{ if(e.target===layer) hideCelebration(); });
  return layer; }
let lastCelebrationAt = 0; let celebrateAutoTimer=null;
function confettiBurst(canvas){ const ctx=canvas.getContext('2d'); const W=canvas.width, H=canvas.height; const parts=Array.from({length:80}, ()=>({x:Math.random()*W,y:-10-Math.random()*H,vx:-1+Math.random()*2,vy:2+Math.random()*3,size:2+Math.random()*3,color:`hsl(${Math.floor(Math.random()*360)},80%,60%)`,rot:Math.random()*Math.PI,vr:(-0.1+Math.random()*0.2)})); let raf; function draw(){ ctx.clearRect(0,0,W,H); parts.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; p.rot+=p.vr; if(p.y>H+10){ p.y=-10; p.x=Math.random()*W; } ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot); ctx.fillStyle=p.color; ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size); ctx.restore(); }); raf=requestAnimationFrame(draw);} draw(); setTimeout(()=>{ cancelAnimationFrame(raf); }, 2500); }
function hideCelebration(){ const layer=document.getElementById('celebrateLayer'); if(!layer) return; layer.style.display='none'; if(celebrateAutoTimer){ clearTimeout(celebrateAutoTimer); celebrateAutoTimer=null; } }
function celebrate(title, subtitle){ const layer=ensureCelebrationLayer(); const t=layer.querySelector('#celTitle'); const s=layer.querySelector('#celSubtitle'); const c=layer.querySelector('#confetti'); t.textContent=title||'Congratulations!'; s.textContent=subtitle||''; layer.style.display='flex'; confettiBurst(c); const snd=document.getElementById('celebrateSound'); if(snd){ try{ snd.currentTime=0; snd.play().catch(()=>{});}catch(e){} } lastCelebrationAt=Date.now(); if(celebrateAutoTimer){ clearTimeout(celebrateAutoTimer);} celebrateAutoTimer=setTimeout(()=>{ hideCelebration(); }, 2800); }

// Detect newly unlocked badges and celebrate
let lastBadgeSetJSON = localStorage.getItem('lastBadgeSnapshot')||'[]';
function celebrateNewBadges(){ const snapshot=new Set(JSON.parse(lastBadgeSetJSON)); const now=new Set(userState.badges); let foundNew=null; now.forEach(id=>{ if(!snapshot.has(id)) foundNew=id; }); if(foundNew){ const b=BADGES.find(x=>x.id===foundNew); celebrate('Badge Unlocked', b? b.label: 'New Badge'); }
  lastBadgeSetJSON = JSON.stringify(Array.from(now)); localStorage.setItem('lastBadgeSnapshot', lastBadgeSetJSON);
}

// ---- Added subject progress helpers & enhanced rendering ----
function subjectProgress(subjectId){
  const subj=CURRICULUM[subjectId]; if(!subj) return {total:0,completed:0};
  let total=0; let completed=0;
  Object.keys(subj).forEach(g=>{const chapters=subj[g]; Object.keys(chapters).forEach(ch=>{const topics=chapters[ch]; topics.forEach(t=>{total++; const key=`topicAward_${subjectId}_${g}_${ch}_${t}`; if(localStorage.getItem(key)) completed++;});});});
  return {total,completed,percent: total? Math.round((completed/total)*100):0};
}

function randomTopicFromSubject(subjectId){
  const subj=CURRICULUM[subjectId]; if(!subj) return null;
  const grades=Object.keys(subj); const g=grades[Math.floor(Math.random()*grades.length)];
  const chapters=Object.keys(subj[g]); const ch=chapters[Math.floor(Math.random()*chapters.length)];
  const topics=subj[g][ch]; const topic=topics[Math.floor(Math.random()*topics.length)];
  return {grade:g,chapter:ch,topic};
}

function renderSubjects(){
  const wrap=document.getElementById('subjectIcons'); if(!wrap) return;
  wrap.classList.add('subject-cards');
  wrap.innerHTML=SUBJECTS.map(s=>{
    const prog=subjectProgress(s.id);
    return `<div class="subject-card ${selectedSubject===s.id?'active':''}" tabindex="0" data-sub="${s.id}">
      <div class="sc-top">
        <div class="sc-icon">${s.icon}</div>
        <div class="sc-label">${s.label}</div>
      </div>
      <div class="sc-progress" aria-label="${prog.completed} of ${prog.total} topics completed">
        <div class="bar"><span style="width:${prog.percent}%"></span></div>
        <div class="pct">${prog.percent}%</div>
      </div>
      <div class="sc-actions">
        <button class="mini-act enter" data-act="enter" title="Enter ${s.label}">Enter</button>
        <button class="mini-act cont" data-act="continue" title="Continue where you left">▶</button>
        <button class="mini-act surprise" data-act="surprise" title="Surprise me">❓</button>
      </div>
    </div>`;
  }).join('');
  // Event wiring
  wrap.querySelectorAll('.subject-card').forEach(card=>{
    card.addEventListener('click',e=>{ if(e.target.closest('.mini-act')) return; selectSubject(card.dataset.sub); });
    card.addEventListener('keydown',e=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); selectSubject(card.dataset.sub);} });
    card.querySelectorAll('.mini-act').forEach(btn=>btn.addEventListener('click',e=>{
      e.stopPropagation(); const act=btn.dataset.act; const id=card.dataset.sub; playClick();
      if(act==='enter'){ selectSubject(id); }
      else if(act==='continue'){ selectSubject(id); // attempt resume using last stored grade/chapter
        const resumeKey=`resume_${id}`; const data=localStorage.getItem(resumeKey); if(data){ try{ const {g,ch}=JSON.parse(data); if(CURRICULUM[id][g] && CURRICULUM[id][g][ch]){ selectedGrade=g; selectedChapter=ch; renderFlow(); }}catch{} }
      }
      else if(act==='surprise'){ const pick=randomTopicFromSubject(id); if(pick){ selectedSubject=id; selectedGrade=pick.grade; selectedChapter=pick.chapter; renderFlow(); setTimeout(()=>{ if(typeof completeTopic==='function'){ completeTopic(pick.topic);} },150);} }
    }));
  });
}

function selectSubject(id){ selectedSubject=id; selectedGrade=null; selectedChapter=null; renderSubjects(); renderFlow(); }
// (resume logic for old inline flow removed after multi-page split)

/* ...existing code... */
// 4. Curriculum core (topics logic lives in topics.js)
const CURRICULUM={
  science:{
    '6':{'Introduction to Science':['Safety','Lab Tools']},
    '7':{'General Science':['Matter','Energy']},
    '8':{'Physics Fundamentals':['Motion','Force']},
    '9':{'Physical Science':['Work','Power']},
    '10':{'Advanced Physics':['Waves','Electricity']},
    '11':{'Physics Mechanics':['Kinematics','Laws of Motion']},
    '12':{'Modern Physics':['Relativity','Quantum Intro']}
  },
  math:{
    '6':{'Numbers':['Integers','Fractions']},
    '7':{'Algebra Basics':['Expressions','Linear Patterns']},
    '8':{'Algebra':['Linear Equations','Simultaneous Equations']},
    '9':{'Geometry':['Triangles','Circles']},
    '10':{'Trigonometry':['Ratios','Identities']},
    '11':{'Calculus Intro':['Limits','Derivatives']},
    '12':{'Advanced Calc':['Integrals','Applications']}
  },
  technology:{
    '6':{'Computers':['Hardware','Software']},
    '7':{'Coding Basics':['Logic','Loops']},
    '8':{'Web Basics':['HTML','CSS']},
    '9':{'Programming':['JavaScript','Functions']},
    '10':{'Data Concepts':['Arrays','Objects']},
    '11':{'App Dev':['Architecture','APIs']},
    '12':{'Advanced Tech':['AI Intro','Databases']}
  },
  engineering:{
    '6':{'Design Thinking':['Empathize','Prototype']},
    '7':{'Simple Machines':['Levers','Pulleys']},
    '8':{'Mechanics':['Force','Balance']},
    '9':{'Structures':['Beams','Trusses']},
    '10':{'Electronics':['Circuits','Components']},
    '11':{'Systems':['Feedback','Control']},
    '12':{'Sustainable Eng':['Energy','Materials']}
  }
};

const SUBJECTS=[
  {id:'science',label:'Science',icon:'🧪'},
  {id:'math',label:'Math',icon:'➗'},
  {id:'technology',label:'Technology',icon:'💻'},
  {id:'engineering',label:'Engineering',icon:'⚙️'}
];

let selectedSubject=null,selectedGrade=null,selectedChapter=null; // restored inline navigation
function resetFlow(){selectedGrade=null; selectedChapter=null; renderFlow();}
function renderFlow(){
  const flow=document.getElementById('flowContainer'); if(!flow)return; flow.innerHTML='';
  if(!selectedSubject){ flow.innerHTML='<p class="dim small">Select a subject to begin.</p>'; return; }
  const subjData=CURRICULUM[selectedSubject];
  if(!selectedGrade){
    flow.innerHTML='<h3>Select Grade</h3><div class="chip-row">'+Object.keys(subjData).map(g=>`<button class='chip' data-grade='${g}'>${g}</button>`).join('')+'</div>';
    flow.querySelectorAll('[data-grade]').forEach(b=>b.onclick=()=>{ selectedGrade=b.dataset.grade; playClick(); renderFlow(); });
    return;
  }
  const gradeData=subjData[selectedGrade];
  if(!selectedChapter){
    flow.innerHTML=`<div class='breadcrumbs'><button id='backToGrades' class='mini'>&larr; Grades</button></div><h3>Chapters (Grade ${selectedGrade})</h3><div class='chip-row'>`+Object.keys(gradeData).map(ch=>`<button class='chip' data-ch='${ch}'>${ch}</button>`).join('')+'</div>';
    flow.querySelector('#backToGrades').onclick=()=>{ selectedGrade=null; playClick(); renderFlow(); };
    flow.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{ selectedChapter=b.dataset.ch; playClick(); renderFlow(); });
    return;
  }
  const topics=gradeData[selectedChapter];
  flow.innerHTML=`<div class='breadcrumbs'><button id='backToChapters' class='mini'>&larr; Chapters</button> <span>${selectedChapter}</span></div><h3>Topics</h3><div class='chip-row'>${topics.map(t=>`<button class='chip topic-chip' data-topic='${t}'>${t}</button>`).join('')}</div><p class='small dim'>Click a topic to open resources.</p>`;
  flow.querySelector('#backToChapters').onclick=()=>{ selectedChapter=null; playClick(); renderFlow(); };
  flow.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>{ if(typeof completeTopic==='function'){ completeTopic(b.dataset.topic);} else { console.warn('topics.js not loaded'); }});
  const key=`resume_${selectedSubject}`; localStorage.setItem(key, JSON.stringify({g:selectedGrade,ch:selectedChapter}));
}

// 5. Streak logic
function updateStreak(){const todayStr=new Date().toDateString(); const last=userState.lastActive; if(!last){userState.streak=1;} else {const diff=(new Date(todayStr)-new Date(last))/(1000*60*60*24); if(diff===1) userState.streak+=1; else if(diff>1) userState.streak=1;} userState.lastActive=todayStr; streakDays=userState.streak; saveState();}
function renderStreak(){const box=document.getElementById('streakBox'); if(box){box.textContent=t('streak.today').replace('{d}',userState.streak);} }

// 6. Leaderboard (demo overlay)
// Leaderboard with all-time vs weekly tabs, podium, deltas
function getMockPlayers(){
  const key='lbPlayersV2';
  const exist=localStorage.getItem(key);
  if(exist){ try{ return JSON.parse(exist);}catch{}}
  // Seed with fun names and random weekly points; all-time higher base
  const seeded=[
    {name:'Aditi', all: 420, week: 55, avatar:'🦉'},
    {name:'Rahul', all: 380, week: 48, avatar:'🦊'},
    {name:'Sara',  all: 300, week: 40, avatar:'🐼'},
    {name:'Ishan', all: 260, week: 34, avatar:'🦁'},
    {name:'Maya',  all: 220, week: 28, avatar:'🦋'},
    {name:'Anaya', all: 180, week: 22, avatar:'🐨'}
  ];
  localStorage.setItem(key, JSON.stringify(seeded));
  return seeded;
}
function saveMockPlayers(p){ localStorage.setItem('lbPlayersV2', JSON.stringify(p)); }
function getPlayerMe(){ return {name:'You', all:userState.points, week:getMetric('pointsWeek')||0, avatar:'⭐'}; }
let lbScope= localStorage.getItem('lbScope')||'all'; // 'all' | 'week'
function setLbScope(s){ lbScope=s; localStorage.setItem('lbScope',s); renderLeaderboard(); }
function rankPlayers(scope){ const others=getMockPlayers(); const me=getPlayerMe(); const data=[...others, me].map(p=>({
  name:p.name, avatar:p.avatar||'🙂', score: scope==='week'? p.week: p.all
})); data.sort((a,b)=>b.score-a.score); return data; }
function renderPodium(data){ const podium=document.getElementById('lbPodium'); if(!podium) return; const top=data.slice(0,3);
  const medals=['🥈','🥇','🥉']; // visually lift 1st via CSS .first
  podium.innerHTML = top.map((p,i)=>`<div class="pod ${i===1?'first':''}"><div class="medal">${medals[i]}</div><div class="avatar" style="font-size:2rem">${p.avatar}</div><div class="name">${p.name}</div><div class="score">${p.score} pts</div></div>`).join('');
}
function renderLeaderboard(){ const list=document.getElementById('leaderboardList'); if(!list) return; const data=rankPlayers(lbScope);
  renderPodium(data);
  list.innerHTML = data.map((u,i)=>{
    const arrow = u.name==='You' ? '<span class="rank-delta up">▲</span>' : '';
    return `<li><span class='pos'>${i+1}</span><span style="display:flex;align-items:center;gap:8px"><span style="font-size:1.2rem">${u.avatar||'🙂'}</span>${u.name}</span><span class='pts'>${u.score} ${arrow}</span></li>`;
  }).join('');
  // micro: celebrate if user reaches podium, but not on initial page load per scope
  const meIndex = data.findIndex(x=>x.name==='You');
  const scopeKey = lbScope==='week' ? 'week' : 'all';
  const bestKey = `meBestRank_${scopeKey}`;
  const initKey = `lbInit_${scopeKey}`;
  const inited = localStorage.getItem(initKey)==='1';
  const lastBest = parseInt(localStorage.getItem(bestKey)||'99',10);
  if(!inited){
    localStorage.setItem(initKey,'1');
    const curr = meIndex>-1 ? (meIndex+1) : 99;
    localStorage.setItem(bestKey, String(curr));
    return; // skip celebration on first render
  }
  // throttle podium cheer if another celebration just fired (e.g., from claim)
  if(meIndex>-1 && meIndex<3 && (meIndex+1) < lastBest){
    const dt=Date.now()-lastCelebrationAt;
    if(dt>1200){ celebrate('Podium Achieved', `Rank #${meIndex+1}`); }
    else { setTimeout(()=>{ celebrate('Podium Achieved', `Rank #${meIndex+1}`); }, 1200-dt+200); }
  }
  localStorage.setItem(bestKey, String(Math.min(lastBest, meIndex+1)));
}
function wireLbTabs(){ const all=document.getElementById('tabAllTime'); const week=document.getElementById('tabWeek'); if(!all||!week) return; const sync=()=>{
  all.classList.toggle('active', lbScope==='all'); all.setAttribute('aria-selected', lbScope==='all');
  week.classList.toggle('active', lbScope==='week'); week.setAttribute('aria-selected', lbScope==='week');
}; all.onclick=()=>{ setLbScope('all'); sync(); };
  week.onclick=()=>{ setLbScope('week'); sync(); };
  sync();
}

// 7. Optional login modal (kept for future use)
const LOGIN_ENABLED=true; const LOGIN_REQUIRED=false; // (not enforced)
function initLoginModal(){/* intentionally minimal now; standalone login page handles auth */}

// 8. Mini animated background preview
function initMiniGame(){const canvas=document.getElementById('miniGameCanvas'); if(!canvas)return; const ctx=canvas.getContext('2d'); const particles=Array.from({length:26},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:2+Math.random()*3,vx:-1+Math.random()*2,vy:-1+Math.random()*2})); function step(){ctx.clearRect(0,0,canvas.width,canvas.height); particles.forEach(p=>{p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>canvas.width)p.vx*=-1; if(p.y<0||p.y>canvas.height)p.vy*=-1; ctx.beginPath(); const g=ctx.createRadialGradient(p.x,p.y,1,p.x,p.y,p.r); g.addColorStop(0,'#fff'); g.addColorStop(1,'rgba(255,255,255,0)'); ctx.fillStyle=g; ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();}); requestAnimationFrame(step);} step(); }

// 9. Utility
function playClick(){const a=document.getElementById('clickSound'); if(!a)return; a.currentTime=0; a.play().catch(()=>{});} 
function registerSW(){ if('serviceWorker' in navigator){ navigator.serviceWorker.register('sw.js').catch(()=>{});} }

// 10. Bootstrap
function init(){populateLangSelect(); initTheme(); resetDailyIfNeeded(); updateStreak(); checkBadges(); celebrateNewBadges(); renderUnclaimed(); renderBadgeFilters(); renderBadges(); renderQuests(); wireLbTabs(); renderLeaderboard(); renderSubjects(); renderFlow(); renderStreak(); translatePage(); initMiniGame(); if(LOGIN_ENABLED) initLoginModal(); initAssistant(); registerSW(); const yearEl=document.getElementById('year'); if(yearEl) yearEl.textContent=new Date().getFullYear(); const explore=document.getElementById('exploreSubjects'); const start=document.getElementById('startLearning'); if(explore){ explore.onclick=()=>{ document.getElementById('subjects').scrollIntoView({behavior:'smooth'}); playClick(); }; } if(start){ start.onclick=()=>{ playClick(); location.href='learn.html'; }; } }

// --- Learning Assistant ---
let currentTopic=null; // updated by topics.js via window.setCurrentTopic
window.setCurrentTopic=(t)=>{ currentTopic=t; localStorage.setItem('lastTopic',t||''); };
function getCurrentTopic(){ return currentTopic || localStorage.getItem('lastTopic') || ''; }

const KB={
  'Projectile Motion':{
    intro:'Projectile motion combines horizontal constant velocity and vertical acceleration due to gravity. The path is parabolic.',
    steps:['Split motion into x and y components.','Use vx = v0 cosθ and vy0 = v0 sinθ.','Time of flight: T = 2 v0 sinθ / g.','Range: R = v0^2 sin(2θ) / g.','Peak height: H = (v0^2 sin^2θ)/(2g).'],
    example:{given:'v0 = 40 m/s, θ = 45°, g = 9.8', ask:'Find range R', solve:'R = v0² sin(2θ)/g = 1600 * sin(90)/9.8 ≈ 163.3 m'},
    solvers:['proj']
  },
  'Second Law':{
    intro:'Newton’s Second Law: F = m a. Acceleration is proportional to net force and inversely proportional to mass.',
    steps:['Identify all forces and find net F.','Use a = F/m to compute acceleration.','Direction of a matches net force.'],
    example:{given:'F = 30 N, m = 5 kg', ask:'Find a', solve:'a = 30/5 = 6 m/s²'},
    solvers:['fma']
  },
  'Momentum':{
    intro:'Momentum p = m v. In closed systems total momentum is conserved.',
    steps:['Compute p1=m1 v1 and p2=m2 v2.','Set total before = total after for collisions.'],
    example:{given:'m=4 kg, v=3 m/s', ask:'Find p', solve:'p = 4*3 = 12 kg·m/s'},
    solvers:['mom']
  },
  'Free Body Diagram':{
    intro:'FBDs list all external forces acting on an object. Draw vectors for weight, normal, friction, applied, etc.',
    steps:['Isolate the object.','Show gravity (W), normal (N), and other forces.','Choose axes aligned with motion or incline.'],
    example:{given:'Block on table at rest', ask:'Which forces?', solve:'Weight and Normal (equal magnitude, opposite directions).'},
    solvers:[]
  },
  'Inertia':{
    intro:'Inertia is resistance to changes in motion; proportional to mass.',
    steps:['Higher mass → greater inertia.','Object at rest stays at rest unless acted on by net force.'],
    example:{given:'Ball (1 kg) vs Crate (8 kg)', ask:'Which has more inertia?', solve:'Crate (8 kg).'},
    solvers:[]
  }
};
function defaultHelp(){ return {intro:'Tell me what’s confusing. I can show formulas, steps, or examples.', steps:['Share your goal (e.g., “how to get range”).','Say what you’ve tried.','Use the mini-solvers below for quick checks.'], example:null, solvers:['proj','fma','mom']}; }
function renderChips(){ const c=document.getElementById('assistantChips'); if(!c) return; const topics=['Projectile Motion','Second Law','Momentum','Free Body Diagram','Inertia']; c.innerHTML=topics.map(t=>`<button class='assistant-chip' data-topic="${t}">${t}</button>`).join(''); c.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>{ showAssistant(t); }); }
function solverHTML(kind){ if(kind==='proj'){ return `<div class='assistant-section'><div><strong>Projectile Solver</strong></div><div class='assistant-two'><label>v₀ (m/s)<input id='sv_v0' type='number' value='40'></label><label>θ (deg)<input id='sv_theta' type='number' value='45'></label><label>g (m/s²)<input id='sv_g' type='number' value='9.8'></label><div><button id='sv_calc'>Compute</button><div id='sv_out' class='small dim'></div></div></div></div>`; }
  if(kind==='fma'){ return `<div class='assistant-section'><div><strong>F = m a</strong></div><div class='assistant-two'><label>F (N)<input id='sf_F' type='number' value='30'></label><label>m (kg)<input id='sf_m' type='number' value='5'></label><div><button id='sf_calc'>Compute a</button><div id='sf_out' class='small dim'></div></div></div></div>`; }
  if(kind==='mom'){ return `<div class='assistant-section'><div><strong>Momentum p = m v</strong></div><div class='assistant-two'><label>m (kg)<input id='sm_m' type='number' value='4'></label><label>v (m/s)<input id='sm_v' type='number' value='3'></label><div><button id='sm_calc'>Compute p</button><div id='sm_out' class='small dim'></div></div></div></div>`; }
  return '';
}
function wireSolvers(kb){ setTimeout(()=>{ if((kb.solvers||[]).includes('proj')){ const v0=document.getElementById('sv_v0'), th=document.getElementById('sv_theta'), g=document.getElementById('sv_g'), out=document.getElementById('sv_out'); const btn=document.getElementById('sv_calc'); if(btn){ btn.onclick=()=>{ const v=+v0.value||0, a=(+th.value||0)*Math.PI/180, gg=+g.value||9.8; const R=(v*v*Math.sin(2*a))/gg; const T=(2*v*Math.sin(a))/gg; const H=(v*v*Math.sin(a)*Math.sin(a))/(2*gg); out.textContent=`Range ≈ ${R.toFixed(2)} m | Time ≈ ${T.toFixed(2)} s | Peak ≈ ${H.toFixed(2)} m`; }; }}
  if((kb.solvers||[]).includes('fma')){ const F=document.getElementById('sf_F'), m=document.getElementById('sf_m'), o=document.getElementById('sf_out'), b=document.getElementById('sf_calc'); if(b){ b.onclick=()=>{ const a=(+F.value||0)/(+m.value||1); o.textContent=`a = ${a.toFixed(2)} m/s²`; }; }}
  if((kb.solvers||[]).includes('mom')){ const mm=document.getElementById('sm_m'), vv=document.getElementById('sm_v'), oo=document.getElementById('sm_out'), bb=document.getElementById('sm_calc'); if(bb){ bb.onclick=()=>{ const p=(+mm.value||0)*(+vv.value||0); oo.textContent=`p = ${p.toFixed(2)} kg·m/s`; }; }} }, 0);
}
function renderAssistantContent(topic){ const kb = KB[topic] || defaultHelp(); const c=document.getElementById('assistantContent'); if(!c) return; const steps = (kb.steps||[]).map(s=>`<li>${s}</li>`).join(''); const ex = kb.example? `<div class='assistant-section'><div><strong>Example</strong></div><div class='small'>Given: ${kb.example.given}</div><div class='small'>Ask: ${kb.example.ask}</div><div class='small'>Solve: ${kb.example.solve}</div></div>` : '';
  const sol = (kb.solvers||[]).map(solverHTML).join('');
  c.innerHTML = `<div class='assistant-section'><div><strong>${topic||'How can I help?'}</strong></div><div class='small dim'>${kb.intro}</div></div><div class='assistant-section'><div><strong>Steps</strong></div><ol class='small'>${steps}</ol></div>${ex}${sol}`;
  wireSolvers(kb);
}
function showAssistant(topic){ const wrap=document.getElementById('assistantWrap'); if(!wrap) return; wrap.style.display='flex'; wrap.setAttribute('aria-hidden','false'); renderChips(); renderAssistantContent(topic||getCurrentTopic()||'How can I help?'); }
function hideAssistant(){ const wrap=document.getElementById('assistantWrap'); if(!wrap) return; wrap.style.display='none'; wrap.setAttribute('aria-hidden','true'); }
function initAssistant(){ const fab=document.getElementById('assistantFab'); const close=document.getElementById('assistantClose'); const ask=document.getElementById('assistantAsk'); const input=document.getElementById('assistantQuery'); if(fab){ fab.onclick=()=>{ playClick(); showAssistant(); }; } if(close){ close.onclick=()=>{ hideAssistant(); }; }
  if(ask){ ask.onclick=()=>{ const q=(input.value||'').trim(); const topicMap={range:'Projectile Motion', projectile:'Projectile Motion', acceleration:'Second Law', force:'Second Law', momentum:'Momentum', fbd:'Free Body Diagram', inertia:'Inertia'}; let picked=''; Object.keys(topicMap).forEach(k=>{ if(q.toLowerCase().includes(k)) picked=topicMap[k]; }); renderAssistantContent(picked||getCurrentTopic()||'How can I help?'); } }
  document.addEventListener('keydown',(e)=>{ if((e.key==='a'||e.key==='A') && !e.ctrlKey && !e.metaKey){ showAssistant(); } if(e.key==='Escape'){ hideAssistant(); } });
}
document.addEventListener('DOMContentLoaded',init);
