function painter(canvas){
 const c=canvas.getContext('2d'), ink='#17152c'
 function b(x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 function gradient(colors){const g=c.createLinearGradient(0,0,0,180);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));b(0,0,320,192,g)}
 function sprite(x,y,rows,colors,s=1,flipped=false){rows.forEach((row,j)=>[...row].forEach((p,i)=>{if(colors[p])b(x+s*(flipped?row.length-i-1:i),y+s*j,s,s,colors[p])}))}
 function sun(x,y,r,col){for(let i=-r;i<=r;i++){let w=Math.round(Math.sqrt(r*r-i*i));b(x-w,y+i,w*2,1,col)}}
 function mountains(cam,y,colors){
 colors.forEach((col,j)=>{for(let x=0;x<320;x+=2){let t=x+(j+1)*cam*.14,a=y+j*20+Math.sin(t*.031+j*3)*13+Math.sin(t*.068+3*j)*6+Math.sin(t*.14)*2;b(x,a,2,194-a,col)}})
 }
 function sky(x){
  gradient(['#4074b0','#71d2e2','#ffdda1']);sun(221,49,30,'#a3e1e2');sun(221,49,24,'#fff0b5')
  for(let i=0;i<7;i++){let a=((i*123-x*.11)%410+410)%410-54,y=17+(i*24)%68;b(a,y,52,3,'#ddf6ec');b(a+9,y-4,29,5,'#ddf6ec');b(a+22,y-9,12,6,'#ddf6ec');b(a+30,y+5,30,1,'#ffedc9')}
  mountains(x,110,['#76b5bc','#488fa0','#266676','#1d455e'])
  for(let i=0;i<24;i++){let a=((i*73-x*.7)%350+350)%350-15;let y=132+(i*7%49);for(let k=0;k<4;k++)b(a-2*k,y+k*5,k*4+2,7,'#235463');b(a,y,2,60,'#235463')}
 }
 function tower(x,end,down){
  const y=down?end:0,h=down?192-end:end,cap=down?end:end-8
  b(x-13,y,26,h,ink);b(x-11,y,22,h,'#165357');b(x-11,y,17,h,'#259282');b(x-10,y,4,h,'#73d6a1');b(x+4,y,2,h,'#20706a')
  for(let j=y+16;j<y+h;j+=19)b(x-11,j,22,2,'#1c5556')
  b(x-15,cap,30,8,ink);b(x-13,cap+1,26,6,'#30927b');b(x-13,cap+1,26,2,'#99edb1');b(x-13,cap+5,26,2,'#1c6860');b(x-11,cap+3,3,2,'#ffda8a');b(x+8,cap+3,3,2,'#ffda8a')
 }
 function bird(x,y,t,s=1){
  const pal={x:ink,b:'#413694',v:'#8862df',o:'#f98137',y:'#ffcd54',w:'#fff3cb',c:'#ff6750'}
  const body=['......xxxxx.....','....xxyyyyyx....','...xyyywwwyyx...','..xyyyyyywwwwx..','..xyyyyyywwxwx..','xxxyyyyyywwxwx..','xvvooyyyyyyxxxxx','.xxooyyyyyxooooo','..xxooyyyyyxxxx.','....xxooooox....','......xxxxx.....']
  sprite(x-8*s,y-5*s,body,pal,s)
  sprite(x-9*s,y-s*(3+Math.round(Math.sin(t*.49)*2)),['xxxxxxx..','xwwwwwvx.','.xvvvbbx.','..xxxxxx.'],pal,s)
 }
 function dusk(x){
  gradient(['#262052','#ab4c77','#fe9c62','#ffc674']);sun(240,67,35,'#ffab67');sun(240,67,30,'#ffdf96')
  for(let j=0;j<44;j++)b(j*37%320,j*29%61,1,1,'#ffdfb6')
  for(let j=0;j<9;j++)b(((j*93-x*.03)%380+380)%380-45,j*43%68+30,14+j*4,1,'#ffbd9e')
  mountains(x,88,['#ae536c','#693963','#432852','#332047'])
  for(let j=0;j<19;j++){let a=Math.floor(((j*47-x*.55)%355+355)%355)-30,h=108+(j*37%45);b(a,h,22,181-h,'#281e40');b(a+6,h-8,6,9,'#281e40')
   for(let k=0;k<5;k++)b(a+4+((k*3)%8),h+5+6*k,3,2,j%3?'#6d3b59':'#ff9453')}
  b(0,183,320,9,'#ec693f');b(0,183,320,2,'#ffbd60')
 }
 function hero(x,y,flip,s=1,stride=0){
  const p={x:ink,y:'#ffba32',w:'#ffed86',o:'#e66a28',c:'#61e0ed',b:'#16619d',v:'#cc452d',f:'#fffce3'}
  sprite(x,y,['.....xxxxxxx....','....xyywwwyyx...','...xyyyyyyyyyx..','..xyyyyyyyyyyyx.','..xooooooooooox.','...xxxxxxxxxxx..','...xbbbxffxffx..','...xbbbxccxccx..','....xxxxxxxxx...','..xvvooovvvvx...','xxvxxccccccbx...','xxx.xcbccccbx...','...xyxbbbbbxyx..','...xxbxxxxbxxx..',stride?'..xbbx....xbbx..':'...xbx....xbx...','..xxxx....xxxx..'],p,s,flip)
 }
 function coin(x,y,s=1){sprite(x,y,['..oooo..','.oyyyyo.','oywwyyyo','oywyyoyo','oywyyoyo','oywyyoyo','oywyyoyo','oyyyyyyo','.oyyyyo.','..oooo..'],{o:'#af532e',y:'#ffca38',w:'#fff6a3'},s)}
 function block(x,y,v){
  if(v===11){coin(x+4,y+3);return}
  if(v===12){b(x+6,y,2,16,'#fff0bf');if(y===32){b(x+8,y,17,10,'#fc4d44');b(x+8,y,17,2,'#ffae5d')}return}
  let main=v===1?'#493047':v<5?'#c65f32':v<10?'#266177':'#564165',hi=v===1?'#bd5260':v<5?'#ffae4a':v<10?'#55afae':'#9381a2'
  b(x,y,16,16,ink);b(x+1,y+1,14,14,main);b(x+1,y+1,14,2,hi);b(x+1,y+3,2,10,hi)
  if(v===1||v===2){b(x,y+8,15,1,ink);b(x+9,y+1,1,7,ink);b(x+5,y+8,1,7,ink)}
  else if(v===3||v===4){b(x+5,y+5,6,6,'#ffcc53');b(x+7,y+4,2,8,'#ffedaa')}
  else{b(x+12,y+12,2,2,hi)}
 }
 function scene(g){
  const off=Math.round(g.cam)
  dusk(off)
  for(let j=0;j<12;j++)for(let i=off>>4;i<Math.min(64,(off>>4)+21);i++){let v=g.map[j][i];if(v)block(i*16-off,j*16,v)}
  for(let e of g.enemies)if(!e.gone)sprite(Math.round(e.x)-off,147,['....xxxxxx....','..xxvvvvvvxx..','.xvwwvvwwvvvx.','xvvvvvvvvvvvvx','xvxxxxxxxxxxvx','xxxfffxxfffxxx','.xxxffxxffxxx.','.xxxxxxxxxxxx.','..xvvvvvvvvx..','..xxvvvvvvxx..','...xxxxxxxx...','..xxx....xxx..','.xxxx....xxxx.'],{x:ink,v:e.heavy?'#b16bdd':'#f35b36',w:'#ffb777',f:'#fff2ac'})
  if(g.guard){b(g.x-off+2,g.y-19,12,1,'#ffdf75');b(g.x-off+4,g.y-21,8,1,'#ffe8a7')}
  hero(Math.round(g.x)-off,Math.round(g.y)-16,g.facing<0,1,g.vx&&g.t%10<5)
 }
 function cover(isBird){
  if(isBird){sky(0);tower(40,43,false);tower(40,127,true);tower(260,62,false);tower(260,146,true)
   for(let j=0;j<5;j++)b(81+4*j,77+8*j,24-j,2,'#f1ffcf')
   bird(154,89,3,5)
  }else{dusk(0);for(let j=0;j<24;j++)block(j*16,149,1)
   for(let j=0;j<3;j++)coin(184+j*33,87-j*13,2)
   for(let j=0;j<5;j++)block(j*16+13,83,j===2?3:2)
   hero(98,59,false,5,true)}
 }
 return {sky,tower,bird,scene,cover}
}
function gameCover(canvas,type){canvas.width=320;canvas.height=192;painter(canvas).cover(type==='flight')}
function arcade(el,type){
 const flying=type==='flight',ctrl=new AbortController()
 const on=(el,ev,f)=>el.addEventListener(ev,f,{signal:ctrl.signal})
 el.innerHTML=(flying?'<div class="actions modes"><button class="choice" aria-pressed="true">Q-learning</button><button class="choice" aria-pressed="false">SARSA</button><button class="choice" aria-pressed="false">Play yourself</button></div>':'')+
 '<div class="stage"><canvas aria-label="'+(flying?'Flight over the forest':'Courier running to the station')+'" width="320" height="192" tabindex="0"></canvas><div class="message" hidden></div></div><div class="telemetry"></div><div class="actions controls">'+
 (flying?'':'<button class="replay">Watch run</button><button data-go="left">Left</button><button data-go="right">Right</button><button data-go="run">Run</button><button data-go="jump">Jump</button>')+
 '<button class="pause">Pause</button><button class="restart">Restart</button></div><p class="hint"></p>'
 const get=q=>el.querySelector(q),canvas=get('canvas'),draw=painter(canvas),context=canvas.getContext('2d'),note=get('.message'),hud=get('.telemetry'),pause=get('.pause')
 let replay=false,mode=0,g,paused,frame,prev=0,acc=0,keys={},trigger=false,wait=0,action=0,q0=0,q1=0,seed=42
 const runPath='111111111111111100000000000000000000111111111111111100000000000000000000000000000000000011111111111111110000000000000000000000000000000000000111111000000000000000000000011000000000001110000000000011100000000000111000000000001111111110000000000000000000000000000111111111111111100000000000000000000000000000111111000000000000000000000111111111111111100000000000000000000000'
 const manual=()=>flying&&mode===2
 const clear=()=>{keys={left:false,right:false,run:false,jump:false,fresh:false};trigger=false}
 const restart=()=>{
  clear();paused=false;wait=0;prev=0;acc=0;g=flying?flight(seed):courier()
  if(!flying){
   get('.replay').textContent=replay?'Play yourself':'Watch run'
   el.querySelectorAll('[data-go]').forEach(b=>b.disabled=replay)
   if(replay)g.status='run'
  }
  if(flying)g.status=manual()?'ready':'run'
  get('.hint').textContent=replay?'Recorded inputs from a complete run of this browser preview. Switch to manual play to try the route.':flying?(manual()?'Tap the sky or press Space to flap. Clear as many gates as you can.':'The agent plays automatically. A higher jump value triggers a flap. Press P to pause.'):'Move with the arrow keys, hold Shift to run and hold Space to jump higher. Avoid hazards and reach the red flag.'
  render()
 }
 function render(){
  let message=''
  if(flying){
   draw.sky(g.t*2)
   for(let p of g.gates){draw.tower(p.x,p.y-40,false);draw.tower(p.x,p.y+40,true)}
   if(!manual()){
    let p=g.gates[0]
    context.save();context.strokeStyle='#123653ad';context.setLineDash([3,4]);context.beginPath();context.moveTo(68,g.y);context.lineTo(p.x,p.y);context.stroke();context.restore()
    context.fillStyle='#fffcbb';context.fillRect(p.x-2,p.y-2,4,4)
   }
   draw.bird(68,Math.round(g.y),g.t)
   hud.innerHTML='<strong>Score '+g.score+'</strong>'+(manual()?'Manual flight':'<span>Wait '+q0.toFixed(1)+'</span><span>Jump '+q1.toFixed(1)+'</span><strong>'+(action?'Jump':'Wait')+'</strong>')
   if(g.status==='ready')message='Tap or press Space to fly'
   if(g.dead)message=manual()?'Score '+g.score+' · Tap to retry':'Next flight starting…'
  }else{
   draw.scene(g)
   hud.innerHTML='<strong>Score '+g.score+'</strong><span>Coins '+g.coins+'</span><span>Lives '+g.lives+'</span><span>'+g.clock+'s</span>'
   message=({ready:'Move or jump to begin',lost:'Life lost',won:'Delivered! · Restart to replay',over:'Game over · Restart to retry'})[g.status]||''
  }
  note.textContent=paused?'Paused':message;note.hidden=!note.textContent
  pause.textContent=paused?'Resume':'Pause'
  pause.disabled=g.status!=='run'||!!g.dead
 }
 function update(){
  if(!flying){if(replay){
   const jump=runPath[g.t]==='1'
   g.tick({left:false,right:true,run:true,jump,fresh:jump&&g.ground})
   return
  }
  g.tick(keys);keys.fresh=false;return}
  if(g.dead){if(!manual()&&++wait>40){seed++;restart()}return}
  if(g.status==='ready')return
  if(manual()){action=+trigger;trigger=false}
  else{let q=flightPolicies[mode],k=g.key();q0=q[k];q1=q[k+1];action=+(q1>q0)}
  g.step(action)
 }
 function loop(t){
  if(!el.isConnected||!dlg.open){ctrl.abort();return}
  if(!prev)prev=t
  acc+=Math.min((replay||(flying&&!manual()))?500:120,t-prev);prev=t
  if(!paused&&acc>=1000/30&&((g.status==='run'&&(!manual()||!g.dead))||g.status==='lost')){
   while(acc>=1000/30){update();acc-=1000/30}render()
  }else if(paused||g.status==='ready'||g.status==='won'||g.status==='over'||(manual()&&g.dead))acc=0
  frame=requestAnimationFrame(loop)
 }
 function togglePause(){if(!pause.disabled){paused=!paused;clear();render()}}
 function act(key,down){
  if(paused||replay)return
  if(flying){
   if(manual()&&key==='jump'&&down){
    if(g.dead)restart()
    g.status='run';trigger=true
   }
   return
  }
  if(down&&g.status==='ready')g.status='run'
  if(key==='jump'&&down&&!keys.jump)keys.fresh=true
  keys[key]=down
 }
 el.querySelectorAll('.modes button').forEach((b,i)=>on(b,'click',()=>{
  mode=i;el.querySelectorAll('.modes button').forEach(a=>a.setAttribute('aria-pressed',a===b));seed=42;restart();canvas.focus({preventScroll:true})
 }))
 el.querySelectorAll('[data-go]').forEach(b=>{
  on(b,'pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);act(b.dataset.go,true)})
  on(b,'lostpointercapture',()=>act(b.dataset.go,false))
  on(b,'click',e=>{if(!e.detail){act(b.dataset.go,true);setTimeout(()=>act(b.dataset.go,false),240)}})
 })
 on(canvas,'pointerdown',e=>{e.preventDefault();canvas.focus({preventScroll:true});act('jump',true)})
 on(canvas,'pointerup',()=>act('jump',false))
 on(canvas,'pointercancel',()=>act('jump',false))
 const codes={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'jump',Space:'jump',KeyW:'jump',ShiftLeft:'run',ShiftRight:'run'}
 on(window,'keydown',e=>{
  if(e.metaKey||e.altKey||e.ctrlKey)return
  if(e.code==='KeyP'||e.code==='KeyR'){if(!e.repeat)e.code==='KeyP'?togglePause():restart();return}
  if(codes[e.code]&&(!flying||manual())){if(e.code==='Space'&&e.target.closest('button')&&e.target.matches(':focus-visible')&&e.target.id!=='close')return;e.preventDefault();if(!e.repeat)act(codes[e.code],true)}
 })
 on(window,'keyup',e=>{if(codes[e.code])act(codes[e.code],false)})
 on(window,'blur',()=>{clear();if(!paused&&(!flying||manual()))togglePause()})
 if(!flying)on(get('.replay'),'click',()=>{replay=!replay;restart();canvas.focus({preventScroll:true})})
 on(pause,'click',()=>{togglePause();canvas.focus({preventScroll:true})})
 on(get('.restart'),'click',()=>{restart();canvas.focus({preventScroll:true})})
 on(dlg,'close',()=>{cancelAnimationFrame(frame);ctrl.abort()})
 restart();frame=requestAnimationFrame(loop)
}
