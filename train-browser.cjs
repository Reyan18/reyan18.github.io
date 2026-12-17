const fs=require('fs'),flight=require(process.cwd()+'/flight.js')
let n=42;const rand=()=>{n=(Math.imul(1103515245,n)+12345)>>>0;return n/4294967296}
let models=[]
for(let mode of [0,1]){
 let q=new Float64Array(4950)
 const greedy=k=>+(q[k+1]>q[k])
 let eps=1
 const choose=k=>rand()<eps?+(rand()<.5):greedy(k)
 for(let i=0;i<26000;i++){
   const s=flight(i+4250)
   let k=s.key(),a=choose(k)
   while(s.t<1800&&!s.dead){
     let reward=s.step(a),next=s.key(),b=choose(next)
     let target=s.dead?reward:reward+.99*q[next+(mode?b:greedy(next))]
     q[k+a]+=.1*(target-q[k+a])
     k=next;a=b
   }
   eps=Math.max(.001,eps*.999)
 }
 let scores=[]
 for(let i=1;i<=100;i++){
   let s=flight(i)
   while(!s.dead&&s.score<100)s.step(greedy(s.key()))
   scores.push(s.score)
 }
 console.log(mode,scores.join(','))
 models.push([...q].map(v=>Math.round(v*10000)/10000))
}
fs.writeFileSync('policies.js','const flightPolicies='+JSON.stringify(models)+'\n')
