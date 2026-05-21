// Bridge existing UI with backend data (unclaimed points, leaderboard)
(function(){
  if(!window.Backend){ return; }

  async function renderServerUnclaimed(container){
    try{
      const me = await Backend.me();
      if(!me){ return; }
      const amt = parseInt(me.unclaimed_points||0,10);
      const bal = parseInt(me.points_balance||0,10);
      const el = container || document.getElementById('unclaimedContainer');
      if(!el) return;
      if(amt<=0){ el.innerHTML = `<div class="small dim">Server balance: ${bal} pts</div>`; return; }
      el.innerHTML = `
        <div class="unclaimed" style="display:flex;align-items:center;gap:10px;background:var(--card);border:1.5px solid var(--border);border-radius:14px;padding:10px 12px;box-shadow:var(--shadow)">
          <div style="font-weight:800">Unclaimed (server): <span style="color:#22c55e">+${amt}</span></div>
          <button id="srvClaimAllBtn" class="btn small">Claim All</button>
          <div class="small dim">Balance: ${bal} pts</div>
        </div>`;
      const btn=document.getElementById('srvClaimAllBtn');
      if(btn){ btn.onclick = async ()=>{ try{ await Backend.claimPoints(amt); }catch(e){} renderServerUnclaimed(el); }; }
    }catch(e){ /* ignore */ }
  }

  async function fetchLeaderboard(period){
    try{ return await Backend.leaderboard(period); }catch(e){ return null; }
  }

  function renderLbList(list){
    const listEl=document.getElementById('leaderboardList');
    const podium=document.getElementById('lbPodium');
    if(!listEl||!podium) return;
    const data=Array.isArray(list)?list:[];
    // Podium
    const top=data.slice(0,3);
    podium.innerHTML = top.map((p,i)=>{
      const medals=['🥇','🥈','🥉'];
      const first=i===0?'first':'';
      return `<div class="pod ${first}"><div class="medal">${medals[i]}</div><div class="avatar" style="font-size:2rem">⭐</div><div class="name">${p.name||'Player'}</div><div class="score">${p.score||0} pts</div></div>`;
    }).join('');
    // List
    listEl.innerHTML = data.map((u,i)=>`<li><span class='pos'>${i+1}</span><span>${u.name||'Player'}</span><span class='pts'>${u.score||0}</span></li>`).join('');
  }

  async function initServerLeaderboard(){
    const tabAll=document.getElementById('tabAllTime');
    const tabWeek=document.getElementById('tabWeek');
    if(!tabAll||!tabWeek) return;
    // initial load
    const all=await fetchLeaderboard('all'); if(all) renderLbList(all);
    // wiring
    tabAll.addEventListener('click', async ()=>{ const data=await fetchLeaderboard('all'); if(data) renderLbList(data); });
    tabWeek.addEventListener('click', async ()=>{ const data=await fetchLeaderboard('week'); if(data) renderLbList(data); });
  }

  // Bootstrap on pages where elements exist
  window.addEventListener('load', ()=>{
    // Unclaimed on create.html and rewards.html
    const unclaimed = document.getElementById('unclaimedContainer');
    if(unclaimed){ renderServerUnclaimed(unclaimed); }
    // Leaderboard on create.html
    const lb = document.getElementById('leaderboard');
    if(lb){ initServerLeaderboard(); }
  });
})();
