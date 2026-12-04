import test from 'node:test';
import assert from 'node:assert/strict';
import { grammarLessons } from '../grammar.js';
import { EXAM_DAY,LAST_STUDY_DAY,phases,recallUnits,validatePlan,addDays,remainingDays,reviewDue,focusFor,planDay,calendarFile } from '../study-plan.js';

test('plan covers every preparation day and every lesson link resolves',()=>{
 const settings=validatePlan({settings:{startDay:'2026-11-28'}}).settings;
 for(let day='2026-11-28';day<=LAST_STUDY_DAY;day=addDays(day,1)){
  assert.equal(phases.filter(p=>day>=p.from&&day<=p.to).length,1);
  const plan=planDay(day,settings);assert.ok(plan);assert.equal(plan.minutes,plan.morningMinutes+plan.eveningMinutes);
  assert.ok(grammarLessons.some(l=>l.id===plan.lesson),plan.lesson);
 }
 for(const u of recallUnits)assert.ok(grammarLessons.some(l=>l.id===u.lesson),u.lesson);
 assert.equal(planDay(EXAM_DAY,settings),null);assert.equal(remainingDays('2027-03-02'),1);assert.equal(remainingDays('2027-03-05'),0);
});
test('retreat is opt-in, bounded, and does not impose make-up work',()=>{
 const settings=validatePlan({settings:{startDay:'2026-11-28',retreat:true}}).settings;
 assert.equal(planDay('2026-12-13',settings).minutes,10);assert.equal(planDay('2026-12-27',settings).minutes,10);
 assert.equal(planDay('2026-12-28',settings).light,false);
 assert.equal(planDay('2026-12-14',{...settings,retreat:false}).minutes,45);
});
test('spaced recall schedules 1,3,7,14 days, mistakes reset interval',()=>{
 const rows=[];assert.equal(reviewDue('roles',rows),null);
 for(const [day,due] of [['2026-11-28','2026-11-29'],['2026-11-29','2026-12-02'],['2026-12-02','2026-12-09'],['2026-12-09','2026-12-23']]){
 rows.push({unit:'roles',day,result:'good'});assert.equal(reviewDue('roles',rows),due);
 }
 rows.push({unit:'roles',day:'2026-12-23',result:'again'});assert.equal(reviewDue('roles',rows),'2026-12-24');
});
test('recommendation uses latest evidence, not historical best',()=>{
 const h=[{lesson_id:'verb-parts',score:5,total:5,created_at:'2026-10-01'}, {lesson_id:'verb-parts',score:3,total:5,created_at:'2026-11-28'}, {lesson_id:'passive',score:4,total:5,created_at:'2026-11-27'}];
 assert.equal(focusFor(h)[0].score,3);
});
test('backup sanitizes draft length, bogus units, times and account-independent defaults',()=>{
 const result=validatePlan({settings:{morning:'25:00',minutes:123,retreat:'yes'},records:[{unit:'unknown',day:'2026-11-28',answer:'x',result:'good'}],drafts:{roles:'x'.repeat(7000)},checks:{'injected':true,'2026-11-28:teacher':true}});
 assert.equal(result.settings.morning,'09:00');assert.equal(result.settings.minutes,45);assert.equal(result.settings.retreat,false);assert.equal(result.records.length,0);assert.equal(result.drafts.roles.length,6000);assert.deepEqual(result.checks,{'2026-11-28:teacher':true});
});
test('calendar begins in the future, ends before exam, uses UTC for Thai time and folds UTF8 safely',()=>{
 const settings=validatePlan({settings:{startDay:'2027-03-01',retreat:true}}).settings;
 const content=calendarFile(settings,new Date('2027-03-01T09:05:00+07:00'));
 assert.equal((content.match(/BEGIN:VEVENT/g)||[]).length,3);
 assert.ok(!content.includes('DTSTART:20270303'));assert.ok(content.includes('DTSTART:20270301T120000Z'));
 assert.ok(!content.includes('DTSTART:20270301T020000Z'));
 for(const line of content.split('\r\n'))assert.ok(new TextEncoder().encode(line).length<=75);
 assert.equal((calendarFile(settings,new Date('2027-03-04T00:00:00+07:00')).match(/BEGIN:VEVENT/g)||[]).length,0);
});
test('next recall advances past reviewed units and returns due reviews first',async()=>{
 const {nextRecall}=await import('../study-plan.js');
 const rows=[{unit:'roles',day:'2026-11-29',result:'good'}];
 assert.equal(nextRecall(rows,'2026-11-29').id,'recipient');
 assert.equal(nextRecall(rows,'2026-11-30').id,'roles');
 assert.equal(nextRecall([], '2026-11-29', 'verb-parts').id,'verb-split');
});

test('personal focus is opt-in and leaves legacy plan settings unchanged',()=>{
 const base=validatePlan({settings:{startDay:'2026-11-28',morning:'07:15',evening:'18:45',minutes:20,retreat:true}});
 const focused=validatePlan({settings:{...base.settings,focus:'translation'}});
 assert.equal(base.settings.focus,undefined);
 assert.equal(focused.settings.morning,'07:15');
 assert.equal(focused.settings.minutes,20);
 assert.equal(focused.settings.focus,'translation');
 assert.equal(planDay('2026-11-28',focused.settings).lesson,'translation-method');
 assert.equal(planDay('2026-11-28',base.settings).lesson,'cases');
 assert.equal(planDay('2026-12-14',focused.settings).lesson,planDay('2026-12-14',base.settings).lesson);
 assert.equal(validatePlan({settings:{focus:'unknown'}}).settings.focus,undefined);
});
