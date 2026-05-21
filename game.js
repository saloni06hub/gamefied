// Standalone game launcher page
(function(){
  function qs(k){return new URLSearchParams(location.search).get(k);}  
  const subject=qs('subject');
  const grade=qs('grade');
  const chapter=qs('chapter');
  const topic=qs('topic');
  const mode=qs('mode'); // optional, e.g., practice|numberline|thermo|war

  const title=document.getElementById('gameTitle');
  const info=document.getElementById('gameInfo');
  const back=document.getElementById('backLink');

  if(!subject || !grade || !chapter || !topic){
    title.textContent='Missing game context';
    info.textContent='Open this page via a topic or the Play button.';
    return;
  }

  // Provide globals expected by topics.js
  window.selectedSubject=subject; window.selectedGrade=grade; window.selectedChapter=chapter;

  // Header + back
  title.textContent = `${topic} • Game`;
  info.textContent = `${subject.toUpperCase()} • Grade ${grade} • ${chapter}`;
  const backUrl = `topics.html?subject=${encodeURIComponent(subject)}&grade=${encodeURIComponent(grade)}&chapter=${encodeURIComponent(chapter)}#${encodeURIComponent(topic)}`;
  back && (back.href = backUrl);

  // Mount the game using existing generators
  const container=document.getElementById('tab_game');
  try{
    container.innerHTML = generateGameHTML(topic);
    initGame(topic);
    // If a mode was requested for Numbers games, try to select it
    if(mode){
      const bar=document.getElementById('numMode');
      if(bar){
        const btn=bar.querySelector(`[data-mode="${mode}"]`);
        if(btn){ btn.click(); }
      }
    }
  }catch(err){
    console.error('Failed to load game page:', err);
    container.innerHTML = `<div class='proj-game'><p><strong>${topic} Quick Quiz</strong></p><div class='small'>Game encountered a problem. Try this quick check instead.</div><div class='controls small'><span>${topic} is important?</span><button id='genTrue'>True</button><button id='genFalse'>False</button></div><p id='genMsg' class='small'></p></div>`;
    const tBtn=document.getElementById('genTrue'); const fBtn=document.getElementById('genFalse'); const msg=document.getElementById('genMsg');
    if(tBtn&&fBtn){ const doneKey='genQuiz_'+topic; const handler=(correct)=>{ if(localStorage.getItem(doneKey)){ msg.textContent='Already answered.'; return;} if(correct){ msg.textContent='Correct! +5 pts'; awardOnce(doneKey,5);} else { msg.textContent='Try again.';} }; tBtn.onclick=()=>handler(true); fBtn.onclick=()=>handler(false); }
  }
})();
