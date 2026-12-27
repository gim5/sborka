// node tests/pc-lab.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync(require.resolve('../trainers/pc.js'),'utf8');
const {stock,jobs,fixes,verdict,price,fresh,restore,demo}=vm.runInNewContext(
  source.replace('return {mount};','return {stock,jobs,fixes,verdict,price,fresh,restore,demo};')+'\npcLab;'
);
const all=stock.reduce((rows,group)=>rows.flatMap(a=>group.map(p=>a.concat(p.id))),[[]]);
const valid=all.filter(a=>{
  const [box,b,c,,r,,g,p]=a;
  const good=!(box==='mini'&&b==='wifi') &&
    ((b==='ds')===['gt','5600'].includes(c)) &&
    ((b==='ds')===r.startsWith('DDR4')) &&
    (g!=='ig'||['gt','7700'].includes(c)) &&
    ({pk:450,bn:550,gl:750})[p]>=({ig:165,3050:500,5060:550,ti:600,5070:650})[g];
  assert.equal(verdict(fresh(a)).ok,good,a.join(' '));
  return good;
});
assert(!verdict(fresh(Array(8).fill(null))).ok);
assert(!verdict(fresh(demo),null,null,true).ok);
assert(verdict({...fresh(demo),wires:[0,1,2,3]},null,null,true).ok);
for(const j of jobs){
  const solutions=valid.filter(a=>verdict(fresh(a),j).ok);
  assert(solutions.length && !verdict(fresh(demo),j).ok,j.name);
  const cheapest=solutions.sort((a,b)=>price(a)-price(b))[0];
  console.log(j.name,solutions.length,price(cheapest),cheapest.join(' '));
  assert(verdict(fresh(cheapest),{...j,budget:price(cheapest)}).ok);
  const over=verdict(fresh(cheapest),{...j,budget:price(cheapest)-1});
  assert(over.on&&!over.ok);
}
for(const f of fixes){
  const solutions=valid.filter(a=>verdict(fresh(a),null,f).ok);
  assert.equal(solutions.length,1,f[0]);
  assert(!verdict(fresh(f[5]),null,f).ok);
  assert.equal(solutions[0][f[2]],f[3]);
}
assert.equal(restore('{')[1].a[0],null);
assert.equal(restore(JSON.stringify([null,{a:Array(8).fill('gt')}]))[1].a[0],null);
console.log(all.length,valid.length);
