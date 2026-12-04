import test from 'node:test';
import assert from 'node:assert/strict';
import { renderVerbSeries,verbLessons,verbReview } from '../akhyata-series.js';

test('อาขยาตแยกครบแปดหมวดพร้อมโจทย์เขียนและคำอธิบาย',()=>{
 assert.deepEqual(verbLessons.map(x=>x.title),['วัตตมานา','ปัญจมี','สัตตมี','ปโรกขา','หิยัตตนี','อัชชัตตนี','ภวิสสันติ','กาลาติปัตติ']);
 const tiles=renderVerbSeries();
 for (const lesson of verbLessons){
  assert.ok(tiles.includes('plan-verbs:'+lesson.id));
  const detail=renderVerbSeries(lesson.id);
  assert.ok(detail.includes(lesson.example[0]));
  assert.ok(detail.includes('เปิดแนวคำตอบ'));
  assert.ok(detail.includes(lesson.answer));
 }
 assert.equal(verbReview.length,8);
 assert.equal((renderVerbSeries('review').match(/เปิดแนวคำตอบ/g)||[]).length,8);
 assert.match(renderVerbSeries('imperative'), /รูปวัตตมานาได้ด้วย/);
});

test('เข้าชุดจากแผนสอบและไปกลับระหว่างบทกับข้อเขียนคละ',async()=>{
 const {createStudyPlanController}=await import('../study-plan-ui.js');
 const previous=Object.fromEntries(['localStorage','document','window'].map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]));
 const install=(k,v)=>Object.defineProperty(globalThis,k,{value:v,configurable:true});
 install('localStorage',{getItem:()=>null});
 install('document',{querySelector:()=>null});
 install('window',{scrollTo:()=>{}});
 try{
  let html='';
  const plan=createStudyPlanController({storageKey:()=> 'verb-test',examStorageKey:()=> 'exam-test',context:()=>({history:[]}),show:s=>{html=s},notify:()=>{}});
  plan.render();
  assert.match(html,/เปิดซีรีส์วิภัตติอาขยาต/);
  await plan.action('plan-verbs');
  assert.match(html,/เริ่มจาก “ใครฟัง\?”/);
  await plan.action('plan-verbs:present');
  assert.match(html,/ธมฺมํ สุณามิ/);
  await plan.action('plan-verbs:imperative');
  assert.match(html,/ภิกฺขเว ธมฺมํ สุณาถ/);
  await plan.action('plan-verbs:review');
  assert.match(html,/ข้อเขียนคละทั้ง ๘ หมวด/);
  await plan.action('plan-home');
  assert.match(html,/เปิดซีรีส์วิภัตติอาขยาต/);
 }finally{
  for(const [k,v] of Object.entries(previous)){if(v)Object.defineProperty(globalThis,k,v);else delete globalThis[k];}
 }
});
