// Browser preview of the team's original Cinder Courier level and movement.
// Source: github.com/abdullah14khan6/Coal-Project, src/level.inc & game.inc
const route=[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,12,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,12,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,12,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,12,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,10,0,0,12,0,0,0,0],[0,0,0,0,0,4,2,2,3,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,2,4,2,2,3,0,0,0,0,0,0,0,0,0,0,6,7,0,0,0,0,0,0,0,0,0,10,10,0,0,12,0,0,0,0],[0,0,0,11,0,0,0,0,0,0,0,11,0,0,6,7,11,0,0,11,11,0,0,0,11,0,0,0,0,0,0,0,0,0,0,11,0,0,0,11,11,11,0,0,8,9,11,0,0,0,11,0,0,0,10,10,10,0,0,12,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,8,9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,8,9,0,0,0,0,0,0,0,10,10,10,10,0,0,10,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
function courier(){
 const g={lives:3,score:0,coins:0,status:'ready'}
 const restart=()=>{
  Object.assign(g,{x:32,y:160,vx:0,vy:0,ground:true,cam:0,facing:1,guard:0,t:0,clock:300,map:route.map(a=>a.slice()),enemies:[[185,166,216],[360,346,378],[388,368,416],[440,421,473],[765,743,787],[806,790,846]].map(([x,l,r],i)=>({x,l,r,dir:-1,heavy:i===1||i===4}))})
 }
 restart()
 const tile=(x,y)=>g.map[Math.floor(y/16)]?.[Math.floor(x/16)]||0
 const wall=(x,y)=>tile(x,y)>0&&tile(x,y)<=10
 function lose(){g.lives--;g.status=g.lives?'lost':'over';g.wait=42}
 g.tick=k=>{
  if(g.status==='lost'){if(--g.wait===0){restart();g.status='ready'}return}
  if(g.status!=='run')return
  if(++g.t%30===0&&--g.clock===0){lose();return}
  let dir=Number(k.right)-Number(k.left),max=k.run?2.5:1.5
  if(dir)g.facing=dir
  g.vx=dir?Math.max(-max,Math.min(max,g.vx+.125*dir)):Math.sign(g.vx)*Math.max(0,Math.abs(g.vx)-.0625)
  let x=Math.min(1008,Math.max(0,g.x+g.vx)),side=x+(g.vx>0?13.99:2)
  if(wall(side,g.y-1)||wall(side,g.y-15)){x=16*Math.floor(side/16)+(g.vx>0?-14:14);g.vx=0}
  g.x=x
  if(g.ground&&k.fresh)g.vy=-1504/256
  if(!k.jump&&g.vy<-2)g.vy=-2
  g.vy=Math.min(4,g.vy+.25)
  const old=g.y
  g.y+=g.vy;g.ground=false
  for(let u of [x+2,x+13.99]){
   if(g.vy>=0&&wall(u,g.y)){g.y=16*Math.floor(g.y/16);g.ground=true;g.vy=0}
   else if(g.vy<0&&wall(u,g.y-16)){
    let a=Math.floor((g.y-16)/16),b=Math.floor(u/16),v=g.map[a][b]
    g.y=a*16+32;g.vy=0
    if(v===3||v===4){g.map[a][b]=5;if(v===4){g.guard=1;g.score+=500}else{g.coins++;g.score+=200}}
   }
  }
  if(g.y>205){lose();return}
  for(let j=0;j<12;j++)for(let i=Math.floor(x/16);i<=Math.floor((x+15)/16);i++){
   if(g.map[j][i]===11&&g.y>j*16+2&&g.y-16<j*16+14){g.map[j][i]=0;g.coins++;g.score+=200}
  }
  for(let e of g.enemies){
   if(e.gone)continue
   e.x+=e.dir*(e.heavy?.48:.68)
   if(e.x<=e.l||e.x>=e.r)e.dir*=-1
   if(Math.abs(e.x-x)<12&&g.y>147&&g.y<174){
    if(old<=149&&g.vy>0){e.gone=true;g.vy=-4.3;g.score+=100}
    else if(g.guard){e.gone=true;g.guard=0}
    else {lose();return}
   }
  }
  g.cam=Math.min(704,Math.max(0,g.x-105))
  if(x+13>=951){g.status='won';g.score+=50*g.clock}
 }
 return g
}
if(typeof module!=='undefined')module.exports=courier
