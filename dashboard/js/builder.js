function renderTemplates(){
let fullHtml=templates.map((t,i)=>`<button class="tpl ${i+1===tpl?'on':''}" onclick="selectTemplateAndBuild(${i+1})"><div class="tpl-mini" style="${t.mini}">${t.txt}</div><b>${t.n}</b><p>${t.d}</p><div class="dot" style="background:${t.c}"></div></button>`).join('');
document.getElementById('tplFullGrid').innerHTML=fullHtml;
let qSel=document.getElementById('quickTplSel');
if(qSel)qSel.innerHTML=templates.map((t,i)=>`<option value="${i+1}" ${i+1===tpl?'selected':''}>#${i+1} ${t.n}</option>`).join('');
let badge=document.getElementById('activeTplBadge');
if(badge&&templates[tpl-1])badge.innerText=`Active: #${tpl} ${templates[tpl-1].n}`;
}
renderTemplates();
function goTab(id){show(id);}
function show(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('show'));document.getElementById(id).classList.add('show');window.scrollTo({top:0,behavior:'smooth'});}
function setTpl(n){tpl=n;renderTemplates();buildPreview();}
function selectTemplateAndBuild(n){setTpl(n);goTab('builder');}
function setEdStep(n,btn){
document.querySelectorAll('.step-tab').forEach(b=>b.classList.remove('on'));
if(btn)btn.classList.add('on');
document.querySelectorAll('.ed-pane').forEach(p=>p.classList.remove('on'));
let el=document.getElementById('edStep'+n);if(el)el.classList.add('on');
}
function handlePhoto(inp){
if(!inp.files||!inp.files[0])return;
let r=new FileReader();
r.onload=e=>{
photoData=e.target.result;
let th=document.getElementById('portraitThumb');
if(th)th.innerHTML=`<img src="${photoData}" alt="Portrait">`;
buildPreview();
};
r.readAsDataURL(inp.files[0]);
}
function removePhoto(){
photoData="";
let inp=document.getElementById('photoInput');if(inp)inp.value="";
let th=document.getElementById('portraitThumb');
if(th)th.innerHTML=`<svg class="ico" style="margin:0;width:20px;height:20px;color:#E6C78B" viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`;
buildPreview();
}
let eduItems=[{deg:'',inst:'',yr:''}];
let projItems=[{title:'',desc:''}];
let expItems=[{role:'',comp:'',dur:'',desc:''}];
function renderEdu(){
document.getElementById('eduList').innerHTML=eduItems.map((e,i)=>`<div class="rep-item"><div class="rep-head"><span>Education #${i+1}</span>${eduItems.length>1?`<button class="rep-del" onclick="delEdu(${i})">Remove</button>`:''}</div><input value="${esc(e.deg)}" oninput="eduItems[${i}].deg=this.value;buildPreview()" placeholder="Degree / Course (e.g. B.Tech CSE)"><div class="grid g2" style="margin-top:8px"><input value="${esc(e.inst)}" oninput="eduItems[${i}].inst=this.value;buildPreview()" placeholder="Institution / University"><input value="${esc(e.yr)}" oninput="eduItems[${i}].yr=this.value;buildPreview()" placeholder="Year / CGPA (e.g. 2024 - 2028 • 9.1 CGPA)"></div></div>`).join('');
}
function addEdu(){eduItems.push({deg:'',inst:'',yr:''});renderEdu();}
function delEdu(i){eduItems.splice(i,1);renderEdu();buildPreview();}
function renderProj(){
document.getElementById('projList').innerHTML=projItems.map((p,i)=>`<div class="rep-item"><div class="rep-head"><span>Project #${i+1}</span>${projItems.length>1?`<button class="rep-del" onclick="delProj(${i})">Remove</button>`:''}</div><input value="${esc(p.title)}" oninput="projItems[${i}].title=this.value;buildPreview()" placeholder="Project Title (e.g. CareerCraft AI)"><textarea style="margin-top:8px;min-height:68px" oninput="projItems[${i}].desc=this.value;buildPreview()" placeholder="What did you build &amp; tech stack used?">${esc(p.desc)}</textarea></div>`).join('');
}
function addProj(){projItems.push({title:'',desc:''});renderProj();}
function delProj(i){projItems.splice(i,1);renderProj();buildPreview();}
function renderExp(){
document.getElementById('expList').innerHTML=expItems.map((x,i)=>`<div class="rep-item"><div class="rep-head"><span>Experience #${i+1}</span>${expItems.length>1?`<button class="rep-del" onclick="delExp(${i})">Remove</button>`:''}</div><div class="grid g2"><input value="${esc(x.role)}" oninput="expItems[${i}].role=this.value;buildPreview()" placeholder="Role / Position (e.g. Software Intern)"><input value="${esc(x.comp)}" oninput="expItems[${i}].comp=this.value;buildPreview()" placeholder="Company / Organization"></div><input style="margin-top:8px" value="${esc(x.dur)}" oninput="expItems[${i}].dur=this.value;buildPreview()" placeholder="Duration (e.g. May 2025 - Aug 2025)"><textarea style="margin-top:8px;min-height:68px" oninput="expItems[${i}].desc=this.value;buildPreview()" placeholder="Key achievements &amp; impact...">${esc(x.desc)}</textarea></div>`).join('');
}
function addExp(){expItems.push({role:'',comp:'',dur:'',desc:''});renderExp();}
function delExp(i){expItems.splice(i,1);renderExp();buildPreview();}
function renderSkillBank(){
let cur=val('fSkills').split(',').map(s=>s.trim().toLowerCase()).filter(Boolean);
let dom=document.getElementById('skillDomain')?document.getElementById('skillDomain').value:'tech';
let list=domainSkills[dom]||domainSkills.tech;
let el=document.getElementById('skillBank');
if(el)el.innerHTML=list.map(s=>`<button type="button" class="skill-pick ${cur.includes(s.toLowerCase())?'added':''}" onclick="toggleSkill('${s.replace(/'/g,"\\'")}')">${cur.includes(s.toLowerCase())?'✓ ':'+ '}${s}</button>`).join('');
}
function toggleSkill(s){
let arr=val('fSkills').split(',').map(x=>x.trim()).filter(Boolean);
let idx=arr.findIndex(x=>x.toLowerCase()===s.toLowerCase());
if(idx>-1)arr.splice(idx,1);else arr.push(s);
document.getElementById('fSkills').value=arr.join(', ');
renderSkillBank();buildPreview();
}
function aiSuggestSkills(){
let dom=document.getElementById('skillDomain')?document.getElementById('skillDomain').value:'tech';
let role=(val('fRole')+' '+val('fJD')).toLowerCase();
let sug=(domainSkills[dom]||domainSkills.tech).slice(0,7);
if(role.includes('doctor')||role.includes('medic')||role.includes('nurse')||role.includes('clinic'))sug=domainSkills.medical.slice(0,7);
else if(role.includes('civil')||role.includes('struct')||role.includes('construct'))sug=domainSkills.civil.slice(0,7);
else if(role.includes('mech')||role.includes('electr')||role.includes('cad'))sug=domainSkills.mechelec.slice(0,7);
else if(role.includes('financ')||role.includes('account')||role.includes('audit'))sug=domainSkills.finance.slice(0,7);
else if(role.includes('design')||role.includes('ui')||role.includes('ux'))sug=domainSkills.design.slice(0,7);
else if(role.includes('market')||role.includes('sales')||role.includes('hr'))sug=domainSkills.marketing.slice(0,7);
else if(role.includes('law')||role.includes('teach')||role.includes('hotel'))sug=domainSkills.lawedu.slice(0,7);
let cur=val('fSkills').split(',').map(x=>x.trim()).filter(Boolean);
sug.forEach(s=>{if(!cur.some(x=>x.toLowerCase()===s.toLowerCase()))cur.push(s);});
document.getElementById('fSkills').value=cur.join(', ');
renderSkillBank();buildPreview();
document.getElementById('skillAiMsg').innerText=AI_API_KEY?'AI suggested skills for your target role.':'Added domain-matched skills ('+(val('fRole')||dom.toUpperCase())+'). Connect AI_API_KEY later for live AI suggestions.';
}
renderEdu();renderProj();renderExp();renderSkillBank();
function adjFont(d){fontScale=Math.max(80,Math.min(125,fontScale+d*5));document.getElementById('fontPct').innerText=fontScale+'%';buildPreview();}
function setZoom(z,btn){
canvasZoom=z;
if(btn){btn.parentElement.querySelectorAll('.ctrl-btn').forEach(b=>b.classList.remove('on'));btn.classList.add('on');}
let pv=document.getElementById('preview');
if(pv)pv.style.transform=`scale(${canvasZoom})`;
}
function fillSampleInEditor(){
document.getElementById('fName').value=sampleData.name;
document.getElementById('fRole').value=sampleData.role;
document.getElementById('fEmail').value=sampleData.email;
document.getElementById('fPhone').value=sampleData.phone;
document.getElementById('fLoc').value=sampleData.loc;
document.getElementById('fLink').value=sampleData.link;
document.getElementById('fSummary').value=sampleData.summary;
document.getElementById('fSkills').value=sampleData.skills;
eduItems=[{deg:'B.Tech, Computer Science',inst:'Chaitanya Deemed to be University',yr:'2024 - 2028 • 9.2 CGPA'},{deg:'Intermediate (MPC)',inst:'Narayana Junior College',yr:'2022 - 2024 • 94%'}];
projItems=[{title:'CareerCraft AI',desc:'AI-powered resume builder and real-time ATS analyzer.'},{title:'Portfolio Studio',desc:'Responsive personal portfolio in Midnight Obsidian design.'}];
expItems=[{role:'Software Developer Intern',comp:'TechNova Labs',dur:'May 2025 - Aug 2025',desc:'Built REST APIs and improved page load speed by 35%.'}];
renderEdu();renderProj();renderExp();renderSkillBank();buildPreview();
}
function resetResume(){
['fName','fRole','fEmail','fPhone','fLoc','fLink','fSummary','fSkills','fJD'].forEach(id=>{let el=document.getElementById(id);if(el)el.value='';});
eduItems=[{deg:'',inst:'',yr:''}];projItems=[{title:'',desc:''}];expItems=[{role:'',comp:'',dur:'',desc:''}];
renderEdu();renderProj();renderExp();renderSkillBank();removePhoto();goTab('builder');
}
function generateAITemplate(){
let rType=val('aiTplType')||'Custom Role';
let design=val('aiTplDesign')||'Modern Two-Column';
let p=val('aiTplPrompt');
let accent=document.getElementById('aiColAccent')?document.getElementById('aiColAccent').value:'#E6C78B';
let bg=document.getElementById('aiColBg')?document.getElementById('aiColBg').value:'#FFFFFF';
let fg=document.getElementById('aiColFg')?document.getElementById('aiColFg').value:'#0F172A';
let title=`AI: ${rType.slice(0,16)}`;
let desc=`${design}${p?' • '+p.slice(0,24):''}`;
templates.unshift({n:title,d:desc,c:accent,mini:`background:${bg};border:2px solid ${accent};color:${fg}`,txt:rType.slice(0,8).toUpperCase(),accent:accent,bg:bg,fg:fg,mut:fg});
tpl=1;renderTemplates();buildPreview();
document.getElementById('aiTplMsg').innerText=AI_API_KEY?'Custom AI template generated and selected!':`Created custom "${title}" (${design}) with your color palette! Click it below to open the Resume Editor (connect AI_API_KEY later for full AI layout generation).`;
}
function buildFullResumeWithAI(){
let d=getData();
let role=d.role||'Aspiring Professional';
let firstEdu=eduItems.find(e=>e.deg||e.inst);
let study=firstEdu?[firstEdu.deg,firstEdu.inst].filter(Boolean).join(' at '):'my academic background';
let topSkills=d.skills?d.skills.split(',').map(s=>s.trim()).filter(Boolean).slice(0,5).join(', '):'core domain skills';
let hasExp=expItems.some(x=>x.role||x.comp);
let hasProj=projItems.some(p=>p.title||p.desc);
let natural=`Dedicated ${role} with ${study}. Experienced in ${topSkills}${hasExp?' with hands-on industry experience':''}${hasProj?' and practical project delivery':''}. Committed to delivering high-quality, measurable results and continuous growth.`;
document.getElementById('fSummary').value=natural;
buildPreview();
document.getElementById('aiMsg').innerText=AI_API_KEY?'Summary generated with live AI.':'Drafted a natural summary using your Target Role, Education, and Skills. Connect AI_API_KEY later for live AI generation.';
}
function getData(){
let contact=[val('fEmail'),val('fPhone'),val('fLoc'),val('fLink')].filter(Boolean).join(' • ');
let edu=eduItems.map(e=>[e.deg,e.inst,e.yr].filter(Boolean).join(' — ')).filter(Boolean).join('\n');
let proj=projItems.map(p=>[p.title,p.desc].filter(Boolean).join(' — ')).filter(Boolean).join('\n');
let exp=expItems.map(x=>[[x.role,x.comp].filter(Boolean).join(' @ '),x.dur,x.desc].filter(Boolean).join(' • ')).filter(Boolean).join('\n');
return{name:val('fName'),role:val('fRole'),email:val('fEmail'),phone:val('fPhone'),loc:val('fLoc'),link:val('fLink'),contact,summary:val('fSummary'),edu,skills:val('fSkills'),proj,exp};
}
function val(id){let el=document.getElementById(id);return el?el.value.trim():'';}
function esc(s){return (s||'').replace(/</g,'&lt;');}
function buildPreview(){
let d=getData();
let t=templates[tpl-1]||templates[0];
let pv=document.getElementById('preview');
pv.className='a4-sheet';
pv.style.setProperty('--tpl-accent',t.accent||'#E6C78B');
pv.style.setProperty('--tpl-bg',t.bg||'#FFFFFF');
pv.style.setProperty('--tpl-fg',t.fg||'#0F172A');
pv.style.setProperty('--tpl-mut',t.mut||'#475569');
pv.style.fontSize=(fontScale/100)+'em';
pv.style.transform=`scale(${canvasZoom})`;
let showP=document.getElementById('showPhoto')?document.getElementById('showPhoto').checked:false;
let shape=document.getElementById('photoShape')?document.getElementById('photoShape').value:'50%';
let pZoom=document.getElementById('photoZoom')?document.getElementById('photoZoom').value:100;
let photoHtml=(showP&&photoData)?`<div class="a4-photo" style="border-radius:${shape}"><img src="${photoData}" style="transform:scale(${pZoom/100})"></div>`:'';
let skills=d.skills.split(',').map(s=>s.trim()).filter(Boolean).map(s=>`<span class="tag" style="color:var(--tpl-accent);background:rgba(230,199,139,.14);border-color:rgba(230,199,139,.35)">${esc(s)}</span>`).join('');
let edu=d.edu.split('\n').filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join('');
let proj=d.proj.split('\n').filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join('');
let exp=d.exp.split('\n').filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join('');
let hasContent=d.name||d.role||d.summary||edu||skills||proj||exp;
let rightBody=hasContent?`${d.summary?`<h4>SUMMARY</h4><p>${esc(d.summary)}</p>`:''}${exp?`<h4>EXPERIENCE</h4><ul>${exp}</ul>`:''}${edu?`<h4>EDUCATION</h4><ul>${edu}</ul>`:''}${proj?`<h4>PROJECTS</h4><ul>${proj}</ul>`:''}`:`<div class="a4-empty"><b style="color:var(--tpl-fg)">Your Live A4 Canvas is Ready</b><p style="font-size:12.5px;margin-top:6px">Fill in the blank fields on the left—or click <b>Fill Sample Data</b>—to watch your resume render in real time.</p></div>`;
pv.innerHTML=`<div class="a4-side">${photoHtml}<h3>${esc(d.name||'YOUR FULL NAME')}</h3><div class="role">${esc(d.role||'Target Role / Professional Title')}</div>${(d.email||d.phone||d.loc||d.link)?`<h4>CONTACT</h4>${d.email?`<p>${esc(d.email)}</p>`:''}${d.phone?`<p>${esc(d.phone)}</p>`:''}${d.loc?`<p>${esc(d.loc)}</p>`:''}${d.link?`<p>${esc(d.link)}</p>`:''}`:''}${skills?`<h4>SKILLS</h4><div>${skills}</div>`:''}</div><div class="a4-main">${rightBody}</div>`;
}
function useSample(){fillSampleInEditor();goTab('builder');alert('Sample loaded! Now replace name with your own details.');}
function aiImprove(){let jd=val('fJD');let msg='AI Suggestion: Start summary with Built / Designed / Developed. ';if(jd)msg+='Keywords: '+jd.split(/[, ]+/).slice(0,6).join(', ');else msg+='Paste Job Description for better keywords.';document.getElementById('aiMsg').innerHTML=msg;let s=document.getElementById('fSummary');if(s.value&&!s.value.includes('Built'))s.value='Built academic projects and developed skills in '+val('fSkills')+'. '+s.value;buildPreview();}
function askLoginForPDF(){
let name=val('fName');
if(!name){document.getElementById('popMsg').innerText='';document.getElementById('loginModal').classList.add('show');return;}
downloadDirectPDF(name);
}
function closeModal(){document.getElementById('loginModal').classList.remove('show');}
function doLoginAndDownload(){
let n=val('popName');
if(!n){document.getElementById('popMsg').innerText='Please enter your name.';return;}
document.getElementById('fName').value=n;
buildPreview();
closeModal();
downloadDirectPDF(n);
}
function downloadDirectPDF(name){
let pv=document.getElementById('preview');
if(typeof html2pdf==='undefined'){window.print();return;}
let clone=pv.cloneNode(true);
clone.style.transform='none';
clone.style.boxShadow='none';
clone.style.borderRadius='0';
clone.style.width='794px';
let wrap=document.createElement('div');
wrap.style.position='fixed';wrap.style.left='-9999px';wrap.style.top='0';
wrap.appendChild(clone);
document.body.appendChild(wrap);
let fname=(name.replace(/[^a-z0-9]/gi,'_')||'CareerCraft')+'_Resume.pdf';
html2pdf().set({margin:0,filename:fname,image:{type:'jpeg',quality:0.98},html2canvas:{scale:2,useCORS:true},jsPDF:{unit:'px',format:[794,1123],orientation:'portrait'}}).from(clone).save().then(()=>{document.body.removeChild(wrap);});
}
function saveResume(){let d=getData();if(!d.name)return alert('Please fill Name.');let list=JSON.parse(localStorage.getItem('cc_saved')||'[]');list.unshift({name:d.name,role:d.role,date:new Date().toLocaleString('en-IN'),tpl:tpl});localStorage.setItem('cc_saved',JSON.stringify(list));document.getElementById('saveMsg').innerText='Saved! Open Menu → Saved Resumes.';renderSaved();}
function renderSaved(){let list=JSON.parse(localStorage.getItem('cc_saved')||'[]');let sSaved=document.getElementById('statSaved');if(sSaved)sSaved.innerText=list.length;document.getElementById('savedList').innerHTML=list.length?list.map((s,i)=>`<div class="saved"><div><b>${esc(s.name)}</b><p class="small">${esc(s.role)} • Template ${s.tpl} • ${s.date}</p></div><button class="btn2" style="margin:0" onclick="loadSaved(${i})">Open</button></div>`).join(''):'<p class="small">Nothing saved yet.</p>';}
function loadSaved(i){let l=JSON.parse(localStorage.getItem('cc_saved')||'[]');let s=l[i];document.getElementById('fName').value=s.name;document.getElementById('fRole').value=s.role;setTpl(s.tpl);goTab('builder');}
function clearSaved(){localStorage.removeItem('cc_saved');renderSaved();}
