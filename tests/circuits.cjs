// node tests/circuits.cjs
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(__dirname+'/../trainers/circuits.js','utf8');
const lib=Function(src.replace('return {mount};','return {bank,valid,compile,inspect,expression,vector,generate,limits,sets,layout};')+';return circuitLab')();
const {bank,valid,compile,inspect,expression,vector,generate,limits,sets,layout}=lib;
const all=bank();
assert.equal(all.length,136);
function test(q){
 const {goal,start,k}=q;
 assert(valid(goal)&&valid(start));
 assert(!vector(goal).includes('undefined'));
 if(k===5)assert(valid(q.pair));
 if(k===5)assert.equal(vector(q.pair)===vector(goal),!(q.i%2));
 if(k===9)assert.notEqual(vector(start),vector(goal));
 if(k===2)assert.equal(vector(expression(inspect(goal,goal.bits,true).out[0],goal.n)),vector(goal));
 if(k===10){
  const ans=compile(limits[q.i][1],goal.n);
  assert(ans.g.every(g=>q.allowed.includes(g.t)));
  assert.equal(vector(ans),vector(goal));
  assert(ans.g.length<=q.limit);
 }
 for(const b of [start,goal]){
  const {w,h,lines}=layout(b);
  for(const l of lines)for(const [x,y] of l.path)assert(x>=0&&y>=0&&x<w&&y<h);
 }
}
all.forEach(test);
for(const k of [0,1,2,3,4,5,6,7,8,9])for(let i=0;i<120;i++)test(generate(k,i%3,35731*i));
const refs=[(a,b)=>a+b,(a,b)=>(a-b+4)%4,(a,b)=>a>b?1:a===b?2:4,(a,b)=>a<<b,(a,b)=>1<<(2*a+b)&7,(a,b,c,d)=>(a&b|c)+2*(a&b|d),(a,b,c)=>a+b+c,(a,b,c,d)=>2*a+b+2*c+d];
for(const {goal,i} of all.filter(t=>t.k===11))for(const bits of sets(goal.n)){
 assert.equal(parseInt(inspect(goal,bits).out.reverse().join(''),2),refs[i](...bits));
}
console.log('136 задач, 1200 вариантов и 8 устройств проверены');
