import test from 'node:test';
import assert from 'node:assert/strict';
import { parittaPacks } from '../paritta-content.js';
import { collectionPacks } from '../chant-collections.js';
import { chantWordKey, lookupChantWord } from '../chant-lexicon.js';
import { chantPublicContent, publicChantWord } from '../chant-public.js';

test('two paritta sets reuse identical verified passages but retain individual ordering', () => {
  const a=collectionPacks(parittaPacks,'seven'),b=collectionPacks(parittaPacks,'twelve');
  assert.equal(a.length,14);assert.equal(b.length,19);
  for(const i of [0,1,2,3,4,5,6,8,9]) assert.equal(a[i],b[i]);
  assert.deepEqual(b.map(p=>p.collectionOrder.twelve),Array.from({length:19},(_,i)=>i+1));
  assert.notEqual(a[7],b[7]);
  assert.equal(b[15].rows.length,7);
  assert.equal(a[6].rows[1][0],'พหู เทวา มนุสฺสา จ มงฺคลานิ อจินฺตยุํ');
  assert.ok(parittaPacks.every(p=>p.sourceLinks.length&&p.rows.every(row=>row[0]&&(p.glossPending||row[1]))));
});
test('same form can have contextual gloss, public tap is constrained to the clicked line', () => {
  assert.match(lookupChantWord('ภควโต',{packId:'paritta-homage'}).grammar,/ฉัฏฐี เอกวจนะ/);
  assert.match(lookupChantWord('ภควโต',{packId:'paritta-namo'}).meaning,/แด่/);
  const render=chantPublicContent('paritta-mangala');
  assert.match(render,/public-chant-word:1\./);
  assert.match(render,/ไม่รวมบทถวายพระพรต่อท้าย/);
  assert.match(publicChantWord('paritta-mangala',1,'มงฺคลานิ'), /ทุติยา พหุวจนะ/);
  assert.equal(publicChantWord('paritta-mangala',0,'มงฺคลานิ'),'');
  assert.equal(publicChantWord('paritta-mangala',999,'<script>'),'');
  assert.match(publicChantWord('paritta-ratana',1,'สมาคตานิ'), /ปฐมา พหุวจนะ/);
});

test('every selectable word in every published paritta has contextual Thai gloss and grammar', () => {
  for (const p of parittaPacks) for (const [lineIndex,[text]] of p.rows.entries()) {
    for (const token of text.split(/\s+/)) {
      const w=chantWordKey(token);
      if (!w) continue;
      const gloss=lookupChantWord(w,{packId:p.id,lineIndex});
      assert.ok(gloss?.meaning && gloss.grammar, p.id+':'+lineIndex+' '+w);
    }
  }
});
