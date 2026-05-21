// Chapters page logic (now supports backend data with fallback to static CURRICULUM)
(function(){
  function qs(k){return new URLSearchParams(location.search).get(k);}  
  const subject=qs('subject');
  const grade=qs('grade');
  const container=document.getElementById('chapterList');
  const title=document.getElementById('chaptersTitle');
  const info=document.getElementById('chapterInfo');
  if(!subject || !grade){ container.innerHTML='<p class="small">Missing parameters. Try <a href="chapters.html?subject=math&grade=6">Math Grade 6</a>.</p>'; return; }
  title.textContent=`${subject.toUpperCase()} • Grade ${grade} Chapters`;
  info.textContent='Select a chapter card. Actions: Open, New Tab, Surprise Topic.';

  function normalizeSubject(s){
    const v=String(s||'').toLowerCase();
    if(['math','mathematics','maths'].includes(v)) return 'math';
    if(['science','sci'].includes(v)) return 'science';
    if(['technology','tech','cs','it','computer','computers'].includes(v)) return 'technology';
    return v;
  }
  const subjectSlug = normalizeSubject(subject);

  async function fetchChaptersBackend(){
    try{
      const res = await fetch(`api/curriculum/chapters.php?subject=${encodeURIComponent(subjectSlug)}&grade=${encodeURIComponent(grade)}`, {credentials:'include'});
      if(!res.ok) return null; const data = await res.json();
      if(!Array.isArray(data) || data.length===0) return null;
      return data; // [{id,title,order_index}]
    }catch{ return null; }
  }

  function renderFallbackFromStatic(){
    if(!(window.CURRICULUM && CURRICULUM[subject] && CURRICULUM[subject][grade])){ container.innerHTML='<p>No chapters found.</p>'; return; }
    const data = CURRICULUM[subject][grade];
    // Update title with count
    try{ const count=Object.keys(data).length; title.textContent=`${subject.toUpperCase()} • Grade ${grade} Chapters (${count})`; }catch{}
    function chapterProgress(ch){ const topics=data[ch]||[]; let done=0; topics.forEach(t=>{ const key=`topicAward_${subject}_${grade}_${ch}_${t}`; if(localStorage.getItem(key)) done++; }); return {done,total:topics.length,pct: topics.length? Math.round(done/topics.length*100):0}; }
    container.classList.add('chapter-card-grid');
    container.innerHTML=Object.keys(data).map(ch=>{ const prog=chapterProgress(ch); return `<div class='chapter-card' data-ch='${ch}'>
      <div class='cc-head'><span class='cc-title'>${ch}</span><span class='cc-pct'>${prog.pct}%</span></div>
      <div class='cc-bar'><span style='width:${prog.pct}%'></span></div>
      <div class='cc-stats small'>${prog.done}/${prog.total} topics</div>
      <div class='cc-actions'>
        <button data-act='open'>Open</button>
        <button data-act='tab' title='Open in new tab'>↗</button>
        <button data-act='surprise' title='Random topic'>❓</button>
      </div>
    </div>`; }).join('');
    container.querySelectorAll('.chapter-card').forEach(card=>{
      const ch=card.dataset.ch;
      card.addEventListener('click',e=>{ if(e.target.closest('.cc-actions')) return; goTopicsStatic(ch); });
      card.querySelectorAll('.cc-actions [data-act]').forEach(btn=>btn.addEventListener('click',e=>{
        e.stopPropagation(); const act=btn.dataset.act;
        if(act==='open') goTopicsStatic(ch);
        else if(act==='tab'){ window.open(`topics.html?subject=${encodeURIComponent(subject)}&grade=${encodeURIComponent(grade)}&chapter=${encodeURIComponent(ch)}`,'_blank'); }
        else if(act==='surprise'){ const list=data[ch]; if(list&&list.length){ const pick=list[Math.floor(Math.random()*list.length)]; window.open(`topics.html?subject=${encodeURIComponent(subject)}&grade=${encodeURIComponent(grade)}&chapter=${encodeURIComponent(ch)}#${encodeURIComponent(pick)}`,'_blank'); } }
      }));
    });
  }

  function renderBackend(chapters){
    // Update title with count
    try{ title.textContent = `${subject.toUpperCase()} • Grade ${grade} Chapters (${chapters.length})`; }catch{}
    container.classList.add('chapter-card-grid');
    container.innerHTML = chapters.map(c=>`
      <div class='chapter-card' data-chid='${c.id}' data-title='${c.title.replace(/'/g,"&apos;")}'>
        <div class='cc-head'><span class='cc-title'>${c.title}</span><span class='cc-pct'> </span></div>
        <div class='cc-bar'><span style='width:0%'></span></div>
        <div class='cc-stats small'>Chapter</div>
        <div class='cc-actions'>
          <button data-act='open'>Open</button>
          <button data-act='tab' title='Open in new tab'>↗</button>
          <button data-act='surprise' title='Random topic'>❓</button>
        </div>
      </div>`).join('');
    container.querySelectorAll('.chapter-card').forEach(card=>{
      const id=card.getAttribute('data-chid'); const chTitle=card.getAttribute('data-title');
      card.addEventListener('click',e=>{ if(e.target.closest('.cc-actions')) return; goTopicsBackend(id, chTitle); });
      card.querySelectorAll('.cc-actions [data-act]').forEach(btn=>btn.addEventListener('click',async (e)=>{
        e.stopPropagation(); const act=btn.dataset.act;
        if(act==='open') { goTopicsBackend(id, chTitle); }
        else if(act==='tab') { window.open(`topics.html?subject=${encodeURIComponent(subject)}&grade=${encodeURIComponent(grade)}&chapterId=${encodeURIComponent(id)}&chapter=${encodeURIComponent(chTitle)}`,'_blank'); }
        else if(act==='surprise'){
          // fetch topics for this chapter and open one
          try{
            const r=await fetch(`api/curriculum/topics.php?chapterId=${encodeURIComponent(id)}`,{credentials:'include'});
            const arr=await r.json(); if(Array.isArray(arr) && arr.length){ const pick=arr[Math.floor(Math.random()*arr.length)].title; window.open(`topics.html?subject=${encodeURIComponent(subject)}&grade=${encodeURIComponent(grade)}&chapterId=${encodeURIComponent(id)}&chapter=${encodeURIComponent(chTitle)}#${encodeURIComponent(pick)}`,'_blank'); }
          }catch{}
        }
      }));
    });
  }

  function goTopicsStatic(ch){ location.href=`topics.html?subject=${encodeURIComponent(subject)}&grade=${encodeURIComponent(grade)}&chapter=${encodeURIComponent(ch)}`; }
  function goTopicsBackend(id, chTitle){ location.href=`topics.html?subject=${encodeURIComponent(subject)}&grade=${encodeURIComponent(grade)}&chapterId=${encodeURIComponent(id)}&chapter=${encodeURIComponent(chTitle)}`; }

  (async function init(){
    const backend = await fetchChaptersBackend();
    if(backend) renderBackend(backend); else renderFallbackFromStatic();
  })();
})();
