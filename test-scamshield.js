const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const test=require('node:test');
const html=fs.readFileSync('scamshield.html','utf8');
const code=fs.readFileSync('scamshield.js','utf8');
function page(lang,clipboard){
  const element=()=>({replaceChildren(...args){this.children=args},focus(){}});
  const nodes=Object.fromEntries(Array.from(html.matchAll(/ id="([^"]+)"/g),m=>[m[1],element()]));
  const context={document:{getElementById:id=>nodes[id],documentElement:{},createElement:element},
    location:{hash:'#'+lang},navigator:{clipboard},history:{replaceState(){}}};
  vm.runInNewContext(code,context);
  return nodes;
}
for(const lang of ['en','de']){
  test(lang+' · all 32 answer sequences, feedback, language switch and restart',async()=>{
    for(let mask=0;mask<32;mask++){
      const n=page(lang);
      let expected=0;
      const seen=new Set();
      for(let i=0;i<5;i++){
        assert.equal(n.options.hidden,false);
        const text=n.question.textContent;
        seen.add(text);
        const risk=/VideoIdent|check for your laptop|Scheck für den Laptop|passport|Reisepasses/.test(text);
        const guess=Boolean(mask & (1<<i));
        if(guess===risk)expected++;
        n[guess?'risk':'normal'].onclick();
        n.risk.onclick();
        assert.equal(n.options.hidden,true);
        assert.equal(n.why.hidden,false);
        assert.equal(n.why.className,guess===risk?'':'miss');
        const reason=n.reason.textContent;
        n.lang.value=lang==='en'?'de':'en';n.lang.onchange();
        assert.notEqual(reason,n.reason.textContent);
        n.lang.value=lang;n.lang.onchange();
        assert.equal(n.question.textContent,text);
        n.next.onclick();
      }
      assert.equal(seen.size,5);
      assert.equal(n.final.hidden,false);
      assert.equal(n.summary.children.length,5);
      assert.equal(n.question.textContent,expected+' / 5');
      await n.share.onclick();
      assert.ok(n.copyText.textContent.endsWith('#'+lang));
      n.again.onclick();
      assert.equal(n.final.hidden,true);
      assert.ok(n.score.textContent.endsWith('0'));
    }
  });
}
test('clipboard contains score and link only after a click',async()=>{
  let copied='';
  const n=page('en',{writeText:async s=>{copied=s}});
  for(let i=0;i<5;i++){n.risk.onclick();n.next.onclick()}
  assert.equal(copied,'');
  await n.share.onclick();
  assert.ok(copied.includes('3/5'));
  assert.ok(copied.endsWith('/scamshield.html#en'));
  assert.equal(n.copyText.textContent,'Copied. Ready to share.');
});
