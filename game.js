'use strict';
const $=id=>document.getElementById(id),screenEl=$('screen'),shade=$('shade'),stage=$('stage'),W=1672,H=941;
let scale;
function resize(){scale=Math.min(innerWidth/W,innerHeight/H);stage.style.transform='translate(-50%,-50%) scale('+scale+')'}
onresize=resize;resize();
const art=Object.fromEntries('intro house desk compare records board enemy fight end'.split(' ').map(k=>[k,'art/'+k+'.webp']));
for(let a of Object.values(art))new Image().src=a;
const colors=['#5abfff','#72e58b','#fbb34d','#d799ff'], labels=['WHO','WHEN','WHAT','WHERE'],types=['Author','Date','Title','Source'],inks=['#10539e','#137548','#99560a','#693596'];
const ref='Lim, E. (2024). The hidden cost of fast fashion. <i>Journal of Sustainable Living, 8</i>(2), 15–19.';
let api=null,closed=false,offline=false;
function findAPI(w){try{for(let i=0;i<12&&w;i++){if(w.API)return w.API;if(w===w.parent)break;w=w.parent}}catch{}}
try{api=findAPI(window)||findAPI(window.opener);if(api&&String(api.LMSInitialize(''))!=='true'){api=null;offline=true}}catch{api=null;offline=true}
const key='np.ctrlc.case.v1';
function fresh(){return {timersV2:true,scene:'start',line:0,score:[0,0,0,0,0],found:[],placed:[],tags:[],folders:[],wins:[],wrong:[],answers:[],x:1380,y:648,free:false,sound:true,music:true,limits:{},done:false}}
let s=fresh();
try{let v=JSON.parse(api?api.LMSGetValue('cmi.suspend_data')||'null':localStorage.getItem(key));if(v?.score)s=v}catch{}
function total(){return s.score.reduce((a,b)=>a+b,0)}
function save(){
 if(closed)return;
 let v=JSON.stringify(s);
 try{localStorage.setItem(key,v)}catch{}
 if(!api)return;
 try{let ok=true;function set(k,v){if(String(api.LMSSetValue('cmi.'+k,String(v)))!=='true')ok=false}
 set('suspend_data',v);set('core.lesson_location',s.scene);set('core.score.min',0);set('core.score.max',100);set('core.score.raw',total());set('core.lesson_status',s.done?'completed':'incomplete');set('core.exit',s.done?'':'suspend');offline=String(api.LMSCommit(''))!=='true'||!ok}catch{offline=true}
}
onpagehide=()=>{save();if(api&&!closed){closed=true;api.LMSFinish('')}};
let ctx,beat=0;
function sound(f=480,d=.11,v=.04,type='triangle'){
 if(!s.sound||!ctx)return;
 const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;g.gain.value=v;g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+d);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+d)
}
function unlock(){try{ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume()}catch{}}
addEventListener('pointerdown',unlock);addEventListener('keydown',unlock);
setInterval(()=>{if(!document.hidden&&s.music&&!shade.children.length){let f=[146.83,220,293.66,349.23,130.81,196,261.63,329.63,116.54,174.61,233,293.66,110,165,220,277.18][beat++%16];sound(f,.75,.026,'sine');if(beat%4===1)sound(f/2,1.65,.04)}},410)
const pos=(x,y,w,h)=>'left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;';
const div=(x,y,w,h,t,c='',style='')=>'<div class="at '+c+'" style="'+pos(x,y,w,h)+style+'">'+t+'</div>';
const btn=(t,a,c='',style='')=>'<button class="'+c+'" data-act="'+a+'" style="'+style+'">'+t+'</button>';
const b=(x,y,w,h,t,a,c='',st='')=>btn(t,a,'at '+c,pos(x,y,w,h)+st);
let selected=null,drag=null,held={},path=[],lastFocus;
function stop(){held={};path=[];drag=null;$('ghost')?.remove()}
function modal(title,body,actions=btn('Continue','close','gold'),cap='CASE FILE  •  51 COPYRIGHT STREET'){
 stop();if(!shade.innerHTML)lastFocus=document.activeElement;
 shade.innerHTML='<div class="box panel"><div class="eyebrow">'+cap+'</div><h1>'+title+'</h1><p>'+body+'</p><div class="row">'+actions+'</div></div>';screenEl.inert=true;$('menu').inert=true;shade.querySelector('button')?.focus({preventScroll:true})
}
function closePop(){shade.innerHTML='';screenEl.inert=false;$('menu').inert=false;if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true})}
function settings(){modal('Investigation paused','Progress is saved as you play.'+(offline?' LMS save unavailable. A local backup was attempted.':'')+'<br><br>'+btn('Sound '+(s.sound?'ON':'OFF'),'sound')+' '+btn('Music '+(s.music?'ON':'OFF'),'music')+' '+btn(s.free?'Untimed':'Timed','free')+'<br><br>'+btn('Full screen','full')+' '+btn('Controls','help'),btn('Restart case','reset')+btn('Resume','close','gold'))}
$('menu').onclick=settings;
const script={
 intro:[['OFFICER','Detective, we’ve got a case.'],['DETECTIVE','@0 is the victim?'],['OFFICER','No ID. Someone’s removed every trace of their identity.'],['DETECTIVE','@1 did it happen?'],['OFFICER','Sometime last night.'],['DETECTIVE','@2 was taken?'],['OFFICER','Everything seems to be here. Yet something is missing.'],['DETECTIVE','@3 is the crime scene?'],['OFFICER','51 Copyright Street.'],['DETECTIVE','I’m on my way.']],
 found:[['DETECTIVE','Five bundles. Twelve fragments. All from the same document.'],['OFFICER','Do you think it’s connected to the victim?'],['DETECTIVE','Let’s put it back together.']],
 read:[['DETECTIVE','Pass me my magnifying glass.'],['DETECTIVE','A published article. Emma Lim, 2024.'],['OFFICER','I’ll run it through the database.'],['OFFICER','Match found! Someone submitted similar material under a different name.'],['DETECTIVE','Put them side by side. A match is a clue. We still need to examine it.']],
 record:[['OFFICER','What did you find?'],['DETECTIVE','Plagiarism, and a separate case of copyright infringement.'],['OFFICER','I’ve pulled the disciplinary records. What happens when NP confirms plagiarism?']],
 connect:[['OFFICER','Can we trace the article back to its creator?'],['DETECTIVE','We have everything we need. Let’s connect the dots.']],
 aha:[['OFFICER','Wait. Those are the four questions you asked over the phone!'],['DETECTIVE','Who created it? When was it published? What is it called? Where can we find it?'],['OFFICER','That’s an APA reference!'],['DETECTIVE','Every reference leaves a trail back to its creator.'],['SYSTEM','Remote connection detected at 51 Copyright Street.'],['DETECTIVE','The culprit never left the crime scene. Let’s move!']],
 enemy:[['OFFICER','That computer in the study… Look out!'],['DETECTIVE','You! What have you done to the victim?'],['CP-01','I AM CP-01. THE COPY AND PASTE ANDROID.'],['CP-01','I HAVE TAKEN NOTHING. THE ORIGINAL STILL EXISTS.'],['DETECTIVE','You erased the author’s name and claimed her ideas.'],['CP-01','I AM THE VOICE OF EVERYONE WHO CHOOSES THE EASY WAY OUT.'],['DETECTIVE','Now I know who the victim was. Originality.'],['CP-01','WHY CREATE WHEN YOU CAN COPY?'],['DETECTIVE','Because copying someone else’s work will never make it yours. Time to give credit where it’s due.']],
 last:[['CP-01','YOU HAVE ACKNOWLEDGED THE CREATOR.'],['CP-01','BUT DO YOU HAVE THE RIGHT TO USE THEIR WORK?'],['DETECTIVE','Citation alone isn’t enough. One more check.']],
 outro:[['OFFICER','Is it over?'],['DETECTIVE','For now. It can happen again whenever someone takes credit for another person’s work.'],['OFFICER','How do we stop it?'],['DETECTIVE','Acknowledge your sources. Check your right to use them. And most importantly…'],['DETECTIVE','Create something you can proudly call your own.']]
};
const after={intro:'house',found:'puzzle',read:'quiz',record:'records',connect:'board',aha:'enemy',enemy:'fight',last:'copyright',outro:'end'};
const times={house:60,puzzle:45,board:30,fight:45};
function go(scene){stop();selected=null;s.scene=scene;s.line=0;if(times[scene])s.limits[scene]??=times[scene];if(scene==='end')s.done=true;draw();save()}
function bg(k){screenEl.style.backgroundImage='url('+art[k]+')'}
function colored(t){return t.replace(/@(\d)/g,(_,i)=>'<span style="color:'+colors[i]+'">'+labels[i]+'</span>')}
function dial(){
 let [name,text]=script[s.scene][s.line];let k=({found:'house',read:'desk',record:'compare',connect:'records',aha:'board',last:'enemy',outro:'end'})[s.scene]||s.scene;bg(k);
 let v=k==='intro'?'<div class="rain"></div>':'';
 if(k==='house')v=house(false)+div(0,0,W,705,'','','pointer-events:all;background:#05071633');
 if(k==='desk')v=div(0,0,W,740,'','full','background:#100c1599')+div(406,55,860,605,page(),'','position:absolute;overflow:hidden;box-shadow:0 0 70px #f4b051;'+(s.line?'':'filter:blur(6px)'))+div(1070,472,156,156,'⌕','','border-radius:50%;border:14px ridge gold;font-size:110px;background:#b1edff66;color:#111');
 if(k==='compare'||k==='records')v=div(0,0,W,730, k==='compare'?'INVESTIGATION COMPLETE':'EVIDENCE REVIEWED','', 'background:#080b18cc;font-size:68px;letter-spacing:3px');
 if(k==='board')v=div(0,0,W,119,'THE EVIDENCE TRAIL','box')+div(100,250,1472,265,'<div><div class="eyebrow">APA 7  •  JOURNAL ARTICLE</div>'+['Lim, E.','(2024).','The hidden cost of fast fashion.','<i>Journal of Sustainable Living, 8</i>(2), 15–19.'].map((x,i)=>'<span style="color:'+colors[i]+'">'+x+'</span>').join(' ')+'</div>','box','text-align:center;font-size:45px;'+(s.line>=4?'box-shadow:0 0 90px red':''));
 if(k==='enemy'&&s.line===0)v=div(0,0,W,708,'','','background:url('+art.house+') -700px -250px / 3000px auto;filter:brightness(.66)')+div(500,110,505,220,'CP-01  •  ONLINE','box','font:700 40px monospace;color:#ff6f68;background:#140911;box-shadow:0 0 80px red;animation:pulse .7s infinite alternate');
 if(k==='end')v=div(22,128,652,610,'<div>ORIGINALITY<br>RESTORED<br><br>✦</div>','box','font-size:65px;text-align:center');
 if(k==='enemy'&&s.line===6)v=div(0,0,W,700,'ORIGINALITY','','font-size:96px;letter-spacing:14px;background:#070812bc;text-shadow:0 0 40px gold');
 return v+btn('<span class="box speaker">'+name+'</span><span>'+colored(text)+'</span><span class="next">▶</span>','next','speech')+b(1350,14,210,76,'Skip  »','skip','small')
}
const clues=[[402,329,'A name on the torn edge. Someone tried to remove the author’s identity.',2],[1055,303,'The printer still has the journal name and page numbers.',3],[1460,326,'These edges belong to the same sheet.',2],[326,642,'A date is still visible on this crumpled piece.',2],[1124,744,'The torn headline mentions fast fashion.',3]];
const routes=[[1360,653],[1195,653],[1080,653],[970,670],[945,723],[720,723],[575,705],[522,705],[382,706],[329,687],[1120,706],[1120,516],[1120,410],[1120,337],[1055,337],[620,705],[620,461],[570,406],[411,408],[403,351],[1356,476],[1356,363],[1450,357],[942,564],[849,558],[733,556],[1140,716]];
const edges=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,15],[15,6],[6,7],[7,8],[8,9],[2,10],[10,26],[2,11],[11,12],[12,13],[13,14],[15,16],[16,17],[17,18],[18,19],[0,20],[20,21],[21,22],[3,23],[23,24],[24,25],[25,16]];
const stops=[19,14,22,9,26];
function nearest(x,y){let best=Infinity,k=0;routes.forEach(([a,b],i)=>{let d=Math.hypot(a-x,b-y);if(d<best){best=d;k=i}});return k}
function walkTo(i){
 let from=nearest(s.x,s.y),to=stops[i],queue=[[from]],seen=new Set();
 while(queue.length){let r=queue.shift(),v=r.at(-1);if(v===to){path=r.map(j=>routes[j]);return}if(seen.has(v))continue;seen.add(v);for(let [a,b] of edges)if(a===v||b===v)queue.push([...r,a===v?b:a])}
}
function valid(x,y){return edges.some(([i,j])=>{let [a,b]=routes[i],[c,d]=routes[j],u=c-a,v=d-b,t=Math.min(1,Math.max(0,((x-a)*u+(y-b)*v)/(u*u+v*v)));return Math.hypot(a+t*u-x,b+t*v-y)<61})}
function near(){return clues.findIndex(([x,y],i)=>!s.found.includes(i)&&Math.hypot(s.x-x,s.y-y)<133)}
function house(active=true){
 bg('house');
 let v=div(945,533,59,27,'','','background:url('+art.house+') -835px -533px')+
 div(943,560,62,105,'','','background:url('+art.house+') -926px -560px;transform:scaleX(-1);width:20px')+div(944,560,61,105,'','','background:url('+art.house+') -838px -560px;background-size:1672px 941px;clip-path:inset(0 0 84px 0)')+div(944,581,61,84,'','','background:url('+art.house+') -1051px -577px;clip-path:inset(0 0 44px 0)')+div(944,621,61,42,'','','background:url('+art.house+') -1020px -578px')+
 '<div id="hero" class="at" style="'+pos(s.x-34,s.y-125,69,128)+';background:url('+art.house+') -940px -534px;clip-path:polygon(24% 2%,69% 2%,81% 18%,98% 21%,99% 29%,84% 30%,81% 43%,72% 45%,93% 53%,99% 78%,86% 79%,89% 96%,22% 96%,20% 80%,10% 79%,17% 54%,29% 46%,19% 33%,1% 26%,3% 21%,20% 17%)"></div>';
 v+=div(0,60,283,62,'CLUES '+s.found.length+' / 5','box small');
 clues.forEach(([x,y],i)=>{v+=s.found.includes(i)?div(x-31,y-32,65,65,'✓','found'):b(x-53,y-54,106,108,'<span class="next" style="position:absolute;top:-12px;text-shadow:0 2px 4px black">✦</span>','clue'+i,'hit')});
 if(!active)return v;
 return v+['←','↑','↓','→'].map((t,i)=>b(15+i*123,763,111,84,t,'move'+i,'','font-size:58px;padding:0')).join('')+b(13,849,508,88,'INTERACT','inspect','', 'letter-spacing:5px')+div(553,815,1060,91,'<span id="guide">Tap a clue to walk to it, then interact.</span>','box','font-size:32px')
}
function inspect(){
 let i=near();if(i<0){$('guide').textContent='Get closer to a sparkling piece of paper.';sound(120);return}
 s.found.push(i);if(!expired())s.score[0]+=2;
 draw();save();sound(880);
 modal('Evidence '+s.found.length+' of 5',clues[i][2]+'<br><br>'+s.found.reduce((a,j)=>a+clues[j][3],0)+' of 12 fragments recovered.',btn(s.found.length===5?'To the evidence room':'Keep searching',s.found.length===5?'found':'close','gold'))
}
function page(){return '<div class="page" style="width:100%;height:100%;font-size:32px;text-align:center"><h1>The hidden cost of fast fashion</h1>Emma Lim · 2024<hr><div style="float:left;margin-right:22px;width:194px;height:149px;background:url('+art.board+') -367px -566px"></div><div style="font:31px/1.23 Georgia;text-align:left">Frequent clothing purchases encourage a culture of disposal rather than responsible consumption. Extending the lifespan of clothing can reduce the demand for newly manufactured garments.</div><hr style="clear:both">Journal of Sustainable Living, 8(2), 15–19.</div>'}
const order=[6,0,9,11,5,1,10,3,7,4,2,8];
function piece(i){return '<div style="position:absolute;width:400%;height:300%;top:'+(-100*Math.floor(i/4))+'%;left:'+(-100*(i%4))+'%;pointer-events:none">'+page()+'</div>'}
function puzzle(){
 bg('desk');let l='',r='';
 for(let i=0;i<12;i++){
 l+=s.placed.includes(i)?'<div class="tile">'+piece(i)+'</div>':btn(String(i+1),'slot'+i,'tile');
 let j=order[i];r+=s.placed.includes(j)?'<div></div>':btn(piece(j)+'<span class="badge">'+String.fromCharCode(65+i)+'</span>','pick'+j,'tile '+(selected===j?'sel':''))}
 return div(128,133,772,649,l,'strip')+div(989,133,707,649,r,'strip','left:900px;width:772px')+div(88,794,1503,133,(selected===null?'Drag a fragment onto the left board, or select it and tap its place.':'Choose the matching space on the left.')+'　 '+s.placed.length+' / 12','box','font-size:32px')
}
const cases=[
 ['The convenience of fast fashion often hides the environmental cost of clothing production.','The convenience of fast fashion often hides the environmental cost of clothing production.','No quotation marks or citation. What do you see?',['A sound paraphrase','Direct plagiarism','An appropriate quotation'],1,'The wording is identical. For a short direct quote, use quotation marks, cite the author and year, and give a page number or other locator.'],
 ['<mark>Frequent</mark> clothing purchases <mark>encourage</mark> a culture of disposal rather than responsible consumption.','<mark>Regular</mark> clothing purchases <mark>promote</mark> a culture of disposal rather than responsible consumption.','Does changing a few words make this original?',['Yes, the words are different.','Yes, the meaning is accurate.','No, the wording is too close and the source is missing.'],2,'Changing a few words leaves the original structure intact. Explain the idea in your own words and acknowledge the original author using an <strong style="color:#ffd17a">in-text citation</strong>, such as Lim (2024).'],
 ['Extending the lifespan of clothing can reduce the demand for newly manufactured garments.','One way to reduce the need for new clothes is to continue wearing the ones we already own for longer.','The student drew this insight from Lim’s study. What is missing?',['Acknowledgement of the source','Nothing, the wording differs.','Quotation marks around the entire paraphrase'],0,'A paraphrase uses your own words. You still need to acknowledge a borrowed research finding, even when no words match.'],
 ['<b>Illustration licence</b><br>Classroom display only. No commercial reuse.','The entire illustration appears in a commercial ad. The illustrator is credited. No further permission or exception applies.','Is the credit enough to allow this use?',['Yes, because the illustrator is named.','No, this use infringes copyright.','Yes, because the illustration was online.'],1,'Credit acknowledges the creator. The licence does not cover advertising. Obtain permission or choose an illustration that allows this use.'],
 ['Consumers can support sustainability by repairing damaged clothes and purchasing second-hand items.','Lim (2024) recommends repairs and second-hand purchases. Our campus could apply this idea by organising a student clothing exchange.','The reference is included. What has the student demonstrated?',['Direct plagiarism','Copyright infringement','A cited paraphrase and an original contribution'],2,'The first sentence credits Lim. The campus exchange is the student’s own application. Readers can tell which contribution belongs to whom.']
];
function quiz(){
 bg('compare');let i=s.answers.length,c=cases[i];
 return div(1290,3,262,103,(i+1)+' / 5','box')+[0,1].map(j=>div(198+j*646,107,637,472,'<div><div class="eyebrow" style="color:#763713">'+(j?'STUDENT SUBMISSION':i===3?'ORIGINAL ARTWORK':'ORIGINAL ARTICLE')+'</div>'+(i===3?'<div style="float:left;width:132px;height:116px;background:url('+art.board+') -420px -563px;margin:0 18px 8px 0"></div>':j?'':'<b style="font-size:32px">The hidden cost of fast fashion</b><br><small>Emma Lim · 2024</small><hr>')+c[j]+'</div>','paper','font: bold 35px/1.18 Georgia')).join('')+choices(c)
}
function choices(c){return div(155,582,1360,92,c[2],'box','font-size:33px')+c[3].map((t,i)=>b(160,680+84*i,1352,81,'<span style="color:#ffcd60;margin-right:34px">'+('ABC'[i])+'</span>'+t,'ans'+i,'answer')).join('')}
const files=[['First instance','If the tutor establishes plagiarism after interviewing the student, the assignment receives zero marks. No resubmission is allowed.'],['Second instance','The School Disciplinary Committee reviews the case. A proven second instance means zero marks for the module.'],['Third instance','The NP Disciplinary Committee considers the case. Dismissal from the Polytechnic is possible, but it is not automatic.']];
function records(){bg('records');return files.map((t,i)=>b(187+446*i,140,420,646,s.folders.includes(i)?'<span class="found" style="position:absolute;right:8px;top:12px;padding:10px">✓</span>':'','file'+i,'hit')).join('')+div(85,809,1502,116,'Open all three files. Penalties apply across modules.　'+s.folders.length+' / 3','box')}
const targets=[[548,281],[1139,322],[611,558],[1254,558]];
function tag(i){return 'background:'+inks[i]+';color:white;'}
function board(){
 bg('board');return targets.map(([x,y],i)=>b(x-12,y-12,236,112,s.tags.includes(i)?types[i]:'?','slot'+i,'tag',s.tags.includes(i)?tag(i):'background:#ffdfaa;color:#542930;text-shadow:none')).join('')+div(0,780,W,161,labels.map((t,i)=>btn(['♟','◷','▤','▥'][i]+' '+t,'pick'+i,'tag '+(selected===i?'sel':''),tag(i)+'width:360px;height:108px;'+(s.tags.includes(i)?'opacity:.3;pointer-events:none':' '))).join(''),'','background:#100e1d;gap:36px')
}
function drop(i){
 let puzzleMode=s.scene==='puzzle',list=puzzleMode?s.placed:s.tags;
 if(selected===null||list.includes(i))return;
 if(i!==selected){sound(114);if(!puzzleMode)modal('Follow the evidence',labels[selected]+' asks for the '+types[selected].toLowerCase()+'. Try a different clue.');else{let t=screenEl.lastElementChild.previousElementSibling;if(t)t.textContent='These edges don’t match. Try another space.'}return}
 list.push(i);selected=null;sound(800);
 if(!expired()){if(puzzleMode&&list.length===12)s.score[1]=10;if(!puzzleMode)s.score[3]+=5}
 if(puzzleMode&&list.length===12)return go('read');
 draw();save();
 if(!puzzleMode)modal(colored('@'+i)+' · '+types[i],['Emma Lim wrote the article. In this APA reference her surname comes first, followed by her initial.','2024 is the year the article was published. Put it in parentheses.','The hidden cost of fast fashion is the article title. Use sentence case.','The journal name, volume, issue and pages help readers find the article.'][i],btn(list.length===4?'Build the reference':'Continue',list.length===4?'aha':'close','gold'))
}
const attacks=[
 [['Lim, Emma','Lim, E.','E. Lim','Emma Lim'],1,'In an APA reference, write the author’s surname first, followed by a comma and the initial(s) of their given name.','author name','Surname first, followed by initials.'],
 [['(Year 2024)','(2024, July)','(2024)','(Twenty twenty-four)'],2,'For a standard journal article, use the four-digit publication year in parentheses. Leave out the month and the word “Year”.','publication year for a journal article','Publication year in parentheses.'],
 [['The hidden cost of fast fashion','The Hidden Cost of Fast Fashion','the hidden cost of fast fashion','THE HIDDEN COST OF FAST FASHION'],0,'APA uses sentence case for journal article titles. Capitalise the first word of the title, the first word of a subtitle and any proper nouns.','article title','Article titles use sentence case.'],
 [['Journal of sustainable living','JOURNAL OF SUSTAINABLE LIVING','journal of sustainable living','Journal of Sustainable Living'].map(x=>'<i>'+x+'</i>'),3,'Use title case and italics for journal names. Capitalise major words. Short prepositions such as “of” generally remain lowercase.','journal title','Journal titles use title case and italics.']
];
function restored(){
 go('last');
 const sample=['Lim, E.','(2024).','The hidden cost of fast fashion.','<i>Journal of Sustainable Living, 8</i>(2), 15–19.'].map((x,i)=>'<span style="color:'+colors[i]+'">'+x+'</span>').join(' ');
 const comparison=[2,3].map(i=>'<span style="flex:1;align-self:stretch;display:grid;align-content:center;gap:14px;border:2px solid '+colors[i]+';padding:20px"><b style="color:'+colors[i]+'">'+labels[i]+' · '+(i===2?'Article title':'Journal title')+'</b><span style="font:36px Georgia">'+attacks[i][0][attacks[i][1]]+'</span><small>'+(i===2?'Sentence case · Regular text':'Title case · Italics')+'</small></span>').join('');
 modal('Reference restored',sample+'<br><br><span class="row">'+comparison+'</span>',btn('Launch final attack','close','gold'),'APA 7  •  JOURNAL ARTICLE');
}
function reinforce(j){
 screenEl.inert=true;$('menu').inert=true;
 screenEl.insertAdjacentHTML('beforeend',div(205,390,1262,185,'<div id="reinforce" role="status" style="text-align:center"><div class="eyebrow" style="color:'+colors[j]+'">'+labels[j]+'  •  SHIELD BROKEN</div>'+attacks[j][4]+'</div>','box','font-size:44px;animation:arrive .22s ease-out'));
 setTimeout(()=>{
  if(!$('reinforce'))return;
  $('reinforce').parentElement.remove();screenEl.inert=false;$('menu').inert=false;
  if(s.wins.length===4)restored();
 },2000)
}
const finalQ=['','','You credited an illustrator. What else should you check?',['Whether the image appears in a web search','Whether a licence, permission or an exception covers your use','Whether another student has already used it'],1,'Check the terms for your intended use. Credit alone does not grant permission.'];
function fight(){
 bg('fight');return div(717,0,244,119,'','box')+div(1200,8,332,110,[0,1,2,3].map(i=>'<span style="color:'+(s.wins.includes(i)?'#526078':'#ff5554')+'">⬟</span>').join(' '),'box','font-size:51px;letter-spacing:4px')+
 div(0,672,W,269,'','box')+b(34,687,315,83,'▤  Notebook','book','small')+div(380,690,944,73,'CHOOSE A CITATION ATTACK','','font-size:43px')+
 labels.map((t,i)=>b(32+405*i,778,392,136,s.wins.includes(i)?'✓ '+types[i]:['♟','◷','▤','▥'][i]+' '+t,'attack'+i,'tag',tag(i)+(s.wins.includes(i)?'opacity:.52':''))).join('')
}
function attack(i){
 if(s.wins.includes(i))return;
 selected=i;
 screenEl.insertAdjacentHTML('beforeend',div(0,132,W,535,'<div style="width:1430px;text-align:center"><h2>'+colored('@'+i)+' · Select the correctly formatted '+attacks[i][3]+'</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:18px">'+attacks[i][0].map((t,j)=>btn(t,'hit'+j,'','font-size:34px;min-height:123px;text-transform:none')).join('')+'</div></div>','','background:#030614e6'));
 screenEl.querySelector('[data-act=hit0]').focus()
}
function end(){
 bg('end');let a=total(),rank=a===100?'Master Detective':a>=80?'Chief Inspector':a>=60?'Senior Detective':a>=40?'Junior Detective':'Detective in Training';
 return div(18,16,665,80,'EduGame by: Karls Tan','box','font-size:36px;letter-spacing:1px;white-space:nowrap')+div(18,117,665,622,'<div><div class="eyebrow">ORIGINALITY RESTORED</div><h1>CASE CLOSED</h1><div style="font-size:70px;color:gold">'+'★'.repeat(Math.floor(a/20))+'☆'.repeat(5-Math.floor(a/20))+'</div><strong id="score" style="font-size:72px">'+a/20+' / 5</strong><h2>'+rank+'</h2>'+btn('Review case','review','gold')+' '+btn('Replay','reset')+'</div>','box','text-align:center')+div(0,750,W,191,'Give credit. Respect copyright. Create your own.','box','font-size:46px')
}
function review(){modal('Your case report',s.score.map((v,i)=>'<span style="display:flex;justify-content:space-between">'+['Evidence recovered','Article reconstructed','Document investigation','APA evidence board','Citation and copyright'][i]+'<b>'+v/20+' / '+[.5,.5,2,1,1][i]+'</b></span>').join('')+'<hr>'+total()+'% · '+(offline?'LMS save unavailable':api?'LMS completion submitted':'Standalone play')+'<br><br><small>'+ref+'</small>',btn('Review answers','explain0')+btn('Close','close','gold'))}
function expired(){return !s.free&&s.limits[s.scene]<=0}
function clock(){let el=$('clock');if(el){let t=Math.ceil(s.limits[s.scene]);el.textContent=s.free?'∞':t<=0?'GUIDED':t===60?'01:00':'00:'+String(t).padStart(2,'0');el.style.color=t<=10&&!s.free?'#ff8668':'#ffdf99'}}
function draw(){
 closePop();let k=s.scene;screenEl.innerHTML='';screenEl.dataset.scene=k;
 if(k==='start'){bg('intro');screenEl.innerHTML='<div class="rain"></div>'+div(0,694,W,247,'<div><div class="eyebrow">51 COPYRIGHT STREET　 /　 SINGAPORE</div><div style="font-size:41px">A call comes in. Someone has vanished.</div></div>'+btn('Answer call  ▶','begin','gold')+btn(s.free?'Untimed':'Timed','mode','small'),'box','gap:54px')}
 else if(script[k])screenEl.innerHTML=dial();
 else if(k==='copyright'){bg('enemy');screenEl.innerHTML=div(0,345,W,238,'<div><div class="eyebrow">FINAL COMMAND</div>RESPONSIBLE USE</div>','box','text-align:center;font-size:64px')+choices(finalQ)}
 else screenEl.innerHTML=({house,puzzle,quiz,records,board,fight,end})[k]();
 if(times[k]){let [x,y,w,h]=({house:[1420,5,155,73],puzzle:[1288,5,276,106],board:[1250,4,305,100],fight:[718,3,241,113]})[k];screenEl.insertAdjacentHTML('beforeend',div(x,y,w,h,'<span id="clock"></span>','box','font:700 34px monospace;padding:8px'));clock()}
 if(k==='enemy'&&s.line===1)screenEl.animate([{transform:'translate(0)'},{transform:'translate(-18px,12px)'},{transform:'translate(15px,-10px)'},{transform:'translate(0)'}],{duration:260});
 if(k==='outro'&&s.line===0)screenEl.animate([{filter:'brightness(4)'},{filter:'brightness(1)'}],{duration:900});
 if(k==='end'){let start=performance.now();function count(t){if(!$('score'))return;let u=Math.min(1,(t-start)/900);$('score').textContent=(Math.round(total()*u)/20)+' / 5';if(u<1)requestAnimationFrame(count)}requestAnimationFrame(count)}
}
const tips={house:['Find five clues','Move with WASD or the arrow keys. Press E or Space to investigate a nearby paper. On touch screens, hold the arrows or tap a sparkling clue to walk to it, then tap Interact.'],puzzle:['Reconstruct the article','Drag the pieces from the right tray to the left board. You can also tap a piece and then its space. Use the print and picture to align the edges.'],board:['Connect the dots','Drag each coloured tag to the corresponding question mark. Or select a tag, then select a destination.'],fight:['Break the four shields','CP-01 has scrambled the original reference! Select the correctly formatted APA components to break all four shields. The Evidence Notebook pauses the timer. Your first answer for each command determines your score.']};
function jump(k){go(k);if(tips[k])modal(tips[k][0],tips[k][1]+'<br><br>'+(s.free?'Untimed investigation':times[k]+' seconds · Assistance available after timeout.'),btn('Start','close','gold'),'FIELD NOTES');if(k==='quiz')modal('Examine five comparisons','Compare Emma Lim’s article with the submission. Identify appropriate use as well as misconduct. Each correct verdict earns 0.4 points.',btn('Examine evidence','close','gold'))}
function answer(i){
 let final=s.scene==='copyright',c=final?finalQ:cases[s.answers.length],ok=i===c[4];
 if(final){if(ok)s.resolved=true;if(!ok){if(!s.wrong.includes(4))s.wrong.push(4);}else if(!s.wrong.includes(4))s.score[4]+=4}
 else{if(ok)s.score[2]+=8;s.answers.push(i)}
 sound(ok?860:145,.4);
 let action=final?(ok?'outro':'close'):(s.answers.length===5?'record':'quiz');
 if(!final)s.pending={i:s.answers.length-1,ok};
 save();modal(ok?(final?'CP-01 defeated!':'Evidence confirmed'):'Re-examine the evidence',c[5],btn(final&&!ok?'Try again':'Continue',action,'gold'),final?'COPYRIGHT CHECK':'VERDICT '+s.answers.length+' / 5')
}
function handle(a){
 let k=s.scene,i=Number(a.match(/\d+$/)?.[0]);sound(490,.08);
 if(a==='close')return closePop();
 if(a==='begin'){sound(740,.5);setTimeout(()=>sound(880,.28),140);return go('intro')}
 if(a==='next'||a==='skip'){if(a==='next'&&s.line+1<script[k].length){s.line++;draw();save()}else jump(after[k]);return}
 if(a==='mode'){s.free=!s.free;draw();return}
 if(['music','sound','free'].includes(a)){s[a]=!s[a];save();settings();return}
 if(a==='full'){try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{})}catch{}return}
 if(a==='help')return modal('Controls','Move with WASD or arrows. Use E or Space to investigate. Tap a clue to walk to it. Select an item and then its destination, or drag it. Use Tab and Enter to activate controls. Escape pauses the game.');
 if(a==='reset')return modal('Start a new case?','This replaces your saved progress and current score.',btn('Cancel','close')+btn('Start over','restart','gold'));
 if(a==='restart'){s=fresh();go('start');return}
 if(a.startsWith('clue')&&s.scene==='house')return walkTo(i);
 if(a==='inspect')return inspect();
 if(a.startsWith('move'))return;
 if(a.startsWith('pick')){if(k==='board'&&s.tags.includes(i))return;selected=i;draw();screenEl.querySelector('[data-act^=slot]')?.focus({preventScroll:true});return}
 if(a.startsWith('slot'))return drop(i);
 if(a.startsWith('ans'))return answer(i);
 if(a.startsWith('file')){if(!s.folders.includes(i))s.folders.push(i);draw();save();return modal(files[i][0],files[i][1],btn(s.folders.length===3?'Read case note':'Close file',s.folders.length===3?'note':'close','gold'),'NP  •  CONFIRMED PLAGIARISM')}
 if(a==='note')return modal('Protect your work','Students who let someone copy may also face penalties. In a group project, the responsible member faces the penalty. If responsibility cannot be established, all members may be affected.',btn('Connect the dots','connect','gold'));
 if(a==='book')return modal('Evidence notebook',ref+'<br><br>In-text citation · (Lim, 2024)<br><small>Fictional journal article for this case</small>');
 if(a.startsWith('attack')){draw();attack(i);return}
 if(a.startsWith('hit')){
 let j=selected;if(i!==attacks[j][1]){!s.wrong.includes(j)&&s.wrong.push(j);save();sound(100,.4);return modal('CP-01 blocked the attack',attacks[j][2],btn('Try again','close','gold'))}
 if(!s.wrong.includes(j)&&!expired())s.score[4]+=4;s.wins.push(j);sound([520,650,780,980][j],.45);selected=null;draw();save();
 screenEl.insertAdjacentHTML('beforeend',div(408,290,850,135,'','blast','background:linear-gradient(transparent,'+colors[j]+',white,'+colors[j]+',transparent)'));
 reinforce(j);return}
 if(a==='review')return review();
 if(a.startsWith('explain')){let c=cases[i];return modal('Comparison '+(i+1)+' / 5','You chose '+('ABC'[s.answers[i]])+'. Correct answer · '+c[3][c[4]]+'<br><br>'+c[5],btn(i===4?'Report':'Next',i===4?'review':'explain'+(i+1),'gold'))}
 if(a==='assist'){if(k==='house')s.found=[0,1,2,3,4];if(k==='puzzle')s.placed=order.slice();if(k==='board')s.tags=[0,1,2,3];go(({house:'found',puzzle:'read',board:'aha'})[k]);return}
 if(['quiz','record','connect','aha','outro','found'].includes(a)){delete s.pending;go(a)}
}
let suppress=0;
document.addEventListener('click',e=>{let a=e.target.closest('[data-act]')?.dataset.act;if(a&&(!e.detail||performance.now()>suppress))handle(a)});
function point(e){let r=stage.getBoundingClientRect();return [(e.clientX-r.x)/scale,(e.clientY-r.y)/scale]}
const dir=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'];
screenEl.onpointerdown=e=>{
 let el=e.target.closest('button'),a=el?.dataset.act;if(!a)return;
 if(a.startsWith('move')){path=[];held[dir[+a.slice(4)]]=true;el.setPointerCapture(e.pointerId)}
 if(a.startsWith('pick')&&!(s.scene==='board'&&s.tags.includes(+a.slice(4)))){let [x,y]=point(e);drag={x,y,el,i:+a.slice(4)}}
};
document.onpointermove=e=>{if(!drag)return;let [x,y]=point(e);if(!drag.moving&&Math.hypot(x-drag.x,y-drag.y)<10)return;
 if(!drag.moving){let g=drag.el.cloneNode(true);g.id='ghost';g.style.width=drag.el.offsetWidth+'px';g.style.height=drag.el.offsetHeight+'px';stage.append(g);drag.moving=true}
 $('ghost').style.left=x+'px';$('ghost').style.top=y+'px'
};
document.onpointerup=e=>{let a=e.target.closest('button')?.dataset.act;if(a?.startsWith('move'))delete held[dir[+a.slice(4)]];
 if(drag?.moving){suppress=performance.now()+15;selected=drag.i;$('ghost').remove();let dest=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-act^=slot]');draw();if(dest)drop(+dest.dataset.act.slice(4))}
 drag=null};
document.onpointercancel=stop;onblur=stop;
document.onkeydown=e=>{
 if($('reinforce'))return;
 if(e.key==='Escape'){if(!shade.children.length)settings();else if(shade.querySelector('[data-act=close]'))closePop();return}
 if(shade.children.length)return;
 let code=({KeyW:'ArrowUp',KeyS:'ArrowDown',KeyA:'ArrowLeft',KeyD:'ArrowRight'})[e.code]||e.code;
 if(s.scene==='house'&&dir.includes(code)){e.preventDefault();path=[];held[code]=true;return}
 if(e.repeat)return;
 if(s.scene==='house'&&['Space','KeyE'].includes(e.code)){e.preventDefault();inspect()}
 else if(script[s.scene]&&['Space','Enter'].includes(e.code)&&!e.target.closest('[data-act=skip],#menu')){e.preventDefault();handle('next')}
};
document.onkeyup=e=>{delete held[({KeyW:'ArrowUp',KeyS:'ArrowDown',KeyA:'ArrowLeft',KeyD:'ArrowRight'})[e.code]||e.code]};
let prev=performance.now();
function frame(t){
 let dt=Math.min(.1,(t-prev)/1000);prev=t;requestAnimationFrame(frame);
 if(shade.children.length||document.hidden||$('reinforce'))return;
 let k=s.scene;
 if(times[k]&&!s.free&&s.limits[k]>0){
 s.limits[k]=Math.max(0,s.limits[k]-dt);clock();
 if(expired()){save();if(k==='fight')modal('Guided battle','Finish the remaining shields with your notebook. You keep the points already earned.');else modal('Time’s up','You keep the points you earned. Finish at your own pace or let the officer help.',btn('Continue','close')+btn('Officer assistance','assist','gold'));return}
 }
 if(k!=='house')return;
 let dx=(+!!held.ArrowRight)-(+!!held.ArrowLeft),dy=(+!!held.ArrowDown)-(+!!held.ArrowUp);
 if(path.length){dx=path[0][0]-s.x;dy=path[0][1]-s.y;if(Math.hypot(dx,dy)<8){path.shift();return}}
 let d=Math.hypot(dx,dy),hero=$('hero');hero.classList.toggle('walk',!!d);
 if(d){let speed=Math.min(dt*360,path.length?d:100);let x=s.x+dx/d*speed,y=s.y+dy/d*speed;
 if(path.length||valid(x,s.y))s.x=x;if(path.length||valid(s.x,y))s.y=y;
 hero.style.left=s.x-34+'px';hero.style.top=s.y-125+'px';if(dx)hero.style.transform='scaleX('+(dx>0?-1:1)+')'}
 $('guide').textContent=near()>=0?'✦  Evidence nearby!  Press E, Space or Interact.':path.length?'Following the trail…':'Tap a clue to walk to it, then interact.';
}
requestAnimationFrame(frame);
setInterval(()=>{if(times[s.scene]&&!shade.innerHTML)save()},5000);
document.onvisibilitychange=()=>{if(document.hidden){stop();save()}};
if(!s.timersV2){
 for(const level of ['fight','puzzle'])if(s.limits[level]>0)s.limits[level]=Math.min(45,s.limits[level]+15);
 s.timersV2=true;
}
if(s.resolved&&s.scene==='copyright')s.scene='outro';
if(s.pending){s.scene=s.answers.length===5?'record':'quiz';delete s.pending}
if(s.scene==='house'&&s.found.length===5)s.scene='found';
if(s.scene==='board'&&s.tags.length===4)s.scene='aha';
if(s.scene==='fight'&&s.wins.length===4)s.scene='last';
if(s.folders.length===3&&s.scene==='records')s.folders.pop();
draw();if(!['start','end'].includes(s.scene))modal('Return to the case','Your investigation has been saved.',btn('Restart','reset')+btn('Resume','close','gold'));
