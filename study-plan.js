import { caseWritingUnits } from './case-writing.js?v=20261203-case-writing1';
import { bangkokDay } from './game-engine.js?v=20261031-pdf1';
export const EXAM_DAY = '2027-03-03';
export const LAST_STUDY_DAY = '2027-03-02';
export const PLAN_START = '2026-11-28';
export const examSource = 'https://www.infopali.net/paliexam/y70/exam_timeline70.pdf';
const dayNumber = day => Date.parse(`${day}T00:00:00Z`) / 86400000;
export const addDays = (day, n) => new Date((dayNumber(day) + n) * 86400000).toISOString().slice(0,10);
export const remainingDays = (day = bangkokDay()) => Math.max(0, dayNumber(EXAM_DAY) - dayNumber(day));
export const phases = [
  {from:PLAN_START,to:'2026-12-12',title:'จำวิภัติและแยกรูปให้มั่นคง',goal:'ทวนปฐมา–สัตตมี แยกเอก/พหู และอาขยาตทีละบุรุษ',lessons:['cases','dative','genitive','place-origin','neuter','feminine','verb-parts','verb-person-drill'],task:'เขียนรูปและหน้าที่โดยไม่ดูตัวเลือก แล้วให้ครูตรวจรูปที่ยังไม่แน่ใจ'},
  {from:'2026-12-13',to:'2026-12-27',title:'ทวนวิภัติและประคองความจำ',goal:'ไม่เพิ่มบทหนัก ทวนเฉพาะจุดผิด หากไม่กระทบกิจวัตร',lessons:['cases','verb-parts'],task:'เลือกทวนสั้นหรือพักได้ ไม่ต้องชดเชยบทที่พลาดเป็นกอง'},
  {from:'2026-12-28',to:'2027-01-17',title:'ไวยากรณ์ครบหมวดและเริ่มแปลทุกวัน',goal:'อักขรวิธี สนธิ นาม อาขยาต กิตก์ สมาส และตัทธิต',lessons:['phonetics','sandhi','neuter','pronouns','numerals','verb-parts','passive','participles','compounds','taddhita'],task:'วันละหนึ่งหมวด สลับงานแปลสั้น และเขียนคำอธิบายด้วยตนเอง'},
  {from:'2027-01-18',to:'2027-02-07',title:'เปลี่ยนความรู้เป็นคำตอบสนามสอบ',goal:'เขียนไวยากรณ์และแปลจากข้อสอบเก่า ตรวจศัพท์ที่ตกและความสัมพันธ์',lessons:['translation-boss','compound-analysis','negation-links'],task:'ส่งงานเขียนและแปลให้ครูสำนักเรียนตรวจอย่างน้อยสัปดาห์ละครั้ง'},
  {from:'2027-02-08',to:'2027-02-21',title:'จับเวลาซ้อมและซ่อมจุดอ่อน',goal:'ซ้อมงานเขียนทั้งสองวิชาตามเวลาที่สำนักเรียนยืนยัน',lessons:['translation-boss','verb-parts','passive'],task:'ซ้อมเต็มชุดจากต้นฉบับ ให้ครูตรวจสองรอบคนละวัน เก็บคะแนนจริงที่ได้รับ'},
  {from:'2027-02-22',to:LAST_STUDY_DAY,title:'ทวนสิ่งที่ผิดและเตรียมเดินทาง',goal:'ไม่เร่งเพิ่มเรื่องใหม่ ตรวจสนามสอบ เอกสาร และอุปกรณ์',lessons:['cases','verb-parts','translation-boss'],task:'เน้นข้อผิดซ้ำ นอนให้พอ และยืนยันเวลาเข้าสอบกับสำนักเรียน'}
];
// Original short recall exercises, based on examples already taught in this course.
// Answers are learning guides, not official marking schemes.
export const planFocusOptions=Object.freeze({balanced:'ตามแผนเดิม · สลับหมวด',verbs:'เน้นอาขยาต',writing:'เน้นเขียนแจกวิภัตติ',translation:'เน้นแปลบาลีเป็นไทย'});
const focusLessons={verbs:['verb-parts','verb-person-drill','passive'],writing:['cases','dative','genitive'],translation:['translation-method','negation-links','translation-boss']};
const coreRecallUnits = [
 {id:'roles',title:'วิภัติ 1: ใครทำ ทำอะไร ใช้อะไร',lesson:'cases',intro:'เริ่มจากหน้าที่สามอย่างในประโยค แล้วค่อยเรียกชื่อวิภัติ อย่าใช้รูปลงท้ายเพียงอย่างเดียวตัดสินทุกคำ',prompt:'เขียนรูปของ purisa ที่ใช้เป็นปฐมา ทุติยา และตติยา เอกวจนะ พร้อมบอกความหมายหรือหน้าที่ของแต่ละรูป',model:'ปุริโส (puriso): ปฐมา เอกวจนะ ใช้เป็นประธานในตัวอย่าง\nปุริสํ (purisaṃ): ทุติยา เอกวจนะ ใช้เป็นกรรมในตัวอย่าง\nปุริเสน (purisena): ตติยา เอกวจนะ ด้วย/โดยผู้ชาย ขึ้นกับประโยค',checks:['เขียนรูปทั้งสามเองก่อนดูเฉลย','ระบุวิภัติและวจนะถูก','บอกหน้าที่พร้อมบริบทได้']},
 {id:'recipient',title:'วิภัติ 2: แก่ใคร หรือของใคร',lesson:'genitive',intro:'รูปที่เห็นอาจตรงกัน แต่ความสัมพันธ์ในประโยคต่างกัน ฝึกอธิบายหน้าที่ก่อนจำเป็นคำแปลตายตัว',prompt:'อธิบายความต่างระหว่างจตุตถีกับฉัฏฐี และเหตุใดจึงต้องอ่านบริบทเมื่อพบรูปลงท้าย -ssa',model:'จตุตถีใช้แสดงผู้รับหรือผู้ที่การกระทำมุ่งให้ เช่น แก่… ส่วนฉัฏฐีใช้แสดงความเกี่ยวข้อง เช่น ของ… รูป -ssa ในแบบนามที่เรียนใช้ได้ทั้งจตุตถีและฉัฏฐีเอกวจนะ จึงต้องดูข้อความที่สัมพันธ์กัน ไม่ฟันธงจากรูปอย่างเดียว',checks:['แยกผู้รับกับความเป็นเจ้าของได้','รู้ว่ารูปตรงกันได้','อธิบายว่าต้องใช้บริบทอย่างไร']},
 {id:'neuter-recall',title:'วิภัติ 3: รูปเหมือน แต่หน้าที่ต่าง',lesson:'neuter',intro:'ผลํ (phalaṃ) เป็นแบบฝึกให้ฝึกอ่านทั้งประโยค ไม่เดาว่าลงท้าย อํ แล้วต้องเป็นกรรมเสมอ',prompt:'ใน ผลํ ปตติ (phalaṃ patati) และ ปุริโส ผลํ ขาทติ (puriso phalaṃ khādati) ผลํ เป็นหน้าที่ใด เพราะอะไร',model:'ผลํ ปตติ: ผลไม้ตก ผลํเป็นประธาน\nปุริโส ผลํ ขาทติ: ผู้ชายกินผลไม้ ผลํเป็นกรรม\nนามอการันต์นปุงสกลิงค์มีรูปปฐมาและทุติยาเอกวจนะเหมือนกัน ต้องดูความสัมพันธ์กับกริยา',checks:['ประโยคแรกระบุประธาน','ประโยคหลังระบุกรรม','อธิบายรูปปฐมา/ทุติยาตรงกันได้']},
 {id:'present',title:'อาขยาต 1: เขา เธอ ฉัน',lesson:'verb-person-drill',intro:'บุรุษในไวยากรณ์บาลีเรียงผู้ที่กล่าวถึง ผู้ฟัง ผู้พูด แยกจากความหมายของคำว่าบุรุษที่แปลว่าผู้ชาย',prompt:'เขียนวัตตมานา ปรัสสบทของ ขาทฺ ธาตุ: เขากิน/พวกเขากิน เธอกิน/พวกเธอกิน ฉันกิน/พวกเรากิน แล้วระบุบุรุษและวจนะ',model:'ปฐมบุรุษ: ขาทติ (khādati) / ขาทนฺติ (khādanti)\nมัธยมบุรุษ: ขาทสิ (khādasi) / ขาทถ (khādatha)\nอุตตมบุรุษ: ขาทามิ (khādāmi) / ขาทาม (khādāma)\nในแต่ละคู่ รูปแรกเอกวจนะ รูปหลังพหูพจน์ วิภัตติชุดนี้คือ ติ อนฺติ / สิ ถ / มิ ม ไม่ใช้แทนทุกหมวดกาลและทุกบท',checks:['รูปกริยาครบหกตำแหน่ง','บุรุษทั้งสามไม่สลับ','เอกวจนะ/พหูพจน์ถูก','ระบุวัตตมานา ปรัสสบทได้']},
 {id:'verb-split',title:'อาขยาต 2: ธาตุ ปัจจัย วิภัติ',lesson:'verb-parts',intro:'เริ่มจากคำว่ากิน แล้วแยกส่วนที่ประกอบเป็นคำกริยา โดยไม่เอาวิภัตตินามมาปนกับวิภัตติอาขยาต',prompt:'แยก ขาทติ (khādati) เป็นธาตุ ปัจจัย และวิภัตติ พร้อมบอกหมวด บท บุรุษ และวจนะ',model:'ขาทฺ ธาตุ + อ ปัจจัย + ติ วิภัตติ → ขาทติ\nวัตตมานา ปรัสสบท ปฐมบุรุษ เอกวจนะ ใช้กล่าวถึงผู้ที่กำลังกิน/กินในปัจจุบันตามบริบท',checks:['แยกธาตุถูก','แยกปัจจัยถูก','แยกวิภัตติถูก','บอกหมวด บท บุรุษ วจนะครบ']},
 {id:'voice',title:'วาจก: ผู้ทำ กับประธาน',lesson:'passive',intro:'หาให้ได้ก่อนว่าประโยคกำลังกล่าวถึงใคร แล้วดูว่าผู้นั้นเป็นผู้กระทำหรือถูกกระทำ',prompt:'เปรียบเทียบ “เด็กกินผลไม้” กับ “ผลไม้ถูกเด็กกิน” บอกประธาน ผู้กระทำ และวาจก โดยอธิบายเป็นภาษาไทยก่อน',model:'เด็กกินผลไม้: ประธานคือเด็ก เด็กเป็นผู้กระทำ เป็นกัตตุวาจก\nผลไม้ถูกเด็กกิน: ประธานคือผลไม้ซึ่งถูกกระทำ เด็กเป็นผู้กระทำแต่ไม่ใช่ประธาน เป็นกัมมวาจก\nตัวอย่างนี้ฝึกสองวาจกแรก ไม่ใช่สรุปว่าบาลีมีเพียงสองวาจก',checks:['หาประธานทั้งสองประโยคถูก','ไม่สับสนผู้กระทำกับประธาน','ชื่อวาจกทั้งสองถูก']},
 {id:'translate',title:'แปล: ทำก่อน แล้วทำอะไรต่อ',lesson:'sequence-practice',intro:'แยกกริยาหลัก เหตุการณ์ก่อนหน้า และผู้ทำ ก่อนเรียบเรียงคำแปล',prompt:'แปล ทารโก วิหารํ คนฺตฺวา นิสีทติ (dārako vihāraṃ gantvā nisīdati) แล้วระบุกริยาหลัก คำบอกการกระทำก่อนหน้า และผู้ทำ',model:'เด็กไปวิหารแล้วนั่งลง\nนิสีทติ: กริยาหลัก นั่งลง\nคนฺตฺวา: ไปแล้ว บอกการกระทำก่อนนั่ง\nทารโก: เด็ก ผู้ทำทั้งการไปและการนั่งในตัวอย่างนี้ อย่าเพิ่มคนใหม่ในคำแปล',checks:['คำแปลครบทั้งไปและนั่ง','ลำดับเหตุการณ์ถูก','ผู้ทำเป็นคนเดียวกัน','ระบุกริยาหลักได้']},
 {id:'compound',title:'สมาส: คืนความสัมพันธ์ก่อนตั้งชื่อ',lesson:'compound-analysis',intro:'ลองคลี่คำที่ย่อไว้ให้เห็นว่าคำใดเป็นคำหลักและคำใดสัมพันธ์กับคำหลัก แล้วค่อยบอกชนิดสมาส',prompt:'คลี่ พุทฺธสาวโก (buddhasāvako) บอกคำหลัก ความหมาย และชนิดสมาสของตัวอย่างนี้',model:'พุทฺธสฺส สาวโก (buddhassa sāvako): สาวกของพระพุทธเจ้า\nคำหลักคือสาวก มีความสัมพันธ์แบบฉัฏฐี ตัวอย่างฉัฏฐีตัปปุริสสมาส',checks:['คลี่ความสัมพันธ์ได้','คำหลักถูก','คำแปลถูก','ชื่อสมาสในตัวอย่างถูก']}
];
export const recallUnits = [...coreRecallUnits, ...caseWritingUnits];
export function validatePlan(raw = {}) {
 const settings = raw.settings || {};
 const time = value => /^([01]\d|2[0-3]):[0-5]\d$/.test(value) ? value : null;
 const today = bangkokDay();
 const startDay = /^\d{4}-\d{2}-\d{2}$/.test(settings.startDay) && Number.isFinite(dayNumber(settings.startDay)) && settings.startDay >= PLAN_START && settings.startDay <= LAST_STUDY_DAY ? settings.startDay : (today < PLAN_START ? PLAN_START : today > LAST_STUDY_DAY ? LAST_STUDY_DAY : today);
 return {version:1,settings:{startDay,morning:time(settings.morning)||'09:00',evening:time(settings.evening)||'19:00',minutes:[20,45,60].includes(settings.minutes)?settings.minutes:45,retreat:settings.retreat===true,...(Object.hasOwn(planFocusOptions,settings.focus)&&settings.focus!=='balanced'?{focus:settings.focus}:{})},
 records:Array.isArray(raw.records)?raw.records.filter(r=>r&&recallUnits.some(u=>u.id===r.unit)&&/^\d{4}-\d{2}-\d{2}$/.test(r.day)&&Number.isFinite(dayNumber(r.day))&&typeof r.answer==='string'&&['again','good'].includes(r.result)).slice(-500).map(r=>({unit:r.unit,day:r.day,answer:r.answer.slice(0,6000),result:r.result})):[],
 checks:raw.checks&&typeof raw.checks==='object'&&!Array.isArray(raw.checks)?Object.fromEntries(Object.entries(raw.checks).filter(([k,v])=>/^\d{4}-\d{2}-\d{2}:(grammar|translation|teacher)$/.test(k)&&typeof v==='boolean')):{},
 drafts:raw.drafts&&typeof raw.drafts==='object'?Object.fromEntries(recallUnits.map(u=>[u.id,typeof raw.drafts[u.id]==='string'?raw.drafts[u.id].slice(0,6000):''])):{} };
}
export function reviewDue(unit, records) {
 const rows=records.filter(r=>r.unit===unit).sort((a,b)=>a.day.localeCompare(b.day));
 const last=rows.at(-1); if(!last)return null;
 let good=0;for(let i=rows.length-1;i>=0;i--){if(rows[i].result!=='good')break;good++;}
 return addDays(last.day,last.result==='again'?1:[1,3,7,14][Math.min(good-1,3)]);
}
export function nextRecall(records,day=bangkokDay(),weakLesson=null) {
 const due=recallUnits.filter(u=>{const d=reviewDue(u.id,records);return d&&d<=day;});
 return due.find(u=>u.lesson===weakLesson)||due[0]||recallUnits.find(u=>u.lesson===weakLesson&&!records.some(r=>r.unit===u.id))||recallUnits.find(u=>!records.some(r=>r.unit===u.id))||[...recallUnits].sort((a,b)=>reviewDue(a.id,records).localeCompare(reviewDue(b.id,records)))[0];
}
export function nextCaseWriting(records, day=bangkokDay()) {
 const latest = u => records.filter(r=>r.unit===u.id).sort((a,b)=>b.day.localeCompare(a.day))[0];
 const due = caseWritingUnits.filter(u=>{const d=reviewDue(u.id,records);return d&&d<=day;});
 return due.find(u=>latest(u)?.result==='again') || due[0] ||
   caseWritingUnits.find(u=>!latest(u)) || null;
}
export function focusFor(history = []) {
 const ids=['verb-parts','passive','place-origin','verb-person-drill','cases'];
 const latest = new Map();
 for(const h of [...history].filter(h=>h.total>0&&h.score>=0&&h.score<=h.total).sort((a,b)=>Date.parse(b.created_at)-Date.parse(a.created_at)))if(!latest.has(h.lesson_id))latest.set(h.lesson_id,h);
 return ids.map(id=>latest.get(id)).filter(Boolean).filter(h=>h.score/h.total<1).sort((a,b)=>a.score/a.total-b.score/b.total);
}
export function planDay(day, settings) {
 const phase=phases.find(p=>day>=p.from&&day<=p.to);
 if(!phase||day<settings.startDay)return null;
 const weekday=new Date(`${day}T00:00:00Z`).getUTCDay();
 const light=settings.retreat&&day>='2026-12-13'&&day<='2026-12-27';
 const phaseIndex=phases.indexOf(phase);
 const base=light?10:weekday===6?Math.max(60,settings.minutes):weekday===0?Math.min(30,settings.minutes):settings.minutes;
 const ordinal=Math.floor(dayNumber(day)-dayNumber(PLAN_START));
 const chosen=Object.hasOwn(focusLessons,settings.focus)?focusLessons[settings.focus]:null;
 const targeted=chosen&&!light&&phaseIndex<5&&ordinal%2===0;
 const lesson=targeted?chosen[Math.floor(ordinal/2)%chosen.length]:phase.lessons[Math.floor(dayNumber(day)-dayNumber(phase.from))%phase.lessons.length];
 const recall=coreRecallUnits[Math.floor(dayNumber(day)-dayNumber(PLAN_START))%coreRecallUnits.length].id;
 return {day,phase,light,recall,sourceYear:2560+(Math.floor(dayNumber(day)-dayNumber(PLAN_START))%10),minutes:base,morningMinutes:Math.ceil(base*2/3),eveningMinutes:Math.floor(base/3),
 lesson,
 grammar:light?'ทวนข้อผิดเดิมสั้น ๆ หรือพักตามกิจวัตร':weekday===6?'ซ้อมเขียนไวยากรณ์และตรวจข้อผิด':phaseIndex>=4?'เขียนตอบจากข้อสอบเก่าและซ่อมจุดผิด':'เขียนวิภัติจากความจำ แล้วทวนหนึ่งหมวด',
 translation:light?'ไม่เพิ่มงานแปลใหม่':weekday===0?'สรุปข้อผิดและเตรียมคำถามให้ครู':'แปลข้อความสั้นด้วยตนเอง แล้วตรวจศัพท์และหน้าที่',
 teacher:weekday===0&&!light};
}
export function calendarFile(settings, now = new Date()) {
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Pali Learning//Exam Plan//TH','CALSCALE:GREGORIAN'];
 const escape = s=>s.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
 const stamp=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
 const today=bangkokDay(now),start=settings.startDay>today?settings.startDay:today;
 for(let day=start;day<=LAST_STUDY_DAY;day=addDays(day,1)){
  const plan=planDay(day,settings);if(!plan)continue;
  for(const [time,minutes,title,task] of [[settings.morning,plan.morningMinutes,'ทวนไวยากรณ์',plan.grammar],[settings.evening,plan.eveningMinutes,'แปลและทบทวน',plan.translation]]){
   const from=new Date(`${day}T${time}:00+07:00`);if(from<=now||minutes===0)continue;
   lines.push('BEGIN:VEVENT',`UID:pali-plan-${day}-${time.replace(':','')}@jirayudech.github.io`,`DTSTAMP:${stamp(now)}`,`DTSTART:${stamp(from)}`,`DTEND:${stamp(new Date(+from+minutes*60000))}`,`SUMMARY:${escape('บาลี · '+title)}`,`DESCRIPTION:${escape(task+'\nแผนฝึก ไม่ใช่เวลาสอบทางการ\nhttps://jirayudech.github.io/fun-pali-learning/?plan=1')}`,'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:ถึงเวลาฝึกบาลี','END:VALARM','END:VEVENT');
  }
 }
 lines.push('END:VCALENDAR');
 return lines.map(line=>{let chunks=[],current='',bytes=0;for(const c of line){const n=new TextEncoder().encode(c).length;if(bytes+n>75){chunks.push(current);current=' ';bytes=1;}current+=c;bytes+=n;}chunks.push(current);return chunks.join('\r\n');}).join('\r\n')+'\r\n';
}
