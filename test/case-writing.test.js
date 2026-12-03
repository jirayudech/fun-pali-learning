import test from 'node:test';
import assert from 'node:assert/strict';
import { caseWritingUnits } from '../case-writing.js';
import { nextCaseWriting, recallUnits, validatePlan, reviewDue } from '../study-plan.js';

test('six case-writing drills include a final mixed exercise; every card has a private review record', () => {
  const records=caseWritingUnits.map(u=>({unit:u.id,day:'2026-12-03',answer:'my work',result:'good'}));
  assert.equal(caseWritingUnits.length,6);
  assert.equal(new Set(recallUnits.map(u=>u.id)).size,recallUnits.length);
  assert.equal(caseWritingUnits.at(-1).id,'case-writing-mixed');
  assert.ok(caseWritingUnits.every(u=>u.prompt.includes('\n')&&u.checks.length>=3&&u.model));
  assert.deepEqual(validatePlan({records}).records,records);
  assert.equal(nextCaseWriting(records,'2026-12-03'),null);
});

test('due misses go before due successes; new cases appear in teaching order', () => {
  const first=caseWritingUnits[0], second=caseWritingUnits[1];
  const records=[{unit:first.id,day:'2026-12-01',result:'good'},{unit:second.id,day:'2026-12-02',result:'again'}];
  assert.equal(nextCaseWriting([], '2026-12-03').id,first.id);
  assert.equal(nextCaseWriting(records,'2026-12-03').id,second.id);
  assert.equal(reviewDue(second.id,records),'2026-12-03');
});

test('writing screen hides the model until a draft is written, then records the review', async () => {
  const { createStudyPlanController } = await import('../study-plan-ui.js');
  let html='', input=null;
  const storage=new Map();
  globalThis.localStorage={getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)};
  globalThis.document={querySelector:()=>input};
  globalThis.window={scrollTo(){}};
  try {
    const ui=createStudyPlanController({storageKey:()=> 'test-plan',examStorageKey:()=> 'test-exam',
      context:()=>({history:[]}),show:value=>{html=value;},notify(){}});
    ui.render();
    assert.match(html,/แยกวิภัตติจากประโยค/);
    assert.match(html,/assets\/pali-writing-01\.pdf/);
    await ui.action('plan-unit:'+caseWritingUnits[0].id);
    assert.doesNotMatch(html,/แนวตอบเพื่อฝึก/);
    await assert.rejects(ui.action('plan-reveal'),/ลองเขียนคำตอบ/);
    input={value:'จตุตถีเป็นผู้รับ ฉัฏฐีสัมพันธ์กับจีวร'};
    await ui.action('plan-reveal');
    assert.match(html,/แนวตอบเพื่อฝึก/);
    await ui.action('plan-rate:again');
    input=null;
    await ui.action('plan-mistakes');
    assert.match(html,/จตุตถีเป็นผู้รับ ฉัฏฐีสัมพันธ์กับจีวร/);
    assert.equal(JSON.parse(storage.get('test-plan')).records[0].result,'again');
    await ui.action('plan-hub');
    assert.match(html,/ศูนย์รวมเรียนบาลี/);
    assert.match(html,/https:\/\/dpdict\.net\//);
    assert.match(html,/plan-exam:archive/);

  } finally {delete globalThis.document;delete globalThis.localStorage;delete globalThis.window;}
});
