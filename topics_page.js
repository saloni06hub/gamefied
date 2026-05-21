// Topics page logic
(function(){
  function qs(k){return new URLSearchParams(location.search).get(k);}  
  const subject=qs('subject');
  const grade=qs('grade');
  const chapter=qs('chapter');
  const chapterId=qs('chapterId');
  let backendTopics=null; // [{id,title}]
  // Expose selection globally for topics.js utilities
  try { window.selectedSubject = subject; window.selectedGrade = grade; if(chapter) window.selectedChapter = chapter; } catch {}
  const back=document.getElementById('backToChapters');
  const subjSlug=(s=>{ s=String(s||'').toLowerCase(); if(['mathematics','maths'].includes(s)) return 'math'; if(['science','sci'].includes(s)) return 'science'; if(['technology','tech','cs','it','computer','computers'].includes(s)) return 'technology'; return s; })(subject);
  if(back){ back.href = `chapters.html?subject=${encodeURIComponent(subjSlug||'')}&grade=${encodeURIComponent(grade||'')}`; }
  const listEl=document.getElementById('topicList');
  const flow=document.getElementById('flowContainer');
  const title=document.getElementById('topicsTitle');
  const info=document.getElementById('topicsInfo');
  if(!subject || !grade){ listEl.innerHTML='<p class="small">Missing parameters.</p>'; return; }
  title.textContent=`${chapter || 'Chapter'} • Topics`;
  info.innerHTML='Search or pick a topic card. <span class="small">(Progress auto-saved)</span>';

  // (globals set above for topics.js)

  // Build search + grid
  const searchId='topicSearchInput';
  listEl.innerHTML=`<div class='topic-tools'><input id='${searchId}' placeholder='Search topic...' /><div class='topic-grid' id='topicGrid'></div></div>`;
  const grid=document.getElementById('topicGrid');

  function topicProgressLocal(t, chName){ const key=`topicAward_${subject}_${grade}_${chName}_${t}`; return !!localStorage.getItem(key); }

  function renderStatic(topics, chName, filter=''){
    const f=filter.toLowerCase();
    grid.innerHTML=topics.filter(t=>!f || t.toLowerCase().includes(f)).map(t=>{
      const done=topicProgressLocal(t, chName);
      return `<div class='topic-card ${done?'done':''}' data-topic='${t}'>
        <div class='tc-title'>${t}</div>
        <div class='tc-actions'>
          <button data-act='open' title='Open resources'>▶</button>
          <button data-act='panel' title='Open in side panel'>📂</button>
          <button data-act='play' title='Play game in new tab'>🎮</button>
        </div>
        <div class='tc-badge small'>${done?'Completed':'New'}</div>
      </div>`;
    }).join('');
    wire(chName);
  }

  function renderBackend(topicRows, filter=''){
    const f=filter.toLowerCase();
    grid.innerHTML=topicRows.filter(r=>!f || (r.title||'').toLowerCase().includes(f)).map(r=>{
      const done=false; // server progress integration can mark done later
      return `<div class='topic-card ${done?'done':''}' data-topic='${r.title}' data-topic-id='${r.id}'>
        <div class='tc-title'>${r.title}</div>
        <div class='tc-actions'>
          <button data-act='open' title='Open resources'>▶</button>
          <button data-act='panel' title='Open in side panel'>📂</button>
          <button data-act='play' title='Play game in new tab'>🎮</button>
        </div>
        <div class='tc-badge small'>${done?'Completed':'New'}</div>
      </div>`;
    }).join('');
    wire(chapter || '');
  }

  function wire(chName){
    grid.querySelectorAll('.topic-card').forEach(card=>{
      const name=card.dataset.topic; const id=card.getAttribute('data-topic-id');
      card.addEventListener('click',e=>{ if(e.target.closest('.tc-actions')) return; openTopic(name); });
        card.querySelectorAll('[data-act]').forEach(btn=>btn.addEventListener('click',e=>{ 
          e.stopPropagation(); 
          const act=btn.dataset.act;
          if(act==='play'){
            const qs=(k,v)=> `${k}=${encodeURIComponent(v)}`;
            const url=`game.html?${qs('subject',subject)}&${qs('grade',grade)}&${qs('chapter',chName||chapter)}&${qs('topic',name)}`;
            window.open(url,'_blank');
            return;
          }
          openTopic(name);
        }));
    });
  }

  async function openTopic(name){
    // If loaded from backend and we have a topicId, notify server of completion first (best-effort)
    if(chapterId && Array.isArray(backendTopics)){
      const meta = backendTopics.find(r=>r && r.title===name);
      if(meta && meta.id){
        try{
          await fetch('api/topics/complete.php',{
            method:'POST',
            credentials:'include',
            headers:{'Content-Type':'application/json'},
            body: JSON.stringify({topicId: meta.id})
          });
        }catch{}
      }
    }
    if(typeof completeTopic==='function'){ completeTopic(name);} else { alert('Topic system not loaded'); }
  }

  (async function init(){
    if(chapterId){
      // Backend flow
      try{
        const r = await fetch(`api/curriculum/topics.php?chapterId=${encodeURIComponent(chapterId)}`,{credentials:'include'});
        if(r.ok){ const arr = await r.json(); backendTopics = Array.isArray(arr)?arr:[]; renderBackend(backendTopics); const search=document.getElementById(searchId); search&&search.addEventListener('input',()=>renderBackend(backendTopics, search.value)); return; }
      }catch{}
    }
    // Static fallback
    if(!chapter || !window.CURRICULUM || !(CURRICULUM[subject] && CURRICULUM[subject][grade] && CURRICULUM[subject][grade][chapter])){ grid.innerHTML='<p>No topics.</p>'; return; }
    const topics=CURRICULUM[subject][grade][chapter];
    renderStatic(topics, chapter);
    const search=document.getElementById(searchId); search&&search.addEventListener('input',()=>renderStatic(topics, chapter, search.value));
  })();

  // Deep link via hash (#TopicName)
  if(location.hash){ const target=decodeURIComponent(location.hash.substring(1)); setTimeout(()=>{ const card=[...grid.querySelectorAll('.topic-card')].find(c=>c.dataset.topic===target); if(card){ card.classList.add('pulse'); openTopic(target); } },300); }
})();
