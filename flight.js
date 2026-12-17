// Browser adaptation of the two-action experiment. State = (distance, height error, speed).
function flight(seed){
 let n=seed>>>0
 function rand(){n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296}
 let s={y:90,v:0,gates:[],score:0,dead:false,t:0}
 function gate(x){return {x,y:55+Math.floor(rand()*8)*10}}
 s.gates=[gate(215),gate(359),gate(503)]
 s.bins=()=>[Math.max(0,Math.min(10,Math.floor((s.gates[0].x-47)/16))),Math.max(0,Math.min(24,Math.floor((s.y-s.gates[0].y+75)/6))),Math.max(0,Math.min(8,Math.floor((s.v+4.4)/1.2)))]
 s.key=()=>{let [a,b,c]=s.bins();return ((a*25+b)*9+c)*2}
 s.step=jump=>{
  s.t++
  s.v=jump?-4:Math.min(6,s.v+.4);s.y+=s.v
  for(let g of s.gates)g.x-=2
  let p=s.gates[0]
  s.dead=s.y<=6||s.y>=174||(p.x<=89&&p.x>=47&&Math.abs(s.y-p.y)>=34)
  if(s.dead)return -100
  if(p.x<47){s.score++;s.gates.shift();s.gates.push(gate(p.x+432));return 10}
  return 0.1
 }
 return s
}
if(typeof module!=='undefined')module.exports=flight
