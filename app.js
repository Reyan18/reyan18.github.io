const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const paths={grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',file:'M5 2h9l5 5v15H5Z M14 2v6h5M9 12h6M9 16h6',menu:'M3 6h18M3 12h18M3 18h18',download:'M4 16v5h16v-5M12 3v12m-5-5 5 5 5-5',copy:'M8 8H21V21H8ZM4 16H2V2H16V4',play:'M6 4 20 12 6 20Z',github:'M9 22v-3.6C5 19.7 5 16.8 3 16m12 6v-3.6a3.4 3.4 0 0 0-.94-2.5C17.2 15.5 20.5 14.3 20.5 9a5 5 0 0 0-1.45-3.6A4.6 4.6 0 0 0 19 2s-1.2-.35-4 1a13.8 13.8 0 0 0-6 0C6.2 1.65 5 2 5 2a4.6 4.6 0 0 0-.05 3.4A5 5 0 0 0 3.5 9c0 5.3 3.3 6.5 6.44 6.9A3.4 3.4 0 0 0 9 18.4'}
function icon(k){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.85"><path d="'+paths[k]+'"/></svg>'}
all('i[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const projects=[
 {cover:'flight',title:'Flappy Bird RL',game:'flight',category:['Games','Machine learning'],tags:['Python','Q-learning','SARSA'],summary:'Watch two reinforcement learning agents navigate the gates, or take the controls and try to beat their scores.',intro:'My Python training loop compares Q-learning and SARSA. This browser adaptation uses new agents trained for its own physics with the same three state variables and reward rules.',demo:el=>arcade(el,'flight')},
{cover:'speech',title:'Speech Emotion Recognition',category:['Deep learning'],tags:['TensorFlow','Librosa','CNN'],summary:'A neural network that listens for eight emotions in speech. Explore how it classified a recording from the RAVDESS dataset.',repo:'Emotion-Recognition',intro:'I converted speech recordings into grids of audio features called MFCCs and trained a convolutional neural network to distinguish eight emotion labels.',demo:speech},
 {cover:'courier',title:'Cinder Courier',game:'courier',category:['Games'],tags:['8086 Assembly','VGA','DOSBox'],summary:'A team platformer for DOS. I wrote the player movement, game states, DOS setup and interrupt handlers.',repo:'abdullah14khan6/Coal-Project',intro:'A playable browser adaptation of our team’s original VGA platformer, MARIO.COM. Try the level from the DOS game with simplified enemies and new pixel art.',demo:el=>arcade(el,'courier')},
{cover:'digits',title:'Handwriting Recognition',category:['Deep learning'],tags:['PyTorch','MNIST','EMNIST'],summary:'A computer vision project for recognizing handwritten digits and letters. Draw a digit to try a lightweight browser demo.',repo:'Handwritten-Character-Recognition',intro:'The Python project explores convolutional networks for individual characters from MNIST and EMNIST. This demo uses a smaller model so you can draw and test a digit immediately.',demo:digits},
{cover:'search',title:'FlyRank Search Analysis',category:['Data analysis','Machine learning'],tags:['pandas','Decision trees','Jupyter'],summary:'Which pages are losing search traffic? Compare a simple rule with a decision tree using results from a 30,000-page dataset.',repo:'FlyRank---notebooks',extra:['flyrank-internship-starter','flyrank-ml-internship-starter'],intro:'In the FlyRank internship notebooks I explored search visibility and compared two ways to prioritize pages for a content refresh. The hand-written rule favors older pages with search impressions.',demo:fly},
{cover:'credit',title:'Creditworthiness Prediction',category:['Machine learning'],tags:['scikit-learn','Streamlit','Python'],summary:'A comparison of three classifiers on synthetic financial data. Change a sample record to see how the model inputs are calculated.',repo:'Creditworthiness-Prediction',intro:'The Python pipeline compares logistic regression, a decision tree and a random forest. This interactive example shows the feature engineering step that comes before classification.',demo:credit}
]
const git=(name,label='GitHub')=>!name?'<a class="repo" href="training.py.txt" target="_blank" rel="noopener">'+icon('file')+'Training code</a>':'<a class="repo" href="https://github.com/'+(name.includes('/')?name:'Reyan18/'+name)+'" target="_blank" rel="noopener">'+icon('github')+label+'</a>'
projects.forEach((p,i)=>{
let a=document.createElement('article')
a.innerHTML='<button class="cover" aria-label="Explore '+p.title+'"><img src="images/'+p.cover+'.webp" width="840" height="500" alt="" '+(i>2?'loading="lazy"':'')+'><span class="peek">'+icon('play')+'</span></button><div class="info"><h3>'+p.title+'</h3><p>'+p.summary+'</p><div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div><div class="actions"><button class="demo" aria-label="View demo for '+p.title+'">'+icon('play')+(p.game?'Play demo':'View demo')+'</button>'+git(p.repo)+'</div></div>'
$('#cards').append(a)
a.querySelectorAll('button').forEach(b=>b.onclick=()=>show(p))
})
all('.filters button').forEach(btn=>btn.onclick=()=>{
all('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===btn))
all('article').forEach((a,i)=>a.hidden=btn.textContent!=='All'&&!projects[i].category.includes(btn.textContent))
})
function toggle(open){$('#nav').classList.toggle('show',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>toggle(!$('#nav').classList.contains('show'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function mark(){
 let id=['home','projects','about','contact'].filter(k=>$('#'+k).getBoundingClientRect().top<innerHeight*.35).pop()||'home'
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)id='contact'
 all('nav a').forEach(a=>a.classList.toggle('current',a.hash==='#'+id))
}
addEventListener('scroll',mark,{passive:true});mark()
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('.mail').textContent);$('#copied').textContent='Copied'}catch{const s=getSelection();s.selectAllChildren($('.mail'));$('#copied').textContent='Email selected. Copy it manually.'}setTimeout(()=>$('#copied').textContent='',3200)}
const dlg=$('dialog')
$('#close').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg&&!(e.clientX>=dlg.getBoundingClientRect().left&&e.clientX<=dlg.getBoundingClientRect().right&&e.clientY>=dlg.getBoundingClientRect().top&&e.clientY<=dlg.getBoundingClientRect().bottom))dlg.close()}
function show(p){
 dlg.classList.toggle('arcade',!!p.game)
 $('#demo').innerHTML='<h2 id="detail">'+p.title+'</h2><p>'+p.intro+'</p><div class="panel"></div><div class="actions">'+git(p.repo,p.extra?'Notebooks':'View on GitHub')+(p.extra?p.extra.map((x,i)=>git(x,i?'Starter fork':'Workspace')).join(''):'')+'</div>'
 p.demo($('.panel'));dlg.showModal();dlg.scrollTop=0;if(p.game)dlg.querySelector('canvas').focus({preventScroll:true})
}
function bars(arr){return arr.map(([k,v])=>'<div class="bar"><label style="margin:0">'+k+'</label><div><span style="width:'+v+'%"></span></div><strong>'+v+'%</strong></div>').join('')}
function choices(el,options,draw){
 el.innerHTML='<div class="actions">'+options.map(x=>'<button class="choice">'+x+'</button>').join('')+'</div><div class="result" aria-live="polite"></div>'
 const bs=[...el.querySelectorAll('button')]
 bs.forEach((b,i)=>b.onclick=()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));el.querySelector('.result').innerHTML=draw(i)})
 bs[0].click()
}
function speech(el){
 const words=['Happy','Fearful','Angry','Surprised','Sad','Neutral','Calm','Disgust']
 choices(el,['Sample prediction','Test results'],i=>'<strong>'+(i?'Recall for each emotion':'Predicted emotion · Happy')+'</strong><p>'+(i?'How often the model recognized each label across 576 test examples. Overall accuracy was 66.49%.':'Model scores for one RAVDESS clip labeled happy, rounded to one decimal place.')+'</p>'+bars(words.map((n,j)=>[n,(i?[64,55,88,83,48,0,74,87]:[61.8,23.8,12.5,1.7,.1,0,0,0])[j]]))+'<p>'+(i?'The model missed every neutral example in this run.':'These scores come from the saved notebook run.')+'</p>')
}
function fly(el){
 choices(el,['Top 20','Top 50','Unseen clients'],i=>{
 let n=i===1?50:20,rule=[18,34,10][i],tree=[11,30,11][i]
 return '<strong>Declining pages in the top '+n+'</strong><p>'+(i===2?'The test set contains clients excluded from training.':'These results use the same sample used to train the tree.')+'</p>'+bars([['Hand rule',rule*100/n],['Tree',tree*100/n]])+'<p>The rule found '+rule+' declining pages and the tree found '+tree+'. '+(i===2?'A one-page difference is too small to declare a clear winner.':'Switch to unseen clients to test how well this carries over.')+'</p>'
 })
}
function credit(el){
 el.innerHTML='<strong>Fictional example</strong><p>Annual income of 60,000 and a credit limit of 10,000, in the same units.</p><label>Total debt · <output id="debt"></output><input aria-label="Total debt" type="range" min="0" max="60000" value="15000" step="500" id="total"></label><label>Credit used · <output id="used"></output><input aria-label="Credit used" type="range" min="0" max="10000" value="3800" step="100" id="balance"></label><div class="ratios" aria-live="polite"></div><p>The bars show debt divided by annual income and credit used divided by the limit. This demo makes no lending decisions.</p>'
 el.oninput=()=>{let x=+$('#total').value,y=+$('#balance').value;$('#debt').textContent=x.toLocaleString('en-US');$('#used').textContent=y.toLocaleString('en-US');$('.ratios').innerHTML=bars([['Debt ratio',+(x/600).toFixed(1)],['Utilization',y/100]])};el.oninput()
}
function digits(el){
 el.innerHTML='<div class="center"><strong>Draw one digit from 0 to 9</strong><canvas id="pad" width="240" height="240" aria-label="Digit drawing area"></canvas><div class="actions"><button class="choice" id="example">Try a 7</button><button class="choice" id="clear">Clear</button></div><output aria-live="polite">Draw to see a prediction</output></div><p>This browser preview uses a separate 8×8 neural network trained on scikit-learn’s digits dataset and synthetic strokes. The original PyTorch project is linked below.</p>'
 const pad=el.querySelector('canvas'),ctx=pad.getContext('2d',{willReadFrequently:true}),out=el.querySelector('output')
 let pressed=false,model
 ctx.strokeStyle='#f5f5f5';ctx.lineWidth=21;ctx.lineJoin=ctx.lineCap='round'
 function xy(e){let a=pad.getBoundingClientRect();return [(e.clientX-a.left)*240/a.width,(e.clientY-a.top)*240/a.height]}
 function predict(){
  let d=ctx.getImageData(0,0,240,240).data,x0=240,y0=240,x1=0,y1=0
  for(let j=0;j<240;j++)for(let i=0;i<240;i++)if(d[(240*j+i)*4+3]>90){x0=Math.min(x0,i);y0=Math.min(y0,j);x1=Math.max(x1,i);y1=Math.max(y1,j)}
  if(x1<x0)return
  if(!model){out.textContent='Loading preview…';return}
  let vector=Array(64).fill(0),s=7/Math.max(x1-x0+1,y1-y0+1),w=Math.max(1,Math.round(s*(x1-x0+1))),h=Math.max(1,Math.round(s*(y1-y0+1)))
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   let sum=0
   for(let a=0;a<6;a++)for(let b=0;b<6;b++){
    const i=x0+Math.floor((x+(a+.5)/6)*(x1-x0+1)/w),j=y0+Math.floor((y+(b+.5)/6)*(y1-y0+1)/h)
    sum+=d[(240*j+i)*4+3]/255
   }
   vector[(y+Math.floor((8-h)/2))*8+x+Math.floor((8-w)/2)]=Math.min(1,sum/24)
  }
  for(let [k,[weights,bias]] of model.entries())vector=bias.map((b,j)=>{let score=vector.reduce((t,v,i)=>t+v*weights[i][j],b);return k?score:Math.max(0,score)})
  out.textContent='Predicted digit · '+vector.indexOf(Math.max(...vector))
 }
 fetch('digits.json').then(r=>r.json()).then(m=>{model=m;predict()}).catch(()=>{out.textContent='Preview unavailable. Reopen to retry.'})
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);pressed=true;ctx.beginPath();ctx.moveTo(...xy(e))}
 pad.onpointermove=e=>{if(pressed){ctx.lineTo(...xy(e));ctx.stroke()}}
 pad.onpointerup=pad.onpointercancel=()=>{pressed=false;predict()}
 $('#clear').onclick=()=>{ctx.clearRect(0,0,240,240);out.textContent='Draw to see a prediction'}
 $('#example').onclick=()=>{ctx.clearRect(0,0,240,240);ctx.beginPath();ctx.moveTo(53,40);ctx.lineTo(184,40);ctx.lineTo(83,198);ctx.stroke();predict()}
}
