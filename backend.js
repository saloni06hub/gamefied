// Lightweight API client for the PHP backend (same-origin under /api)
(function(){
  // Use a relative base so it works under a subfolder (e.g., /gamefied/api)
  const API = 'api';
  async function get(path){
    const res = await fetch(API + path, { credentials:'include' });
    if(!res.ok) throw new Error(`GET ${path} ${res.status}`);
    return res.json();
  }
  async function post(path, body){
    const res = await fetch(API + path, { method:'POST', credentials:'include', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body||{}) });
    if(!res.ok) throw new Error(`POST ${path} ${res.status}`);
    return res.json();
  }
  window.Backend = {
    // Auth
    me: ()=> get('/auth/me.php').then(x=>x.user ?? null),
    login: (username,password)=> post('/auth/login.php',{username,password}),
    register: (username,password)=> post('/auth/register.php',{username,password}),
    logout: ()=> post('/auth/logout.php',{}),
    // Curriculum
    getSubjects: ()=> get('/curriculum/subjects.php'),
    getChapters: (subject,grade)=> get(`/curriculum/chapters.php?subject=${encodeURIComponent(subject)}&grade=${encodeURIComponent(grade)}`),
    getTopics: (chapterId)=> get(`/curriculum/topics.php?chapterId=${encodeURIComponent(chapterId)}`),
    // Progress
    completeTopic: (topicId, score=null)=> post('/topics/complete.php', score==null? {topicId}:{topicId,score}),
    // Rewards
    claimPoints: (amount)=> post('/rewards/claim_points.php',{amount}),
    // Leaderboard
    leaderboard: (period='all')=> get(`/leaderboard/index.php?period=${encodeURIComponent(period)}`)
  };
})();