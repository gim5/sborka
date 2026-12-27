// Run with node --test tests/logic10-course.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const context=vm.createContext({window:{},sessionStorage:new Map()});
const run=code=>vm.runInContext(code,context);
function load(name,expose){
  const source=fs.readFileSync(path.join(__dirname,'../class-topics/logic-'+name+'.js'),'utf8');
  const end=source.indexOf('return {title,route,card,page,mount');
  assert.ok(end>=0);
  run(source.slice(0,end)+'Object.assign(window,{'+expose+'});'+source.slice(end));
}
load('lesson','statements,quiz');
load('synthesis','units,full,verify,normalForm');
load('laws','bank,evaluate');
const api=context.window;
test('13 opening examples and 14 final questions',()=>{
  assert.equal(api.statements.length,13);
  assert.equal(api.quiz.length,14);
});
test('unfinished input and half-open intervals are preserved',()=>{
  for(const sample of ['(A','(A+B)','(2, 5] на ℝ?','[1, 3)'])
    assert.equal(run('logicLesson.notation('+JSON.stringify(sample)+')'),sample);
});
test('each normal form is explained before its first builder',()=>{
  for(const [index,mode] of [[2,'d'],[4,'k']]){
    const steps=api.units[index];
    const definition=steps.findIndex(s=>s.type==='definition'&&s.m===mode);
    assert.ok(definition>=0&&definition<steps.findIndex(s=>s.type==='pick'));
    assert.match(api.normalForm(mode),/В тетрадь/);
  }
});
test('all nonconstant two- and three-input functions admit both canonical forms',()=>{
  for(const n of [4,8])for(let i=1;i<2**n-1;i++){
    const vector=i.toString(2).padStart(n,'0');
    for(const mode of ['d','k'])assert.equal(api.verify(api.full(vector,mode),vector,mode),'');
  }
  assert.notEqual(api.verify('B','0101','d'),'');
  assert.notEqual(api.verify('B','0101','k'),'');
  assert.equal(api.verify('B','0101'),'');
});
test('all law bank answer vectors match',()=>{
  assert.equal(Object.keys(api.bank).length,24);
  for(const [,answer,vector] of Object.values(api.bank))assert.equal(api.evaluate(answer.replaceAll(' ','')),vector);
});
