const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const script = fs.readFileSync('docs/lab.js','utf8');
for (const kind of ['soc','grc','ai','cloud','osint']) {
  const page = fs.readFileSync('docs/'+kind+'.html','utf8');
  const results = JSON.parse(page.match(/const results=(.*?);<\/script>/)[1]);
  const nodes={'#lab':{dataset:{kind},children:[],append(el){this.children.push(el)}},'.plot':{},pre:{},'#download':{}};
  const document={querySelector:key=>nodes[key],createElement:()=>({setAttribute(k,v){this[k]=v}})};
  vm.runInNewContext(script,{document,results});
  assert.equal(nodes['#lab'].children.length,Object.keys(results).length);
  for(const button of nodes['#lab'].children) {
    button.onclick();
    assert.equal(button['aria-pressed'],'true');
    assert.equal(nodes['#lab'].children.filter(b=>b['aria-pressed']==='true').length,1);
    assert.deepEqual(JSON.parse(decodeURIComponent(nodes['#download'].href.split(',')[1])),results[button.textContent]);
    assert.ok(nodes['.plot'].innerHTML.length>10);
    assert.doesNotMatch(nodes['.plot'].innerHTML,/NaN|undefined/);
  }
  console.log(kind, Object.keys(results).length, 'scenarios passed');
}
