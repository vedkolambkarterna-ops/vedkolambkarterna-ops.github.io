const lab = document.querySelector('#lab');
const plot = document.querySelector('.plot');
const detail = document.querySelector('pre');
const names = Object.keys(results);
function bar(label, value, max, unit='') {
  return `<div class="row"><span>${label}</span><b>${value}${unit}</b></div><div class="track"><div class="fill" style="width:${100*value/max}%"></div></div>`;
}
function show(index) {
  const data = results[names[index]];
  const kind = lab.dataset.kind;
  let html = '';
  if (kind === 'soc') {
    html = '<div class="number">'+data.length+' alert'+(data.length===1?'':'s')+'</div>';
    for (const row of data) html += '<p>'+row.timestamp.slice(11,16)+' UTC · '+row.severity+' · '+row.rule.replaceAll('_',' ')+'</p>';
    if (!data.length) html += '<p>Fewer than five failures fit inside this window.</p>';
  }
  if (kind === 'osint') {
    html = '<div class="number">'+data.score.toFixed(2)+(data.score>=.7?' · review pair':' · below threshold')+'</div>';
    html += '<svg viewBox="0 0 300 82" aria-label="Similarity between S01 and S02"><path d="M50 41H250" stroke="#aff3ca" stroke-width="'+(8*data.score)+'"/><g fill="#aff3ca"><circle cx="40" cy="41" r="31"/><circle cx="260" cy="41" r="31"/></g><g text-anchor="middle" fill="#102e36"><text x="40" y="47">S01</text><text x="260" y="47">S02</text></g></svg>';
    for (const [k,v] of Object.entries(data.features)) html += bar(k.replaceAll('_',' '),v*({alias_similarity:50,organization_match:30,topic_overlap:20})[k],100,' pts');
  }
  if (kind === 'ai') {
    html = '<p>'+data.support+' weighted examples · '+data.tp+' true positives · '+data.fp+' false positives · '+data.tn+' true negatives · '+data.fn+' false negative</p>';
    for (const k of ['precision','recall','f1']) html += bar(k,+(100*data[k]).toFixed(1),100,'%');
  }
  if (kind === 'cloud') {
    html = '<div class="number">'+data.findings.length+' findings</div>';
    for (const level of ['high','medium']) html += bar(level,data.findings.filter(x=>x.severity===level).length,4);
    html += '<p>Inspect the policy and individual findings in the JSON below.</p>';
  }
  if (kind === 'grc') {
    html = '<p>Likelihood increases upward. Impact increases to the right. Both run from 1 to 5.</p><div class="heat">';
    for(let l=5;l>0;l--) for(let i=1;i<=5;i++){
      const n=l*i, labels=data.filter(r=>r.likelihood===l && r.impact===i).map(r=>r.id);
      html+='<span style="background:'+(n>=20?'#ff9983':n>=12?'#ffc078':n>=6?'#ffe6a9':'#a2e8c5')+'">'+(labels.join(' / ')||n)+'</span>';
    }
    html+='</div>';
    for(const r of data) html+=bar(r.id+' · '+r.asset,r.score,25);
  }
  plot.innerHTML=html;
  detail.textContent=JSON.stringify(data,null,2);
  Array.from(lab.children).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
  document.querySelector('#download').href='data:application/json;charset=utf-8,'+encodeURIComponent(detail.textContent);
}
names.forEach((name,i)=>{
  const button=document.createElement('button');
  button.textContent=name;
  button.onclick=()=>show(i);
  lab.append(button);
});
show(0);
