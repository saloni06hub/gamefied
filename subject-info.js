(function(){
  const params=new URLSearchParams(location.search);
  const subject=(params.get('subject')||'physics').toLowerCase();
  const title=document.getElementById('spotTitle');
  const sub=document.getElementById('spotSub');
  const emoji=document.getElementById('spotEmoji');
  const benefits=document.getElementById('spotBenefits');
  const video=document.getElementById('spotVideo');
  const canvas=document.getElementById('subjectCanvas');
  const ctx=canvas.getContext('2d');

  const CONTENT={
    physics:{
      emoji:'🚀',
      title:'Physics is Pure Curiosity',
      sub:'From motion to the cosmos—physics explains how the world works.',
      video:'https://www.youtube.com/watch?v=ZihywtixUYo',
      benefits:[
        'Understand motion, forces, energy, and waves',
        'Build problem‑solving and analytical thinking',
        'Foundation for engineering, astronomy, and more'
      ]
    },
    coding:{
      emoji:'🤖',
      title:'Coding: Your Superpower',
      sub:'Create games, apps, and tools that solve real problems.',
      video:'https://www.youtube.com/watch?v=OAx_6-wdslM',
      benefits:[
        'Automate tasks and build cool projects',
        'Learn logic, creativity, and debugging',
        'High‑demand skill across all fields'
      ]
    },
    math:{
      emoji:'🐵',
      title:'Math Makes Sense of the World',
      sub:'From budgeting to rockets—math is everywhere!',
      video:'https://www.youtube.com/watch?v=V6yixyiJcos',
      benefits:[
        'Strengthen reasoning and precision',
        'Essential for science, finance, and data',
        'Opens doors to advanced studies'
      ]
    },
    engineering:{
      emoji:'⚙️',
      title:'Engineering Shapes the Future',
      sub:'Design, build, and improve systems for people.',
      video:'https://www.youtube.com/watch?v=3o8_E3NOU8Q',
      benefits:[
        'Solve real‑world problems',
        'Blend creativity with science',
        'Impact society with sustainable solutions'
      ]
    }
  };

  const S=CONTENT[subject]||CONTENT.physics;
  emoji.textContent=S.emoji; title.textContent=S.title; sub.textContent=S.sub; video.href=S.video; video.textContent='Watch: '+S.title;
  benefits.innerHTML = S.benefits.map(b=>`<li>${b}</li>`).join('');

  // Lightweight subject animation per subject
  function animPhysics(){ let t=0; function draw(){ ctx.clearRect(0,0,canvas.width,canvas.height); ctx.fillStyle='#08121f'; ctx.fillRect(0,0,canvas.width,canvas.height); // stars
      for(let i=0;i<60;i++){ const x=(i*83+t*0.5)%canvas.width; const y=(i*37)%canvas.height; ctx.fillStyle='rgba(255,255,255,.7)'; ctx.fillRect(x,y,2,2); }
      // rocket
      const y=canvas.height-60-Math.sin(t/20)*30; const x=60+t% (canvas.width-120);
      ctx.fillStyle='#f43f5e'; ctx.fillRect(x,y,30,18); ctx.fillStyle='#fff'; ctx.fillRect(x+22,y+3,6,12); ctx.fillStyle='#f59e0b'; ctx.beginPath(); ctx.moveTo(x,y+18); ctx.lineTo(x-12,y+24); ctx.lineTo(x,y+10); ctx.closePath(); ctx.fill(); t++; requestAnimationFrame(draw);} draw(); }
  function animCoding(){ let t=0; const chars='<>/={}()[];'; function draw(){ ctx.clearRect(0,0,canvas.width,canvas.height); ctx.fillStyle='#0b1220'; ctx.fillRect(0,0,canvas.width,canvas.height); ctx.fillStyle='#1f2937'; ctx.fillRect(20,20,canvas.width-40,canvas.height-40); ctx.font='14px monospace'; for(let i=0;i<80;i++){ const x=30+(i*11)% (canvas.width-60); const y=40+(i*17+t*2)% (canvas.height-80); ctx.fillStyle='rgba(168,85,247,.8)'; ctx.fillText(chars[i%chars.length],x,y);} t++; requestAnimationFrame(draw);} draw(); }
  function animMath(){ let t=0; function draw(){ ctx.clearRect(0,0,canvas.width,canvas.height); ctx.fillStyle='#0b141e'; ctx.fillRect(0,0,canvas.width,canvas.height); ctx.strokeStyle='rgba(59,130,246,.5)'; ctx.beginPath(); for(let x=0;x<canvas.width;x++){ const y=canvas.height/2 + Math.sin((x+t)/30)*40 + Math.cos((x+t)/17)*20; if(x===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);} ctx.stroke(); ctx.fillStyle='#22c55e'; ctx.font='16px monospace'; ctx.fillText('y = sin(x) + cos(x/0.57)', 24, 34); t++; requestAnimationFrame(draw);} draw(); }
  function animEngineering(){ let t=0; function gear(cx,cy,r,teeth){ ctx.save(); ctx.translate(cx,cy); ctx.rotate(t/60); ctx.fillStyle='#334155'; ctx.beginPath(); for(let i=0;i<teeth;i++){ const a=i*2*Math.PI/teeth; const x1=(r-6)*Math.cos(a), y1=(r-6)*Math.sin(a); const x2=(r+6)*Math.cos(a+0.04), y2=(r+6)*Math.sin(a+0.04); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); } ctx.arc(0,0,r,0,Math.PI*2); ctx.fill(); ctx.restore(); }
    function draw(){ ctx.clearRect(0,0,canvas.width,canvas.height); ctx.fillStyle='#0b1320'; ctx.fillRect(0,0,canvas.width,canvas.height); gear(200,180,60,18); gear(280,180,40,14); gear(380,180,50,16); t++; requestAnimationFrame(draw);} draw(); }

  const map={physics:animPhysics,coding:animCoding,math:animMath,engineering:animEngineering}; (map[subject]||animPhysics)();
})();
