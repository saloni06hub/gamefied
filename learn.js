/* Start Learning Hub wiring */
(function(){
  if(!window.CURRICULUM){ console.warn('CURRICULUM missing'); return; }
  // Populate selects
  function fillSubjects(sel){ sel.innerHTML = Object.keys(CURRICULUM).map(id=>`<option value="${id}">${id[0].toUpperCase()+id.slice(1)}</option>`).join(''); }
  function fillGrades(sel,subject){ const grades = Object.keys(CURRICULUM[subject]||{}); sel.innerHTML = grades.map(g=>`<option value="${g}">${g}</option>`).join(''); }
  function initPair(sSel,gSel){ fillSubjects(sSel); fillGrades(gSel, sSel.value); sSel.onchange=()=>fillGrades(gSel, sSel.value); }
  const exS=document.getElementById('ex-subject'); const exG=document.getElementById('ex-grade');
  const utS=document.getElementById('ut-subject'); const utG=document.getElementById('ut-grade');
  const anS=document.getElementById('an-subject'); const anG=document.getElementById('an-grade');
  const qS=document.getElementById('q-subject'); const qG=document.getElementById('q-grade');
  [ [exS,exG],[utS,utG],[anS,anG],[qS,qG] ].forEach(([s,g])=>initPair(s,g));

  // Explore Games: open topics page to a random topic's game
  document.getElementById('btnExplore').onclick = ()=>{
    const s=exS.value, g=exG.value; const chKeys=Object.keys(CURRICULUM[s][g]||{}); if(!chKeys.length) return;
    const ch=chKeys[Math.floor(Math.random()*chKeys.length)]; const topics = CURRICULUM[s][g][ch]||[]; if(!topics.length) return;
    const t=topics[Math.floor(Math.random()*topics.length)];
    location.href = `topics.html?subject=${encodeURIComponent(s)}&grade=${encodeURIComponent(g)}&chapter=${encodeURIComponent(ch)}#${encodeURIComponent(t)}`;
  };

  // Understand a Topic: go to chapters view for subject+grade
  document.getElementById('btnUnderstand').onclick = ()=>{
    const s=utS.value, g=utG.value; location.href = `chapters.html?subject=${encodeURIComponent(s)}&grade=${encodeURIComponent(g)}`;
  };

  // Choose Animation: same as understand (user will pick a chapter, then animation in panel)
  document.getElementById('btnAnimation').onclick = ()=>{
    const s=anS.value, g=anG.value; location.href = `chapters.html?subject=${encodeURIComponent(s)}&grade=${encodeURIComponent(g)}`;
  };

  // Quick Quiz: deep link to a random topic page (game tab is chosen in panel by the user)
  document.getElementById('btnQuiz').onclick = ()=>{
    const s=qS.value, g=qG.value; const chKeys=Object.keys(CURRICULUM[s][g]||{}); if(!chKeys.length) return;
    const ch=chKeys[Math.floor(Math.random()*chKeys.length)]; const topics = CURRICULUM[s][g][ch]||[]; if(!topics.length) return;
    const t=topics[Math.floor(Math.random()*topics.length)];
    location.href = `topics.html?subject=${encodeURIComponent(s)}&grade=${encodeURIComponent(g)}&chapter=${encodeURIComponent(ch)}#${encodeURIComponent(t)}`;
  };

  // Resume
  const note=document.getElementById('resumeNote');
  document.getElementById('btnResume').onclick = ()=>{
    // Try each subject resume key
    const subjects = Object.keys(CURRICULUM);
    for(const s of subjects){
      const data = localStorage.getItem(`resume_${s}`);
      if(data){ try{ const {g,ch}=JSON.parse(data); if(CURRICULUM[s][g] && CURRICULUM[s][g][ch]){ location.href=`topics.html?subject=${encodeURIComponent(s)}&grade=${encodeURIComponent(g)}&chapter=${encodeURIComponent(ch)}`; return; } }catch(e){}
      }
    }
    alert('No recent progress found. Try Explore or Understand first.');
  };
  // Fill resume note preview
  (function(){
    const subjects = Object.keys(CURRICULUM); let found=null;
    for(const s of subjects){ const data=localStorage.getItem(`resume_${s}`); if(data){ try{ const j=JSON.parse(data); found={s,...j}; break; } catch(e){} } }
    if(found){ note.textContent = `Last: ${found.s} • Grade ${found.g} • ${found.ch}`; }
  })();
})();
