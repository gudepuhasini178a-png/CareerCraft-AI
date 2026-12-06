function fileName(inp){if(inp.files[0])document.getElementById('fileMsg').innerText='Selected: '+inp.files[0].name;}
function analyzeFromBuilder(){document.getElementById('anaText').value=`${getData().name}\n${getData().role}\n${getData().contact}\n\nSUMMARY\n${getData().summary}\n\nEDUCATION\n${getData().edu}\n\nSKILLS\n${getData().skills}\n\nPROJECTS\n${getData().proj}`;goTab('analyzer');analyze();}
(function(){let dl=document.getElementById('jobRolesList');if(dl)dl.innerHTML=jobRoles.map(r=>`<option value="${r}">`).join('');})();
function analyze(){
let t=val('anaText');if(t.length<50)return document.getElementById('anaResult').innerHTML='<p class="small">Please paste more text (min 50 characters).</p>';
let low=t.toLowerCase();let score=0;let feeds=[];
let role=val('anaRole')||'Target Role';
let hasEmail=low.includes('@'),hasPhone=/\d{10}/.test(low),hasSkills=/(python|html|css|javascript|java|sql|figma|git|react|node|c\+\+|aws|docker)/.test(low),hasProj=low.includes('project'),hasEdu=/(b\.tech|btech|degree|university|college|intermediate|b\.sc|m\.tech|mba)/.test(low),hasAct=/(built|developed|designed|created|managed|achieved|led|implemented)/.test(low),hasLen=t.length>600;
let checks=[['email',hasEmail,'Email found — good!','Email missing — add Email + Phone.'],['phone',hasPhone,'Phone number found.','Add 10-digit phone number.'],['skills',hasSkills,'Skills found.','Add relevant technical skills.'],['project',hasProj,'Project section found.','Add 1-2 projects.'],['education',hasEdu,'Education found.','Add Degree / College details.'],['action',hasAct,'Strong action words used!','Use Built / Developed / Designed.'],['length',hasLen,'Length is sufficient.','Resume too short — expand Summary + Projects.']];
let okIco=`<svg class="ico" style="color:#22C55E" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>`;
let warnIco=`<svg class="ico" style="color:#E6C78B" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>`;
checks.forEach(c=>{if(c[1]){score+=14;feeds.push(`<div class="feed good">${okIco}${c[2]}</div>`);}else{feeds.push(`<div class="feed bad">${warnIco}${c[3]}</div>`);}});
score=Math.min(98,score);
let sScore=document.getElementById('statScore');if(sScore)sScore.innerText=score+'/100';
let verdict=score>=80?'Excellent! Ready for HR &amp; ATS.':score>=60?'Good! A few refinements will maximize your score.':'Needs improvement — follow the recommendations below.';
let circ=2*Math.PI*44,offset=circ-(score/100)*circ;
let contactPct=(hasEmail?50:0)+(hasPhone?50:0);
let skillsPct=hasSkills?100:20;
let projPct=hasProj?100:15;
let eduPct=hasEdu?100:20;
let impactPct=(hasAct?60:15)+(hasLen?40:10);
document.getElementById('anaResult').innerHTML=`
<div class="score-card">
<div class="scorebox">
<svg width="110" height="110" viewBox="0 0 110 110">
<circle cx="55" cy="55" r="44" fill="none" stroke="rgba(165,180,235,.16)" stroke-width="10"/>
<circle cx="55" cy="55" r="44" fill="none" stroke="#E6C78B" stroke-width="10" stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 55 55)"/>
<text x="55" y="61" text-anchor="middle" fill="#F7E7CE" font-size="24" font-weight="800">${score}</text>
</svg>
<div>
<span style="font-size:11px;letter-spacing:2px;font-weight:800;color:#E6C78B">ATS SCORE FOR ${esc(role.toUpperCase())}</span>
<div style="font-size:20px;font-weight:800;color:#F7E7CE;margin-top:4px">${score} / 100</div>
<p class="small" style="margin-top:4px">${verdict}</p>
</div>
</div>
<div class="bar-chart">
<div class="bar-row"><span>Contact Info</span><div class="bar-track"><div class="bar-fill" style="width:${contactPct}%"></div></div><span>${contactPct}%</span></div>
<div class="bar-row"><span>Skills Match</span><div class="bar-track"><div class="bar-fill" style="width:${skillsPct}%"></div></div><span>${skillsPct}%</span></div>
<div class="bar-row"><span>Projects</span><div class="bar-track"><div class="bar-fill" style="width:${projPct}%"></div></div><span>${projPct}%</span></div>
<div class="bar-row"><span>Education</span><div class="bar-track"><div class="bar-fill" style="width:${eduPct}%"></div></div><span>${eduPct}%</span></div>
<div class="bar-row"><span>Impact &amp; Depth</span><div class="bar-track"><div class="bar-fill" style="width:${impactPct}%"></div></div><span>${impactPct}%</span></div>
</div>
<div class="flow-chart">
<div class="flow-node ${contactPct===100?'ok':''}">1. Contact</div><span class="flow-arrow">→</span>
<div class="flow-node ${hasSkills?'ok':''}">2. Skills</div><span class="flow-arrow">→</span>
<div class="flow-node ${hasProj&&hasEdu?'ok':''}">3. Projects &amp; Edu</div><span class="flow-arrow">→</span>
<div class="flow-node ${score>=80?'ok':''}">4. ATS Ready</div>
</div>
</div>
<div style="margin-top:14px">${feeds.join('')}</div>`;}
function quickQ(q){document.getElementById('chatIn').value=q;askAI();}
function askAI(){
let q=val('chatIn');if(!q)return;let box=document.getElementById('chatBox');box.innerHTML+=`<div class="msg me">${esc(q)}</div>`;document.getElementById('chatIn').value='';
let l=q.toLowerCase();let ans="Great question! For a strong resume: 1) Keep it 1 page, 2) Use action words like Built / Developed, 3) Add 2 projects with results, 4) Match keywords from job description.";
if(l.includes('summary'))ans="Strong summary: 'Motivated CSE student with hands-on experience in web development. Built 2 projects using HTML, CSS, JavaScript and Python. Strong in problem solving. Looking for internship.'";
else if(l.includes('interview'))ans="Top 5 Questions: 1) Tell me about yourself, 2) Explain your project, 3) What is OOP?, 4) HTML vs HTML5?, 5) Where do you see yourself in 5 years? Tip: Explain project as Problem → Solution → Result.";
else if(l.includes('skill'))ans="Best skills in 2026: HTML, CSS, JavaScript, Python, Git, SQL, Problem Solving, Communication.";
else if(l.includes('ats'))ans="To increase ATS: Add Email + Phone, Add Skills matching Job Description, Add 2 Projects, Use Built / Developed, Keep 1 page.";
else if(l.includes('project'))ans="5 Project Ideas: 1) Resume Builder, 2) To-Do App, 3) Weather App, 4) Portfolio, 5) Expense Tracker.";
setTimeout(()=>{box.innerHTML+=`<div class="msg ai">🤖 ${ans}</div>`;box.scrollTop=box.scrollHeight;},400);
}
buildPreview();renderSaved();
